'use client';

import { useState, useEffect } from 'react';
import axios from 'axios';

export default function ClientWeatherWidget() {
  const [weather, setWeather] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [city, setCity] = useState('Arequipa');

  // Coordenadas precisas de los departamentos
  const peruvianDepartments = {
    'Arequipa': { lat: -16.4090, lon: -71.5375 },
    'Cusco': { lat: -13.5226, lon: -71.9673 },
    'Piura': { lat: -5.1945, lon: -80.6328 },
    'Trujillo': { lat: -8.1160, lon: -79.0300 },
    'Iquitos': { lat: -3.7491, lon: -73.2538 },
    'Tacna': { lat: -18.0146, lon: -70.2536 },
    'Puno': { lat: -15.8402, lon: -70.0219 }
  };

  useEffect(() => {
    const fetchWeather = async () => {
      setLoading(true);
      const coords = peruvianDepartments[city as keyof typeof peruvianDepartments];
      try {
        const response = await axios.get(
          `https://api.open-meteo.com/v1/forecast?latitude=${coords.lat}&longitude=${coords.lon}&current_weather=true`
        );
        setWeather(response.data);
      } catch (error) {
        console.error("Error obteniendo el clima", error);
      }
      setLoading(false);
    };
    fetchWeather();
  }, [city]);

  return (
    <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 border border-white/20 shadow-2xl relative overflow-hidden flex flex-col justify-between">
      {/* Brillo decorativo de fondo */}
      <div className="absolute -top-20 -right-20 w-64 h-64 bg-blue-500/20 rounded-full blur-3xl pointer-events-none"></div>

      <div>
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 bg-blue-400 rounded-full animate-pulse shadow-[0_0_10px_rgba(96,165,250,0.8)]"></div>
            <h2 className="text-xl font-medium text-blue-100 uppercase tracking-widest">Regiones (CSR)</h2>
          </div>
        </div>

        <select
          value={city}
          onChange={(e) => setCity(e.target.value)}
          className="w-full bg-slate-900/50 text-white border border-white/10 rounded-xl p-4 mb-8 appearance-none focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all font-medium text-lg cursor-pointer"
        >
          {Object.keys(peruvianDepartments).map(c => (
            <option className="bg-slate-900 text-white" key={c} value={c}>{c}</option>
          ))}
        </select>

        {loading ? (
          <div className="flex flex-col items-center justify-center py-10">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-400 mb-4"></div>
            <p className="text-slate-400 text-sm animate-pulse">Consultando satélites...</p>
          </div>
        ) : (
          <div className="transform transition-all">
            <div className="text-7xl font-extrabold text-white mb-2 tracking-tighter drop-shadow-md">
              {weather?.current_weather.temperature}°
            </div>
            <p className="text-blue-200 text-lg font-medium flex items-center gap-2">
              <svg className="w-5 h-5 opacity-70" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
              Viento: {weather?.current_weather.windspeed} km/h
            </p>
          </div>
        )}
      </div>

      <div className="mt-8 pt-4 border-t border-white/10">
        <p className="text-xs text-slate-400 flex items-center gap-2">
          <span className="text-blue-400">🔄</span> Dinámico • Interactividad total
        </p>
      </div>
    </div>
  );
}