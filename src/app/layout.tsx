import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/lib/auth-context";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Milma Enterprise System",
  description: "Unified portal for applications and administration",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${jakarta.variable} h-full antialiased font-sans scroll-smooth`}
    >
      <body className="min-h-full flex flex-col text-slate-800 selection:bg-blue-100 selection:text-blue-900 bg-slate-50 relative" id="main-content">
        <AuthProvider>
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}
