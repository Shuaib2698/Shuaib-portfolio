import "./globals.css";
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Shaik Shuaib Ahmed | Full Stack & AI Developer",
  description:
    "Portfolio of Shaik Shuaib Ahmed — Full Stack Developer specializing in Python, Django, FastAPI, React, Next.js, and Applied AI.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} antialiased selection:bg-[rgb(var(--primary-color))] selection:text-black`}>
        {children}
      </body>
    </html>
  );
}