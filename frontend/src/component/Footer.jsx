import React from "react";
import { FiFacebook, FiInstagram, FiTwitter, FiYoutube } from "react-icons/fi";

/**
 * Footer Component
 * Netflix-style footer with links, social media, and language selector
 */
function Footer() {
  const footerLinks = [
    { title: "Company", links: ["About Us", "Jobs", "Press", "Blog"] },
    { title: "Help & Support", links: ["FAQ", "Help Center", "Account", "Contact Us"] },
    { title: "Streaming Services", links: ["Plans", "Devices", "Download"] },
    { title: "Legal", links: ["Terms of Use", "Privacy", "Cookie Settings", "Compliance"] },
  ];

  const socialLinks = [
    { icon: <FiFacebook size={20} />, label: "Facebook" },
    { icon: <FiInstagram size={20} />, label: "Instagram" },
    { icon: <FiTwitter size={20} />, label: "Twitter" },
    { icon: <FiYoutube size={20} />, label: "YouTube" },
  ];

  return (
    <footer className="w-full bg-black border-t border-gray-800 py-16 px-4 md:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Social Links */}
        <div className="flex gap-6 mb-8">
          {socialLinks.map((social, index) => (
            <a
              key={index}
              href="#"
              className="text-gray-400 hover:text-red-600 transition-colors"
              aria-label={social.label}
            >
              {social.icon}
            </a>
          ))}
        </div>

        {/* Footer Links Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {footerLinks.map((section, index) => (
            <div key={index}>
              <h4 className="text-white font-semibold text-sm mb-4">
                {section.title}
              </h4>
              <ul className="space-y-2">
                {section.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <a
                      href="#"
                      className="text-gray-400 text-sm hover:text-white transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Language Selector */}
        <div className="mb-8">
          <select className="bg-gray-900 text-white border border-gray-700 py-2 px-3 rounded text-sm focus:outline-none focus:border-red-600 transition-colors">
            <option value="english">🌐 English</option>
            <option value="hindi">🇮🇳 हिन्दी</option>
            <option value="spanish">🇪🇸 Español</option>
            <option value="french">🇫🇷 Français</option>
          </select>
        </div>

        {/* Copyright Section */}
        <div className="border-t border-gray-800 pt-8">
          <p className="text-gray-500 text-xs text-center md:text-left mb-4">
            © 2024 NETFLIX Clone. This is a demonstration project.
          </p>
          <p className="text-gray-500 text-xs">
            Netflix and all related marks and logos are trademarks of Netflix Inc.
            This project is for educational purposes only and is not affiliated with
            Netflix Inc.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;

