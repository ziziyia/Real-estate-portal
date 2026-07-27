import "./globals.css";

export const metadata = {
  title: "Adrian Tan | Singapore Real Estate Consultant",
  description:
    "Your trusted partner for HDB, Condo, Landed and New Launch properties in Singapore. Data-driven advice, clear numbers, no fluff.",
  keywords: [
    "Singapore real estate",
    "new launch",
    "HDB",
    "condo",
    "property agent",
    "ABSD calculator",
    "mortgage calculator",
    "Adrian Tan"
  ],
  openGraph: {
    title: "Adrian Tan | Singapore Real Estate Consultant",
    description:
      "Trusted guidance for HDB resale, new launches, and private property in Singapore.",
    type: "website"
  }
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body>{children}</body>
    </html>
  );
}