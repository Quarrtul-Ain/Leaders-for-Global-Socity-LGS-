import { useEffect } from "react";
import { DataProvider } from "@/store/DataContext";
import { HashRouter, Navigate, Route, Routes, useLocation } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ClickSpark from "@/components/ClickSpark";
import Home from "@/pages/Home";
import About from "@/pages/About";
import Programs from "@/pages/Programs";
import Fellowship from "@/pages/Fellowship";
import Join from "@/pages/Join";
import Community from "@/pages/Community";
import Impact from "@/pages/Impact";
import Contact from "@/pages/Contact";
import Blog from "@/pages/Blog";
import AdminApp from "@/admin/AdminApp";
import { useData } from "@/store/DataContext";

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView();
    } else {
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    }
  }, [pathname, hash]);
  return null;
}

function AppLayout() {
  const { pathname } = useLocation();
  const { error, clearError } = useData();
  const showPublicChrome = !pathname.startsWith("/admin");
  const routes = (
    <Routes>
      <Route path="/admin/*" element={<AdminApp />} />
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/programs" element={<Programs />} />
      <Route path="/fellowship" element={<Fellowship />} />
      <Route path="/opportunities" element={<Navigate to="/" replace />} />
      <Route path="/join" element={<Join />} />
      <Route path="/community" element={<Community />} />
      <Route path="/events" element={<Navigate to="/programs#events" replace />} />
      <Route path="/blog/:eventId" element={<Blog />} />
      <Route path="/impact" element={<Impact />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="*" element={<Home />} />
    </Routes>
  );

  return (
    <>
      <ScrollToTop />
      <div className="flex min-h-screen flex-col">
        {error && showPublicChrome && (
          <div role="alert" className="flex items-center justify-between gap-4 bg-red-50 px-4 py-2 text-sm text-red-800">
            <span>{error}</span>
            <button type="button" onClick={clearError} className="font-semibold hover:underline">Dismiss</button>
          </div>
        )}
        {showPublicChrome && <Navbar />}
        <main className="flex-1">
          {showPublicChrome ? (
            <ClickSpark
              sparkColor="#fff"
              shape="line"
              sparkCount={8}
              sparkSize={14}
              sparkRadius={30}
              duration={500}
            >
              {routes}
            </ClickSpark>
          ) : (
            routes
          )}
        </main>
        {showPublicChrome && <Footer />}
      </div>
    </>
  );
}

export default function App() {
  return (
    <DataProvider>
      <HashRouter>
        <AppLayout />
      </HashRouter>
    </DataProvider>
  );
}
