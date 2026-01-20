import React, { useState } from "react";

/**
 * ContentCard Component
 * Reusable Netflix-style card for displaying movie/show thumbnails
 * Features: Hover animations, title overlay, watch button
 */
const ContentCard = ({ id, title, thumbnail, onClick, rating, badge }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="netflix-card relative group cursor-pointer flex-shrink-0 overflow-hidden rounded-lg"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={onClick}
    >
      {/* Thumbnail Image */}
      <img
        src={thumbnail}
        alt={title}
        className="w-full h-full object-cover rounded-lg"
      />

      {/* Dark Overlay on Hover */}
      {isHovered && (
        <div className="absolute inset-0 bg-black bg-opacity-40 rounded-lg fade-in"></div>
      )}

      {/* Badge (Optional - e.g., "NEW", "TOP 10") */}
      {badge && (
        <div className="absolute top-2 right-2 bg-red-600 px-2 py-1 rounded text-xs font-bold">
          {badge}
        </div>
      )}

      {/* Rating Badge */}
      {rating && (
        <div className="absolute top-2 left-2 bg-gray-900 bg-opacity-70 px-2 py-1 rounded text-xs font-semibold flex items-center gap-1">
          ⭐ {rating}
        </div>
      )}

      {/* Hover Info Section */}
      {isHovered && (
        <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black via-black/80 to-transparent fade-in">
          <h3 className="text-white font-bold text-sm mb-2 line-clamp-2">
            {title}
          </h3>
          <button className="w-full netflix-btn text-sm py-1 flex items-center justify-center gap-2">
            ▶ Play
          </button>
        </div>
      )}
    </div>
  );
};

export default ContentCard;
