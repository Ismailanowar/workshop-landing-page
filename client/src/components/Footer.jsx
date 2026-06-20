const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 py-10">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <h3 className="text-white text-2xl font-bold mb-3">Kidrove</h3>
            <p className="text-sm leading-7">
              Inspiring young minds through engaging workshops, camps, and
              future-ready learning experiences.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-3">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#workshop-details" className="hover:text-white transition">
                  Workshop Details
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-white transition">
                  FAQs
                </a>
              </li>
              <li>
                <a href="#registration" className="hover:text-white transition">
                  Register
                </a>
              </li>
            </ul>
          </div>

          {/* Contact / Note */}
          <div>
            <h4 className="text-white font-semibold mb-3">Workshop Info</h4>
            <ul className="space-y-2 text-sm">
              <li>Age Group: 8–14 Years</li>
              <li>Duration: 4 Weeks</li>
              <li>Mode: Online</li>
              <li>Start Date: 15 July 2026</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-6 text-sm text-center">
          © 2026 Kidrove. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;