"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export function MediaUploadZone() {
  const router = useRouter();
  const [file, setFile] = useState<File | null>(null);
  const [altText, setAltText] = useState("");
  const [isUploading, setIsUploading] = useState(false);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) return;

    setIsUploading(true);
    setMessage(null);

    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("altText", altText);

      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Upload failed");
      }

      setMessage({ type: "success", text: `Successfully uploaded ${file.name}` });
      setFile(null);
      setAltText("");
      // Reset input element
      const fileInput = document.getElementById("media-file-input") as HTMLInputElement;
      if (fileInput) fileInput.value = "";

      router.refresh();
    } catch (err: any) {
      setMessage({ type: "error", text: err.message || "Failed to upload file" });
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="bg-background border border-border p-6 rounded space-y-4">
      <h2 className="text-base font-heading font-medium text-foreground">Upload New Media Asset</h2>
      
      {message && (
        <div
          className={`p-3 text-xs font-mono rounded border ${
            message.type === "success"
              ? "bg-green-500/10 border-green-500/30 text-green-700 dark:text-green-400"
              : "bg-red-500/10 border-red-500/30 text-red-700 dark:text-red-400"
          }`}
        >
          {message.text}
        </div>
      )}

      <form onSubmit={handleUpload} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-mono uppercase tracking-wider text-muted mb-1">
              Select File (JPG, PNG, WEBP, PDF, DWG - Max 10MB)
            </label>
            <input
              id="media-file-input"
              type="file"
              accept=".jpg,.jpeg,.png,.webp,.pdf,.dwg"
              onChange={(e) => setFile(e.target.files?.[0] || null)}
              required
              className="w-full text-xs font-mono file:mr-4 file:py-2 file:px-4 file:rounded file:border file:border-border file:text-xs file:font-semibold file:bg-surface file:text-foreground hover:file:bg-border text-muted"
            />
          </div>

          <div>
            <label className="block text-xs font-mono uppercase tracking-wider text-muted mb-1">
              Alt Text / Description (Required for A11y)
            </label>
            <input
              type="text"
              placeholder="e.g., Structural rebar placement in Lalitpur residence"
              value={altText}
              onChange={(e) => setAltText(e.target.value)}
              className="w-full text-xs font-mono p-2 bg-surface border border-border rounded text-foreground focus:outline-none focus:border-foreground"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={!file || isUploading}
          className="px-4 py-2 bg-foreground text-background text-xs uppercase tracking-wider font-semibold rounded hover:opacity-90 disabled:opacity-50 transition-opacity"
        >
          {isUploading ? "Uploading..." : "Upload to Library"}
        </button>
      </form>
    </div>
  );
}
