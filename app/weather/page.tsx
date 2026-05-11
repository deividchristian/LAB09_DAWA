import axios from 'axios';
import ClientWeatherWidget from './ClientWeatherWidget';

interface WeatherData {
  current_weather: {
    temperature: number;
    windspeed: number;
    weathercode: number;
  };
}

async function getWeatherServer() {
  try {
    const response = await axios.get(
      'https://api.open-meteo.com/v1/forecast?latitude=-12.04&longitude=-77.03&current_weather=true'
    );
    return response.data as WeatherData;
  } catch (error) {
    console.error(error);
    return null;
  }
}

export default async function WeatherDashboard() {
  const serverWeather = await getWeatherServer();

  return (
    <div className="min-h-screen bg-[#050B14] bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-900 via-[#050B14] to-black text-white p-6 md:p-12 font-sans selection:bg-blue-500">
      <div className="max-w-6xl mx-auto">
        
        {/* Cabecera del Dashboard */}
        <header className="mb-12">
          <h1 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300 tracking-tight mb-3">
            Centro Meteorológico
          </h1>
          <p className="text-slate-400 font-medium">Monitoreo de condiciones atmosféricas en tiempo real</p>
        </header>

        {/* Tarjetas Principales */}
        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          
          {/* Tarjeta SSR (Lima) */}
          <div className="bg-white/5 backdrop-blur-xl rounded-3xl p-8 border border-white/10 shadow-2xl relative overflow-hidden flex flex-col justify-between">
            {/* Brillo decorativo */}
            <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"></div>
            
            <div>
              <div className="flex items-center gap-3 mb-10">
                <div className="w-3 h-3 bg-emerald-400 rounded-full shadow-[0_0_10px_rgba(52,211,153,0.8)]"></div>
                <h2 className="text-xl font-medium text-emerald-100 uppercase tracking-widest">Lima Capital (SSR)</h2>
              </div>
              
              <div className="text-7xl md:text-8xl font-extrabold text-white mb-4 tracking-tighter drop-shadow-md">
                {serverWeather?.current_weather.temperature}°
              </div>
              <p className="text-emerald-200 text-lg font-medium flex items-center gap-2">
                <svg className="w-5 h-5 opacity-70" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
                Viento: {serverWeather?.current_weather.windspeed} km/h
              </p>
            </div>

            <div className="mt-12 pt-4 border-t border-white/10">
              <p className="text-xs text-slate-400 flex items-center gap-2">
                <span className="text-emerald-400">✅</span> Renderizado en servidor • SEO Optimizado
              </p>
            </div>
          </div>

          {/* Tarjeta CSR (Departamentos) */}
          <ClientWeatherWidget />
        </div>

        {/* Tabla Analítica */}
        <div className="bg-slate-900/40 backdrop-blur-md rounded-3xl p-8 border border-white/10 shadow-xl">
          <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-3">
            <span className="text-blue-400">📊</span> Análisis de Arquitectura
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/10 text-slate-400 text-sm uppercase tracking-wider">
                  <th className="pb-4 font-semibold px-4">Métrica</th>
                  <th className="pb-4 font-semibold px-4 text-emerald-400">Server-Side (SSR)</th>
                  <th className="pb-4 font-semibold px-4 text-blue-400">Client-Side (CSR)</th>
                </tr>
              </thead>
              <tbody className="text-slate-300">
                <tr className="border-b border-white/5 hover:bg-white/5 transition-colors">
                  <td className="py-4 px-4 font-medium">Motor de Búsqueda (SEO)</td>
                  <td className="py-4 px-4"><span className="bg-emerald-500/20 text-emerald-300 px-2 py-1 rounded text-xs font-bold">EXCELENTE</span></td>
                  <td className="py-4 px-4"><span className="bg-red-500/20 text-red-300 px-2 py-1 rounded text-xs font-bold">LIMITADO</span></td>
                </tr>
                <tr className="border-b border-white/5 hover:bg-white/5 transition-colors">
                  <td className="py-4 px-4 font-medium">Velocidad de Pintado Inicial</td>
                  <td className="py-4 px-4">Inmediata</td>
                  <td className="py-4 px-4 text-slate-400">Requiere carga secundaria</td>
                </tr>
                <tr className="border-b border-white/5 hover:bg-white/5 transition-colors">
                  <td className="py-4 px-4 font-medium">Experiencia Interactiva</td>
                  <td className="py-4 px-4 text-slate-400">Navegación tradicional</td>
                  <td className="py-4 px-4"><span className="bg-blue-500/20 text-blue-300 px-2 py-1 rounded text-xs font-bold">FLUIDA / TIEMPO REAL</span></td>
                </tr>
                <tr className="hover:bg-white/5 transition-colors">
                  <td className="py-4 px-4 font-medium rounded-bl-xl">Carga en Servidor</td>
                  <td className="py-4 px-4">Alta (Procesa cada vista)</td>
                  <td className="py-4 px-4 rounded-br-xl">Baja (Delega al navegador)</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
}