import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
import { Toaster } from "@/components/ui/toaster";
import { ChefHat } from 'lucide-react';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'FridgeChef',
  description: 'Generate recipes based on ingredients you have!',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen flex flex-col`}>
        <header className="py-4 px-6 shadow-md bg-card">
          <div className="container mx-auto flex items-center gap-2">
            <ChefHat className="h-8 w-8 text-primary" />
            <h1 className="text-2xl font-bold text-primary">FridgeChef</h1>
          </div>
        </header>
        <main className="flex-grow container mx-auto p-4 md:p-6">
          {children}
        </main>
        <Toaster />
        <footer className="py-4 px-6 text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} FridgeChef. All rights reserved.
        </footer>
      </body>
    </html>
  );
}
