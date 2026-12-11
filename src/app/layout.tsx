import "./globals.css";
export const metadata = {
  title: { default: "Nexus | Universidad", template: "%s | Nexus" },
  description: "Librería universitaria y espacios de coworking.",
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
