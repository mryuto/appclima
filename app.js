(() => {
  "use strict";

  const CITIES = window.APP_CITIES;

  function buildApiUrl(cityName) {
    const { latitude, longitude } = CITIES[cityName];
    const params = new URLSearchParams({
      latitude: String(latitude),
      longitude: String(longitude),
      daily: "weather_code",
      hourly: "temperature_2m",
      timezone: "auto",
    });
    return `https://api.open-meteo.com/v1/forecast?${params}`;
  }

  // Complete WMO weather code dictionary (Open-Meteo standard)
  const WMO_CODES = {
    0: { label: "Cielo despejado", short: "Despejado", icon: "sun", theme: "clear" },
    1: { label: "Mayormente despejado", short: "Poco nuboso", icon: "partly", theme: "clear" },
    2: { label: "Parcialmente nublado", short: "Parcial nublado", icon: "partly", theme: "cloudy" },
    3: { label: "Nublado", short: "Nublado", icon: "cloud", theme: "cloudy" },
    45: { label: "Niebla", short: "Niebla", icon: "fog", theme: "fog" },
    48: { label: "Niebla con escarcha", short: "Niebla helada", icon: "fog", theme: "fog" },
    51: { label: "Llovizna ligera", short: "Llovizna leve", icon: "drizzle", theme: "rain" },
    53: { label: "Llovizna moderada", short: "Llovizna", icon: "drizzle", theme: "rain" },
    55: { label: "Llovizna densa", short: "Llovizna fuerte", icon: "rain", theme: "rain" },
    56: { label: "Llovizna helada ligera", short: "Llovizna helada", icon: "rain", theme: "rain" },
    57: { label: "Llovizna helada densa", short: "Llovizna helada", icon: "rain", theme: "rain" },
    61: { label: "Lluvia ligera", short: "Lluvia leve", icon: "rain", theme: "rain" },
    63: { label: "Lluvia moderada", short: "Lluvia", icon: "rain", theme: "rain" },
    65: { label: "Lluvia intensa", short: "Lluvia fuerte", icon: "rain", theme: "rain" },
    66: { label: "Lluvia helada ligera", short: "Lluvia helada", icon: "rain", theme: "rain" },
    67: { label: "Lluvia helada intensa", short: "Lluvia helada", icon: "rain", theme: "rain" },
    71: { label: "Nieve ligera", short: "Nieve leve", icon: "snow", theme: "snow" },
    73: { label: "Nieve moderada", short: "Nieve", icon: "snow", theme: "snow" },
    75: { label: "Nieve intensa", short: "Nieve fuerte", icon: "snow", theme: "snow" },
    77: { label: "Granizo fino / nieve granular", short: "Nieve granular", icon: "snow", theme: "snow" },
    80: { label: "Chubascos ligeros", short: "Chubascos leves", icon: "rain", theme: "rain" },
    81: { label: "Chubascos moderados", short: "Chubascos", icon: "rain", theme: "rain" },
    82: { label: "Chubascos violentos", short: "Chubasco fuerte", icon: "storm", theme: "storm" },
    85: { label: "Chubascos de nieve ligeros", short: "Nieve leve", icon: "snow", theme: "snow" },
    86: { label: "Chubascos de nieve intensos", short: "Nieve fuerte", icon: "snow", theme: "snow" },
    95: { label: "Tormenta eléctrica", short: "Tormenta", icon: "storm", theme: "storm", severe: true },
    96: { label: "Tormenta con granizo ligero", short: "Tormenta y granizo", icon: "stormHail", theme: "storm", severe: true },
    99: { label: "Tormenta con granizo fuerte", short: "Granizo fuerte", icon: "stormHail", theme: "storm", severe: true },
  };

  // Sample fallback data matching the exact Open-Meteo response structure
  const SAMPLE_DATA = {
    latitude: -25.272408,
    longitude: -57.600006,
    generationtime_ms: 0.1723766326904297,
    utc_offset_seconds: -10800,
    timezone: "America/Asuncion",
    timezone_abbreviation: "GMT-3",
    elevation: 105.0,
    hourly_units: { time: "iso8601", temperature_2m: "°C" },
    hourly: {
      time: [
        "2026-12-30T00:00","2026-12-30T01:00","2026-12-30T02:00","2026-12-30T03:00","2026-12-30T04:00","2026-12-30T05:00",
        "2026-12-30T06:00","2026-12-30T07:00","2026-12-30T08:00","2026-12-30T09:00","2026-12-30T10:00","2026-12-30T11:00",
        "2026-12-30T12:00","2026-12-30T13:00","2026-12-30T14:00","2026-12-30T15:00","2026-12-30T16:00","2026-12-30T17:00",
        "2026-12-30T18:00","2026-12-30T19:00","2026-12-30T20:00","2026-12-30T21:00","2026-12-30T22:00","2026-12-30T23:00",
        "2026-12-31T00:00","2026-12-31T01:00","2026-12-31T02:00","2026-12-31T03:00","2026-12-31T04:00","2026-12-31T05:00",
        "2026-12-31T06:00","2026-12-31T07:00","2026-12-31T08:00","2026-12-31T09:00","2026-12-31T10:00","2026-12-31T11:00",
        "2026-12-31T12:00","2026-12-31T13:00","2026-12-31T14:00","2026-12-31T15:00","2026-12-31T16:00","2026-12-31T17:00",
        "2026-12-31T18:00","2026-12-31T19:00","2026-12-31T20:00","2026-12-31T21:00","2026-12-31T22:00","2026-12-31T23:00",
        "2027-01-01T00:00","2027-01-01T01:00","2027-01-01T02:00","2027-01-01T03:00","2027-01-01T04:00","2027-01-01T05:00",
        "2027-01-01T06:00","2027-01-01T07:00","2027-01-01T08:00","2027-01-01T09:00","2027-01-01T10:00","2027-01-01T11:00",
        "2027-01-01T12:00","2027-01-01T13:00","2027-01-01T14:00","2027-01-01T15:00","2027-01-01T16:00","2027-01-01T17:00",
        "2027-01-01T18:00","2027-01-01T19:00","2027-01-01T20:00","2027-01-01T21:00","2027-01-01T22:00","2027-01-01T23:00",
        "2027-01-02T00:00","2027-01-02T01:00","2027-01-02T02:00","2027-01-02T03:00","2027-01-02T04:00","2027-01-02T05:00",
        "2027-01-02T06:00","2027-01-02T07:00","2027-01-02T08:00","2027-01-02T09:00","2027-01-02T10:00","2027-01-02T11:00",
        "2027-01-02T12:00","2027-01-02T13:00","2027-01-02T14:00","2027-01-02T15:00","2027-01-02T16:00","2027-01-02T17:00",
        "2027-01-02T18:00","2027-01-02T19:00","2027-01-02T20:00","2027-01-02T21:00","2027-01-02T22:00","2027-01-02T23:00",
        "2027-01-03T00:00","2027-01-03T01:00","2027-01-03T02:00","2027-01-03T03:00","2027-01-03T04:00","2027-01-03T05:00",
        "2027-01-03T06:00","2027-01-03T07:00","2027-01-03T08:00","2027-01-03T09:00","2027-01-03T10:00","2027-01-03T11:00",
        "2027-01-03T12:00","2027-01-03T13:00","2027-01-03T14:00","2027-01-03T15:00","2027-01-03T16:00","2027-01-03T17:00",
        "2027-01-03T18:00","2027-01-03T19:00","2027-01-03T20:00","2027-01-03T21:00","2027-01-03T22:00","2027-01-03T23:00",
        "2027-01-04T00:00","2027-01-04T01:00","2027-01-04T02:00","2027-01-04T03:00","2027-01-04T04:00","2027-01-04T05:00",
        "2027-01-04T06:00","2027-01-04T07:00","2027-01-04T08:00","2027-01-04T09:00","2027-01-04T10:00","2027-01-04T11:00",
        "2027-01-04T12:00","2027-01-04T13:00","2027-01-04T14:00","2027-01-04T15:00","2027-01-04T16:00","2027-01-04T17:00",
        "2027-01-04T18:00","2027-01-04T19:00","2027-01-04T20:00","2027-01-04T21:00","2027-01-04T22:00","2027-01-04T23:00",
        "2027-01-05T00:00","2027-01-05T01:00","2027-01-05T02:00","2027-01-05T03:00","2027-01-05T04:00","2027-01-05T05:00",
        "2027-01-05T06:00","2027-01-05T07:00","2027-01-05T08:00","2027-01-05T09:00","2027-01-05T10:00","2027-01-05T11:00",
        "2027-01-05T12:00","2027-01-05T13:00","2027-01-05T14:00","2027-01-05T15:00","2027-01-05T16:00","2027-01-05T17:00",
        "2027-01-05T18:00","2027-01-05T19:00","2027-01-05T20:00","2027-01-05T21:00","2027-01-05T22:00","2027-01-05T23:00",
      ],
      temperature_2m: [
        27.9,27.8,27.8,27.0,27.8,28.5,27.3,27.3,29.0,30.1,32.0,32.1,33.8,35.0,34.4,34.3,32.5,32.4,24.2,24.4,23.9,23.8,23.8,23.2,
        22.9,23.0,23.0,23.0,22.8,22.7,22.8,23.2,23.6,24.5,25.2,26.3,26.9,27.6,27.6,28.0,27.8,27.5,27.0,26.7,25.8,25.4,24.7,24.1,
        23.7,23.4,23.0,22.8,22.5,22.3,22.0,22.5,23.8,25.6,27.6,29.4,30.6,31.4,31.9,32.0,31.7,31.3,30.3,27.2,26.0,25.5,25.3,25.2,
        25.2,24.9,24.7,24.4,24.1,23.9,23.7,24.4,25.8,27.3,28.6,30.2,31.2,31.9,32.3,32.3,32.2,31.4,29.8,26.5,25.7,24.9,24.3,23.9,
        23.6,23.6,23.6,23.6,23.4,23.2,23.4,24.4,25.8,27.2,28.4,29.5,30.5,31.3,31.9,32.2,32.5,32.4,31.6,29.3,26.3,24.1,23.8,24.3,
        24.8,24.8,24.7,24.6,24.3,24.0,24.0,24.6,25.7,26.8,27.9,29.0,30.0,31.0,32.0,32.1,30.8,28.6,26.8,25.7,25.0,24.5,24.2,24.2,
        24.2,24.1,23.9,23.8,23.5,23.2,23.3,24.9,25.4,26.0,26.9,28.1,29.3,30.5,31.4,31.9,31.8,31.4,30.8,30.0,29.2,28.5,27.8,27.1,
      ],
    },
    daily_units: { time: "iso8601", weather_code: "wmo code" },
    daily: {
      time: ["2026-12-30","2026-12-31","2027-01-01","2027-01-02","2027-01-03","2027-01-04","2027-01-05"],
      weather_code: [95, 51, 53, 95, 96, 96, 51],
    },
  };

  // App state
  const state = {
    raw: null,
    days: [],
    selectedDayIndex: 0,
    currentDateKey: null,
    currentHourKey: null,
    chartMode: "day", // "day" | "week"
    unit: "C", // "C" | "F"
    cityName: new URLSearchParams(window.location.search).get("ciudad") || "Asunción",
    usingSample: false,
    lastUpdated: null,
    chartPoints: [],
    chartAvg: 0,
  };

  // DOM helpers
  const $ = (id) => document.getElementById(id);

  function getWmoInfo(code) {
    return (
      WMO_CODES[code] || {
        label: `Condición desconocida (WMO ${code})`,
        short: `WMO ${code}`,
        icon: "cloud",
        theme: "cloudy",
      }
    );
  }

  function convertTemp(celsius) {
    return state.unit === "F" ? (celsius * 9) / 5 + 32 : celsius;
  }

  function formatTemp(celsius, decimals = 1) {
    if (celsius == null || Number.isNaN(celsius)) return "—";
    const val = convertTemp(celsius);
    return `${val.toFixed(decimals)}°`;
  }

  function formatTempShort(celsius) {
    if (celsius == null || Number.isNaN(celsius)) return "—";
    return `${Math.round(convertTemp(celsius))}°`;
  }

  function formatDelta(diffCelsius) {
    const val = state.unit === "F" ? (diffCelsius * 9) / 5 : diffCelsius;
    const sign = val > 0 ? "+" : "";
    return `${sign}${val.toFixed(1)}°${state.unit}`;
  }

  function tempToColor(celsius) {
    if (celsius <= 18) return "#38bdf8";
    if (celsius <= 24) return "#67e8f9";
    if (celsius <= 28) return "#fde047";
    if (celsius <= 32) return "#fb923c";
    return "#fb7185";
  }

  function parseDateKey(dateKey) {
    const [y, m, d] = dateKey.split("-").map(Number);
    return new Date(Date.UTC(y, m - 1, d, 12, 0, 0));
  }

  function formatDayTitle(dateKey, index, todayKey) {
    if (dateKey === todayKey) return "Hoy";
    const d = parseDateKey(dateKey);
    if (todayKey) {
      const t = parseDateKey(todayKey);
      const diffDays = Math.round((d - t) / 86400000);
      if (diffDays === 1) return "Mañana";
    } else if (index === 0) {
      return "Día 1";
    }
    return new Intl.DateTimeFormat("es-PY", { weekday: "short", timeZone: "UTC" })
      .format(d)
      .replace(".", "");
  }

  function formatDayLong(dateKey) {
    const d = parseDateKey(dateKey);
    return new Intl.DateTimeFormat("es-PY", {
      weekday: "long",
      day: "numeric",
      month: "long",
      timeZone: "UTC",
    }).format(d);
  }

  function formatDayNumber(dateKey) {
    const d = parseDateKey(dateKey);
    return new Intl.DateTimeFormat("es-PY", {
      day: "numeric",
      month: "short",
      timeZone: "UTC",
    })
      .format(d)
      .replace(".", "");
  }

  function getLocalKeysFromOffset(utcOffsetSeconds) {
    const nowUtcMs = Date.now();
    const localMs = nowUtcMs + (utcOffsetSeconds || 0) * 1000;
    const localDate = new Date(localMs);
    const yyyy = localDate.getUTCFullYear();
    const mm = String(localDate.getUTCMonth() + 1).padStart(2, "0");
    const dd = String(localDate.getUTCDate()).padStart(2, "0");
    const hh = String(localDate.getUTCHours()).padStart(2, "0");
    return {
      dateKey: `${yyyy}-${mm}-${dd}`,
      hourKey: `${yyyy}-${mm}-${dd}T${hh}:00`,
    };
  }

  // Crisp inline SVG weather icons
  let iconUid = 0;
  function renderWeatherIcon(type) {
    const uid = ++iconUid;
    const cloudPath =
      "M19.5 41h24.5a10 10 0 0 0 1.4-19.9A14 14 0 0 0 18.6 18a11.5 11.5 0 0 0 .9 23Z";

    const icons = {
      sun: `
        <svg viewBox="0 0 64 64" fill="none">
          <defs>
            <radialGradient id="sunG-${uid}" cx="40%" cy="35%" r="65%">
              <stop offset="0%" stop-color="#fef08a"/>
              <stop offset="100%" stop-color="#f59e0b"/>
            </radialGradient>
          </defs>
          <circle cx="32" cy="32" r="13" fill="url(#sunG-${uid})"/>
          <g stroke="#fbbf24" stroke-width="3.2" stroke-linecap="round">
            <line x1="32" y1="8" x2="32" y2="13"/>
            <line x1="32" y1="51" x2="32" y2="56"/>
            <line x1="8" y1="32" x2="13" y2="32"/>
            <line x1="51" y1="32" x2="56" y2="32"/>
            <line x1="15" y1="15" x2="18.6" y2="18.6"/>
            <line x1="45.4" y1="45.4" x2="49" y2="49"/>
            <line x1="49" y1="15" x2="45.4" y2="18.6"/>
            <line x1="18.6" y1="45.4" x2="15" y2="49"/>
          </g>
        </svg>`,
      partly: `
        <svg viewBox="0 0 64 64" fill="none">
          <circle cx="24" cy="22" r="9.5" fill="#fbbf24"/>
          <path d="${cloudPath}" fill="#e2e8f0"/>
          <path d="${cloudPath}" fill="url(#cloudGradP-${uid})" opacity="0.5"/>
          <defs>
            <linearGradient id="cloudGradP-${uid}" x1="0" y1="16" x2="0" y2="44">
              <stop offset="0%" stop-color="#ffffff"/>
              <stop offset="100%" stop-color="#94a3b8"/>
            </linearGradient>
          </defs>
        </svg>`,
      cloud: `
        <svg viewBox="0 0 64 64" fill="none">
          <path d="${cloudPath}" transform="translate(2,4)" fill="#cbd5e1"/>
        </svg>`,
      fog: `
        <svg viewBox="0 0 64 64" fill="none">
          <path d="${cloudPath}" transform="translate(0,-3)" fill="#cbd5e1" opacity="0.9"/>
          <g stroke="#94a3b8" stroke-width="3.2" stroke-linecap="round">
            <line x1="14" y1="45" x2="48" y2="45"/>
            <line x1="20" y1="52" x2="44" y2="52"/>
          </g>
        </svg>`,
      drizzle: `
        <svg viewBox="0 0 64 64" fill="none">
          <path d="${cloudPath}" transform="translate(0,-2)" fill="#cbd5e1"/>
          <g stroke="#38bdf8" stroke-width="3" stroke-linecap="round">
            <line x1="22" y1="45" x2="19.5" y2="51"/>
            <line x1="33" y1="45" x2="30.5" y2="51"/>
            <line x1="44" y1="45" x2="41.5" y2="51"/>
          </g>
        </svg>`,
      rain: `
        <svg viewBox="0 0 64 64" fill="none">
          <path d="${cloudPath}" transform="translate(0,-2)" fill="#94a3b8"/>
          <g stroke="#38bdf8" stroke-width="3.2" stroke-linecap="round">
            <line x1="20" y1="45" x2="16" y2="55"/>
            <line x1="31" y1="45" x2="27" y2="55"/>
            <line x1="42" y1="45" x2="38" y2="55"/>
          </g>
        </svg>`,
      snow: `
        <svg viewBox="0 0 64 64" fill="none">
          <path d="${cloudPath}" transform="translate(0,-2)" fill="#cbd5e1"/>
          <g fill="#bae6fd">
            <circle cx="22" cy="48" r="2.8"/>
            <circle cx="32" cy="52" r="2.8"/>
            <circle cx="42" cy="48" r="2.8"/>
          </g>
        </svg>`,
      storm: `
        <svg viewBox="0 0 64 64" fill="none">
          <path d="${cloudPath}" transform="translate(0,-3)" fill="#94a3b8"/>
          <path d="M35 37 25 49h7l-2.5 9L41 44h-7l1-7Z" fill="#facc15" stroke="#fef08a" stroke-width="1" stroke-linejoin="round"/>
          <g stroke="#38bdf8" stroke-width="2.6" stroke-linecap="round">
            <line x1="19" y1="45" x2="16" y2="52"/>
            <line x1="45" y1="45" x2="42" y2="52"/>
          </g>
        </svg>`,
      stormHail: `
        <svg viewBox="0 0 64 64" fill="none">
          <path d="${cloudPath}" transform="translate(0,-3)" fill="#64748b"/>
          <path d="M34 36 25 48h6.5l-2 8.5L40 43.5h-6.5l.5-7.5Z" fill="#facc15" stroke="#fef08a" stroke-width="1" stroke-linejoin="round"/>
          <g fill="#e0f2fe" stroke="#7dd3fc" stroke-width="1">
            <circle cx="18" cy="48" r="2.8"/>
            <circle cx="45" cy="47" r="2.6"/>
            <circle cx="21" cy="55" r="2.2"/>
          </g>
        </svg>`,
    };
    return icons[type] || icons.cloud;
  }

  // Transform raw Open-Meteo payload into structured days array
  function processWeatherData(data) {
    if (!data?.hourly?.time || !data?.hourly?.temperature_2m || !data?.daily?.time) {
      throw new Error("La respuesta de la API no tiene el formato esperado.");
    }

    const hourlyByDate = new Map();
    data.hourly.time.forEach((iso, idx) => {
      const temp = data.hourly.temperature_2m[idx];
      if (typeof temp !== "number") return;
      const [dateKey, timePart] = iso.split("T");
      if (!hourlyByDate.has(dateKey)) hourlyByDate.set(dateKey, []);
      hourlyByDate.get(dateKey).push({
        iso,
        dateKey,
        hour: timePart.slice(0, 5),
        hourNum: Number(timePart.slice(0, 2)),
        temp,
      });
    });

    const days = data.daily.time.map((dateKey, idx) => {
      const code = data.daily.weather_code?.[idx];
      const hours = hourlyByDate.get(dateKey) || [];
      let minEntry = hours[0] || { temp: 0, hour: "--:--" };
      let maxEntry = hours[0] || { temp: 0, hour: "--:--" };
      let sum = 0;

      for (const h of hours) {
        sum += h.temp;
        if (h.temp < minEntry.temp) minEntry = h;
        if (h.temp > maxEntry.temp) maxEntry = h;
      }

      const avg = hours.length ? sum / hours.length : 0;
      return {
        index: idx,
        dateKey,
        weatherCode: code,
        wmo: getWmoInfo(code),
        hours,
        min: minEntry.temp,
        minHour: minEntry.hour,
        max: maxEntry.temp,
        maxHour: maxEntry.hour,
        avg,
        spread: maxEntry.temp - minEntry.temp,
      };
    });

    return days;
  }

  function showStatus(message, { type = "error", showSample = false } = {}) {
    const banner = $("statusBanner");
    banner.classList.remove("hidden", "is-info");
    if (type === "info") banner.classList.add("is-info");
    $("statusMessage").textContent = message;
    $("loadSampleBtn").classList.toggle("hidden", !showSample);
  }

  function hideStatus() {
    $("statusBanner").classList.add("hidden");
  }

  async function fetchWeather(cityName = state.cityName) {
    const refreshBtn = $("refreshBtn");
    refreshBtn.classList.add("spinning");
    refreshBtn.disabled = true;

    try {
      const response = await fetch(buildApiUrl(cityName), { cache: "no-store" });
      if (!response.ok) {
        throw new Error(`Error HTTP ${response.status} al consultar Open-Meteo.`);
      }
      const data = await response.json();
      state.usingSample = false;
      hideStatus();
      applyData(data, cityName);
    } catch (err) {
      console.error("Error fetching weather:", err);
      const hasData = Boolean(state.raw);
      if (!hasData) {
        $("loadingView").classList.add("hidden");
      }
      showStatus(
        `No se pudo cargar el pronóstico de ${cityName} (${err.message}). Revisa tu conexión e inténtalo de nuevo.`,
        { type: "error", showSample: cityName === "Asunción" }
      );
    } finally {
      refreshBtn.classList.remove("spinning");
      refreshBtn.disabled = false;
    }
  }

  function applyData(data, cityName) {
    state.cityName = cityName;
    state.raw = data;
    state.days = processWeatherData(data);
    state.lastUpdated = new Date();

    const { dateKey, hourKey } = getLocalKeysFromOffset(data.utc_offset_seconds);
    const matchedDayIndex = state.days.findIndex((d) => d.dateKey === dateKey);
    state.currentDateKey = matchedDayIndex >= 0 ? dateKey : null;
    state.currentHourKey = matchedDayIndex >= 0 ? hourKey : null;

    if (matchedDayIndex >= 0) {
      state.selectedDayIndex = matchedDayIndex;
    } else if (state.selectedDayIndex >= state.days.length) {
      state.selectedDayIndex = 0;
    }

    $("loadingView").classList.add("hidden");
    $("dashboard").classList.remove("hidden");
    renderAll();
  }

  function renderAll() {
    if (!state.raw || !state.days.length) return;
    renderHeader();
    renderHero();
    renderDaysGrid();
    renderChart();
    renderHourlyStrip();
    renderInsights();
    renderApiFooter();
  }

  function renderHeader() {
    const d = state.raw;
    const city = state.cityName;
    $("locationTitle").textContent = city;
    document.title = `Clima · ${city}`;
    $("locationMeta").textContent = `${d.latitude.toFixed(4)}°, ${d.longitude.toFixed(4)}° · Elevación ${Math.round(d.elevation)} m`;
    $("timezoneText").textContent = `${d.timezone} · ${d.timezone_abbreviation}`;
  }

  function renderHero() {
    const day = state.days[state.selectedDayIndex];
    const wmo = day.wmo;
    document.body.dataset.theme = wmo.theme;

    const isToday = day.dateKey === state.currentDateKey;
    const nowEntry = isToday
      ? day.hours.find((h) => h.iso === state.currentHourKey)
      : null;

    const heroTempValue = nowEntry ? nowEntry.temp : day.max;
    $("heroContextLabel").textContent = nowEntry ? `Ahora · ${nowEntry.hour}` : "Día seleccionado";
    $("heroDayLabel").textContent = formatDayLong(day.dateKey);
    $("heroIconWrap").innerHTML = renderWeatherIcon(wmo.icon);
    $("heroTemp").textContent = formatTemp(heroTempValue, 1);
    $("heroCondition").textContent = wmo.label;

    const summary = nowEntry
      ? `Temperatura actual estimada en ${formatTemp(nowEntry.temp, 1)}${state.unit}. Hoy oscila entre ${formatTemp(day.min, 1)} (${day.minHour}) y ${formatTemp(day.max, 1)} (${day.maxHour}).`
      : `Pronóstico para el ${formatDayLong(day.dateKey)}. Se muestra la máxima prevista (${day.maxHour}) con mínima de ${formatTemp(day.min, 1)} a las ${day.minHour}.`;
    $("heroSummary").textContent = summary;

    $("statMax").textContent = formatTemp(day.max, 1);
    $("statMaxTime").textContent = `A las ${day.maxHour}`;
    $("statMin").textContent = formatTemp(day.min, 1);
    $("statMinTime").textContent = `A las ${day.minHour}`;
    $("statAvg").textContent = formatTemp(day.avg, 1);
    $("statSpread").textContent = `Amplitud ${formatDelta(day.spread).replace("+", "")}`;
    $("statWmo").textContent = day.weatherCode;
    $("statElev").textContent = `Elev. ${Math.round(state.raw.elevation)} m`;

    // Advisory banner for storms / hail (WMO 95, 96, 99 or 82)
    const advisory = $("advisoryBanner");
    if (wmo.severe || day.weatherCode === 82) {
      advisory.classList.remove("hidden");
      $("advisoryTitle").textContent =
        day.weatherCode >= 96
          ? "Alerta: tormenta con granizo prevista"
          : "Alerta: tormenta eléctrica prevista";
      $("advisoryText").textContent =
        `El código meteorológico para ${formatDayLong(day.dateKey)} indica ${wmo.label.toLowerCase()}. Toma precauciones si tienes actividades al aire libre.`;
      $("advisoryCode").textContent = `WMO ${day.weatherCode}`;
    } else {
      advisory.classList.add("hidden");
    }
  }

  function renderDaysGrid() {
    const grid = $("daysGrid");
    const globalMin = Math.min(...state.days.map((d) => d.min));
    const globalMax = Math.max(...state.days.map((d) => d.max));
    const range = Math.max(globalMax - globalMin, 1);

    $("weekMinLegend").textContent = formatTempShort(globalMin);
    $("weekMaxLegend").textContent = formatTempShort(globalMax);

    grid.innerHTML = state.days
      .map((day) => {
        const leftPct = ((day.min - globalMin) / range) * 100;
        const widthPct = Math.max(((day.max - day.min) / range) * 100, 12);
        const isActive = day.index === state.selectedDayIndex;
        const title = formatDayTitle(day.dateKey, day.index, state.currentDateKey);
        return `
          <button
            type="button"
            role="tab"
            aria-selected="${isActive}"
            class="day-card${isActive ? " active" : ""}"
            data-day-index="${day.index}"
          >
            <span class="day-name">${title}</span>
            <span class="day-date-num">${formatDayNumber(day.dateKey)}</span>
            <span class="day-icon">${renderWeatherIcon(day.wmo.icon)}</span>
            <span class="day-desc">${day.wmo.short}</span>
            <div class="day-range-track" aria-hidden="true">
              <div class="day-range-fill" style="left:${leftPct.toFixed(1)}%;width:${widthPct.toFixed(1)}%"></div>
            </div>
            <div class="day-temps">
              <span class="low">${formatTempShort(day.min)}</span>
              <span class="high">${formatTempShort(day.max)}</span>
            </div>
          </button>
        `;
      })
      .join("");

    grid.querySelectorAll(".day-card").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.selectedDayIndex = Number(btn.dataset.dayIndex);
        renderHero();
        grid.querySelectorAll(".day-card").forEach((card) => {
          const isActive = Number(card.dataset.dayIndex) === state.selectedDayIndex;
          card.classList.toggle("active", isActive);
          card.setAttribute("aria-selected", String(isActive));
        });
        renderChart();
        renderHourlyStrip();
      });
    });
  }

  // Smooth monotone cubic path builder
  function buildSmoothPath(points) {
    if (!points.length) return "";
    if (points.length === 1) return `M ${points[0].x} ${points[0].y}`;
    let d = `M ${points[0].x.toFixed(2)} ${points[0].y.toFixed(2)}`;
    for (let i = 0; i < points.length - 1; i++) {
      const p0 = points[i - 1] || points[i];
      const p1 = points[i];
      const p2 = points[i + 1];
      const p3 = points[i + 2] || p2;

      const cp1x = p1.x + (p2.x - p0.x) / 6;
      const cp1y = p1.y + (p2.y - p0.y) / 6;
      const cp2x = p2.x - (p3.x - p1.x) / 6;
      const cp2y = p2.y - (p3.y - p1.y) / 6;
      d += ` C ${cp1x.toFixed(2)} ${cp1y.toFixed(2)}, ${cp2x.toFixed(2)} ${cp2y.toFixed(2)}, ${p2.x.toFixed(2)} ${p2.y.toFixed(2)}`;
    }
    return d;
  }

  function renderChart() {
    const svg = $("tempChart");
    const stage = $("chartStage");
    const tooltip = $("chartTooltip");
    tooltip.classList.add("hidden");

    const day = state.days[state.selectedDayIndex];
    const isWeek = state.chartMode === "week";

    $("chartHeading").textContent = isWeek
      ? "Evolución térmica de 7 días"
      : `Temperatura por hora · ${formatDayTitle(day.dateKey, day.index, state.currentDateKey)}`;
    $("chartSubtitle").textContent = isWeek
      ? `${state.raw.hourly.temperature_2m.length} mediciones horarias continuas`
      : `${formatDayLong(day.dateKey)} (${day.hours.length} horas)`;

    const series = isWeek
      ? state.days.flatMap((d) =>
          d.hours.map((h) => ({
            ...h,
            label: `${formatDayNumber(d.dateKey)} · ${h.hour}`,
            axisLabel: h.hour === "00:00" ? formatDayTitle(d.dateKey, d.index, state.currentDateKey) : "",
            isMidnight: h.hour === "00:00",
          }))
        )
      : day.hours.map((h) => ({
          ...h,
          label: `${formatDayNumber(day.dateKey)} · ${h.hour}`,
          axisLabel: h.hour,
          isMidnight: false,
        }));

    if (!series.length) return;

    const width = Math.max(stage.clientWidth || 900, 320);
    const height = Math.max(stage.clientHeight || 300, 220);
    const pad = { top: 28, right: 24, bottom: 38, left: 48 };
    const plotW = width - pad.left - pad.right;
    const plotH = height - pad.top - pad.bottom;

    svg.setAttribute("viewBox", `0 0 ${width} ${height}`);

    const temps = series.map((s) => s.temp);
    const rawMin = Math.min(...temps);
    const rawMax = Math.max(...temps);
    const avg = temps.reduce((a, b) => a + b, 0) / temps.length;
    const buffer = Math.max((rawMax - rawMin) * 0.16, 1.5);
    const yMin = Math.floor(rawMin - buffer);
    const yMax = Math.ceil(rawMax + buffer);
    const ySpan = Math.max(yMax - yMin, 1);

    const xFor = (i) => pad.left + (i / Math.max(series.length - 1, 1)) * plotW;
    const yFor = (t) => pad.top + plotH - ((t - yMin) / ySpan) * plotH;

    const points = series.map((s, i) => ({
      ...s,
      x: xFor(i),
      y: yFor(s.temp),
    }));

    state.chartPoints = points;
    state.chartAvg = avg;

    // Grid ticks (4-5 horizontal lines)
    const tickCount = 4;
    let gridMarkup = "";
    for (let i = 0; i <= tickCount; i++) {
      const val = yMin + (ySpan * i) / tickCount;
      const y = yFor(val);
      gridMarkup += `
        <line x1="${pad.left}" y1="${y.toFixed(1)}" x2="${width - pad.right}" y2="${y.toFixed(1)}" stroke="rgba(148,163,184,0.14)" stroke-dasharray="4 5" />
        <text x="${pad.left - 10}" y="${(y + 4).toFixed(1)}" text-anchor="end" fill="#94a3b8" font-size="11" font-family="Inter, sans-serif">${formatTempShort(val)}</text>
      `;
    }

    // X-axis labels
    let xAxisMarkup = "";
    if (isWeek) {
      points.forEach((p, idx) => {
        if (p.isMidnight && idx < points.length - 6) {
          xAxisMarkup += `
            <line x1="${p.x.toFixed(1)}" y1="${pad.top}" x2="${p.x.toFixed(1)}" y2="${pad.top + plotH}" stroke="rgba(148,163,184,0.1)" />
            <text x="${(p.x + 6).toFixed(1)}" y="${height - 14}" fill="#cbd5e1" font-size="11" font-weight="600" font-family="Inter, sans-serif">${p.axisLabel}</text>
          `;
        }
      });
    } else {
      const step = width < 520 ? 6 : 3;
      points.forEach((p, idx) => {
        if (idx % step === 0 || idx === points.length - 1) {
          const anchor = idx === 0 ? "start" : idx === points.length - 1 ? "end" : "middle";
          xAxisMarkup += `
            <text x="${p.x.toFixed(1)}" y="${height - 14}" text-anchor="${anchor}" fill="#94a3b8" font-size="11" font-family="Inter, sans-serif">${p.hour}</text>
          `;
        }
      });
    }

    const linePath = buildSmoothPath(points);
    const areaPath = `${linePath} L ${points[points.length - 1].x.toFixed(2)} ${(pad.top + plotH).toFixed(2)} L ${points[0].x.toFixed(2)} ${(pad.top + plotH).toFixed(2)} Z`;

    // Key points: max, min, current hour
    let maxPt = points[0];
    let minPt = points[0];
    for (const p of points) {
      if (p.temp > maxPt.temp) maxPt = p;
      if (p.temp < minPt.temp) minPt = p;
    }
    const nowPt = state.currentHourKey
      ? points.find((p) => p.iso === state.currentHourKey)
      : null;

    const markersMarkup = `
      <circle cx="${maxPt.x.toFixed(1)}" cy="${maxPt.y.toFixed(1)}" r="4.5" fill="#fb7185" stroke="#0f172a" stroke-width="2" />
      <text x="${Math.min(Math.max(maxPt.x, pad.left + 20), width - pad.right - 20).toFixed(1)}" y="${Math.max(maxPt.y - 10, 14).toFixed(1)}" text-anchor="middle" fill="#fda4af" font-size="11" font-weight="700" font-family="Plus Jakarta Sans, sans-serif">Máx ${formatTempShort(maxPt.temp)}</text>
      <circle cx="${minPt.x.toFixed(1)}" cy="${minPt.y.toFixed(1)}" r="4.5" fill="#38bdf8" stroke="#0f172a" stroke-width="2" />
      <text x="${Math.min(Math.max(minPt.x, pad.left + 20), width - pad.right - 20).toFixed(1)}" y="${Math.min(minPt.y + 18, pad.top + plotH - 4).toFixed(1)}" text-anchor="middle" fill="#7dd3fc" font-size="11" font-weight="700" font-family="Plus Jakarta Sans, sans-serif">Mín ${formatTempShort(minPt.temp)}</text>
      ${
        nowPt
          ? `
            <line x1="${nowPt.x.toFixed(1)}" y1="${pad.top}" x2="${nowPt.x.toFixed(1)}" y2="${pad.top + plotH}" stroke="rgba(167,139,250,0.45)" stroke-dasharray="3 4" />
            <circle cx="${nowPt.x.toFixed(1)}" cy="${nowPt.y.toFixed(1)}" r="6" fill="#f8fafc" stroke="#38bdf8" stroke-width="3" />
          `
          : ""
      }
    `;

    svg.innerHTML = `
      <defs>
        <linearGradient id="tempLineGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#fb7185"/>
          <stop offset="50%" stop-color="#facc15"/>
          <stop offset="100%" stop-color="#38bdf8"/>
        </linearGradient>
        <linearGradient id="tempAreaGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="rgba(251, 113, 133, 0.34)"/>
          <stop offset="55%" stop-color="rgba(250, 204, 21, 0.14)"/>
          <stop offset="100%" stop-color="rgba(56, 189, 248, 0.02)"/>
        </linearGradient>
      </defs>
      ${gridMarkup}
      ${xAxisMarkup}
      <path d="${areaPath}" fill="url(#tempAreaGrad)" />
      <path d="${linePath}" fill="none" stroke="url(#tempLineGrad)" stroke-width="${isWeek ? 2.4 : 3.2}" stroke-linecap="round" stroke-linejoin="round" />
      ${markersMarkup}
      <g id="chartHoverGroup" style="opacity:0">
        <line id="hoverGuide" x1="0" y1="${pad.top}" x2="0" y2="${pad.top + plotH}" stroke="rgba(248,250,252,0.35)" stroke-width="1.2" />
        <circle id="hoverDot" cx="0" cy="0" r="6" fill="#f8fafc" stroke="#38bdf8" stroke-width="2.5" />
      </g>
      <rect id="chartHitArea" x="${pad.left}" y="0" width="${plotW}" height="${height}" fill="transparent" style="cursor:crosshair" />
    `;

    const hitArea = svg.querySelector("#chartHitArea");
    const hoverGroup = svg.querySelector("#chartHoverGroup");
    const hoverGuide = svg.querySelector("#hoverGuide");
    const hoverDot = svg.querySelector("#hoverDot");

    function updateTooltip(clientX) {
      const rect = svg.getBoundingClientRect();
      const relX = clientX - rect.left;
      const svgX = (relX / rect.width) * width;

      let closest = points[0];
      let bestDist = Infinity;
      for (const p of points) {
        const d = Math.abs(p.x - svgX);
        if (d < bestDist) {
          bestDist = d;
          closest = p;
        }
      }

      hoverGroup.style.opacity = "1";
      hoverGuide.setAttribute("x1", closest.x);
      hoverGuide.setAttribute("x2", closest.x);
      hoverDot.setAttribute("cx", closest.x);
      hoverDot.setAttribute("cy", closest.y);
      hoverDot.setAttribute("stroke", tempToColor(closest.temp));

      tooltip.classList.remove("hidden");

      const stageRect = stage.getBoundingClientRect();
      const tooltipRect = tooltip.getBoundingClientRect();
      const pointX = rect.left + (closest.x / width) * rect.width - stageRect.left;
      const pointY = rect.top + (closest.y / height) * rect.height - stageRect.top;
      const gap = 6;
      const edgePadding = 8;
      const top = Math.min(
        Math.max(pointY, edgePadding + tooltipRect.height / 2),
        stage.clientHeight - edgePadding - tooltipRect.height / 2
      );
      const maxLabel = [...svg.querySelectorAll("text")].find((label) =>
        label.textContent.startsWith("Máx ")
      );
      const maxLabelRect = maxLabel?.getBoundingClientRect();
      const overlapsMaxLabel = (left) =>
        maxLabelRect &&
        stageRect.left + left < maxLabelRect.right &&
        stageRect.left + left + tooltipRect.width > maxLabelRect.left &&
        stageRect.top + top - tooltipRect.height / 2 < maxLabelRect.bottom &&
        stageRect.top + top + tooltipRect.height / 2 > maxLabelRect.top;
      const candidates = [
        { side: "right", left: pointX + gap },
        { side: "left", left: pointX - gap - tooltipRect.width },
      ].map((candidate) => ({
        ...candidate,
        fits: candidate.left >= edgePadding &&
          candidate.left + tooltipRect.width <= stage.clientWidth - edgePadding,
        overlapsMax: overlapsMaxLabel(candidate.left),
      }));
      const fittingCandidates = candidates.filter((candidate) => candidate.fits);
      const preferredCandidate = fittingCandidates.find((candidate) => !candidate.overlapsMax)
        || fittingCandidates[0];
      const chosenCandidate = preferredCandidate
        || (pointX < stage.clientWidth / 2 ? candidates[0] : candidates[1]);
      const left = Math.min(
        Math.max(chosenCandidate.left, edgePadding),
        stage.clientWidth - edgePadding - tooltipRect.width
      );
      tooltip.classList.toggle("is-side-left", chosenCandidate.side === "left");
      tooltip.classList.toggle("is-side-right", chosenCandidate.side === "right");
      tooltip.style.left = `${left}px`;
      tooltip.style.top = `${top}px`;

      const diff = closest.temp - state.chartAvg;
      $("tooltipTime").textContent = closest.label;
      $("tooltipTemp").textContent = `${formatTemp(closest.temp, 1)}${state.unit}`;
      $("tooltipDelta").textContent = `${formatDelta(diff)} vs promedio`;
    }

    hitArea.addEventListener("pointermove", (e) => updateTooltip(e.clientX));
    hitArea.addEventListener("pointerdown", (e) => updateTooltip(e.clientX));
    hitArea.addEventListener("pointerleave", () => {
      hoverGroup.style.opacity = "0";
      tooltip.classList.add("hidden");
    });
  }

  function renderHourlyStrip() {
    const day = state.days[state.selectedDayIndex];
    const strip = $("hourlyStrip");

    $("hourlySubtitle").textContent = `${day.hours.length} registros horarios · ${formatDayLong(day.dateKey)}`;

    const min = day.min;
    const span = Math.max(day.max - day.min, 1);

    strip.innerHTML = day.hours
      .map((h, i) => {
        const isNow = h.iso === state.currentHourKey;
        const pct = Math.max(((h.temp - min) / span) * 100, 14);
        const prev = i > 0 ? day.hours[i - 1].temp : h.temp;
        const delta = h.temp - prev;
        let deltaLabel = "—";
        let deltaClass = "";
        if (i > 0 && Math.abs(delta) >= 0.1) {
          deltaLabel = `${delta > 0 ? "↑" : "↓"} ${Math.abs(state.unit === "F" ? (delta * 9) / 5 : delta).toFixed(1)}°`;
          deltaClass = delta > 0 ? "up" : "down";
        }
        return `
          <div class="hour-card${isNow ? " is-now" : ""}" data-iso="${h.iso}">
            <span class="hour-time">${isNow ? "Ahora" : h.hour}</span>
            <div class="hour-bar-track" aria-hidden="true">
              <div class="hour-bar-fill" style="height:${pct.toFixed(1)}%;background:${tempToColor(h.temp)}"></div>
            </div>
            <span class="hour-temp">${formatTemp(h.temp, 1)}</span>
            <span class="hour-delta ${deltaClass}">${deltaLabel}</span>
          </div>
        `;
      })
      .join("");

  }

  function renderInsights() {
    const allHours = state.days.flatMap((d) =>
      d.hours.map((h) => ({ ...h, dateKey: d.dateKey }))
    );
    if (!allHours.length) return;

    let peak = allHours[0];
    let low = allHours[0];
    let sum = 0;
    for (const h of allHours) {
      sum += h.temp;
      if (h.temp > peak.temp) peak = h;
      if (h.temp < low.temp) low = h;
    }

    const counts = new Map();
    let stormDays = 0;
    for (const d of state.days) {
      counts.set(d.weatherCode, (counts.get(d.weatherCode) || 0) + 1);
      if (d.wmo.severe) stormDays += 1;
    }
    const [dominantCode, dominantCount] = [...counts.entries()].sort((a, b) => b[1] - a[1])[0];
    const dominantInfo = getWmoInfo(dominantCode);

    $("insightPeakTemp").textContent = formatTemp(peak.temp, 1);
    $("insightPeakMeta").textContent = `${formatDayNumber(peak.dateKey)} a las ${peak.hour}`;
    $("insightLowTemp").textContent = formatTemp(low.temp, 1);
    $("insightLowMeta").textContent = `${formatDayNumber(low.dateKey)} a las ${low.hour}`;
    $("insightWeekAvg").textContent = formatTemp(sum / allHours.length, 1);
    $("insightWeekHours").textContent = `${allHours.length} mediciones horarias`;
    $("insightDominant").textContent = dominantInfo.short;
    $("insightStormDays").textContent =
      stormDays > 0
        ? `${dominantCount} de ${state.days.length} días · ${stormDays} con tormenta`
        : `${dominantCount} de ${state.days.length} días sin tormentas`;
  }

  function renderApiFooter() {
    const d = state.raw;
    const updatedText = state.lastUpdated
      ? state.lastUpdated.toLocaleTimeString("es-PY", { hour: "2-digit", minute: "2-digit", second: "2-digit" })
      : "—";

    $("apiMetaItems").innerHTML = `
      <span>Fuente: <strong>${state.usingSample ? "Datos de ejemplo" : "Open-Meteo (en vivo)"}</strong></span>
      <span>Lat/Lon: <strong>${d.latitude.toFixed(4)}, ${d.longitude.toFixed(4)}</strong></span>
      <span>UTC Offset: <strong>${d.utc_offset_seconds / 3600}h</strong></span>
      <span>Gen.: <strong>${Number(d.generationtime_ms).toFixed(2)} ms</strong></span>
      <span>Actualizado: <strong>${updatedText}</strong></span>
    `;
    $("rawJsonPre").textContent = JSON.stringify(d, null, 2);
  }

  function bindEvents() {
    // Unit toggle
    document.querySelectorAll(".unit-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextUnit = btn.dataset.unit;
        if (nextUnit === state.unit) return;
        state.unit = nextUnit;
        document.querySelectorAll(".unit-btn").forEach((b) => {
          const active = b.dataset.unit === nextUnit;
          b.classList.toggle("active", active);
          b.setAttribute("aria-pressed", String(active));
        });
        renderHero();
        renderDaysGrid();
        renderChart();
        renderHourlyStrip();
        renderInsights();
      });
    });

    // Chart mode toggle
    document.querySelectorAll(".seg-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextMode = btn.dataset.mode;
        if (nextMode === state.chartMode) return;
        state.chartMode = nextMode;
        document.querySelectorAll(".seg-btn").forEach((b) => {
          const active = b.dataset.mode === nextMode;
          b.classList.toggle("active", active);
          b.setAttribute("aria-selected", String(active));
        });
        renderChart();
      });
    });

    // Refresh & retry
    $("refreshBtn").addEventListener("click", () => fetchWeather());
    $("retryBtn").addEventListener("click", () => fetchWeather());

    // Load sample data explicitly on network error
    $("loadSampleBtn").addEventListener("click", () => {
      state.usingSample = true;
      showStatus("Mostrando datos de ejemplo provistos (sin conexión a la API).", {
        type: "info",
        showSample: false,
      });
      applyData(SAMPLE_DATA, "Asunción");
    });

    // Copy API URL
    $("copyUrlBtn").addEventListener("click", async (e) => {
      const btn = e.currentTarget;
      try {
        await navigator.clipboard.writeText(buildApiUrl(state.cityName));
        btn.textContent = "URL copiada";
      } catch {
        btn.textContent = "No se pudo copiar";
      }
      setTimeout(() => {
        btn.textContent = "Copiar URL";
      }, 1800);
    });

    // Toggle raw JSON drawer
    $("toggleJsonBtn").addEventListener("click", (e) => {
      const drawer = $("rawJsonDrawer");
      const expanded = drawer.classList.toggle("hidden") === false;
      e.currentTarget.setAttribute("aria-expanded", String(expanded));
      e.currentTarget.textContent = expanded ? "Ocultar JSON" : "Ver JSON";
    });

    // Re-render SVG chart responsively without stretching text
    if ("ResizeObserver" in window) {
      let resizeTimer;
      const ro = new ResizeObserver(() => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
          if (state.raw) renderChart();
        }, 80);
      });
      ro.observe($("chartStage"));
    } else {
      window.addEventListener("resize", () => {
        if (state.raw) renderChart();
      });
    }
  }

  bindEvents();
  if (!Object.hasOwn(CITIES, state.cityName)) {
    state.cityName = "Asunción";
    window.history.replaceState(null, "", "pronostico.html?ciudad=Asunci%C3%B3n");
  }
  fetchWeather();
})();
