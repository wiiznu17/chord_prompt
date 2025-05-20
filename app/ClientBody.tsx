"use client";

import { useEffect } from "react";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { ThemeProvider } from "@/components/theme-provider";
import { usePathname } from 'next/navigation';
// import LoginPage from "./@login/page";
import { SessionProvider } from 'next-auth/react';

export default function ClientBody({
  children,
  // login,
  quicktopic,
}: {
  children: React.ReactNode;
  // login: React.ReactNode;
  quicktopic: React.ReactNode;
}) {
  // Remove any extension-added classes during hydration
  useEffect(() => {
    // This runs only on the client after hydration
    document.body.className = "antialiased bg-busk-background text-busk-text";
  }, []);


  const pathname = usePathname();
  // Define the routes where login and quicktopic should be displayed
  const showLoginAndQuickTopic = pathname === '/';

  return (
    <div className="flex flex-col min-h-screen">
      <SessionProvider>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          <Header />
          {showLoginAndQuickTopic && (
            <div>
              <div className="mb-12 text-center">
                <h1 className="text-4xl font-kanit font-medium mb-2">P</h1>
                <p className="text-zinc-500 font-kanit">
                  Borhuu
                </p>
              </div>
              <div className="flex justify-center items-center">
                {/* <div className="w-1/2 p-4">
                {login}
              </div> */}
                <div className="w-1/2 p-4">
                  {quicktopic}
                </div>
              </div>
            </div>
          )}
          <main className="flex-1">{children}</main>
          <Footer />
        </ThemeProvider>
      </SessionProvider>
    </div>
  );
}
