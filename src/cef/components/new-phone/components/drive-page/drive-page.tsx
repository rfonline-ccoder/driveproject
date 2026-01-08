import React, { useState, useEffect } from "react";
import "./drive-page.less";
import { CustomEvent } from "../../../../modules/custom.event";
import { CEF } from "../../../../modules/CEF";
import { LangString } from "../../../../modules/lang";

interface Vehicle {
  id: number;
  name: string;
  model: string;
  number: string;
  x: number;
  y: number;
  onSpawn: boolean;
  status?: string;
  location?: string;
  fuel?: number;
  health?: number;
}

export const DrivePage: React.FC = () => {
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // При монтировании компонента запрашиваем данные о транспорте
  useEffect(() => {
    setIsLoading(true);
    
    // Регистрируем обработчик для получения данных о транспорте
    const handler = CustomEvent.register("phone:vehiclesData", (vehiclesData: Vehicle[]) => {
      setVehicles(vehiclesData || []);
      setIsLoading(false);
    });
    
    // Запрашиваем данные о транспорте
    CustomEvent.triggerServer("phone:getVehicles");
    
    // При размонтировании удаляем обработчик
    return () => {
      // Используем метод destroy для отписки от события
      handler.destroy();
    };
  }, []);

  // Функция для установки GPS метки на карте
  const setGPS = (x: number, y: number) => {
    if (x && y) {
      CEF.setGPS(x, y);
    }
  };
  
  // Функция для вызова транспорта
  const callVehicle = (vehicleId: number) => {
    if (vehicleId) {
      CustomEvent.triggerServer("vehicle:requestrespawn", vehicleId);
    }
  };

  // Функция для открытия/закрытия транспорта
  const toggleLock = (vehicleId: number) => {
    if (vehicleId) {
      CustomEvent.triggerServer("vehicle:toggleLock", vehicleId);
    }
  };

  // Функция для отображения статуса автомобиля
  const getStatusIcon = (isOnSpawn: boolean) => {
    return isOnSpawn ? (
      <span className="drive-vehicle-status-icon online">●</span>
    ) : (
      <span className="drive-vehicle-status-icon offline">●</span>
    );
  };

  // Функция для форматирования номера автомобиля
  const formatVehicleNumber = (number: string) => {
    return number ? number : "Без номера";
  };

  return (
    <div className="drive-app-dark">
      <div className="drive-header">
        <h2 className="drive-title">Мой транспорт</h2>
      </div>
      
      {isLoading ? (
        <div className="drive-loading">
          <div className="drive-loading-spinner"></div>
          <div className="drive-loading-text">Загрузка...</div>
        </div>
      ) : vehicles.length === 0 ? (
        <div className="drive-empty-block">
          <div className="drive-empty-img-wrap">
            <svg className="drive-empty-img" width="40" height="40" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M61.9753 25.0965L61.527 23.3788C61.3989 22.9334 60.7584 22.5517 60.246 22.5517L51.9836 23.1243C50.7666 22.0427 48.717 20.2614 46.2831 18.4164C42.5042 15.5534 32.5125 15.9988 31.936 16.0624C31.3596 16.0624 21.3678 15.5534 17.5889 18.4164C15.155 20.2614 13.1054 22.0427 11.8885 23.1243L3.75417 22.5517C3.24177 22.5517 2.60127 22.8698 2.47318 23.3788L2.02483 25.0965C1.89673 25.6055 2.28103 26.1145 2.79342 26.1145H5.73971C5.29136 26.6234 4.97111 27.3233 4.84301 28.1503L4.65086 29.6136C4.26657 32.3493 4.20252 35.1486 4.39467 37.8843C4.52276 39.7929 4.77896 41.7652 5.29136 43.1648V45.646C5.29136 46.9184 6.31615 48 7.6612 48H14.6426C15.7315 48 16.6281 47.3002 16.8843 46.2822L31.4877 46.9821H31.8079C31.872 46.9821 31.936 46.9821 32.0001 46.9821C32.0641 46.9821 32.1282 46.9821 32.1922 46.9821H32.5125L47.1158 46.2822C47.372 47.3002 48.3327 48 49.3575 48H56.3389C57.6199 48 58.7088 46.9821 58.7088 45.646V43.1648C59.2212 41.7652 59.4774 39.7929 59.6055 37.8843C59.7976 35.1486 59.6695 32.3493 59.3493 29.6136L59.1571 28.2139C59.029 27.3869 58.7088 26.6871 58.2604 26.1781H61.1427C61.7191 26.1145 62.1034 25.6055 61.9753 25.0965ZM15.2191 33.3036L11.312 35.4667C10.6075 35.8484 9.77484 35.5303 9.45459 34.8305L7.0207 29.2955C6.7645 28.7865 7.34095 28.2139 7.85335 28.4684L15.155 31.8403C15.7955 32.1584 15.7955 32.9855 15.2191 33.3036ZM24.7625 17.3984H26.0435C25.0827 17.9074 22.841 23.4424 22.841 23.4424H19.5104C20.7914 20.1341 24.7625 17.3984 24.7625 17.3984ZM31.8079 41.4471C31.8079 41.4471 18.0372 32.8583 17.717 32.8583L31.8079 37.1845V41.4471ZM32.2563 41.4471V37.1209L46.3472 32.7946C46.0269 32.8583 32.2563 41.4471 32.2563 41.4471ZM56.9794 29.2955L54.4815 34.8305C54.1612 35.5303 53.3286 35.8484 52.6241 35.4667L48.7811 33.3036C48.2046 32.9855 48.2046 32.0948 48.8451 31.8403L56.1468 28.4684C56.6592 28.2776 57.2356 28.7865 56.9794 29.2955Z"
                fill="#ff9100"
              ></path>
            </svg>
          </div>
          <div className="drive-empty-text">У вас нет транспорта</div>
        </div>
      ) : (
        <div className="drive-vehicle-list">
          {vehicles.map((v) => (
            <div key={v.id} className="drive-vehicle-card">
              <div className="drive-vehicle-img-wrap">
                <img 
                  className="drive-vehicle-img" 
                  src={CEF.getVehicleURL ? CEF.getVehicleURL(v.model) : require("../../assets/onyx-drive.png")} 
                  alt={v.name}
                />
              </div>
              <div className="drive-vehicle-header">
                <span className="drive-vehicle-name">{v.name}</span>
                <div className="drive-vehicle-status">
                  {getStatusIcon(v.onSpawn)}
                  <span>{v.onSpawn ? "На улице" : "В гараже"}</span>
                </div>
              </div>
              <div className="drive-vehicle-info">
                <div className="drive-vehicle-number">
                  Номер: {formatVehicleNumber(v.number)}
                </div>
                {v.fuel !== undefined && (
                  <div className="drive-vehicle-fuel">
                    Топливо: {Math.floor(v.fuel)}%
                  </div>
                )}
                {v.health !== undefined && (
                  <div className="drive-vehicle-health">
                    Состояние: {Math.floor(v.health)}%
                  </div>
                )}
              </div>
              <div className="drive-vehicle-actions">
                {v.x && v.y ? (
                  <button 
                    className="drive-btn drive-btn-gps" 
                    onClick={() => setGPS(v.x, v.y)}
                    title="Отметить на GPS"
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path 
                        d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" 
                        fill="currentColor"
                      />
                    </svg>
                  </button>
                ) : (
                  <button 
                    className="drive-btn drive-btn-respawn" 
                    onClick={() => callVehicle(v.id)}
                    title="Вызвать транспорт"
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path 
                        d="M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7c.05-.23.09-.46.09-.7s-.04-.47-.09-.7l7.05-4.11c.54.5 1.25.81 2.04.81 1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3c0 .24.04.47.09.7L8.04 9.81C7.5 9.31 6.79 9 6 9c-1.66 0-3 1.34-3 3s1.34 3 3 3c.79 0 1.5-.31 2.04-.81l7.12 4.16c-.05.21-.08.43-.08.65 0 1.61 1.31 2.92 2.92 2.92 1.61 0 2.92-1.31 2.92-2.92s-1.31-2.92-2.92-2.92z" 
                        fill="currentColor"
                      />
                    </svg>
                  </button>
                )}
                <button 
                  className="drive-btn drive-btn-lock" 
                  onClick={() => toggleLock(v.id)}
                  title="Открыть/Закрыть"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path 
                      d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z" 
                      fill="currentColor"
                    />
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}; 