import type { Metadata, Viewport } from "next";
import { Instrument_Sans, Schibsted_Grotesk } from "next/font/google";
import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";
import { site } from "@/site.config";
import "./globals.css";

const schibsted = Schibsted_Grotesk({
  variable: "--font-schibsted",
  subsets: ["latin"],
});

// Body text swaps in after the hero photo; preloading it competed with the photo on slow connections
const instrument = Instrument_Sans({
  variable: "--font-instrument",
  subsets: ["latin"],
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Cabro Paving in Nairobi | Supply and Installation | Nairobi Cabros",
    template: "%s | Nairobi Cabros",
  },
  description:
    "Cabro paving supply and installation in Nairobi. 60 mm and 80 mm blocks for driveways, compounds and parking areas. Call, WhatsApp or request a quote.",
  // The share card is app/opengraph-image.jpg, which every page inherits unless it names its own
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_GB",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#1f2326",
};

// Runs while <head> parses, so a saved dark theme is on <html> before anything paints.
// Light is the default; the navbar toggle writes the choice.
const themeScript = `(function(){try{var t=localStorage.getItem("theme");if(t==="dark"||t==="light")document.documentElement.dataset.theme=t}catch(e){}})()`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-GB"
      data-theme="light"
      suppressHydrationWarning
      className={`${schibsted.variable} ${instrument.variable} antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-60 focus:rounded-lg focus:bg-cream focus:px-4 focus:py-2 focus:font-semibold"
        >
          Skip to content
        </a>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
