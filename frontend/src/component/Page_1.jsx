import Mulan from "../assets/mulan.jpg";
import { MdPlayArrow, MdInfoOutline } from "react-icons/md";
import { useParams, useNavigate } from "react-router-dom";
import movies from "../data/movies";
import { useState } from "react";

/**
 * Watch/Video Player Page
 * Netflix-style video detail page with player and info
 * Features: Video player, title, description, cast, rating
 */
const Page_1 = () => {
  const { movieId } = useParams();
  const navigate = useNavigate();
  const [isPlaying, setIsPlaying] = useState(false);

  // Find the movie from the movies data (fallback to Mulan if not found)
  const movie = movies.find((m) => m.id === movieId) || {
    id: "mulan",
    title: "Mulan",
    year: 2020,
    genre: "Action",
    tags: ["Action", "Adventure", "War"],
    description: "A young woman disguises herself as a man to take her father's place in the army.",
    video: "https://www.w3schools.com/html/mov_bbb.mp4",
    thumbnail: Mulan,
  };

  return (
    <div className="w-full min-h-screen bg-black text-white">
      {/* Video Player Container */}
      <div className="relative w-full h-screen bg-black overflow-hidden group">
        {/* Background Image/Video Placeholder */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url(${movie.thumbnail || Mulan})`,
            opacity: isPlaying ? 0.2 : 1,
          }}
        ></div>

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/60 to-black"></div>

        {/* Play Button Overlay */}
        {!isPlaying && (
          <div className="absolute inset-0 flex items-center justify-center z-10">
            <button
              onClick={() => setIsPlaying(true)}
              className="netflix-btn px-12 py-4 flex items-center gap-3 text-2xl font-bold transform hover:scale-110 transition-transform duration-300 shadow-2xl"
            >
              <MdPlayArrow size={32} /> Play
            </button>
          </div>
        )}

        {/* Video Player (if playing) */}
        {isPlaying && (
          <video
            src={movie.video}
            autoPlay
            controls
            className="absolute inset-0 w-full h-full object-contain"
          />
        )}

        {/* Close Button */}
        <button
          onClick={() => navigate("/")}
          className="absolute top-8 left-8 z-20 bg-black bg-opacity-50 hover:bg-opacity-80 text-white rounded-full p-3 transition-all duration-300"
        >
          ← Back
        </button>

        {/* Info Section at Bottom */}
        <div className="absolute bottom-0 left-0 right-0 z-10 bg-gradient-to-t from-black via-black/80 to-transparent p-8">
          <div className="max-w-4xl">
            {/* Title & Year */}
            <h1 className="text-5xl font-bold mb-2">{movie.title}</h1>
            <p className="text-gray-400 text-lg mb-4">
              {movie.year} • {movie.genre}
            </p>

            {/* Description */}
            <p className="text-gray-300 text-base mb-6 max-w-2xl leading-relaxed">
              {movie.description}
            </p>

            {/* Tags/Genre */}
            <div className="flex gap-2 mb-6 flex-wrap">
              {movie.tags &&
                movie.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-gray-800 text-gray-200 text-sm rounded hover:bg-gray-700 transition-colors"
                  >
                    {tag}
                  </span>
                ))}
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4">
              <button
                onClick={() => setIsPlaying(true)}
                className="netflix-btn px-8 py-2 flex items-center gap-2 font-bold"
              >
                <MdPlayArrow size={20} /> Play
              </button>
              <button className="netflix-btn-secondary px-8 py-2 flex items-center gap-2 font-bold">
                <MdInfoOutline size={20} /> More Info
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Additional Info Section */}
      <div className="bg-black px-8 py-12">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Rating */}
            <div>
              <h3 className="text-gray-400 text-sm font-semibold uppercase mb-2">Rating</h3>
              <p className="text-white text-xl">⭐ 8.5/10</p>
            </div>

            {/* Release Year */}
            <div>
              <h3 className="text-gray-400 text-sm font-semibold uppercase mb-2">Year Released</h3>
              <p className="text-white text-xl">{movie.year}</p>
            </div>

            {/* Duration */}
            <div>
              <h3 className="text-gray-400 text-sm font-semibold uppercase mb-2">Duration</h3>
              <p className="text-white text-xl">2h 8m</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Page_1;
