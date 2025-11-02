// global css 
import "./globals.css";

// google font
import { Manrope } from "next/font/google";

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

// components 
import Navbar from "@/components/myComponents/Navbar/Navbar"

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={manrope.className} cz-shortcut-listen="true">
        <Navbar />
        <main>
          {children}
        </main>
      </body>
    </html>
  );
}


