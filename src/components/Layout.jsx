
import Navbar from "./Navbar";
import Footer from "./Footer";
import PlatformHighlights from "./PlatformHighlights";

export default function Layout({ children }) {
  return (
    <div className="flex min-h-screen w-full flex-col overflow-x-clip">

      {/* Navbar */}
      <header className="fixed top-0 left-0 right-0 z-50 w-full">
        <Navbar />
      </header>

      {/* Page Content */}
      <main className="w-full flex-1 pt-20">
        {children}
      </main>

      {/* Platform Highlights - Footer ke upar */}
      <PlatformHighlights />

      {/* Footer */}
      <Footer />

    </div>
  );
}
