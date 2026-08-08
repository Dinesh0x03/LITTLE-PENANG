import type { Metadata, Viewport } from "next";
import { Playfair_Display, Alex_Brush, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-serif",
});

const alexBrush = Alex_Brush({
  weight: "400",
  subsets: ["latin"],
  display: "swap",
  variable: "--font-script",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  minimumScale: 1,
  userScalable: false,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  title: "Little Penang | Authentic Malaysian Food in Sheffield",
  description: "Authentic Malaysian-Chinese hawker food inspired by the vibrant street food of Penang Island. Visit us at Blend Family Food Hall, Sheffield City Centre.",
  keywords: ["Malaysian Food", "Sheffield", "Penang Street Food", "Char Kway Teow", "Hainanese Chicken Rice", "Restaurant"],
  openGraph: {
    title: "Little Penang | Authentic Malaysian Food in Sheffield",
    description: "Experience a taste of Penang in Sheffield. Delicious hawker favorites made with authentic recipes.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html 
      lang="en" 
      suppressHydrationWarning 
      className={`${playfair.variable} ${alexBrush.variable} ${plusJakarta.variable}`}
      style={{ overflowX: 'hidden', width: '100%', maxWidth: '100vw' }}
    >
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, minimum-scale=1.0, user-scalable=no, viewport-fit=cover" />
      </head>
      <body suppressHydrationWarning style={{ overflowX: 'hidden', width: '100%', maxWidth: '100vw', margin: 0, padding: 0, position: 'relative' }}>
        <div style={{ width: '100%', maxWidth: '100vw', overflowX: 'hidden', position: 'relative' }}>
          {children}
        </div>
      </body>
    </html>
  );
}
