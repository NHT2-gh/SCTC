import type { Metadata } from "next";
import "./globals.css";
import "swiper/swiper-bundle.css";
import "simplebar-react/dist/simplebar.min.css";
import { SidebarProvider } from "@/context/SidebarContext";
import ToastProvider from "../providers/ToastProvider";
import { AppProviders } from "../providers/app-providers";
import { itim } from "@/lib/fonts";

export const metadata: Metadata = {
  title: {
    template: "%s | SCTC",
    default: "Sáng Cà Tối Cồn",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`text-base dark:bg-gray-900  ${itim.className} `}>
        <AppProviders>
          <SidebarProvider>
            {children}
            <ToastProvider />
            <div id="portal-root" />
          </SidebarProvider>
        </AppProviders>
      </body>
    </html>
  );
}
