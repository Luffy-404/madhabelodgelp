import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MADHAB LODGE | Comfortable Stay in Boko, Assam",
  description:
    "MADHAB LODGE offers affordable rooms, quality food, huge parking, and peaceful stays near Boko Post Office and Parbati Pahar Siv Mandir.",
  keywords: [
    "Madhab Lodge",
    "Boko lodge",
    "hotel in Boko",
    "Kamrup Assam hotel",
    "rooms near Boko Post Office",
  ],
  openGraph: {
    title: "MADHAB LODGE",
    description:
      "Comfortable and affordable accommodation near Boko Post Office, Assam.",
    type: "website",
    locale: "en_IN",
  },
  icons: {
    icon: "/madhab-lodge-logo.jpeg",
    apple: "/madhab-lodge-logo.jpeg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const themeScript = `
    try {
      var storedTheme = localStorage.getItem("madhab-lodge-theme");
      var prefersLight = window.matchMedia("(prefers-color-scheme: light)").matches;
      var theme = storedTheme === "light" || storedTheme === "dark" ? storedTheme : prefersLight ? "light" : "dark";
      document.documentElement.dataset.theme = theme;
    } catch (error) {
      document.documentElement.dataset.theme = "dark";
    }
  `;

  return (
    <html lang="en" data-theme="dark">
      <body>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        {children}
      </body>
    </html>
  );
}
