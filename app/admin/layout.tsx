import type { Metadata } from "next";
import { AdminClientLayout } from "./AdminClientLayout";

// L'interface d'administration ne doit jamais être indexée par Google.
export const metadata: Metadata = {
  title: "Administration",
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <AdminClientLayout>{children}</AdminClientLayout>;
}
