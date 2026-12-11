import { requireUser } from "@/lib/auth";
export const dynamic = "force-dynamic";
export default async function Layout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  await requireUser((await params).locale);
  return children;
}
