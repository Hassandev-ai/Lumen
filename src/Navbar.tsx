import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useTheme } from "./ThemeContext.tsx";
export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [visible, setVisible] = useState(true);
  const [lastScroll, setLastScroll] = useState(0);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      const current = window.scrollY;
      if (current < 10) {
        setVisible(true);
      } else if (current > lastScroll) {
        setVisible(false);
        setOpen(false);
      } else {
        setVisible(true);
      }
      setLastScroll(current);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScroll]);

  const scrollTo = (id: string) => {
    setOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-transform duration-300 ${
        visible ? "translate-y-0" : "-translate-y-full"
      } ${
        theme === "dark"
          ? "bg-gray-900/90 backdrop-blur-xl border-b border-gray-700"
          : "bg-white/80 backdrop-blur-xl border-b border-purple-100"
      }`}
    >
      <div className="w-full px-6 py-4 flex items-center justify-between">

        {/* LEFT — Logo */}
        <Link
          to="/"
          className="text-xl font-black tracking-tight bg-gradient-to-r from-purple-600 via-pink-500 to-orange-400 bg-clip-text text-transparent hover:opacity-80 transition-opacity"
        >
          lumen✦
        </Link>

        {/* CENTER — Desktop links */}
        <div className={`hidden md:flex gap-8 text-sm font-medium ${theme === "dark" ? "text-gray-200" : "text-purple-900"}`}>
          <button onClick={() => scrollTo("features")} className="hover:text-pink-500 transition-colors">Features</button>
          <button onClick={() => scrollTo("about")} className="hover:text-pink-500 transition-colors">About</button>
          <button onClick={() => scrollTo("testimonials")} className="hover:text-pink-500 transition-colors">Loved by</button>
        </div>

        {/* RIGHT */}
        <div className="flex items-center gap-3">

          {/* Try free button */}
          <button className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-1.5 rounded-full text-sm font-medium hover:opacity-90 transition-opacity">
            Try free
          </button>

          {/* 🌙 Dark/Light toggle */}
          <button
            onClick={toggleTheme}
            className={`text-xl w-9 h-9 flex items-center justify-center rounded-full transition-all ${
              theme === "dark"
                ? "bg-gray-700 text-yellow-300 hover:bg-gray-600"
                : "bg-purple-100 text-purple-700 hover:bg-purple-200"
            }`}
            title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
          >
            {theme === "dark" ? "☀️" : "🌙"}
          </button>

          {/* Burger */}
          <button
            className={`text-xl font-bold w-8 h-8 flex items-center justify-center ${theme === "dark" ? "text-white" : "text-purple-900"}`}
            onClick={() => setOpen(!open)}
          >
            {open ? "✕" : "☰"}
          </button>

          {/* Dropdown */}
          {open && (
            <div className={`absolute right-4 top-16 w-52 rounded-2xl shadow-xl p-4 flex flex-col gap-3 border ${
              theme === "dark"
                ? "bg-gray-800 text-gray-100 border-gray-700"
                : "bg-white/90 text-purple-900 border-purple-100"
            }`}>
              <Link to="/" onClick={() => setOpen(false)} className="hover:text-pink-500 transition-colors">🏠 Home</Link>
              <button onClick={() => scrollTo("features")} className="text-left hover:text-pink-500 transition-colors">✨ Features</button>
              <button onClick={() => scrollTo("about")} className="text-left hover:text-pink-500 transition-colors">📖 About</button>
              <button onClick={() => scrollTo("testimonials")} className="text-left hover:text-pink-500 transition-colors">❤️ Loved by</button>
              <Link to="/search-devs" onClick={() => setOpen(false)} className="hover:text-pink-500 transition-colors">🔍 Search Devs</Link>
            </div>
          )}
        </div>

      </div>
    </nav>
  );
}