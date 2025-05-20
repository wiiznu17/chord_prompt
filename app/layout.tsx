import './globals.css';
import { Metadata } from 'next';
import ClientBody from './ClientBody';
// import { SessionProvider } from 'next-auth/react';
// import { ClerkProvider } from '@clerk/nextjs'
// import { usePathname } from 'next/navigation';

export const metadata: Metadata = {
  title: 'My Chord',
  description: 'Be a better live musician',
}

const Layout = ({
  children,
  // login,
  quicktopic
}: {
  children: React.ReactNode
  // login: React.ReactNode
  quicktopic: React.ReactNode
}) => {

  // const pathname = usePathname();

  // // Define the routes where login and quicktopic should be displayed
  // const showLoginAndQuickTopic = pathname === '/specific-page';

  return (
      <html lang="en" suppressHydrationWarning>
        <body className="bg-gray-100 text-gray-800">
          <ClientBody quicktopic={quicktopic}>

            {/* <div className="mb-12 text-center">
              <h1 className="text-4xl font-kanit font-medium mb-2">P</h1>
              <p className="text-zinc-500 font-kanit">
                Borhuu
              </p>
            </div>
            {showLoginAndQuickTopic && (
              <div className="flex">
                <div className="w-1/2 p-4">
                  {login}
                </div>
                <div className="w-1/2 p-4">
                  {quicktopic}
                </div>
              </div>
            )} */}
            {children}
          </ClientBody>
        </body>
      </html>
  );
};

export default Layout;