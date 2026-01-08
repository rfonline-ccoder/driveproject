import React, { Component } from "react";
import { LangString } from "../../../../modules/lang";
import { CustomEvent } from "../../../../modules/custom.event";

interface WeatherData {
  city: string;
  temperature: number;
  description: string;
  humidity: number;
  windSpeed: number;
  icon: string;
  isLoading: boolean;
}

interface WeatherPageProps {}

interface WeatherPageState {
  selectedCity: string;
  weatherData: WeatherData;
  cities: { name: string; value: string; isRealWeather: boolean }[];
  errorMessage: string | null;
  requestCount: number;
}

export class WeatherPage extends Component<WeatherPageProps, WeatherPageState> {
  private fallbackData: WeatherData = {
    city: "Los Santos",
    temperature: 25,
    description: "Солнечно",
    humidity: 45,
    windSpeed: 2.5,
    icon: "clear",
    isLoading: false
  };

  private _weatherTimeout: NodeJS.Timeout | null = null;

  constructor(props: WeatherPageProps) {
    super(props);

    this.state = {
      selectedCity: "los-santos",
      weatherData: {
        city: "Los Santos",
        temperature: 25,
        description: "Солнечно",
        humidity: 45,
        windSpeed: 2.5,
        icon: "clear",
        isLoading: true,
      },
      cities: [
        { name: LangString("phone.weather.city.los-santos"), value: "los-santos", isRealWeather: false },
        { name: LangString("phone.weather.city.moscow"), value: "moscow", isRealWeather: true },
        { name: LangString("phone.weather.city.minsk"), value: "minsk", isRealWeather: true },
        { name: LangString("phone.weather.city.new-york"), value: "new-york", isRealWeather: true },
        { name: LangString("phone.weather.city.dubai"), value: "dubai", isRealWeather: true },
        { name: LangString("phone.weather.city.berlin"), value: "berlin", isRealWeather: true },
      ],
      errorMessage: null,
      requestCount: 0
    };

    console.log("[WeatherPage] Initialized");
  }

  componentDidMount() {
    console.log("[WeatherPage] Component mounted");
    
    // Регистрируем событие для получения данных о погоде
    CustomEvent.register("phone:weather:data", this.handleWeatherData);

    // Запрашиваем данные сразу
    this.loadWeatherData();
    
    this._weatherTimeout = setTimeout(() => {
      if (this.state.weatherData.isLoading) {
        this.setState({
          weatherData: {
            ...this.fallbackData,
            isLoading: false,
          },
          errorMessage: "Не удалось получить данные о погоде. Показаны данные по умолчанию."
        });
      }
    }, 3000);
  }
  
  componentWillUnmount() {
    console.log("[WeatherPage] Component unmounting");
    
    if (this._weatherTimeout) clearTimeout(this._weatherTimeout);
    // Отменяем регистрацию события
    CustomEvent.register("phone:weather:data", () => {});
  }
  
  handleWeatherData = (data: WeatherData) => {
    console.log("[WeatherPage] Received weather data:", data);
    
    if (!data || typeof data !== 'object') {
      console.error("[WeatherPage] Invalid data received:", data);
      return;
    }
    
    this.setState({
      weatherData: {
        city: data.city || this.fallbackData.city,
        temperature: data.temperature || this.fallbackData.temperature,
        description: data.description || this.fallbackData.description,
        humidity: data.humidity || this.fallbackData.humidity,
        windSpeed: data.windSpeed || this.fallbackData.windSpeed,
        icon: data.icon || this.fallbackData.icon,
        isLoading: false,
      },
      errorMessage: null
    });
  };

  loadWeatherData = () => {
    const { selectedCity, requestCount } = this.state;
    console.log(`[WeatherPage] Loading weather data for city: ${selectedCity}, request #${requestCount + 1}`);
    
    // Устанавливаем состояние загрузки
    this.setState(prevState => ({
      weatherData: {
        ...prevState.weatherData,
        isLoading: true,
      },
      requestCount: prevState.requestCount + 1
    }));
    
    // Запрашиваем данные о погоде с сервера
    try {
      console.log("[WeatherPage] Triggering server event");
      CustomEvent.triggerServer("phone:weather:request", selectedCity);
    } catch (error) {
      console.error("[WeatherPage] Error requesting weather data:", error);
      
      // В случае ошибки показываем данные по умолчанию
      this.setState({
        weatherData: {
          ...this.fallbackData,
          isLoading: false,
        },
        errorMessage: "Ошибка при запросе данных о погоде"
      });
    }
  };

  handleCityChange = (cityValue: string) => {
    console.log(`[WeatherPage] City changed to: ${cityValue}`);
    this.setState({ selectedCity: cityValue }, () => {
      this.loadWeatherData();
    });
  };

  getWeatherIcon = (iconCode: string) => {
    // Простая мапа иконок погоды
    const iconMap: { [key: string]: string } = {
      "01d": "☀️", "01n": "🌙",
      "02d": "⛅", "02n": "⛅",
      "03d": "☁️", "03n": "☁️",
      "04d": "☁️", "04n": "☁️",
      "09d": "🌧️", "09n": "🌧️",
      "10d": "🌦️", "10n": "🌦️",
      "11d": "⛈️", "11n": "⛈️",
      "13d": "❄️", "13n": "❄️",
      "50d": "🌫️", "50n": "🌫️",
      "clear": "☀️",
      "clouds": "☁️",
      "rain": "🌧️",
      "snow": "❄️",
      "fog": "🌫️",
    };
    return iconMap[iconCode] || "🌤️";
  };

  render() {
    const { selectedCity, weatherData, cities, errorMessage } = this.state;

    return (
      <div className="np-weather-page">
        <div className="np-weather-header">
          <h2>{LangString("phone.weather.title")}</h2>
        </div>

        <div className="np-weather-city-selector">
          <select 
            value={selectedCity} 
            onChange={(e) => this.handleCityChange(e.target.value)}
            className="np-weather-select"
          >
            {cities.map((city) => (
              <option key={city.value} value={city.value}>
                {city.name}
              </option>
            ))}
          </select>
        </div>

        <div className="np-weather-content">
          <div className="np-weather-data">
            <div className="np-weather-main">
              <div className="np-weather-icon">
                {this.getWeatherIcon(weatherData.icon)}
              </div>
              <div className="np-weather-temp">
                {Math.round(weatherData.temperature)}°C
              </div>
              <div className="np-weather-city-name">
                {weatherData.city}
              </div>
              <div className="np-weather-description">
                {weatherData.description}
              </div>
              {errorMessage && (
                <div className="np-weather-error">
                  {errorMessage}
                </div>
              )}
            </div>

            <div className="np-weather-details">
              <div className="np-weather-detail">
                <span className="np-weather-detail-label">
                  {LangString("phone.weather.humidity")}
                </span>
                <span className="np-weather-detail-value">
                  {weatherData.humidity}%
                </span>
              </div>
              <div className="np-weather-detail">
                <span className="np-weather-detail-label">
                  {LangString("phone.weather.wind-speed")}
                </span>
                <span className="np-weather-detail-value">
                  {weatherData.windSpeed} м/с
                </span>
              </div>
            </div>

            <div className="np-weather-refresh">
              <button 
                className="np-weather-refresh-btn"
                onClick={this.loadWeatherData}
              >
                {LangString("phone.weather.refresh")}
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }
} 