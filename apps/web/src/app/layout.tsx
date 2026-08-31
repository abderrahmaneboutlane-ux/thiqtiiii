import { ToastProvider } from "@/components/Toast";
import ChatWidgetLazy from "@/components/ChatWidgetLazy";
import "./globals.css";
import "../styles/tokens.css";
import "../styles/design-system.css";
import "../styles/effects.css";
import "../styles/pro-upgrade.css";
import "../styles/pro-extras.css";
import "../styles/pro-premium.css";
import "../styles/mobile-perf.css";

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  viewportFit: "cover",
  themeColor: "#6d5dfc",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body className="min-h-screen text-ink antialiased">
        <ToastProvider>
          <main className="relative z-10">{children}</main>
          <ChatWidgetLazy />
        </ToastProvider>
      </body>
    </html>
  );
}
