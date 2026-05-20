import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Toaster } from "@/components/ui/sonner";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { getPortfolioData } from "@/lib/data/portfolio";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  if (!isSupabaseConfigured()) {
    return {
      title: "Portfolio",
      description: "Dynamic CV and portfolio powered by Supabase.",
    };
  }

  try {
    const { profile } = await getPortfolioData();
    return {
      title: `${profile.name} | ${profile.title}`,
      description: profile.bio,
      openGraph: {
        title: profile.name,
        description: profile.bio,
        type: "website",
      },
    };
  } catch {
    return {
      title: "Portfolio",
      description: "Dynamic CV and portfolio powered by Supabase.",
    };
  }
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans">
        <ThemeProvider>
          {children}
          <Toaster richColors position="bottom-right" />
        </ThemeProvider>
      </body>
    </html>
  );
}
