import { useEffect, useState } from "react";
import api from "../../services/api";
import StarWarsAnalytics from "../Cards/StarWarsAnalytics";
import bgdb from "../../img/bg_db.jpg"

function Dashboard() {
  const [user, setUser] = useState(null);
  const [weather, setWeather] = useState({});
  const [now, setNow] = useState(new Date());
  const [people, setPeople] = useState([]);
  useEffect(() => {
    api.get("/auth/me")
      .then(res => setUser(res.data))
      .catch(() => {
        localStorage.clear();
        window.location.href = "/login";
      });
  }, []);
  useEffect(() => {
    const fetchWeather = () => {
      api.get("/weather/logs?limit=1")
        .then(res => setWeather(res.data[0] || {}))
        .catch(console.error);
    };

    fetchWeather();
    const interval = setInterval(fetchWeather, 10000);
    return () => clearInterval(interval);
  }, []);
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);
  useEffect(() => {
    fetch("https://swapi.dev/api/people/?page=1")
      .then(res => res.json())
      .then(data => setPeople(data.results.slice(0, 6)))
      .catch(console.error);
  }, []);

  const logout = () => {
    localStorage.clear();
    window.location.href = "/login";
  };

  if (!user) return <p>Carregando...</p>;

  return (
    <div className="fixed inset-0
    min-h-[100svh] min-w-full
    bg-cover bg-center bg-no-repeat p-[10px]
    text-white"
  style={{
    backgroundImage: `url(${bgdb})`,
  }}>
      <div className="bg-black/40 backdrop-blur rounded-xl p-4 space-y-3">


        <div className="flex justify-between items-center">
          <div className="flex gap-6 text-sm">
            <span>{user.name || user.email}</span>
            <span>{now.toLocaleDateString("pt-BR")}</span>
            <span>{now.toLocaleTimeString("pt-BR")}</span>
          </div>

          <button
            onClick={logout}
            className="bg-red-600 px-4 py-2 rounded hover:bg-red-700"
          >
            Logout
          </button>
        </div>


        <div className="flex justify-between items-center text-lg font-semibold">
          <span>Temperatura {weather.temperature ?? "--"} °C</span>
          <span>Umidade {weather.humidity ?? "--"} %</span>
          <span>Velocidade do Vento {weather.windSpeed ?? "--"} km/h</span>
        </div>
      </div>


      <h1 className="text-5xl font-extrabold text-center tracking-wide">
        Star Wars Dashboard
      </h1>
      <StarWarsAnalytics />
    </div>
  );
}

export default Dashboard;
