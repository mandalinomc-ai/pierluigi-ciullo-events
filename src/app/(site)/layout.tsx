import { Header } from "@/components/Header";

export default function SiteLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <Header />
      <div className="pt-[calc(4rem+env(safe-area-inset-top))]">{children}</div>
    </>
  );
}
