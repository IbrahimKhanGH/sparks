import "./globals.css";

export const metadata = {
  title: "Sparks Smoke Shop | Richardson & Plano's Late-Night Smoke Shop",
  description:
    "Vapes, glass, CBD, kratom, hookah accessories, trays, torches, and more. Two DFW locations in Richardson & Plano. Open until 2 AM. In-store only. 21+.",
  keywords: [
    "smoke shop",
    "Richardson smoke shop",
    "Plano smoke shop",
    "vape",
    "glass",
    "CBD",
    "kratom",
    "hookah",
    "open late",
  ],
  openGraph: {
    title: "Sparks Smoke Shop | Open Until 2 AM",
    description:
      "Richardson & Plano's loud, late-night smoke shop. Vapes, glass, CBD, kratom & more. In-store only.",
    type: "website",
  },
  icons: {
    icon: "/sparkslogo.png",
    apple: "/sparkslogo.png",
  },
};

export const viewport = {
  themeColor: "#2D9CFF",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Bangers&family=Luckiest+Guy&family=Nunito:ital,wght@0,400;0,600;0,700;0,800;0,900;1,800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
