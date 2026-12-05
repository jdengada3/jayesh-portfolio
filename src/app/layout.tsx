import type { Metadata } from "next";
import { Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Jayesh Dengada | Senior AI Engineer & GenAI Architect",
  description:
    "Interactive 3D Portfolio of Jayesh Dengada — Senior AI Engineer & GenAI Architect specializing in Azure OpenAI, RAG, Agentic AI, .NET 8, and Cloud-Native Enterprise Systems.",
  keywords: [
    "Jayesh Dengada",
    "GenAI Architect",
    "Senior AI Engineer",
    "RAG",
    "Agentic AI",
    "Azure OpenAI",
    "Semantic Kernel",
    "AutoGen",
    ".NET 8",
    "Azure AI Search",
  ],
  openGraph: {
    title: "Jayesh Dengada | Senior AI Engineer & GenAI Architect",
    description:
      "Transforming Generative AI concepts into secure, scalable, production-ready enterprise solutions.",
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
      className={`${spaceGrotesk.variable} ${jetbrainsMono.variable} dark h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#04070d] text-slate-100 selection:bg-cyan-400/30 selection:text-cyan-100">
        {children}
      </body>
    </html>
  );
}
