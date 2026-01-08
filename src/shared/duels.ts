/** Оружие, которое можно выбрать для дуелей. Указанное оружие должно быть прописано в конфиге инвентаря */
export const DUELS_WEAPON: string[] = [
    "weapon_appistol",
    "weapon_pistol", "weapon_minismg",
    "weapon_revolver",
    "weapon_smg",
    "weapon_heavyshotgun",
    "weapon_assaultrifle_mk2",
    "weapon_combatmg",
];

/** Точка регистрации на дуэли. Указывать с Z минус 1, то есть координата для обычной метки */
export const DUELS_REGISTER_POS = {x: -266.82, y: -2035.07, z: 29.15};

/** Точка размещения доски с рейтингом */
export const DUELS_TABLE_DATA: [Vector3Mp, number] = [{x: -268.36, y: -2037.1, z: 30.5}, 161]

/** Локации, где будет проходить дуэль. По 2 координаты и угол поворота, как будет стоять игрок */
export const DUELS_FIGHT_POS: {
    pos1: {x: number, y: number, z: number},
    pos2: {x: number, y: number, z: number},
    heading1: number,
    heading2: number,
}[] = [
        // Крыша старой больки
        { pos1: {x: 390.92, y: -1417.83, z: 77.17}, pos2: {x: 339.39, y: -1375.18, z: 77.17}, heading1: 48.28, heading2: 227.62 },
        // Элизиан-Айленд порт №1
        { pos1: {x: 463.44, y: -2782.11, z: 6.04}, pos2: {x: 494.41, y: -2799.90, z: 6.04}, heading1: 238.45, heading2: 58.49 },
        // Сайпрес-Флэтс Крыша
        { pos1: {x: 1029.15, y: -2206.48, z: 51.05}, pos2: {x: 1023.67, y: -2251.95, z: 51.05}, heading1: 175.96, heading2: 354.69 },
        // Хавик Крыша
        { pos1: {x: 333.01, y: -59.87, z: 153.29}, pos2: {x: 347.26, y: -20.09, z: 153.29}, heading1: 336.33, heading2: 156.04}
    ]