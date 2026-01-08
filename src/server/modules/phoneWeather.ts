import { CustomEvent } from "./custom.event";
import { weather } from "./weather";
import { system } from "./system";
import https from "https";

interface WeatherData {
  city: string;
  temperature: number;
  description: string;
  humidity: number;
  windSpeed: number;
  icon: string;
  isLoading: boolean;
}

// Demo API key (replace with real if needed)
const OPENWEATHER_API_KEY = "b6907d289e10d714a6e88b30761fae22";

const CITY_MAP: { [key: string]: { name: string; lat?: number; lon?: number; realWeather: boolean } } = {
  "los-santos": { name: "Los Santos", realWeather: false },
  "moscow": { name: "Moscow", lat: 55.7558, lon: 37.6176, realWeather: true },
  "minsk": { name: "Minsk", lat: 53.9006, lon: 27.559, realWeather: true },
  "new-york": { name: "New York", lat: 40.7128, lon: -74.006, realWeather: true },
  "dubai": { name: "Dubai", lat: 25.2048, lon: 55.2708, realWeather: true },
  "berlin": { name: "Berlin", lat: 52.52, lon: 13.405, realWeather: true },
};

const weatherCache: { [key: string]: { data: WeatherData; timestamp: number } } = {};
const CACHE_DURATION = 10 * 60 * 1000; // 10 минут

export const phoneWeather = {
  // Предварительно заполненные данные для быстрого отображения
  initialData: {
    "los-santos": {
      city: "Los Santos",
      temperature: 25,
      description: "Солнечно",
      humidity: 45,
      windSpeed: 2.5,
      icon: "clear",
      isLoading: false
    },
    "moscow": {
      city: "Moscow",
      temperature: -5,
      description: "Облачно",
      humidity: 80,
      windSpeed: 10,
      icon: "clouds",
      isLoading: false
    },
    "minsk": {
      city: "Minsk",
      temperature: -10,
      description: "Снег",
      humidity: 85,
      windSpeed: 6,
      icon: "snow",
      isLoading: false
    },
    "new-york": {
      city: "New York",
      temperature: 5,
      description: "Дождь",
      humidity: 70,
      windSpeed: 12,
      icon: "rain",
      isLoading: false
    },
    "dubai": {
      city: "Dubai",
      temperature: 30,
      description: "Ясно",
      humidity: 40,
      windSpeed: 4,
      icon: "clear",
      isLoading: false
    },
    "berlin": {
      city: "Berlin",
      temperature: 3,
      description: "Туман",
      humidity: 90,
      windSpeed: 5,
      icon: "fog",
      isLoading: false
    }
  },
  
  async getWeatherData(cityKey: string): Promise<WeatherData> {
    system.debug.info(`[phoneWeather] Getting weather data for city: ${cityKey}`);
    
    // Проверка на корректность cityKey
    if (!cityKey || typeof cityKey !== 'string') {
      system.debug.error(`[phoneWeather] Invalid cityKey: ${cityKey}, using los-santos as default`);
      return this.initialData["los-santos"];
    }
    
    const cityInfo = CITY_MAP[cityKey];
    if (!cityInfo) {
      system.debug.error(`[phoneWeather] Unknown city: ${cityKey}, using los-santos as default`);
      return this.initialData["los-santos"];
    }

    try {
      // Проверяем кэш
      const cached = weatherCache[cityKey];
      if (cached && Date.now() - cached.timestamp < CACHE_DURATION) {
        system.debug.info(`[phoneWeather] Using cached data for ${cityKey}`);
        return cached.data;
      }

      let weatherData: WeatherData;
      
      // Получаем данные о погоде
      if (cityInfo.realWeather && cityInfo.lat && cityInfo.lon) {
        try {
          system.debug.info(`[phoneWeather] Fetching real weather data for ${cityKey}`);
          weatherData = await this.getRealWeather(cityInfo.name, cityInfo.lat, cityInfo.lon);
          system.debug.info(`[phoneWeather] Successfully got real weather data for ${cityKey}`);
        } catch (e) {
          system.debug.error(`[phoneWeather] Real weather failed for ${cityInfo.name}: ${e}`);
          weatherData = this.getServerWeather(cityInfo.name);
        }
      } else {
        system.debug.info(`[phoneWeather] Using server weather for ${cityKey}`);
        weatherData = this.getServerWeather(cityInfo.name);
      }

      // Обновляем кэш
      weatherCache[cityKey] = { data: weatherData, timestamp: Date.now() };
      return weatherData;
    } catch (error) {
      system.debug.error(`[phoneWeather] Failed to get weather data for ${cityKey}: ${error}`);
      // Возвращаем данные по умолчанию, если что-то пошло не так
      return this.initialData[cityKey] || this.initialData["los-santos"];
    }
  },

  getRealWeather(cityName: string, lat: number, lon: number): Promise<WeatherData> {
    return new Promise((resolve, reject) => {
      try {
        if (OPENWEATHER_API_KEY === "b6907d289e10d714a6e88b30761fae22") {
          system.debug.info(`[phoneWeather] Using test weather data for ${cityName}`);
          resolve(this.getTestWeatherData(cityName));
          return;
        }
        
        if (OPENWEATHER_API_KEY === "YOUR_API_KEY_HERE") {
          system.debug.error("[phoneWeather] OpenWeatherMap API key not configured");
          reject(new Error("OpenWeatherMap API key not configured"));
          return;
        }
        
        const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${OPENWEATHER_API_KEY}&units=metric&lang=ru`;
        system.debug.info(`[phoneWeather] Requesting weather from API for ${cityName}`);
        
        const request = https.get(url, (res) => {
          let data = "";
          res.on("data", (chunk) => (data += chunk));
          res.on("end", () => {
            try {
              const json = JSON.parse(data);
              if (json.cod !== 200) {
                system.debug.error(`[phoneWeather] API error: ${json.message}`);
                reject(new Error(`API error: ${json.message}`));
                return;
              }
              
              const w: WeatherData = {
                city: cityName,
                temperature: Math.round(json.main.temp),
                description: json.weather[0].description,
                humidity: json.main.humidity,
                windSpeed: Math.round(json.wind?.speed || 0),
                icon: json.weather[0].icon,
                isLoading: false,
              };
              
              system.debug.info(`[phoneWeather] Successfully got API weather for ${cityName}: ${JSON.stringify(w)}`);
              resolve(w);
            } catch (err) {
              system.debug.error(`[phoneWeather] Error parsing API response: ${err}`);
              reject(err);
            }
          });
        });
        
        // Установка таймаута для запроса
        request.setTimeout(3000, () => {
          system.debug.error(`[phoneWeather] API request timeout for ${cityName}`);
          request.abort();
          reject(new Error("Request timeout"));
        });
        
        request.on("error", (err) => {
          system.debug.error(`[phoneWeather] API request error: ${err}`);
          reject(err);
        });
      } catch (error) {
        system.debug.error(`[phoneWeather] Unexpected error in getRealWeather: ${error}`);
        reject(error);
      }
    });
  },

  getTestWeatherData(cityName: string): WeatherData {
    const presets: { [key: string]: Partial<WeatherData> } = {
      Moscow: { temperature: -5, description: "облачно", humidity: 80, windSpeed: 10, icon: "04d" },
      Minsk: { temperature: -10, description: "снег", humidity: 85, windSpeed: 6, icon: "13d" },
      "New York": { temperature: 5, description: "дождь", humidity: 70, windSpeed: 12, icon: "10d" },
      Dubai: { temperature: 30, description: "ясно", humidity: 40, windSpeed: 4, icon: "01d" },
      Berlin: { temperature: 3, description: "туман", humidity: 90, windSpeed: 5, icon: "50d" },
    };
    const base = presets[cityName] || { temperature: 22, description: "переменная облачность", humidity: 60, windSpeed: 8, icon: "02d" };
    return { 
      city: cityName, 
      isLoading: false, 
      temperature: base.temperature!, 
      description: base.description!, 
      humidity: base.humidity!, 
      windSpeed: base.windSpeed!, 
      icon: base.icon! 
    };
  },

  getServerWeather(cityName: string): WeatherData {
    system.debug.info(`[phoneWeather] Generating server weather for ${cityName}`);
    const type = weather.weather;
    const desc = weather.getWeatherName(type);
    let temp = 20, hum = 50, wind = 5, icon = "clear";
    switch (type) {
      case "CLEAR":
      case "EXTRASUNNY":
        temp = 25 + Math.random() * 10;
        hum = 30 + Math.random() * 20;
        wind = 2 + Math.random() * 5;
        icon = "clear";
        break;
      case "CLOUDS":
      case "OVERCAST":
        temp = 18 + Math.random() * 8;
        hum = 60 + Math.random() * 20;
        wind = 3 + Math.random() * 7;
        icon = "clouds";
        break;
      case "RAIN":
      case "THUNDER":
        temp = 15 + Math.random() * 8;
        hum = 80 + Math.random() * 15;
        wind = 5 + Math.random() * 10;
        icon = "rain";
        break;
      case "SNOW":
      case "XMAS":
        temp = -5 + Math.random() * 10;
        hum = 70 + Math.random() * 20;
        wind = 4 + Math.random() * 8;
        icon = "snow";
        break;
      case "FOGGY":
        temp = 12 + Math.random() * 8;
        hum = 90 + Math.random() * 5;
        wind = 1 + Math.random() * 3;
        icon = "fog";
        break;
      default:
        temp = 20 + Math.random() * 10;
        hum = 50 + Math.random() * 30;
        wind = 3 + Math.random() * 7;
        icon = "clear";
    }
    
    const result = { 
      city: cityName, 
      temperature: Math.round(temp), 
      description: desc, 
      humidity: Math.round(hum), 
      windSpeed: Math.round(wind), 
      icon, 
      isLoading: false 
    };
    
    system.debug.info(`[phoneWeather] Generated server weather for ${cityName}: ${JSON.stringify(result)}`);
    return result;
  },
};

// Обработчик запроса данных о погоде для страницы погоды
CustomEvent.registerClient("phone:weather:request", async (player: PlayerMp, cityKey: string) => {
  try {
    system.debug.info(`[phoneWeather] Weather request from ${player.name} for city ${cityKey}`);
    
    // Проверка валидности cityKey
    if (!cityKey || typeof cityKey !== 'string') {
      system.debug.error(`[phoneWeather] Invalid cityKey from ${player.name}: ${cityKey}`);
      cityKey = "los-santos";
    }
    
    // Сначала отправляем кэшированные или предварительные данные для быстрого отображения
    let initialDataSent = false;
    
    if (weatherCache[cityKey]) {
      system.debug.info(`[phoneWeather] Sending cached data to ${player.name} for ${cityKey}`);
      CustomEvent.triggerCef(player, "phone:weather:data", weatherCache[cityKey].data);
      initialDataSent = true;
    } else if (phoneWeather.initialData[cityKey]) {
      system.debug.info(`[phoneWeather] Sending initial data to ${player.name} for ${cityKey}`);
      CustomEvent.triggerCef(player, "phone:weather:data", phoneWeather.initialData[cityKey]);
      initialDataSent = true;
    } else {
      // Если нет кэша или начальных данных, отправляем данные по умолчанию для Los Santos
      system.debug.info(`[phoneWeather] Sending default data to ${player.name} for los-santos`);
      CustomEvent.triggerCef(player, "phone:weather:data", phoneWeather.initialData["los-santos"]);
      initialDataSent = true;
    }
    
    // Затем запрашиваем актуальные данные
    try {
      const data = await phoneWeather.getWeatherData(cityKey);
      system.debug.info(`[phoneWeather] Sending updated weather data to ${player.name}: ${JSON.stringify(data)}`);
      CustomEvent.triggerCef(player, "phone:weather:data", data);
    } catch (e) {
      system.debug.error(`[phoneWeather] Error getting weather data for ${player.name}: ${e}`);
      
      // Если начальные данные не были отправлены, отправляем данные по умолчанию
      if (!initialDataSent) {
        const defaultData = phoneWeather.initialData[cityKey] || phoneWeather.initialData["los-santos"] || {
          city: "Los Santos",
          temperature: 25,
          description: "Солнечно",
          humidity: 45,
          windSpeed: 2.5,
          icon: "clear",
          isLoading: false,
        };
        
        system.debug.info(`[phoneWeather] Sending fallback data to ${player.name}: ${JSON.stringify(defaultData)}`);
        CustomEvent.triggerCef(player, "phone:weather:data", defaultData);
      }
    }
  } catch (e) {
    system.debug.error(`[phoneWeather] Weather request failed for ${player.name}: ${e}`);
    
    // В случае ошибки отправляем данные по умолчанию
    const defaultData = phoneWeather.initialData[cityKey] || phoneWeather.initialData["los-santos"] || {
      city: "Неизвестно",
      temperature: 0,
      description: "Ошибка",
      humidity: 0,
      windSpeed: 0,
      icon: "clear",
      isLoading: false,
    };
    
    system.debug.info(`[phoneWeather] Sending error fallback data to ${player.name}: ${JSON.stringify(defaultData)}`);
    CustomEvent.triggerCef(player, "phone:weather:data", defaultData);
  }
});

// Обработчик запроса данных о погоде для виджета погоды
CustomEvent.registerClient("phone:weather:widget:request", async (player: PlayerMp, cityKey: string) => {
  try {
    system.debug.info(`[phoneWeather] Weather widget request from ${player.name} for city ${cityKey}`);
    
    // Проверка валидности cityKey
    if (!cityKey || typeof cityKey !== 'string') {
      system.debug.error(`[phoneWeather] Invalid cityKey from ${player.name}: ${cityKey}`);
      cityKey = "los-santos";
    }
    
    // Сначала отправляем кэшированные или предварительные данные для быстрого отображения
    let initialDataSent = false;
    
    if (weatherCache[cityKey]) {
      system.debug.info(`[phoneWeather] Sending cached widget data to ${player.name} for ${cityKey}`);
      CustomEvent.triggerCef(player, "phone:weather:widget:data", weatherCache[cityKey].data);
      initialDataSent = true;
    } else if (phoneWeather.initialData[cityKey]) {
      system.debug.info(`[phoneWeather] Sending initial widget data to ${player.name} for ${cityKey}`);
      CustomEvent.triggerCef(player, "phone:weather:widget:data", phoneWeather.initialData[cityKey]);
      initialDataSent = true;
    } else {
      // Если нет кэша или начальных данных, отправляем данные по умолчанию для Los Santos
      system.debug.info(`[phoneWeather] Sending default widget data to ${player.name} for los-santos`);
      CustomEvent.triggerCef(player, "phone:weather:widget:data", phoneWeather.initialData["los-santos"]);
      initialDataSent = true;
    }
    
    // Затем запрашиваем актуальные данные
    try {
      const data = await phoneWeather.getWeatherData(cityKey);
      system.debug.info(`[phoneWeather] Sending updated widget data to ${player.name}: ${JSON.stringify(data)}`);
      CustomEvent.triggerCef(player, "phone:weather:widget:data", data);
    } catch (e) {
      system.debug.error(`[phoneWeather] Error getting widget data for ${player.name}: ${e}`);
      
      // Если начальные данные не были отправлены, отправляем данные по умолчанию
      if (!initialDataSent) {
        const defaultData = phoneWeather.initialData[cityKey] || phoneWeather.initialData["los-santos"] || {
          city: "Los Santos",
          temperature: 25,
          description: "Солнечно",
          icon: "clear",
          isLoading: false,
        };
        
        system.debug.info(`[phoneWeather] Sending fallback widget data to ${player.name}: ${JSON.stringify(defaultData)}`);
        CustomEvent.triggerCef(player, "phone:weather:widget:data", defaultData);
      }
    }
  } catch (e) {
    system.debug.error(`[phoneWeather] Weather widget request failed for ${player.name}: ${e}`);
    
    // В случае ошибки отправляем данные по умолчанию
    const defaultData = phoneWeather.initialData[cityKey] || phoneWeather.initialData["los-santos"] || {
      city: "Неизвестно",
      temperature: 0,
      description: "Ошибка",
      icon: "clear",
      isLoading: false,
    };
    
    system.debug.info(`[phoneWeather] Sending error fallback widget data to ${player.name}: ${JSON.stringify(defaultData)}`);
    CustomEvent.triggerCef(player, "phone:weather:widget:data", defaultData);
  }
});

system.debug.info("📱 PhoneWeather module loaded"); 