import { useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="w-full fixed top-0 z-50 bg-white border-b shadow-sm">
      <div className="container mx-auto flex items-center justify-between px-6 py-4">
        {/* Logo */}
        <a
          href="/"
          className="text-2xl font-bold tracking-wide text-gray-900"
        >
          CHIC<span className="text-black">CUIR</span>
        </a>

        {/* Desktop Menu */}
        <nav className="hidden md:flex items-center space-x-6">
          <a
            href="#"
            className="px-4 py-2 rounded-md font-medium bg-black text-white hover:bg-gray-800 transition"
          >
            Shop
          </a>
          {/* Tu peux remplacer "Shop" par "Get Started" si tu préfères */}
        </nav>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-2xl focus:outline-none"
        >
          {isOpen ? <FiX /> : <FiMenu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <nav className="md:hidden bg-white border-t flex flex-col px-6 py-4 space-y-4">
          <a
            href="#"
            className="block px-4 py-2 rounded-md font-medium bg-black text-white hover:bg-gray-800 transition text-center"
          >
            Shop
          </a>
        </nav>
      )}
    </header>
  );
}
