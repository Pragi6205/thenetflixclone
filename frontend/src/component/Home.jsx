import Footer from "./Footer";
import Hero from "./Hero";
import Questions from "./Questions";
import Reasons from "./Reasons";
import Subscription from "./Subscription";
import Trends from "./Trends";
import ContentRow from "./ContentRow";
import { Link } from "react-router-dom";
import movies from "../data/movies";
import trend1 from "../assets/trend1.webp";
import trend2 from "../assets/trend2.webp";
import trend3 from "../assets/trend3.webp";
import trend4 from "../assets/trend4.webp";

/**
 * Home Component
 * Main landing page with Netflix-style layout
 * Features: Hero section, content rows, featured content, FAQ, etc.
 */
const Home = () => {
  // Featured content for quick access
  const featured = [
    { id: "mulan", title: "Mulan", thumbnail: "/src/assets/mulan.jpg" },
    { id: "trend4", title: "Night Chase", thumbnail: trend4 },
    { id: "trend2", title: "Ocean Escape", thumbnail: trend2 },
  ];

  // Top movies data
  const topMovies = movies.slice(0, 8).map((movie) => ({
    ...movie,
    thumbnail: movie.thumbnail,
  }));

  // Recommended movies
  const recommendedMovies = [
    { id: "mulan", title: "Mulan", thumbnail: "/src/assets/mulan.jpg" },
    { id: "trend1", title: "Trending Movie 1", thumbnail: trend1 },
    { id: "trend2", title: "Ocean Escape", thumbnail: trend2 },
    { id: "trend3", title: "Retro Vibes", thumbnail: trend3 },
    { id: "trend4", title: "Night Chase", thumbnail: trend4 },
    { id: "trend1", title: "Another Hit", thumbnail: trend1 },
  ];

  const handleCardClick = (movie) => {
    console.log("Watching:", movie);
  };

  return (
    <div className="w-full bg-black text-white">
      {/* Hero Section */}
      <Hero />

      {/* Featured Content Section */}
      <section className="bg-black py-8 px-4 md:px-8 -mt-24 relative z-10">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl font-bold mb-6">Featured Content</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {featured.map((movie) => (
              <Link
                key={movie.id}
                to={`/watch/${movie.id}`}
                className="group relative overflow-hidden rounded-lg h-32 md:h-40 cursor-pointer"
              >
                <img
                  src={movie.thumbnail}
                  alt={movie.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 transition-all duration-300 flex items-center justify-center">
                  <button className="netflix-btn opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                    ▶ Watch Now
                  </button>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Trending Section */}
      <Trends />

      {/* Top Movies Section */}
      <section className="bg-black">
        <ContentRow
          title="🌟 Top Picks For You"
          items={topMovies}
          onCardClick={handleCardClick}
        />
      </section>

      {/* Recommended Section */}
      <section className="bg-black">
        <ContentRow
          title="💎 Recommended For You"
          items={recommendedMovies}
          onCardClick={handleCardClick}
        />
      </section>

      {/* Reasons Section */}
      <Reasons />

      {/* Questions Section */}
      <Questions />

      {/* Subscription CTA */}
      <Subscription />

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Home;
