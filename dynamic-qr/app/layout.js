import "./globals.css";

export const metadata = { title: "Dynamic QR", description: "Aisa QR jiska link baad mein badal sakte ho" };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
