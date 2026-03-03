import { NavbarPage } from "@/components/common/navbar";
import { ThemeProviders } from "@/utils/providers/ThemeProvider";
import { Footer } from "@/components/common/footer";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div>
      {/* APP SHELL */}
      <div className="relative h-screen">
        {/* FIXED NAVBAR */}
        <NavbarPage />

        {/* MAIN CONTENT AREA */}
        <main className="pt-16 pb-20 h-full">{children}</main>

        {/* FIXED FOOTER */}
        <Footer />
      </div>
    </div>
  );
}
