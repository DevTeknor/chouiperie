import type { Metadata } from "next";
import ProtectedLayout from "@/components/ProtectedLayout";

export const metadata: Metadata = {
  title: "Chouiperie",
  description: "Chouiperie gallery page",
  icons: {
    icon: '/chouiperie-home.png',
  },
};

export default function GalleryLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body>
        <ProtectedLayout>
            {children}
        </ProtectedLayout>
      </body>
    </html>
  );
}
