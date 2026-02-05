import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-black text-gray-300">

      <div className="flex justify-between items-center px-6 md:px-12 py-6">

        {/* LEFT: SIGNATURE */}
        <div className="flex items-center">
          <span className="signature text-5xl text-white select-none">
            Sagar
          </span>
        </div>

        {/* DESKTOP NAV LINKS */}
        <div className="hidden md:flex space-x-10 text-lg">
          <a href="#hero" className="hover:text-blue-400">Home</a>
          <a href="#about" className="hover:text-blue-400">About</a>
          <a href="#education" className="hover:text-blue-400">Education</a>
          <a href="#experience" className="hover:text-blue-400">Experience</a>
          <a href="#contact" className="hover:text-blue-400">Contact</a>
        </div>

        {/* MOBILE HAMBURGER */}
        <button
          className="md:hidden text-3xl text-white"
          onClick={() => setOpen(!open)}
        >
          ☰
        </button>

      </div>

      {/* MOBILE MENU */}
      {open && (
        <div className="md:hidden flex flex-col items-center space-y-6 py-6 bg-black text-lg">
          <a href="#hero" onClick={() => setOpen(false)}>Home</a>
          <a href="#about" onClick={() => setOpen(false)}>About</a>
          <a href="#education" onClick={() => setOpen(false)}>Education</a>
          <a href="#experience" onClick={() => setOpen(false)}>Experience</a>
          <a href="#contact" onClick={() => setOpen(false)}>Contact</a>
        </div>
      )}

    </nav>
  );
}
