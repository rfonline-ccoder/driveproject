// PED для задания (позиция, модель)
export const orderPed = {
  x: 154.24, //154.24, -1335.33, 29.20, 52
  y: -1335.33, 
  z: 29.20, 
  heading: 52,
  model: "csb_agent",
  blipID: 279,
  blipColor: 1,
};

// Задержка на повторное задание (в минутах)
export const deliveryOrderDelay = 1;

// Позиции девушек
export const girlsPositions = [
  { x: -148.46, y: -1465.92, z: 33.34, heading: 41 },
  { x: 345.43, y: -1094.94, z: 29.41, heading: 182 },
];

// Модели девушек
export const girlsModels = ["ig_tonya", "a_f_y_tourist_02", "ig_tracydisanto"];

// Позиции доставки
export const deliveryPositions = [
  { x: 504.07, y: -602.87, z: 23.85 },
  { x: -743.57, y: -2281.62, z: 12.16 },
  { x: 211.41, y: -2018.84, z: 17.64 },
];

// Количество денег за доставку
export const deliverySalary = 5000;
