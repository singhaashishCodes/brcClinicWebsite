import { Suspense } from "react";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "./components/utils/navbar";
import Footer from "./components/utils/footer";
import ReduxProvider from "../app/libs/provider";
import LoaderProvider from "./components/utils/loader";
import ToastProvider from "./components/utils/ToastProvider";
import FloatingWhatsApp from "./components/utils/FloatingWhatsApp";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "BRC Clinic",
  description: "BRC Clinic is a holistic wellness center offering traditional therapies, lifestyle guidance, and personalized healthcare services. Explore our therapies, products, and services to enhance your well-being.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col pb-20 sm:pb-0">
        <LoaderProvider>
          <ReduxProvider>
            <Navbar />
            <div className="flex-1">{children}</div>
            <Footer />
            <Suspense fallback={null}>
              <FloatingWhatsApp />
            </Suspense>
            <ToastProvider />
          </ReduxProvider>
        </LoaderProvider>
      </body>
    </html>
  );
}
