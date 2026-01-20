import bgimg from "../assets/bannerbg.jpg";
import { useState } from "react";
import { MdPlayArrow, MdInfoOutline } from "react-icons/md";

/**
 * Netflix-style Hero/Featured Banner Component
 * Features: Large background image, featured content info, action buttons
 * Responsive design with gradient overlay
 */
const Hero = () => {
  const [email, setEmail] = useState("");

  const handleGetStarted = (e) => {
    e.preventDefault();
    if (email) {
      alert(`Thank you for your interest! Signup email: ${email}`);
      setEmail("");
    }
  };

  return (
    <div className="relative w-full h-screen flex items-center justify-center overflow-hidden mt-16">
      {/* Background Image with Gradient Overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center z-0"
        style={{
          backgroundImage: `url(${bgimg})`,
          filter: "brightness(0.4)",
        }}
      ></div>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent z-1"></div>

      {/* Content Container */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 md:px-8 text-white text-center md:text-left">
        <div className="space-y-6">
          {/* Main Title */}
          <div>
            <h1 className="text-5xl md:text-7xl font-bold mb-4 leading-tight">
              Unlimited films, TV shows and more
            </h1>
            <p className="text-lg md:text-2xl font-light text-gray-300 mb-4">
              Watch anywhere. Cancel anytime.
            </p>
          </div>

          {/* Subtitle */}
          <p className="text-base md:text-lg text-gray-400 max-w-2xl">
            Ready to watch? Enter your email to create or restart your membership.
          </p>

          {/* Email Subscription Form */}
          <form onSubmit={handleGetStarted} className="flex flex-col md:flex-row gap-4 max-w-2xl">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email address"
              required
              className="flex-1 px-4 py-3 md:py-4 bg-gray-900 bg-opacity-70 text-white border border-gray-700 rounded focus:outline-none focus:border-red-600 focus:bg-opacity-100 transition-all"
            />
            <button
              type="submit"
              className="netflix-btn px-8 py-3 md:py-4 flex items-center justify-center gap-2 font-bold text-lg whitespace-nowrap"
            >
              <MdPlayArrow size={24} /> Get Started
            </button>
          </form>

          {/* Additional Info */}
          <div className="pt-4 flex flex-col md:flex-row gap-4 text-sm text-gray-300">
            <div className="flex items-center gap-2">
              <span className="text-green-500 font-bold">✓</span> No contracts, cancel anytime
            </div>
            <div className="flex items-center gap-2">
              <span className="text-green-500 font-bold">✓</span> Watch on multiple devices
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10 hidden md:block">
        <div className="animate-bounce text-white text-opacity-50 text-center">
          <p className="text-sm">Scroll to explore</p>
          <p className="text-2xl">↓</p>
        </div>
      </div>
    </div>
  );
};

export default Hero;

