import "./globals.css";
import { cn } from "@/lib/utils";
import type { Metadata } from "next";
import { Ubuntu_Sans } from "next/font/google";
import Background from "@/components/ui/background";
import { ThemeProvider } from "@/components/ui/theme-provider";

const ubuntuSans = Ubuntu_Sans({
  subsets: ["latin"],
  weight: ["100","200", "300", "400", "500", "600", "700", "800"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "raedh - a programing prodiogy",
  description: "",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html className={ubuntuSans.variable} lang="en" suppressHydrationWarning> 
      <body className={cn("h-full", "antialiased", "font-sans")}>
        <ThemeProvider attribute="class" defaultTheme="dark">
          <Background />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
