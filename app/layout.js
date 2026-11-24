import "./globals.css";
import { site } from "../siteConfig";

export const metadata = {
  title: `${site.name} | Corporate Employee Transportation, Nashik`,
  description:
    "Corporate employee transportation, pickup & drop, shift-based transport and bus rentals in Nashik, Maharashtra.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
