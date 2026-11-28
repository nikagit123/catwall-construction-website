import Link from "next/link";
import {
  Inbox,
  FolderKanban,
  DollarSign,
  FileText,
  Image as ImageIcon,
  Settings,
  LayoutDashboard,
} from "lucide-react";

export const adminNavItems = [
  { label: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { label: "Enquiries", href: "/admin/enquiries", icon: Inbox },
  { label: "Pricing", href: "/admin/pricing", icon: DollarSign },
  { label: "Projects", href: "/admin/projects", icon: FolderKanban },
  { label: "Blog / Insights", href: "/admin/blog", icon: FileText },
  { label: "Media Library", href: "/admin/media", icon: ImageIcon },
  { label: "Settings", href: "/admin/settings", icon: Settings },
];

export function AdminSidebar() {
  return (
    <aside className="w-64 bg-neutral-950 text-white flex flex-col justify-between border-r border-neutral-800 min-h-screen">
      <div className="space-y-8 p-6">
        {/* Brand */}
        <div>
          <Link href="/admin" className="font-heading text-xl font-light tracking-[0.25em] text-white block">
            CATWALL
          </Link>
          <span className="text-[10px] font-mono tracking-widest text-neutral-400 uppercase">
            Operations Console
          </span>
        </div>

        {/* Nav Links */}
        <nav className="space-y-1.5" aria-label="Admin Navigation">
          {adminNavItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center space-x-3 px-3 py-2.5 text-xs uppercase tracking-wider font-medium text-neutral-300 hover:text-white hover:bg-neutral-900 transition-colors"
              >
                <Icon className="w-4 h-4 text-neutral-400" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Footer */}
      <div className="p-6 border-t border-neutral-800 text-[11px] font-mono text-neutral-400 space-y-2">
        <div className="flex items-center space-x-2">
          <span className="w-2 h-2 rounded-full bg-emerald-500" />
          <span>Production Ready</span>
        </div>
        <Link href="/" target="_blank" className="text-neutral-300 hover:underline block">
          &larr; View Public Site
        </Link>
      </div>
    </aside>
  );
}
