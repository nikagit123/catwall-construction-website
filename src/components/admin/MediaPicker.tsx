"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { X, Search, UploadCloud, Check, Loader2, Image as ImageIcon } from "lucide-react";
import { MediaAsset } from "./MediaDashboard";

interface MediaPickerProps {
  isOpen: boolean;
  onClose: () => void;
  onSelect: (selectedUrls: string[] | string) => void;
  multiple?: boolean;
  title?: string;
}

export function MediaPicker({
  isOpen,
  onClose,
  onSelect,
  multiple = false,
  title = "Select Media",
}: MediaPickerProps) {
  const [mediaList, setMediaList] = useState<MediaAsset[]>([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [selectedUrls, setSelectedUrls] = useState<string[]>([]);
  const [isUploading, setIsUploading] = useState(false);

  useEffect(() => {
    if (isOpen) {
      fetchMedia();
      setSelectedUrls([]);
    }
  }, [isOpen]);

  const fetchMedia = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/media?type=images");
      const data = await res.json();
      if (data.media) setMediaList(data.media);
    } catch (err) {
      console.error("Failed to load media:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleInlineUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0) return;
    const file = e.target.files[0];
    setIsUploading(true);

    const formData = new FormData();
    formData.append("file", file);
    formData.append("altText", file.name.replace(/\.[^/.]+$/, ""));

    try {
      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (res.ok && data.media) {
        setMediaList((prev) => [data.media, ...prev]);
        if (!multiple) {
          setSelectedUrls([data.media.fileUrl]);
        } else {
          setSelectedUrls((prev) => [...prev, data.media.fileUrl]);
        }
      }
    } catch (err) {
      console.error("Upload error:", err);
    } finally {
      setIsUploading(false);
    }
  };

  const toggleSelect = (url: string) => {
    if (!multiple) {
      setSelectedUrls([url]);
    } else {
      setSelectedUrls((prev) =>
        prev.includes(url) ? prev.filter((u) => u !== url) : [...prev, url]
      );
    }
  };

  const handleConfirm = () => {
    if (multiple) {
      onSelect(selectedUrls);
    } else {
      onSelect(selectedUrls[0] || "");
    }
    onClose();
  };

  if (!isOpen) return null;

  const filtered = mediaList.filter(
    (m) =>
      m.fileName.toLowerCase().includes(search.toLowerCase()) ||
      m.altText.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-background border border-border rounded-lg max-w-4xl w-full p-6 space-y-6 shadow-2xl relative max-h-[85vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-border pb-4">
          <div>
            <h3 className="text-base font-heading font-medium text-foreground">{title}</h3>
            <p className="text-xs font-mono text-muted">
              {multiple ? "Select one or more assets" : "Select a single image asset"}
            </p>
          </div>
          <button onClick={onClose} className="p-1 text-muted hover:text-foreground">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Toolbar: Search + Quick Upload */}
        <div className="flex items-center justify-between gap-3">
          <div className="relative flex-1 max-w-sm">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
            <input
              type="text"
              placeholder="Search images..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-3 py-1.5 text-xs font-mono bg-surface border border-border rounded text-foreground focus:outline-none"
            />
          </div>

          <label className="px-3 py-1.5 bg-surface border border-border hover:border-foreground/40 text-xs font-mono rounded cursor-pointer flex items-center gap-2 text-foreground">
            {isUploading ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <UploadCloud className="w-3.5 h-3.5" />
            )}
            <span>{isUploading ? "Uploading..." : "Upload New"}</span>
            <input
              type="file"
              accept=".jpg,.jpeg,.png,.webp"
              onChange={handleInlineUpload}
              disabled={isUploading}
              className="hidden"
            />
          </label>
        </div>

        {/* Image Grid */}
        <div className="flex-1 overflow-y-auto min-h-[300px]">
          {loading ? (
            <div className="flex items-center justify-center h-48">
              <Loader2 className="w-6 h-6 animate-spin text-muted" />
            </div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-16 text-muted text-xs font-mono space-y-2">
              <ImageIcon className="w-8 h-8 mx-auto opacity-40" />
              <p>No images found in library</p>
            </div>
          ) : (
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-3">
              {filtered.map((item) => {
                const isSelected = selectedUrls.includes(item.fileUrl);
                return (
                  <div
                    key={item.id}
                    onClick={() => toggleSelect(item.fileUrl)}
                    className={`group relative aspect-square bg-surface rounded overflow-hidden border cursor-pointer transition-all ${
                      isSelected
                        ? "border-foreground ring-2 ring-foreground"
                        : "border-border hover:border-foreground/50"
                    }`}
                  >
                    <Image
                      src={item.fileUrl}
                      alt={item.altText || item.fileName}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 33vw, 20vw"
                    />
                    {isSelected && (
                      <div className="absolute top-1.5 right-1.5 w-5 h-5 bg-foreground text-background rounded-full flex items-center justify-center">
                        <Check className="w-3 h-3" />
                      </div>
                    )}
                    <div className="absolute inset-x-0 bottom-0 p-1 bg-black/60 text-[9px] font-mono text-white truncate text-center">
                      {item.fileName}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="border-t border-border pt-4 flex items-center justify-between">
          <span className="text-xs font-mono text-muted">
            {selectedUrls.length} selected
          </span>
          <div className="flex gap-2">
            <button
              onClick={onClose}
              className="px-4 py-1.5 border border-border text-foreground hover:bg-surface rounded text-xs font-mono uppercase tracking-wider"
            >
              Cancel
            </button>
            <button
              onClick={handleConfirm}
              disabled={selectedUrls.length === 0}
              className="px-4 py-1.5 bg-foreground text-background hover:opacity-90 disabled:opacity-40 rounded text-xs font-mono uppercase tracking-wider font-semibold"
            >
              Confirm Selection
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
