import type { Metadata } from "next";
import { Navbar } from "@/components/ui/navbar";
import "./globals.css";
import Footer from "@/components/ui/footer";

export const metadata: Metadata = {
  title: "Al-Iman School & College",
  description: "Nurturing Knowledge, Moral Values & Future Leaders",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer></Footer>
      </body>
    </html>
  );
}