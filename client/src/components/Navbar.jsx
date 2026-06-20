const Navbar = () => {
  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-gray-200">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-center justify-between py-4">
          {/* Logo */}
          <a href="#" className="text-2xl font-bold text-blue-700">
            Kidrove
          </a>

          {/* Nav Links */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-700">
            <a href="#workshop-details" className="hover:text-blue-600 transition">
              Workshop
            </a>
            <a href="#faq" className="hover:text-blue-600 transition">
              FAQ
            </a>
            <a href="#registration" className="hover:text-blue-600 transition">
              Register
            </a>
          </nav>

          {/* CTA */}
          <a
            href="#registration"
            className="bg-blue-600 text-white px-5 py-2.5 rounded-lg font-medium hover:bg-blue-700 transition"
          >
            Enroll Now
          </a>
        </div>
      </div>
    </header>
  );
};

export default Navbar;