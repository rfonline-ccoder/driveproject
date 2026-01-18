/** Сколько времени будет активен варн за выход из игры в наручниках */
export const CUFF_LEAVE_WARN_DAYS = 10
/** Сколько времени jail за выход из игры в наручниках */
export const CUFF_LEAVE_JAIL_MINUTES = 180

/** Количество минут за одну звезду розыска */
export const JAIL_MINUTES_PER_STAR = 12
/** Максимальный уровень розыска */
export const MAX_WANTED_LEVEL = 5;
/** Координаты админской тюрьмы */
export const ADMIN_PRISON_COORD = {x: 1641.21, y: 2570.45, z: 45.56}
/** Радиус админской тюрьмы */
export const ADMIN_PRISON_RADIUS = 30
/** Daten aus einem regulären Gefängnis */
export const PRISON_DATA: [Vector3Mp, number, Vector3Mp] = [{x: 1686.48, y: 2515.00, z: 45.56}, 310, {x: 1849.25, y: 2585.41, z: 44.67}];
/** Standort aller PCs zur Verhaftung des Spielers */
export const JAIL_PC_COORDS: {x: number, y: number, z: number}[] = [{x: 1690.71, y: 2593.26, z: 44.58}, {x: 472.11, y: -974.96, z: 22.31}, {x: 2510.00, y: -354.03, z: 104.69}, {x: 1857.34, y: 3685.44, z: 29.26}, {x: -441.60, y: 6012.94, z: 26.99}]

/** Mindestbetrag pro Minute*/
export const ADV_JAIL_FREE_COST_MIN = 400;
/** Максимальная сумма за минуту*/
export const ADV_JAIL_FREE_COST_MIN_MORE = 700;
/** Сколько минут осталось чтобы считать по максималке*/
export const ADV_JAIL_FREE_COST_MIN_MORE_TIME = 45;

/** Сколько процентов от суммы будет капать на руки адвокату */
export const ADV_MONEY_PERCENT_TO_USER = 20;

/** Сколько минут добавляется при попытке побега */
export const TRY_RUN_ADD_TIME = 5;

/** Сколько максимально минут администратор может выдать наказание. На админов 5-6 ЛВЛ это не расспространяется */
export const JAIL_ADMIN_MAX_MIN = 500;