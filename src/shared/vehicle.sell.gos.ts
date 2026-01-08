import { langStringDefault } from "./lang/index";

export const VEHICLE_SELL_GOS_CONFIG = {
    model: "a_m_m_prolhost_01",
    name: langStringDefault("vehicle.sell.gos.74582efec384c834e2a08b4eb151b512"),
    pos: {x: -1657.18, y: -818.59, z: 10.16},
    heading: 157,
    distanceForSell: 30
}

export interface VehicleSellItemBase {
    /** Точка где будет стоять машина. Используйте координаты для плоского маркера */
    pos: {x: number, y: number, z: number};
    /** Точка где будет стоять текст. Используйте обычные координаты */
    textPos: {x: number, y: number, z: number};
    /** Угол поворота ТС, чтобы машины стояли ровно */
    heading: number;
}

/** Радиус маркера точки */
export const VEHICLE_SELL_POS_RADIUS = 3;
/** Насколько далеко может отойти продавец от точки продажи */
export const VEHICLE_SELL_PLAYER_RADIUS = 100;


export const VEHICLE_SELL_CONFIG: VehicleSellItemBase[] = [
    // {pos: {x: 0, y: 0, z: 0}, textPos: {x: 0, y: 0, z: 0}}
    {pos: {x: -1602.67, y: -886.40, z: 8.68}, textPos: {x: -1600.32, y: -882.37, z: 9.69}, heading: 323},
    {pos: {x: -1607.23, y: -882.27, z: 8.64}, textPos: {x: -1605.40, y: -878.11, z: 9.67}, heading: 316},
    {pos: {x: -1611.81, y: -878.30, z: 8.70}, textPos: {x: -1609.99, y: -873.96, z: 9.71}, heading: 319},
    {pos: {x: -1616.78, y: -874.58, z: 8.68}, textPos: {x: -1614.45, y: -869.80, z: 9.74}, heading: 319},
    {pos: {x: -1621.30, y: -870.33, z: 8.68}, textPos: {x: -1619.54, y: -866.22, z: 9.73}, heading: 321},
    {pos: {x: -1626.17, y: -866.53, z: 8.68}, textPos: {x: -1624.13, y: -862.16, z: 9.74}, heading: 319},
    {pos: {x: -1630.99, y: -862.71, z: 8.67}, textPos: {x: -1628.92, y: -858.30, z: 9.74}, heading: 320},
    {pos: {x: -1636.91, y: -857.59, z: 8.67}, textPos: {x: -1634.56, y: -852.74, z: 9.75}, heading: 319},
    {pos: {x: -1641.63, y: -853.55, z: 8.65}, textPos: {x: -1639.15, y: -848.68, z: 9.70}, heading: 320},
    {pos: {x: -1646.13, y: -849.40, z: 8.62}, textPos: {x: -1644.15, y: -845.01, z: 9.66}, heading: 319},
    {pos: {x: -1650.85, y: -845.32, z: 8.58}, textPos: {x: -1648.69, y: -840.49, z: 9.71}, heading: 321},
    {pos: {x: -1655.67, y: -841.54, z: 8.65}, textPos: {x: -1653.41, y: -836.78, z: 9.73}, heading: 318},
    {pos: {x: -1660.07, y: -837.46, z: 8.67}, textPos: {x: -1657.92, y: -832.71, z: 9.74}, heading: 320},

    {pos: {x: -1608.32, y: -888.44, z: 8.50}, textPos: {x: -1610.78, y: -893.35, z: 9.26}, heading: 140},
    {pos: {x: -1613.43, y: -884.73, z: 8.50}, textPos: {x: -1615.32, y: -889.11, z: 9.26}, heading: 127},
    {pos: {x: -1617.70, y: -880.38, z: 8.54}, textPos: {x: -1620.28, y: -885.56, z: 9.24}, heading: 140},
    {pos: {x: -1622.69, y: -876.72, z: 8.53}, textPos: {x: -1625.07, y: -881.47, z: 9.27}, heading: 139},
    {pos: {x: -1627.46, y: -872.89, z: 8.53}, textPos: {x: -1629.63, y: -877.46, z: 9.28}, heading: 141},
    {pos: {x: -1631.87, y: -868.52, z: 8.54}, textPos: {x: -1634.35, y: -873.60, z: 9.27}, heading: 139},
    {pos: {x: -1638.06, y: -863.47, z: 8.54}, textPos: {x: -1639.98, y: -867.95, z: 9.30}, heading: 140},
    {pos: {x: -1642.60, y: -859.47, z: 8.54}, textPos: {x: -1644.50, y: -863.74, z: 9.31}, heading: 139},
    {pos: {x: -1647.54, y: -855.74, z: 8.52}, textPos: {x: -1649.24, y: -859.89, z: 9.31}, heading: 139},
    {pos: {x: -1651.98, y: -851.53, z: 8.45}, textPos: {x: -1653.87, y: -855.75, z: 9.27}, heading: 140},
    {pos: {x: -1656.80, y: -847.58, z: 8.47}, textPos: {x: -1658.71, y: -851.92, z: 9.26}, heading: 140},
    {pos: {x: -1661.39, y: -843.60, z: 8.53}, textPos: {x: -1663.29, y: -847.87, z: 9.28}, heading: 139},
    {pos: {x: -1666.21, y: -839.70, z: 8.52}, textPos: {x: -1668.28, y: -844.13, z: 9.28}, heading: 140},
]
