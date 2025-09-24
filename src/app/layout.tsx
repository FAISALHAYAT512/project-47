import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "Hurricane Katrina Awareness",
  description: "Learn about Hurricane Katrina, its causes, effects, and lessons",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header style={{ background: "#1E90FF", padding: "15px", color: "white" }}>
          <nav style={{ display: "flex", justifyContent: "center", gap: "20px" }}>
            <Link href="/">Home</Link>
            <Link href="/causes-effects">Causes & Effects</Link>
            <Link href="/lessons">Lessons</Link>
          </nav>
        </header>
        <main>{children}</main>
        <footer style={{ background: "#104E8B", color: "white", padding: "15px", textAlign: "center" }}>
          🌪️ Hurricane Katrina Awareness © {new Date().getFullYear()}
        </footer>
      </body>
    </html>
  );
}
