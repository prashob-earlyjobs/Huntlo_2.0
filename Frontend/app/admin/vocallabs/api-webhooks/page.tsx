import type { Metadata } from "next";

import { AdminVocallabsApiWebhooks } from "@/components/admin/admin-vocallabs-api-webhooks";

export const metadata: Metadata = { title: "API & Webhooks" };

export default function AdminVocallabsApiWebhooksPage() {
  return <AdminVocallabsApiWebhooks />;
}
