import React, { Component } from "react";
import { LangString } from "../../../../modules/lang";
import { CustomEvent } from "../../../../modules/custom.event";

interface WeatherWidgetData {
  city: string;
  temperature: number;
  description: string;
  icon: string;
  isLoading: boolean;
}

interface WeatherWidgetProps {
  onWeatherClick: () => void;
}

interface WeatherWidgetState {
  weatherData: WeatherWidgetData;
  selectedCity: string;
  errorMessage: string | null;
  requestCount: number;
}

export class WeatherWidget extends Component<WeatherWidgetProps, WeatherWidgetState> {
  private weatherInterval: NodeJS.Timeout | null = null;
  private fallbackData: WeatherWidgetData = {
    city: "Los Santos",
    temperature: 25,
    description: "Солнечно",
    icon: "clear",
    isLoading: false,
  };
  private _weatherTimeout: NodeJS.Timeout | null = null;

  constructor(props: WeatherWidgetProps) {
    super(props);

    this.state = {
      selectedCity: "los-santos",
      weatherData: {
        city: "Los Santos",
        temperature: 25,
        description: "Солнечно",
        icon: "clear",
        isLoading: true,
      },
      errorMessage: null,
      requestCount: 0,
    };

    console.log("[WeatherWidget] Initialized");
  }

  componentDidMount() {
    console.log("[WeatherWidget] Component mounted");
    
    // Регистрируем событие для получения данных о погоде
    CustomEvent.register("phone:weather:widget:data", this.handleWeatherData);

    // Запрашиваем данные о погоде сразу
    this.loadWeatherData();

    // Обновляем погоду каждые 5 минут
    this.weatherInterval = setInterval(() => {
      this.loadWeatherData();
    }, 5 * 60 * 1000);
    
    // Удалено: таймаут для отображения данных по умолчанию через 3 секунды
  }

  componentWillUnmount() {
    console.log("[WeatherWidget] Component unmounting");
    if (this.weatherInterval) {
      clearInterval(this.weatherInterval);
    }
    if (this._weatherTimeout) clearTimeout(this._weatherTimeout);
    
    // Отменяем регистрацию события
    CustomEvent.register("phone:weather:widget:data", () => {});
  }
  
  handleWeatherData = (data: WeatherWidgetData) => {
    console.log("[WeatherWidget] Received weather data:", data);
    
    if (!data || typeof data !== 'object') {
      console.error("[WeatherWidget] Invalid data received:", data);
      return;
    }
    
    this.setState({
      weatherData: {
        city: data.city || this.fallbackData.city,
        temperature: data.temperature || this.fallbackData.temperature,
        description: data.description || this.fallbackData.description,
        icon: data.icon || this.fallbackData.icon,
        isLoading: false,
      },
      errorMessage: null
    });
  };

  loadWeatherData = () => {
    const { selectedCity, requestCount } = this.state;
    console.log(`[WeatherWidget] Loading weather data for city: ${selectedCity}, request #${requestCount + 1}`);
    
    // Устанавливаем состояние загрузки
    this.setState(prevState => ({
      weatherData: {
        ...prevState.weatherData,
        isLoading: true,
      },
      requestCount: prevState.requestCount + 1
    }));
    
    // Запрашиваем данные о погоде с сервера для виджета
    try {
      console.log("[WeatherWidget] Triggering server event");
      CustomEvent.triggerServer("phone:weather:widget:request", selectedCity);
    } catch (error) {
      console.error("[WeatherWidget] Error requesting weather data:", error);
      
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
    const { weatherData, errorMessage } = this.state;
    const { onWeatherClick } = this.props;

    return (
      <div className="np-weather-widget" onClick={onWeatherClick}>
        <div className="np-weather-widget-content">
          <div className="np-weather-widget-main">
            <div className="np-weather-widget-icon">
              {this.getWeatherIcon(weatherData.icon)}
            </div>
            <div className="np-weather-widget-info">
              <div className="np-weather-widget-left">
                <div className="np-weather-widget-temp">
                  {Math.round(weatherData.temperature)}°C
                </div>
                <div className="np-weather-widget-city">
                  {weatherData.city}
                </div>
              </div>
              <div className="np-weather-widget-right">
                <div className="np-weather-widget-description">
                  {weatherData.description}
                </div>
              </div>
            </div>
            {errorMessage && (
              <div className="np-weather-widget-error">
                {errorMessage}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }
} 