import React from "react";
import {useParams, Link, useNavigate} from "react-router-dom";
import movies from "../data/movies";

const Watch = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const movie = movies.find((m) => m.id === id);

  if (!movie) {
    return (
      <div className="min-h-screen flex items-center justify-center text-white">
        <div className="text-center">
          <h2 className="text-2xl mb-4">Movie not found</h2>
          <button className="px-4 py-2 bg-red-600 rounded" onClick={() => navigate(-1)}>Go back</button>
        </div>
      </div>
    );
  }

  const related = movies.filter((m) => m.genre === movie.genre && m.id !== movie.id).slice(0,6);

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="relative w-full h-[60vh] bg-black">
        <video
          className="w-full h-full object-cover"
          controls
          src={movie.video}
          poster={movie.thumbnail}
        />
        <div className="absolute top-4 left-4">
          <Link to="/" className="bg-black/40 px-3 py-2 rounded">Back</Link>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row gap-6">
          <img src={movie.thumbnail} alt={movie.title} className="w-40 h-56 object-cover rounded" />

          <div className="flex-1">
            <h1 className="text-3xl font-bold">{movie.title} <span className="text-sm ml-2">({movie.year})</span></h1>
            <p className="text-sm text-gray-300 mt-2">{movie.tags.join(" • ")}</p>
            <p className="mt-4 text-gray-200">{movie.description}</p>

            <div className="mt-6 flex gap-3">
              <button className="bg-white text-black px-4 py-2 rounded font-semibold">Play</button>
              <button className="bg-gray-700 px-4 py-2 rounded">Add to list</button>
              <button className="bg-gray-700 px-4 py-2 rounded">More like this</button>
            </div>
          </div>
        </div>

        <hr className="my-8 border-gray-700" />

        <h2 className="text-xl font-semibold mb-4">Related</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
          {related.map((r) => (
            <div key={r.id} className="cursor-pointer" onClick={() => navigate(`/watch/${r.id}`)}>
              <img src={r.thumbnail} alt={r.title} className="w-full h-36 object-cover rounded" />
              <p className="text-sm mt-2">{r.title}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Watch;
