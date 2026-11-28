import { Suspense } from "react";
import { Metadata } from "next";
import { db } from "@/lib/db";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { ContactView } from "@/components/contact/ContactView";

export const metadata: Metadata = {
  title: "Contact & Project Enquiry | CATWALL Nepal",
  description:
    "Whether you're planning a new home, commercial facility, or interior transformation, discuss your project with CATWALL engineers and designers in Nepal.",
};

export const revalidate = 3600;

export default async function ContactPage() {
  const [provinces, districts, services, settings] = await Promise.all([
    db.province.findMany({
      orderBy: { sortOrder: "asc" },
      select: { id: true, name: true },
    }),
    db.district.findMany({
      select: { id: true, name: true, provinceId: true },
    }),
    db.service.findMany({
      where: { isActive: true },
      select: { slug: true, title: true },
    }),
    db.setting.findUnique({
      where: { id: "global" },
    }),
  ]);

  const officialPhone = "+977 9824000053";
  const whatsappNum = "9824000053";
  const whatsappText = encodeURIComponent(
    "Hello CATWALL, I would like to discuss a construction/interior project in Nepal."
  );
  const whatsappUrl = `https://wa.me/977${whatsappNum}?text=${whatsappText}`;
  const officeAddress = settings?.officeAddress || "Kathmandu, Nepal";
  const emailAddr = settings?.email || "info@catwall.com.np";
  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    "CATWALL Construction " + officeAddress
  )}`;

  return (
    <ContactView
      officialPhone={officialPhone}
      whatsappNum={whatsappNum}
      whatsappUrl={whatsappUrl}
      officeAddress={officeAddress}
      emailAddr={emailAddr}
      googleMapsUrl={googleMapsUrl}
    >
      <Suspense fallback={<div className="h-96 flex items-center justify-center text-muted font-mono text-xs">Loading Enquiry Form...</div>}>
        <EnquiryForm provinces={provinces} districts={districts} services={services} />
      </Suspense>
    </ContactView>
  );
}
