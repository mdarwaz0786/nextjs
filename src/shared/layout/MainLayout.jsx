import Navbar from "./Navbar";
import Footer from "./Footer";

function MainLayout({ children }) {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1 max-w-7xl mx-auto w-full px-5 py-6">
        {children}
      </main>

      <Footer />
    </div>
  );
};

export default MainLayout;