import '../styles/globals.css';
import { AuthProvider } from '../lib/AuthContext';
import { AppProvider } from '../lib/AppContext';

export const metadata = {
  title: 'SchoolSync — School Management',
  description: 'Modern school management application',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>
        <AuthProvider>
          <AppProvider>
            {children}
          </AppProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
