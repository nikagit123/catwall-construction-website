"use client";

import { useState } from "react";
import Image from "next/image";
import {
  UploadCloud,
  FileText,
  Copy,
  Check,
  Trash2,
  Eye,
  Grid,
  List,
  Search,
  Filter,
  X,
  Loader2,
} from "lucide-react";

export interface MediaAsset {
  id: string;
  fileName: string;
  storedKey: string;
  fileUrl: string;
  mimeType: string;
  sizeBytes: number;
  altText: string;
  uploadedBy?: string | null;
  createdAt: string | Date;
}

interface MediaDashboardProps {
  initialMedia: MediaAsset[];
}

export function MediaDashboard({ initialMedia }: MediaDashboardProps) {
  const [mediaList, setMediaList] = useState<MediaAsset[]>(initialMedia);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState<string>("all");
  const [sortBy, setSortBy] = useState<string>("newest");
  const [selectedAsset, setSelectedAsset] = useState<MediaAsset | null>(null);

  // Upload state
  const [uploadFiles, setUploadFiles] = useState<{ file: File; progress: number; error?: string }[]>([]);
  const [isUploading, setIsUploading] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  // Filter & sort
  const filteredMedia = mediaList
    .filter((m) => {
      const matchesSearch =
        m.fileName.toLowerCase().includes(search.toLowerCase()) ||
        m.altText.toLowerCase().includes(search.toLowerCase());
      if (!matchesSearch) return false;

      if (typeFilter === "images") return m.mimeType.startsWith("image/");
      if (typeFilter === "documents") return m.mimeType === "application/pdf";
      if (typeFilter === "cad") return m.fileName.endsWith(".dwg") || m.mimeType.includes("dwg");
      return true;
    })
    .sort((a, b) => {
      if (sortBy === "oldest") return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
      if (sortBy === "filename") return a.fileName.localeCompare(b.fileName);
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });

  // Handle Drag & Drop / Multi-upload
  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFilesSelected(Array.from(e.dataTransfer.files));
    }
  };

  const handleFilesSelected = (files: File[]) => {
    const queue = files.map((file) => ({ file, progress: 0 }));
    setUploadFiles((prev) => [...prev, ...queue]);
    uploadQueue(queue);
  };

  const uploadQueue = async (items: { file: File; progress: number }[]) => {
    setIsUploading(true);

    for (let i = 0; i < items.length; i++) {
      const item = items[i];
      const formData = new FormData();
      formData.append("file", item.file);
      formData.append("altText", item.file.name.replace(/\.[^/.]+$/, ""));

      try {
        const res = await fetch("/api/upload", {
          method: "POST",
          body: formData,
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "Upload failed");

        setMediaList((prev) => [data.media, ...prev]);
        setUploadFiles((prev) =>
          prev.map((p) => (p.file === item.file ? { ...p, progress: 100 } : p))
        );
      } catch (err: any) {
        setUploadFiles((prev) =>
          prev.map((p) =>
            p.file === item.file ? { ...p, error: err.message || "Upload error" } : p
          )
        );
      }
    }

    setIsUploading(false);
  };

  const copyToClipboard = (url: string, id: string) => {
    navigator.clipboard.writeText(url);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this media asset? This action cannot be undone.")) {
      return;
    }
    setDeletingId(id);
    try {
      const res = await fetch(`/api/media/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Failed to delete");
      setMediaList((prev) => prev.filter((m) => m.id !== id));
      if (selectedAsset?.id === id) setSelectedAsset(null);
    } catch (err) {
      alert("Failed to delete media asset.");
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Upload Drop Zone */}
      <div
        onDragOver={(e) => e.preventDefault()}
        onDrop={handleDrop}
        className="p-8 border-2 border-dashed border-border hover:border-foreground/40 bg-surface rounded text-center transition-colors cursor-pointer"
        onClick={() => document.getElementById("multi-media-input")?.click()}
      >
        <input
          id="multi-media-input"
          type="file"
          multiple
          accept=".jpg,.jpeg,.png,.webp,.pdf,.dwg"
          className="hidden"
          onChange={(e) => {
            if (e.target.files) handleFilesSelected(Array.from(e.target.files));
          }}
        />
        <div className="flex flex-col items-center justify-center space-y-3">
          <UploadCloud className="w-8 h-8 text-muted" />
          <div>
            <p className="text-sm font-medium text-foreground">
              Click to select or drag & drop files here
            </p>
            <p className="text-xs text-muted font-mono mt-1">
              Supports JPG, PNG, WEBP, PDF, DWG (Max 10MB per file)
            </p>
          </div>
        </div>
      </div>

      {/* Uploading Progress Items */}
      {uploadFiles.length > 0 && (
        <div className="p-4 bg-background border border-border rounded space-y-2">
          <div className="flex items-center justify-between text-xs font-mono text-muted mb-2">
            <span>Upload Queue ({uploadFiles.length} files)</span>
            {isUploading && (
              <span className="flex items-center gap-1.5 text-foreground">
                <Loader2 className="w-3.5 h-3.5 animate-spin" /> Uploading...
              </span>
            )}
          </div>
          <div className="space-y-1.5 max-h-36 overflow-y-auto">
            {uploadFiles.map((item, idx) => (
              <div key={idx} className="flex items-center justify-between text-xs font-mono p-2 bg-surface rounded">
                <span className="truncate max-w-xs text-foreground">{item.file.name}</span>
                {item.error ? (
                  <span className="text-red-600">{item.error}</span>
                ) : item.progress === 100 ? (
                  <span className="text-green-600 flex items-center gap-1">
                    <Check className="w-3 h-3" /> Done
                  </span>
                ) : (
                  <span className="text-muted">Uploading...</span>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Filter / Search / View Bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-2">
        <div className="flex items-center gap-2 flex-1 max-w-md">
          <div className="relative w-full">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
            <input
              type="text"
              placeholder="Search filename or alt text..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-3 py-1.5 text-xs font-mono bg-surface border border-border rounded text-foreground focus:outline-none focus:border-foreground"
            />
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* File Type Filter */}
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="text-xs font-mono px-3 py-1.5 bg-surface border border-border rounded text-foreground focus:outline-none"
          >
            <option value="all">All File Types</option>
            <option value="images">Images (.jpg, .png, .webp)</option>
            <option value="documents">Documents (.pdf)</option>
            <option value="cad">CAD Blueprints (.dwg)</option>
          </select>

          {/* Sort Filter */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="text-xs font-mono px-3 py-1.5 bg-surface border border-border rounded text-foreground focus:outline-none"
          >
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
            <option value="filename">Filename (A-Z)</option>
          </select>

          {/* View Mode Toggle */}
          <div className="flex border border-border rounded bg-surface p-0.5">
            <button
              onClick={() => setViewMode("grid")}
              aria-label="Grid View"
              className={`p-1 rounded ${viewMode === "grid" ? "bg-background text-foreground shadow-sm" : "text-muted"}`}
            >
              <Grid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode("list")}
              aria-label="List View"
              className={`p-1 rounded ${viewMode === "list" ? "bg-background text-foreground shadow-sm" : "text-muted"}`}
            >
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Media Grid or List */}
      {filteredMedia.length === 0 ? (
        <div className="p-16 border border-border bg-background text-center space-y-2">
          <p className="text-sm font-heading text-foreground">No media assets found</p>
          <p className="text-xs font-mono text-muted">Try adjusting your search terms or upload new assets.</p>
        </div>
      ) : viewMode === "grid" ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {filteredMedia.map((m) => {
            const isImage = m.mimeType.startsWith("image/");
            return (
              <div
                key={m.id}
                className="group relative bg-background border border-border hover:border-foreground/50 rounded overflow-hidden flex flex-col transition-all duration-300"
              >
                {/* Thumbnail Area */}
                <div
                  className="aspect-square bg-surface relative overflow-hidden cursor-pointer"
                  onClick={() => setSelectedAsset(m)}
                >
                  {isImage ? (
                    <Image
                      src={m.fileUrl}
                      alt={m.altText || m.fileName}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                      sizes="(max-width: 768px) 50vw, 20vw"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-3 text-muted">
                      <FileText className="w-8 h-8 mb-2 opacity-60" />
                      <span className="text-[10px] font-mono text-center truncate w-full">{m.fileName}</span>
                    </div>
                  )}

                  {/* Hover Action Overlay */}
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center gap-2">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedAsset(m);
                      }}
                      className="p-2 bg-background/90 hover:bg-background text-foreground rounded-full shadow"
                      title="Inspect Details"
                    >
                      <Eye className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        copyToClipboard(m.fileUrl, m.id);
                      }}
                      className="p-2 bg-background/90 hover:bg-background text-foreground rounded-full shadow"
                      title="Copy URL"
                    >
                      {copiedId === m.id ? <Check className="w-3.5 h-3.5 text-green-600" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDelete(m.id);
                      }}
                      className="p-2 bg-background/90 hover:bg-red-50 text-red-600 rounded-full shadow"
                      title="Delete Asset"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Card Meta */}
                <div className="p-2.5 space-y-1 text-[11px] font-mono">
                  <p className="truncate font-medium text-foreground" title={m.fileName}>
                    {m.fileName}
                  </p>
                  <div className="flex items-center justify-between text-muted text-[10px]">
                    <span>{(m.sizeBytes / 1024).toFixed(1)} KB</span>
                    <span>{new Date(m.createdAt).toLocaleDateString()}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* List View */
        <div className="border border-border rounded overflow-hidden bg-background">
          <table className="w-full text-left text-xs font-mono">
            <thead className="bg-surface border-b border-border text-muted">
              <tr>
                <th className="py-2.5 px-4 font-normal">Asset</th>
                <th className="py-2.5 px-4 font-normal">Type</th>
                <th className="py-2.5 px-4 font-normal">Size</th>
                <th className="py-2.5 px-4 font-normal">Uploaded Date</th>
                <th className="py-2.5 px-4 font-normal text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filteredMedia.map((m) => {
                const isImage = m.mimeType.startsWith("image/");
                return (
                  <tr key={m.id} className="hover:bg-surface/50 transition-colors">
                    <td className="py-2.5 px-4 flex items-center gap-3">
                      <div className="w-8 h-8 relative rounded overflow-hidden bg-surface flex-shrink-0 flex items-center justify-center border border-border">
                        {isImage ? (
                          <Image src={m.fileUrl} alt={m.altText} fill className="object-cover" />
                        ) : (
                          <FileText className="w-4 h-4 text-muted" />
                        )}
                      </div>
                      <div className="truncate max-w-xs">
                        <p className="font-medium text-foreground truncate">{m.fileName}</p>
                        <p className="text-[10px] text-muted truncate">{m.altText}</p>
                      </div>
                    </td>
                    <td className="py-2.5 px-4 text-muted uppercase text-[10px]">{m.mimeType.split("/")[1]}</td>
                    <td className="py-2.5 px-4 text-muted">{(m.sizeBytes / 1024).toFixed(1)} KB</td>
                    <td className="py-2.5 px-4 text-muted">{new Date(m.createdAt).toLocaleDateString()}</td>
                    <td className="py-2.5 px-4 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => setSelectedAsset(m)}
                          className="p-1.5 text-muted hover:text-foreground"
                          title="Inspect Details"
                        >
                          <Eye className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => copyToClipboard(m.fileUrl, m.id)}
                          className="p-1.5 text-muted hover:text-foreground"
                          title="Copy URL"
                        >
                          {copiedId === m.id ? <Check className="w-3.5 h-3.5 text-green-600" /> : <Copy className="w-3.5 h-3.5" />}
                        </button>
                        <button
                          onClick={() => handleDelete(m.id)}
                          disabled={deletingId === m.id}
                          className="p-1.5 text-muted hover:text-red-600"
                          title="Delete Asset"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* Asset Preview Modal / Drawer */}
      {selectedAsset && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-background border border-border rounded max-w-2xl w-full p-6 space-y-6 shadow-2xl relative max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setSelectedAsset(null)}
              className="absolute top-4 right-4 p-1.5 text-muted hover:text-foreground rounded"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="border-b border-border pb-3">
              <span className="text-[10px] uppercase font-mono tracking-widest text-muted">Asset Details</span>
              <h3 className="text-lg font-heading font-medium text-foreground truncate mt-1">
                {selectedAsset.fileName}
              </h3>
            </div>

            {/* Large Preview */}
            <div className="w-full h-72 relative bg-surface rounded overflow-hidden flex items-center justify-center border border-border">
              {selectedAsset.mimeType.startsWith("image/") ? (
                <Image
                  src={selectedAsset.fileUrl}
                  alt={selectedAsset.altText || selectedAsset.fileName}
                  fill
                  className="object-contain"
                />
              ) : (
                <div className="text-center p-6 space-y-2">
                  <FileText className="w-12 h-12 text-muted mx-auto" />
                  <p className="text-xs font-mono text-foreground font-medium">{selectedAsset.fileName}</p>
                  <p className="text-[10px] font-mono text-muted uppercase">{selectedAsset.mimeType}</p>
                </div>
              )}
            </div>

            {/* Metadata Grid */}
            <div className="grid grid-cols-2 gap-4 text-xs font-mono bg-surface p-4 rounded border border-border">
              <div>
                <span className="text-muted block text-[10px] uppercase">File Size</span>
                <span className="text-foreground">{(selectedAsset.sizeBytes / 1024).toFixed(1)} KB</span>
              </div>
              <div>
                <span className="text-muted block text-[10px] uppercase">Uploaded Date</span>
                <span className="text-foreground">{new Date(selectedAsset.createdAt).toLocaleString()}</span>
              </div>
              <div className="col-span-2">
                <span className="text-muted block text-[10px] uppercase">Alt Text</span>
                <span className="text-foreground">{selectedAsset.altText || "No alt text set"}</span>
              </div>
              <div className="col-span-2">
                <span className="text-muted block text-[10px] uppercase">Asset URL</span>
                <div className="flex items-center gap-2 mt-1">
                  <input
                    type="text"
                    readOnly
                    value={selectedAsset.fileUrl}
                    className="flex-1 p-1.5 bg-background border border-border rounded text-foreground text-xs font-mono focus:outline-none"
                  />
                  <button
                    onClick={() => copyToClipboard(selectedAsset.fileUrl, selectedAsset.id)}
                    className="px-3 py-1.5 bg-foreground text-background text-xs uppercase tracking-wider rounded font-semibold hover:opacity-90 flex items-center gap-1.5"
                  >
                    {copiedId === selectedAsset.id ? <Check className="w-3.5 h-3.5 text-green-400" /> : <Copy className="w-3.5 h-3.5" />}
                    Copy
                  </button>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center justify-between pt-2">
              <button
                onClick={() => handleDelete(selectedAsset.id)}
                className="px-4 py-2 bg-red-600/10 text-red-600 hover:bg-red-600 hover:text-white rounded text-xs font-mono uppercase tracking-wider transition-colors flex items-center gap-1.5"
              >
                <Trash2 className="w-3.5 h-3.5" /> Delete File
              </button>
              <button
                onClick={() => setSelectedAsset(null)}
                className="px-4 py-2 border border-border text-foreground hover:bg-surface rounded text-xs font-mono uppercase tracking-wider"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
