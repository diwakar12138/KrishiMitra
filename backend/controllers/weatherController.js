
const weatherCache = new Map();
const CACHE_DURATION = 15 * 60 * 1000;

// Coordinates for Lehra Mohabbat village, Bathinda
const knownLocations = {
    "lehra mohabbat": {
        name: "Lehra Mohabbat",
        latitude: 30.24212,
        longitude: 75.16579,
        district: "Bathinda",
        state: "Punjab"
    }
};

const getWeatherDescription = (code) => {
    const conditions = {
        0: "Clear Sky",
        1: "Mainly Clear",
        2: "Partly Cloudy",
        3: "Overcast",
        45: "Foggy",
        48: "Depositing Rime Fog",
        51: "Light Drizzle",
        53: "Moderate Drizzle",
        55: "Dense Drizzle",
        61: "Slight Rain",
        63: "Moderate Rain",
        65: "Heavy Rain",
        71: "Slight Snow",
        73: "Moderate Snow",
        75: "Heavy Snow",
        80: "Rain Showers",
        81: "Moderate Rain Showers",
        82: "Heavy Rain Showers",
        95: "Thunderstorm",
        96: "Thunderstorm with Hail",
        99: "Heavy Thunderstorm"
    };

    return conditions[code] || "Weather Unavailable";
};

const searchLocation = async (name) => {
    const geoUrl = new URL(
        "https://geocoding-api.open-meteo.com/v1/search"
    );

    geoUrl.search = new URLSearchParams({
        name,
        count: "10",
        language: "en",
        format: "json",
        countryCode: "IN"
    }).toString();

    const response = await fetch(geoUrl, {
        signal: AbortSignal.timeout(10000)
    });

    if (!response.ok) {
        throw new Error("Location lookup failed.");
    }

    const geoData = await response.json();

    return geoData.results || [];
};

const getCurrentWeather = async (req, res) => {
    try {
        const { village, district, state, role } = req.user;

        if (role !== "farmer") {
            return res.status(403).json({
                success: false,
                message: "Weather is available for farmers only."
            });
        }

        if (!village || !district || !state) {
            return res.status(400).json({
                success: false,
                message: "Please update your village, district and state in your profile."
            });
        }

        const cacheKey =
            `${village},${district},${state}`.toLowerCase();

        const cachedData = weatherCache.get(cacheKey);

        if (
            cachedData &&
            Date.now() - cachedData.timestamp < CACHE_DURATION
        ) {
            return res.status(200).json({
                success: true,
                cached: true,
                data: cachedData.data
            });
        }

        let place = null;

        // Use precise saved coordinates for known villages
        const knownPlace = knownLocations[village.trim().toLowerCase()];

        if (knownPlace) {
            place = {
                name: knownPlace.name,
                latitude: knownPlace.latitude,
                longitude: knownPlace.longitude,
                admin1: knownPlace.state,
                admin2: knownPlace.district
            };
        } else {
            // Search for other villages
            let places = await searchLocation(village);

            place = places.find(item =>
                item.name?.toLowerCase() === village.toLowerCase() &&
                item.admin1?.toLowerCase() === state.toLowerCase() &&
                item.country_code === "IN"
            );

            // If village is not found, search for the district
            if (!place) {
                places = await searchLocation(district);

                place = places.find(item =>
                    item.name?.toLowerCase() === district.toLowerCase() &&
                    item.admin1?.toLowerCase() === state.toLowerCase() &&
                    item.country_code === "IN"
                );
            }
        }

        if (!place) {
            return res.status(404).json({
                success: false,
                message: "Weather location could not be found."
            });
        }

        // Fetch current weather
        const weatherUrl = new URL(
            "https://api.open-meteo.com/v1/forecast"
        );

        weatherUrl.search = new URLSearchParams({
            latitude: place.latitude.toString(),
            longitude: place.longitude.toString(),
            current: "temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m",
            timezone: "auto"
        }).toString();

        const weatherResponse = await fetch(weatherUrl, {
            signal: AbortSignal.timeout(10000)
        });

        if (!weatherResponse.ok) {
            throw new Error("Weather service unavailable.");
        }

        const weatherData = await weatherResponse.json();
        const current = weatherData.current;

        if (!current) {
            throw new Error("Current weather data unavailable.");
        }

        const data = {
            location: {
                village: place.name,
                district: place.admin2 || district,
                state: place.admin1 || state
            },
            temperature: current.temperature_2m,
            feelsLike: current.apparent_temperature,
            humidity: current.relative_humidity_2m,
            windSpeed: current.wind_speed_10m,
            weatherCode: current.weather_code,
            condition: getWeatherDescription(current.weather_code),
            time: current.time,
            timezone: weatherData.timezone
        };

        weatherCache.set(cacheKey, {
            timestamp: Date.now(),
            data
        });

        return res.status(200).json({
            success: true,
            cached: false,
            data
        });

    } catch (error) {
        console.error("Weather Error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Unable to fetch weather right now."
        });
    }
};

module.exports = { getCurrentWeather };
