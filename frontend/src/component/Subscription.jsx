import React, { useState } from "react";
import { MdPlayArrow } from "react-icons/md";

/**
 * Subscription Component
 * Netflix-style subscription CTA section
 * Prompts users to enter email and get started
 */
function Subscription() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      setTimeout(() => {
        setEmail("");
        setSubmitted(false);
      }, 2000);
    }
  };

  return (
    <div className="w-full bg-black py-16 px-4 md:px-8">
      <div className="max-w-2xl mx-auto">
        <div className="bg-gradient-to-b from-gray-900 to-black p-8 md:p-12 rounded-xl border border-gray-800 text-center">
          {/* Title */}
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to watch?
          </h2>

          {/* Subtitle */}
          <p className="text-gray-400 text-lg mb-8">
            Enter your email to create or restart your membership.
          </p>

          {/* Form */}
          <form onSubmit={handleSubmit} className="flex flex-col md:flex-row gap-3">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email address"
              required
              className="flex-1 px-4 py-3 bg-gray-900 bg-opacity-70 text-white border border-gray-700 rounded focus:outline-none focus:border-red-600 focus:bg-opacity-100 transition-all"
            />
            <button
              type="submit"
              className="netflix-btn px-6 md:px-8 py-3 flex items-center justify-center gap-2 font-bold whitespace-nowrap"
            >
              <MdPlayArrow size={20} /> Get Started
            </button>
          </form>

          {/* Success Message */}
          {submitted && (
            <p className="text-green-500 text-sm mt-4 fade-in">
              ✓ Thank you! Check your email to complete signup.
            </p>
          )}

          {/* Trust Badge */}
          <p className="text-gray-500 text-xs mt-6 leading-relaxed">
            This page is protected by Google reCAPTCHA to ensure you're not a bot.
            <br />
            <a href="#" className="text-red-600 hover:underline">
              Learn more
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Subscription;
