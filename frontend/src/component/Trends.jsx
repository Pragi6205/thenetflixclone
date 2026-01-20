import trend1 from "../assets/trend1.webp";
import trend2 from "../assets/trend2.webp";
import trend3 from "../assets/trend3.webp";
import trend4 from "../assets/trend4.webp";
import ContentRow from "./ContentRow";

/**
 * Trends Component
 * Displays trending movies/shows using the reusable ContentRow component
 * Integrated with Netflix-style UI
 */
function Trends() {
  const movies = [
    { id: 1, title: "Trending #1", url: trend1, thumbnail: trend1 },
    { id: 2, title: "Trending #2", url: trend2, thumbnail: trend2 },
    { id: 3, title: "Trending #3", url: trend3, thumbnail: trend3 },
    { id: 4, title: "Trending #4", url: trend4, thumbnail: trend4 },
    { id: 5, title: "Trending #5", url: trend1, thumbnail: trend1 },
    { id: 6, title: "Trending #6", url: trend2, thumbnail: trend2 },
    { id: 7, title: "Trending #7", url: trend3, thumbnail: trend3 },
    { id: 8, title: "Trending #8", url: trend4, thumbnail: trend4 },
    { id: 9, title: "Trending #9", url: trend1, thumbnail: trend1 },
    { id: 10, title: "Trending #10", url: trend2, thumbnail: trend2 },
  ];

  const handleCardClick = (movie) => {
    console.log("Clicked on movie:", movie);
    // Handle navigation or modal opening here
  };

  return (
    <div className="w-full bg-black py-4">
      <ContentRow
        title="🔥 Trending Now"
        items={movies}
        onCardClick={handleCardClick}
      />
    </div>
  );
}

export default Trends;

