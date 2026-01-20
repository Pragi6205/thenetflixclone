import { LuMonitorPlay } from "react-icons/lu";
import { FaCloudDownloadAlt } from "react-icons/fa";
import { GiWatchtower } from "react-icons/gi";
import { RiStarSmileLine } from "react-icons/ri";

/**
 * Reasons Component
 * Netflix-style benefits/features showcase
 * Displays key reasons to subscribe with icons and descriptions
 */
function Reasons() {
  const reasons = [
    {
      title: "Enjoy on your TV",
      detail:
        "Watch on smart TVs, PlayStation, Xbox, Chromecast, Apple TV, Blu-ray players and more.",
      icon: <LuMonitorPlay size={48} />,
    },
    {
      title: "Download your series to watch offline",
      detail:
        "Save your favorite shows and movies and watch them offline whenever you want.",
      icon: <FaCloudDownloadAlt size={48} />,
    },
    {
      title: "Watch everywhere",
      detail:
        "Stream unlimited movies and TV shows on your phone, tablet, laptop, and TV.",
      icon: <GiWatchtower size={48} />,
    },
    {
      title: "Create profiles for children",
      detail:
        "Send children on adventures with their favorite characters in a space made just for them.",
      icon: <RiStarSmileLine size={48} />,
    },
  ];

  return (
    <div className="w-full bg-black py-16 px-4 md:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Section Title */}
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-12 text-center">
          More reasons to join
        </h2>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {reasons.map((reason, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-gray-900 to-black p-6 md:p-8 rounded-xl border border-gray-800 hover:border-red-600 transition-all duration-300 hover:shadow-lg hover:shadow-red-600/20"
            >
              {/* Icon */}
              <div className="text-red-600 mb-4 transform hover:scale-110 transition-transform duration-300">
                {reason.icon}
              </div>

              {/* Title */}
              <h3 className="text-xl md:text-2xl font-bold text-white mb-2">
                {reason.title}
              </h3>

              {/* Description */}
              <p className="text-gray-400 text-sm md:text-base leading-relaxed">
                {reason.detail}
              </p>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-12 text-center">
          <p className="text-gray-400 text-lg mb-4">
            Ready to watch? Enter your email to create or restart your membership.
          </p>
          <button className="netflix-btn px-8 py-3">
            Get Started
          </button>
        </div>
      </div>
    </div>
  );
}

export default Reasons;
