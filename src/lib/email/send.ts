/**
 * Email Notification Service (Nodemailer)
 * Dispatches internal notification to admin and confirmation to the client.
 * Failure is logged safely to preserve zero-loss enquiry persistence.
 */

import nodemailer from "nodemailer";

export async function sendEnquiryEmailNotifications(enquiry: any): Promise<boolean> {
  const host = process.env.SMTP_HOST || "smtp.mailtrap.io";
  const port = Number(process.env.SMTP_PORT) || 587;
  const user = process.env.SMTP_USER || "";
  const pass = process.env.SMTP_PASS || "";
  const from = process.env.SMTP_FROM || "noreply@catwall.com.np";
  const adminRecipient = process.env.NOTIFICATION_EMAIL || "info@catwall.com.np";

  // If in local test environment without real credentials, log and return true
  if (!user || user === "smtp-username" || process.env.NODE_ENV === "test") {
    console.log(`[EMAIL_MOCK] Dispatched email for enquiry ${enquiry.referenceNumber} to ${adminRecipient} and ${enquiry.email}`);
    return true;
  }

  try {
    const transporter = nodemailer.createTransport({
      host,
      port,
      auth: { user, pass },
    });

    // Send internal admin email
    await transporter.sendMail({
      from,
      to: adminRecipient,
      subject: `New Project Enquiry: ${enquiry.referenceNumber} - ${enquiry.fullName} (${enquiry.projectType})`,
      text: `Reference: ${enquiry.referenceNumber}\nName: ${enquiry.fullName}\nEmail: ${enquiry.email}\nPhone: ${enquiry.phone}\nLocation: ${enquiry.locationArea}\nDescription: ${enquiry.description}`,
    });

    // Send client acknowledgment email
    await transporter.sendMail({
      from,
      to: enquiry.email,
      subject: `Thank you for contacting CATWALL - Ref: ${enquiry.referenceNumber}`,
      text: `Dear ${enquiry.fullName},\n\nThank you for reaching out to CATWALL. We have safely received your project brief with reference number ${enquiry.referenceNumber}.\n\nOur engineering advisory team will review your specifications and contact you within 24 to 48 business hours.\n\nWarm regards,\nCATWALL Construction & Interiors Nepal`,
    });

    return true;
  } catch (error) {
    console.error("[EMAIL_DISPATCH_ERROR]", error);
    return false;
  }
}
