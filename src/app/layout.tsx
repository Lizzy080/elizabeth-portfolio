import type { Metadata } from "next";
import { Albert_Sans, Allura } from "next/font/google";
import "./globals.css";

const albert = Albert_Sans({
  variable: "--font-albert",
  subsets: ["latin"],
});

// Script face, used only for the big "Elizabeth" signature in the footer.
const script = Allura({
  variable: "--font-script",
  subsets: ["latin"],
  weight: "400",
});

const siteTitle = "Elizabeth Adeshina, Product Designer (Fintech & AI), Lagos, Nigeria";
const siteDescription =
  "Product designer who spots problems nobody asked her to solve, researches them, and designs the product.";

export const metadata: Metadata = {
  metadataBase: new URL("https://elizabeth-portfolio-nu.vercel.app"),
  title: siteTitle,
  description: siteDescription,
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    url: "/",
    siteName: "Elizabeth Adeshina",
    type: "website",
    images: [{ url: "/media/elizabeth.jpg", alt: "Elizabeth Adeshina" }],
  },
  twitter: {
    card: "summary",
    title: siteTitle,
    description: siteDescription,
    creator: "@lizzieadeshina",
    images: ["/media/elizabeth.jpg"],
  },
};

// Runs before paint so the saved theme never flashes the wrong colours.
const themeScript = `try{if(localStorage.getItem('theme')==='dark')document.documentElement.classList.add('dark')}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${albert.variable} ${script.variable} h-full`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
