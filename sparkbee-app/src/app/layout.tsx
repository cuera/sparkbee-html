import type { Metadata } from "next";
import { AppProvider } from "@/context/AppContext";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sparkbee Classroom Bundle — STEM Robotics Learning",
  description: "Arduino-based STEM robotics education platform with 6 hands-on activities. Aligned with IB MYP, NGSS, and NEP 2020 frameworks.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <AppProvider>
          {children}
        </AppProvider>
      </body>
    </html>
  );
}
