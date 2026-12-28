import type { Metadata } from "next";

import { AdminVocallabsAccounts } from "@/components/admin/admin-vocallabs-accounts";

export const metadata: Metadata = { title: "Client accounts" };

export default function AdminVocallabsAccountsPage() {
  return <AdminVocallabsAccounts />;
}
