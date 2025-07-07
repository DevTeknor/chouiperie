import type { Metadata } from "next";
import ProtectedLayout from "@/components/ProtectedLayout";

export const metadata: Metadata = {
  title: "Chouiperie",
  description: "Chouiperie general assembly page",
  icons: {
    icon: '/chouiperie-home.png',
  },
};

export default function AgLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ProtectedLayout>
        {children}
    </ProtectedLayout>
  );
}
