import type { Metadata } from "next";
import "./archive-site.css";

const title = "Remembering Dr. Richard Gordon | Digital Archive";
const description = "A memorial and evolving scholarly archive preserving the scientific work, collaborations, and intellectual legacy of Dr. Richard \"Dick\" Gordon.";

export const metadata: Metadata = {
  metadataBase: new URL("https://hussainather.github.io/richard-gordon-archive/"),
  title,
  description,
  openGraph: { title, description, type: "website" },
  twitter: { card: "summary", title, description },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
