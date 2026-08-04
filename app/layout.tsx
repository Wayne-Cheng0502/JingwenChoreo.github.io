import type { Metadata } from "next";
import { headers } from "next/headers";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const headerList = await headers();
  const host = headerList.get("host") ?? "jingwenchoreo.com";
  const protocol = headerList.get("x-forwarded-proto") ?? "https";
  const metadataBase = new URL(`${protocol}://${host}`);

  return {
    metadataBase,
    title: "JINGWEN — Contemporary Choreographer",
    description:
      "Jingwen is a contemporary choreographer and movement director creating visceral work across stage, film, installation and fashion.",
    keywords: [
      "Jingwen",
      "choreographer",
      "舞蹈编导",
      "movement director",
      "contemporary dance",
    ],
    openGraph: {
      title: "JINGWEN — Contemporary Choreographer",
      description: "身体，是最诚实的文本。Choreography, movement and presence.",
      url: metadataBase,
      siteName: "JINGWEN",
      locale: "zh_CN",
      type: "website",
      images: [
        {
          url: "/og.png",
          width: 1536,
          height: 903,
          alt: "Jingwen — Contemporary Choreographer",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: "JINGWEN — Contemporary Choreographer",
      description: "Choreography, movement and presence.",
      images: ["/og.png"],
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
