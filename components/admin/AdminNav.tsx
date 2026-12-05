"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FileText, FolderOpen, Image as ImageIcon, LayoutDashboard, LineChart, PenSquare, Tags } from "lucide-react";

const LINKS = [
  { href: "/admin", label: "Dashboard", Icon: LayoutDashboard, exact: true },
  { href: "/admin/posts", label: "Posts", Icon: FileText },
  { href: "/admin/posts/new", label: "New post", Icon: PenSquare, exact: true },
  { href: "/admin/categories", label: "Categories", Icon: FolderOpen },
  { href: "/admin/tags", label: "Tags", Icon: Tags },
  { href: "/admin/media", label: "Media", Icon: ImageIcon },
  { href: "/admin/seo", label: "SEO", Icon: LineChart },
];

export function AdminNav() {
  const path = usePathname();
  const isOn = (href: string, exact?: boolean) =>
    exact ? path === href : path === href || (path.startsWith(href + "/") && !path.startsWith("/admin/posts/new"));
  return (
    <nav className="no-scrollbar flex gap-1 overflow-x-auto lg:flex-col">
      {LINKS.map(({ href, label, Icon, exact }) => {
        const on = isOn(href, exact);
        return (
          <Link
            key={href}
            href={href}
            aria-current={on ? "page" : undefined}
            className={`flex shrink-0 items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
              on ? "bg-brand-dark text-white" : "text-ink/70 hover:bg-ink/5 hover:text-ink"
            }`}
          >
            <Icon className="h-4 w-4" />
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
