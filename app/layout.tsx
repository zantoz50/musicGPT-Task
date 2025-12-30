import { SideNav } from "./components/sidebar/SideNav";
import "./globals.css";
import { ProfileButton } from "./profile/ProfileButton";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-black text-white">
        <SideNav />
        {/* Top Bar */}
        <div className="fixed right-6 top-4 z-50">
          <ProfileButton />
        </div>

        <main className="ml-64 min-h-screen">{children}</main>
      </body>
    </html>
  );
}
