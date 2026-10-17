import React from 'react';
import { getWeatherService } from '@/lib/services/weatherService';
import {
  CloudSun,
  Sun,
  CloudRain,
  Wind,
  Droplets,
  Compass,
  Sunrise,
  Sunset,
  ShieldAlert,
  Sparkles,
  Thermometer,
  Gauge,
  Activity,
} from 'lucide-react';

export const revalidate = 0;

export default async function WeatherPage() {
  const weatherService = getWeatherService();
  const current = await weatherService.getCurrentWeather(36.6777, -121.6555);
  const forecast = await weatherService.getForecast(36.6777, -121.6555);

  return (
    <div className="space-y-6 sm:space-y-8 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-white/8">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-md bg-blue-500/10 border border-blue-500/30 text-blue-400 text-xs font-mono font-semibold">
              AGRO-METEOROLOGY
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mt-1">
            Agricultural Weather & Atmospheric Station
          </h1>
          <p className="text-sm text-slate-400 mt-0.5">
            Microclimate station telemetry, 7-day precipitation modeling, and field spraying conditions
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <span className="px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono font-bold">
            SPRAY CONDITION: {current.sprayCondition}
          </span>
        </div>
      </div>

      {/* Current Agro-Weather Hero Card */}
      <div className="p-6 rounded-2xl bg-gradient-to-br from-[#111827] via-[#0f172a] to-[#0b101b] border border-white/10 shadow-2xl relative overflow-hidden">
        {/* Subtle background sun glow */}
        <div className="absolute -top-16 -right-16 w-64 h-64 rounded-full bg-amber-500/5 blur-3xl pointer-events-none" />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 relative z-10">
          {/* Left Hero Temperature */}
          <div className="flex items-center gap-5 lg:border-r border-white/8 lg:pr-6">
            <div className="w-20 h-20 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 shadow-lg shadow-amber-500/10 shrink-0">
              <Sun className="w-10 h-10 animate-spin-slow" />
            </div>
            <div>
              <div className="text-4xl sm:text-5xl font-extrabold text-white font-mono tracking-tight">
                {current.temperature}°C
              </div>
              <p className="text-sm text-slate-300 font-semibold mt-0.5">{current.condition}</p>
              <p className="text-xs text-slate-400 font-mono">Feels like {current.feelsLike}°C</p>
            </div>
          </div>

          {/* Center Atmospheric Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-3 rounded-xl bg-slate-900/60 border border-white/6">
              <span className="text-[10px] text-slate-400 uppercase font-mono block">Humidity</span>
              <span className="font-mono font-bold text-cyan-400 text-sm mt-0.5 block">
                {current.humidity}%
              </span>
            </div>
            <div className="p-3 rounded-xl bg-slate-900/60 border border-white/6">
              <span className="text-[10px] text-slate-400 uppercase font-mono block">Rain Chance</span>
              <span className="font-mono font-bold text-blue-400 text-sm mt-0.5 block">
                {current.rainProbability}%
              </span>
            </div>
            <div className="p-3 rounded-xl bg-slate-900/60 border border-white/6">
              <span className="text-[10px] text-slate-400 uppercase font-mono block">Wind Velocity</span>
              <span className="font-mono font-bold text-white text-sm mt-0.5 block">
                {current.windSpeed} km/h
              </span>
            </div>
            <div className="p-3 rounded-xl bg-slate-900/60 border border-white/6">
              <span className="text-[10px] text-slate-400 uppercase font-mono block">Solar Flux</span>
              <span className="font-mono font-bold text-amber-400 text-sm mt-0.5 block">
                {current.solarRadiation} W/m²
              </span>
            </div>
          </div>

          {/* Right Agronomic Spraying & Solar Advice */}
          <div className="p-4 rounded-xl bg-slate-900/80 border border-emerald-500/20 flex flex-col justify-between text-xs">
            <div>
              <span className="text-emerald-400 font-bold uppercase font-mono text-[10px] block">
                Agronomic Field Advice
              </span>
              <p className="text-slate-300 mt-1 leading-relaxed">{current.sprayAdvice}</p>
            </div>
            <div className="flex items-center justify-between pt-2 mt-2 border-t border-white/6 text-slate-400 font-mono text-[11px]">
              <div className="flex items-center gap-1">
                <Sunrise className="w-3.5 h-3.5 text-amber-400" />
                <span>{current.sunrise}</span>
              </div>
              <div className="flex items-center gap-1">
                <Sunset className="w-3.5 h-3.5 text-amber-500" />
                <span>{current.sunset}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 7-Day Precision Agricultural Forecast Cards */}
      <div className="p-6 rounded-2xl bg-[#111827]/80 backdrop-blur-md border border-white/8 space-y-4">
        <h3 className="text-base font-bold text-white tracking-wide flex items-center gap-2">
          <CloudSun className="w-5 h-5 text-emerald-400" />
          <span>7-Day Synoptic Weather & Precipitation Outlook</span>
        </h3>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
          {forecast.map((day) => (
            <div
              key={day.date}
              className={`p-3.5 rounded-xl border text-center flex flex-col justify-between transition-all ${
                day.rainProbability >= 60
                  ? 'bg-blue-500/10 border-blue-500/30'
                  : 'bg-slate-900/60 border-white/6 hover:border-white/15'
              }`}
            >
              <div>
                <span className="text-xs font-bold text-white block font-sans">{day.dayName}</span>
                <span className="text-[10px] text-slate-400 font-mono block mb-2">{day.date.slice(5)}</span>

                <div className="my-2 flex justify-center text-amber-400">
                  {day.rainProbability >= 60 ? (
                    <CloudRain className="w-6 h-6 text-cyan-400" />
                  ) : (
                    <Sun className="w-6 h-6 text-amber-400" />
                  )}
                </div>

                <div className="font-mono font-bold text-sm text-white">
                  {day.tempMax}° / <span className="text-slate-400 text-xs font-normal">{day.tempMin}°</span>
                </div>
              </div>

              <div className="mt-3 pt-2 border-t border-white/6 space-y-1 text-[11px] font-mono">
                <div className="flex items-center justify-center gap-1 text-cyan-400 font-semibold">
                  <Droplets className="w-3 h-3" />
                  <span>{day.rainProbability}%</span>
                </div>
                {day.rainfallMm > 0 && (
                  <span className="text-[10px] text-slate-300 block">{day.rainfallMm} mm</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
