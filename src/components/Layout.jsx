
import Navbar from "./Navbar";

export default function Layout({ children }) {
  return (
    <div className="min-h-screen w-full overflow-x-clip">
      <header className="fixed top-0 left-0 right-0 z-50 w-full">
        <Navbar />
      </header>

      <main className="w-full pt-20">
        {children}
      </main>
    </div>
  );
}
