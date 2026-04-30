import { Noto_Sans_KR } from "next/font/google";
import Header from "./components/Header";
import "./globals.css";

const notoSansKr = Noto_Sans_KR({
  subsets: ["latin"],
  weight: ["100", "400", "700", "900"],
});

export const metadata = {
  title: "Todo App",
  description: "Next.js 타임어택",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ko" className={notoSansKr.className}>
      <body className="min-h-screen">
        <Header />
        {children}
      </body>
    </html>
  );
}
