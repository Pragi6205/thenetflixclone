import React, { useRef } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import ContentCard from "./ContentCard";

/**
 * ContentRow Component
 * Reusable Netflix-style horizontal scrolling row for content
 * Features: Auto-scroll arrows, responsive design, smooth scrolling
 */
const ContentRow = ({ title, items, onCardClick }) => {
  const rowRef = useRef(null);

  const scroll = (direction) => {
    if (rowRef.current) {
      const scrollAmount = 400;
      rowRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="w-full py-8 px-4 md:px-8 group">
      {/* Row Title */}
      <h2 className="text-xl md:text-2xl font-bold text-white mb-4">
        {title}
      </h2>

      {/* Scrollable Container */}
      <div className="relative">
        {/* Left Arrow */}
        <button
          onClick={() => scroll("left")}
          className="absolute left-0 top-1/2 -translate-y-1/2 z-10 hidden group-hover:flex bg-black bg-opacity-50 hover:bg-opacity-80 rounded-full p-2 text-white transition-all duration-300 h-10 w-10 items-center justify-center"
        >
          <FaChevronLeft size={20} />
        </button>

        {/* Content Scroll Container */}
        <div
          ref={rowRef}
          className="flex gap-4 overflow-x-scroll hide-scrollbar scroll-smooth"
        >
          {items && items.length > 0 ? (
            items.map((item) => (
              <div
                key={item.id}
                className="h-40 md:h-56 lg:h-64 flex-shrink-0 w-32 md:w-40 lg:w-48"
              >
                <ContentCard
                  id={item.id}
                  title={item.title || item.name || "Untitled"}
                  thumbnail={item.thumbnail || item.url}
                  onClick={() => onCardClick && onCardClick(item)}
                  rating={item.rating}
                  badge={item.badge}
                />
              </div>
            ))
          ) : (
            <div className="text-gray-400 text-center py-8 w-full">
              No content available
            </div>
          )}
        </div>

        {/* Right Arrow */}
        <button
          onClick={() => scroll("right")}
          className="absolute right-0 top-1/2 -translate-y-1/2 z-10 hidden group-hover:flex bg-black bg-opacity-50 hover:bg-opacity-80 rounded-full p-2 text-white transition-all duration-300 h-10 w-10 items-center justify-center"
        >
          <FaChevronRight size={20} />
        </button>
      </div>
    </div>
  );
};

export default ContentRow;
