import type { Metadata } from "next";
import { generateMetadata } from "@/lib/utils/seo";
import VaultClient from "@/components/vault/VaultClient";

export const metadata: Metadata = generateMetadata({
  title: "Creative Vault — All Projects",
  description:
    "Browse 3dotcreatives' complete project database. Commercial photography, brand films, drone, and social content for hospitality, fashion, jewellery, real estate, and sports brands across India.",
  path: "/vault",
});

export default function VaultPage() {
  return <VaultClient />;
}
