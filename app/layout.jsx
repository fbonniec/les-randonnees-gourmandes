import Header from "./components/layouts/Header";
import "@/app/styles/index.scss";
import Footer from "./components/layouts/Footer";
import { Inter } from "next/font/google";
import AlertComponent from "./components/layouts/AlertComponent";
const inter = Inter({
  subsets: ["latin"],
});
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <AlertComponent />
        <div className="appMaxWidth">
          <Header />
          {children}
          <Footer />
        </div>
      </body>
    </html>
  );
}
