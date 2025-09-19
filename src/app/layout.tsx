import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Simple Next.js Website",
  description: "A simple website with Next.js 15, Tailwind, and TypeScript",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900">
        <header className="bg-blue-600 text-white p-4">
          <nav className="container mx-auto flex justify-between">
            <h1 className="font-bold text-xl">My Website</h1>
            <ul className="flex gap-6">
              <li><a href="/" className="hover:underline">Home</a></li>
              <li><a href="/about" className="hover:underline">About</a></li>
              <li><a href="/contact" className="hover:underline">Contact</a></li>
            </ul>
          </nav>
        </header>
        <main className="container mx-auto p-6">{children}</main>
        <footer className="bg-blue-600 text-white text-center py-4 mt-6">
          <p>© 2025 My Website | All Rights Reserved</p>
        </footer>
      </body>
    </html>
  );
}
<nav className="container mx-auto flex justify-between">
  <h1 className="font-bold text-xl">My Website</h1>
  <ul className="flex gap-6">
    <li><a href="/" className="hover:underline">Home</a></li>
    <li><a href="/about" className="hover:underline">About</a></li>
    <li><a href="/products" className="hover:underline">Products</a></li>
    <li><a href="/contact" className="hover:underline">Contact</a></li>
  </ul>
</nav>
