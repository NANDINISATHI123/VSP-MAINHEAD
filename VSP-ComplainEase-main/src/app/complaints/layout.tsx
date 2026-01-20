import { AuthenticatedLayout } from "@/components/authenticated-layout";

export default function ComplaintsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <AuthenticatedLayout>{children}</AuthenticatedLayout>;
}
