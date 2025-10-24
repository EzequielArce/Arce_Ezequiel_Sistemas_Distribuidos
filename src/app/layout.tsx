import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Link from "next/link";

  const linkStyle: React.CSSProperties = {
    color: 'white',
    textDecoration: 'none',
    fontSize: '1.5rem',
    fontWeight: 'bold',
  };

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Pokedex",
  description: "Actividad5",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        
        <nav
          style={{
            backgroundColor: "#E3350D",
            color: "white",
            padding: "12px 20px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
          >

          <Link
            href="/pokedex" style={linkStyle}>
            Pokedex
          </Link>
        </nav>
        
        <main style={{padding: "20px"}}>{children}</main>

                
        <footer
          style={{
            backgroundColor: "#E3350D",
            color: "white",
            textAlign: "center",
            padding: "15px 0",
            marginTop: "auto",
          }}
        >
          <p>© 2025 Porfavor no me demandes Nintendo</p>
        </footer>
      </body>
    </html>
  );
}
