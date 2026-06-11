import "./globals.css";
import ReduxProvider from "@/providers/ReduxProviders";
import { Toaster } from "react-hot-toast";

function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <ReduxProvider>
          {children}
          <Toaster position="top-right" toastOptions={{ duration: 2000 }} />
        </ReduxProvider>
      </body>
    </html>
  );
};

export default RootLayout;