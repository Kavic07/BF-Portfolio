import { useEffect, useState, useCallback } from "react";
import { Menu, X } from "lucide-react";

const MENU_ITEMS = [
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "Service", id: "service" },
  { label: "Portfolio", id: "portfolio" },
  { label: "Experience", id: "experience" },
  { label: "Contact", id: "contact" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  /* ---------------- Scroll background effect ---------------- */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* ---------------- Lock body scroll (mobile menu) ---------------- */
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "auto";
    return () => (document.body.style.overflow = "auto");
  }, [open]);

  /* ---------------- Active section observer ---------------- */
  useEffect(() => {
    const sections = document.querySelectorAll("section");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.6 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  /* ---------------- Helpers ---------------- */
  const scrollToSection = useCallback((id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  }, []);

  const linkTextClass = (id) =>
    activeSection === id
      ? scrolled
        ? "text-red-600 font-semibold"
        : "text-black font-semibold"
      : scrolled
        ? "text-[#083463] hover:text-red-600"
        : "text-white hover:text-gray-900";

  const underlineClass = (id) =>
    activeSection === id
      ? scrolled
        ? "bg-red-600 w-full"
        : "bg-black w-full"
      : scrolled
        ? "bg-red-600 w-0 group-hover:w-full"
        : "bg-black w-0 group-hover:w-full";

  return (
    <>
      {/* ---------------- Navbar ---------------- */}
      <nav
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300
          ${scrolled ? "bg-white shadow-md" : "bg-transparent"}`}
      >
        <div className="max-w-7xl mx-auto px-10 md:px-6 py-4 flex justify-between items-center">
          <h1
            className={`text-3xl font-bold transition-colors duration-300
              ${scrolled ? "text-red-600" : "text-white"}`}
          >
            BLESSING
          </h1>

          {/* ---------------- Desktop Menu ---------------- */}
          <ul
            className={`hidden md:flex space-x-6 font-medium transition-colors duration-300
              ${scrolled ? "text-[#083463]" : "text-gray-900"}`}
          >
            {MENU_ITEMS.map(({ label, id }) => (
              <li
                key={id}
                onClick={() => scrollToSection(id)}
                className="relative cursor-pointer group"
              >
                <span
                  className={`transition-colors duration-300 ${linkTextClass(id)}`}
                >
                  {label}
                </span>

                <span
                  className={`absolute left-0 -bottom-1 h-0.5 transition-all duration-300 ease-out
                    ${underlineClass(id)}`}
                />
              </li>
            ))}
          </ul>

          {/* ---------------- Mobile Toggle ---------------- */}
          <button
            className={`md:hidden transition-colors duration-300
              ${scrolled ? "text-[#083463]" : "text-red-600"}`}
            onClick={() => setOpen(true)}
          >
            <Menu size={28} />
          </button>
        </div>
      </nav>

      {/* ---------------- Mobile Overlay Menu ---------------- */}
      <div
        className={`md:hidden fixed inset-0 z-50 mx-10 my-5 rounded-2xl
          backdrop-blur-4xl backdrop-saturate-150 bg-[#083463]
          transition-all duration-300
          ${open ? "opacity-100 visible" : "opacity-0 invisible"}`}
      >
        {/* Header */}
        <div className="flex justify-between items-center px-6 py-6">
          <h1 className="text-2xl font-bold text-red-600">BLESSING</h1>

          <button
            onClick={() => setOpen(false)}
            className="bg-red-600 text-white p-2 rounded-full"
          >
            <X size={20} />
          </button>
        </div>

        {/* Menu Items */}
        <ul className="flex flex-col items-center justify-center space-y-6 mt-16 text-lg font-medium">
          {MENU_ITEMS.map(({ label, id }) => (
            <li
              key={id}
              onClick={() => {
                scrollToSection(id);
                setOpen(false);
              }}
              className={`cursor-pointer transition-all duration-200
                ${
                  activeSection === id
                    ? "text-red-500 font-semibold"
                    : "text-gray-300 hover:text-red-600"
                }`}
            >
              {label}
            </li>
          ))}
        </ul>
      </div>
    </>
  );
};

export default Navbar;
