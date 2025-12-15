import { useEffect, useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  BarChart,
  Bar,
  ResponsiveContainer,
} from "recharts";

const movieImages = import.meta.glob(
  "../../img/Movies/*.{png,jpg,jpeg,webp}",
  { eager: true }
);

function getMovieBackground(title) {
  const fileName = title.replace(/[:]/g, "")
  for (const path in movieImages) {
    if (path.includes(fileName)) {
      return movieImages[path].default;
    }
  }
  return null;
}
function StatCard({ label, value }) {
  return (
    <div className="bg-black/40 backdrop-blur rounded-xl p-4 text-center">
      <p className="text-sm text-gray-400">{label}</p>
      <p className="text-2xl font-bold">{value}</p>
    </div>
  );
}
function MovieCard({ movie }) {
  const bgImage = getMovieBackground(movie.title);

  return (
    <div
      className="
        relative rounded-xl p-5 space-y-0 shadow-lg
        bg-cover bg-center bg-no-repeat
        min-h-[220px]
        text-white
      "
      style={{
        backgroundImage: bgImage ? `url(${bgImage})` : undefined,
      }}
    >
      <div className="absolute inset-0 bg-black/60 rounded-xl" />

      <div className="relative z-10">
        <h3 className="text-lg font-bold">{movie.title}</h3>

        <p className="text-sm">
          Lançamento:{" "}
          {new Date(movie.release_date).toLocaleDateString("pt-BR")}
        </p>
        <p className="text-sm">Diretor: {movie.director}</p>
        <p className="text-sm">Produtor: {movie.producer}</p>
        <p className="text-sm font-semibold text-yellow-400">
          Personagens: {movie.characters.length}
        </p>
      </div>
    </div>
  );
}

export default function StarWarsAnalytics() {
  const [movies, setMovies] = useState([]);
  useEffect(() => {
    fetch("https://swapi.dev/api/films")
      .then(res => res.json())
      .then(data => {
        const ordered = data.results.sort(
          (a, b) => new Date(a.release_date) - new Date(b.release_date)
        );
        setMovies(ordered);
      })
      .catch(console.error);
  }, []);
  const chartData = movies.map(movie => ({
    filme: movie.title,
    personagens: movie.characters.length,
    ano: new Date(movie.release_date).getFullYear(),
  }));

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <StatCard label="Total de Filmes" value={movies.length} />
        <StatCard
          label="Total de Personagens"
          value={movies.reduce((acc, m) => acc + m.characters.length, 0)}
        />
        <StatCard
          label="Filme mais recente"
          value={
            movies.length
              ? movies[movies.length - 1].title
              : "-"
          }
        />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

        <div className="bg-black/40 backdrop-blur rounded-xl p-6 h-80">
          <h2 className="mb-4 font-semibold">
            Personagens por Filme
          </h2>

          <ResponsiveContainer width="100%" height="90%">
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="filme" />
              <YAxis />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="personagens"
                stroke="#f97316"
                strokeWidth={3}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-black/40 backdrop-blur rounded-xl p-6 h-80">
          <h2 className="mb-4 font-semibold">
            Comparação de Personagens por Filme
          </h2>

          <ResponsiveContainer width="100%" height="90%">
            <BarChart data={chartData}>
              <XAxis dataKey="filme" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="personagens" fill="#38bdf8" />
            </BarChart>
          </ResponsiveContainer>
        </div>

      </div>
      <div className="space-y-4" >
        <h2 className="text-2xl font-bold">
          Filmes Star Wars
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 overflow-y-auto h-[200px]">
          {movies.map((movie, index) => (
            <MovieCard key={index} movie={movie} />
          ))}
        </div>
      </div>
    </div>
  );
}
