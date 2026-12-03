import type { Metadata } from "next";

import { AdminBlogLeadsWorkspace } from "@/components/admin/admin-blog-leads-workspace";

export const metadata: Metadata = { title: "Blog Leads" };

export default function AdminBlogLeadsPage() {
  return <AdminBlogLeadsWorkspace />;
}
