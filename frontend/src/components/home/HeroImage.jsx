
import { useEffect, useState } from "react";
import HeroFarmer from "../../assets/images/hero-farmer.png";
import {
  SunDim,
  Sprout,
  Building2,
  TrendingUp,
  CloudSun,
  Droplets,
  Wind,
  Cloud,
  CloudRain,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { getCurrentWeather } from "../../services/weatherServices";

function getWeatherIcon(code) {
  if (code === 0 || code === 1) return SunDim;
  if (code === 2 || code === 3 || code === 45 || code === 48) return Cloud;
  if (code >= 51 && code <= 82) return CloudRain;
  if (code >= 95) return CloudRain;
  return CloudSun;
}

function HeroImage() {
  const { user, isAuthenticated } = useAuth();

  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [weatherError, setWeatherError] = useState("");

  const showWeather = isAuthenticated && user?.role === "farmer";

  useEffect(() => {
    if (!showWeather) {
      setWeather(null);
      setWeatherError("");
      return;
    }

    let isMounted = true;

    const fetchWeather = async () => {
      try {
        setLoading(true);
        setWeatherError("");

        const response = await getCurrentWeather();

        if (isMounted) {
          setWeather(response.data);
        }
      } catch (error) {
        if (isMounted) {
          setWeather(null);
          setWeatherError(
            error.response?.data?.message || "Weather unavailable"
          );
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchWeather();

    return () => {
      isMounted = false;
    };
  }, [showWeather, user?.village, user?.district, user?.state]);

  const WeatherIcon = weather
    ? getWeatherIcon(weather.weatherCode)
    : CloudSun;

  return (
    <div className="relative flex items-center justify-center w-full max-w-xl mx-auto py-8">

      {/* BACKGROUND GLOW */}
      <div className="absolute w-[380px] h-[380px] sm:w-[500px] sm:h-[500px] bg-emerald-400/20 rounded-full blur-[100px] -z-10 pointer-events-none" />

      <div className="absolute w-[200px] h-[200px] bg-amber-300/20 rounded-full blur-[80px] top-10 right-10 -z-10 pointer-events-none" />

      {/* MAIN HERO IMAGE */}
      <div className="relative z-10 w-full overflow-hidden rounded-3xl shadow-2xl shadow-emerald-950/15 border border-slate-100 group bg-slate-100">
        <img
          src={HeroFarmer}
          alt="Indian Farmer using KrishiMitra"
          className="w-full h-auto object-cover object-center transform transition-transform duration-700 ease-out group-hover:scale-105"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
      </div>

      {/* FLOATING WEATHER WIDGETS */}
      {showWeather && (
        <div className="absolute -top-14 right-0 z-20 flex flex-col items-end gap-2">

          {/* FIELD WEATHER BANNER */}
          <div className="bg-emerald-800 text-white rounded-xl px-4 py-2 shadow-lg flex items-center gap-2">
            <CloudSun size={17} />

            <span className="text-xs font-semibold whitespace-nowrap">
              Field Weather
            </span>
          </div>

          {/* LIVE WEATHER CARD */}
          <div className="bg-white/95 backdrop-blur-md rounded-2xl p-3 sm:p-4 shadow-lg shadow-slate-900/10 border border-slate-100 w-[205px] sm:w-[235px]">

            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-1.5">
                <span className="text-xs font-bold text-slate-800">
                  Live Weather
                </span>

                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
              </div>

              <WeatherIcon size={20} className="text-amber-500" />
            </div>

            {loading ? (
              <p className="text-sm text-slate-500 animate-pulse">
                Loading weather...
              </p>
            ) : weather ? (
              <>
                <p className="text-2xl font-bold text-slate-900">
                  {Math.round(weather.temperature)}°C
                </p>

                <p className="text-xs font-semibold text-emerald-700 mt-0.5">
                  {weather.condition}
                </p>

                <p className="text-[11px] text-slate-500 mt-1 truncate">
                  {weather.location.village}, {weather.location.district}
                </p>

                <div className="border-t border-slate-100 mt-3 pt-2 flex justify-between gap-2">

                  <div className="flex items-center gap-1">
                    <Droplets size={13} className="text-blue-500" />

                    <span className="text-[11px] text-slate-600">
                      {weather.humidity}%
                    </span>
                  </div>

                  <div className="flex items-center gap-1">
                    <Wind size={13} className="text-emerald-600" />

                    <span className="text-[11px] text-slate-600">
                      {weather.windSpeed} km/h
                    </span>
                  </div>

                </div>
              </>
            ) : (
              <p className="text-xs text-slate-500">
                {weatherError || "Weather unavailable"}
              </p>
            )}

            <p className="text-[9px] text-slate-400 mt-2">
              Weather by Open-Meteo
            </p>
          </div>

        </div>
      )}

      {/* FLOATING CARD: GOVERNMENT SCHEME */}
      <div className="absolute top-1/2 -left-4 sm:-left-8 -translate-y-1/2 z-20 bg-white/90 backdrop-blur-md rounded-2xl p-3.5 sm:p-4 shadow-lg shadow-slate-900/10 border border-slate-100 flex items-center gap-3">

        <div className="p-2.5 rounded-xl bg-emerald-100 text-emerald-700 shrink-0">
          <Building2 size={22} />
        </div>

        <div>
          <span className="text-xs font-semibold text-emerald-700 uppercase tracking-wider">
            PM Kisan
          </span>

          <p className="text-sm font-bold text-slate-900">
            ₹2,000 Credited
          </p>
        </div>

      </div>

      {/* FLOATING CARD: CROP HEALTH */}
      <div className="absolute -bottom-4 right-2 sm:right-4 z-20 bg-white/90 backdrop-blur-md rounded-2xl p-3.5 sm:p-4 shadow-lg shadow-slate-900/10 border border-slate-100 flex items-center gap-3.5">

        <div className="p-2.5 rounded-xl bg-emerald-700 text-white shrink-0 shadow-md shadow-emerald-700/30">
          <Sprout size={22} />
        </div>

        <div className="space-y-0.5">
          <div className="flex items-center gap-2">

            <span className="text-xs font-bold text-slate-900">
              Wheat Crop
            </span>

            <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-700 bg-emerald-100 px-1.5 py-0.5 rounded-md">
              <TrendingUp size={10} /> +12%
            </span>

          </div>

          <p className="text-xs text-slate-500 font-medium">
            Optimal Health Score
          </p>
        </div>

      </div>

    </div>
  );
}

export default HeroImage;
