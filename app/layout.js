import "./globals.css";

export const metadata = {
  title: "Gucci Automobili — The Art of Arriving",
  description:
    "Gucci Automobili — a timeless grand tourer reimagined through the lens of Italian luxury.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}