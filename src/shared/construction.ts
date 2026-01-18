import { langStringDefault } from "./lang/index";
export interface constructionSessionItem {
    id: number,
    name: string,
    pass: boolean
}

export interface constructionMySessionItem {
    id: number,
    name: string,
    status: boolean,
    owner?: boolean
}

/** Разрешить подключатся после запуска сессии */
export const ALLOW_JOIN_AFTER_START = true;
export const CONSTRUCTION_REGISTER_POS = {x: -668.25, y: 214.85, z: 80.96}
/** Сколько минимум игроков должно быть для запуска */
export const CONSTRUCTION_MIN_FOR_START = 2;
/** Сколько максимум может быть игроков */
export const CONSTRUCTION_MAX = 4;

export const CONSTRUCTION_DRESS_MALE:[number, number, number][] = [[3, 0, 0],
    [8, 1, 0],
    [11, 1, 11],
    [1, 0, 0],
    [4, 89, 19],
    [6, 24, 0],
];
export const CONSTRUCTION_DRESS_FEMALE:[number, number, number][] = [
    [3, 0, 0],
    [8, 1, 1],
    [11, 14, 6],
    [1, 0, 0],
    [4, 92, 19],
    [6, 66, 0],
    [100, 120, 0],
    [101, 5, 0],
    [106, 1, 0],
]

export const CONSTRUCTION_HOUSES: { setSecond: number, pos: { x: number, y: number, z: number, h: number }, name: string, sets: [string, number, number, number, number, string, string, number, number?][], reward: number }[] = [
    {
        setSecond: 300,
        name: langStringDefault("construction.4b10caea95868ebbd13de2eca84ecdc0"),
        pos: {x: -792.80, y: 320.53, z: 127.04, h: 182},
        reward: 86000,
        sets: [
            ["pp_floor1", -787.48, 321.0757, 127.14, 0, langStringDefault("construction.5f07d1e309c9f93a3477a4cadbe825ec"), "WORLD_HUMAN_GARDENER_PLANT", 10, 1],
            ["pp_floor2", -783.9006, 318.7404, 127.14, 0, langStringDefault("construction.232b0770cdf5f889ccacea07c541215f"), "WORLD_HUMAN_GARDENER_PLANT", 10, 1],
            ["pp_floor3", -780.076, 318.7404, 127.14, 0, langStringDefault("construction.fdd47834e8afbf0cdf33f7fe52a4c1d3"), "WORLD_HUMAN_GARDENER_PLANT", 10, 1],
            ["pp_floor4", -778.1946, 318.7404, 127.14, 0, langStringDefault("construction.a0358a62357f7e9b3bab9168db8ee7d3"), "WORLD_HUMAN_GARDENER_PLANT", 10, 1],
            ["pp_floor5", -775.2689, 318.7404, 127.14, 0, langStringDefault("construction.d50e13c386c5179817a56a049dbeb905"), "WORLD_HUMAN_GARDENER_PLANT", 10, 1],
            ["pp_floor6", -775.7347, 318.7404, 127.14, 0, langStringDefault("construction.2ab84c72533b54c52db5064aed1d4db3"), "WORLD_HUMAN_GARDENER_PLANT", 10, 1],
            ["pp_floor7", -775.7347, 327.3982, 127.14, 0, langStringDefault("construction.7cf30ac20b0b26f3b3ae7fee6b9d5ae9"), "WORLD_HUMAN_GARDENER_PLANT", 10, 1],
            ["pp_floor8", -778.6219, 327.3982, 127.14, 0, langStringDefault("construction.ab103fc73a2293421e3079894fd08520"), "WORLD_HUMAN_GARDENER_PLANT", 10, 1],
            ["pp_floor9", -776.2374, 330.5549, 127.14, 0, langStringDefault("construction.17b389906978fb4e9eb338a6efeb5eff"), "WORLD_HUMAN_GARDENER_PLANT", 10, 1],
            ["pp_floor10", -787.4617, 328.8468, 127.14, 0, langStringDefault("construction.b5eca94106e9e1f6b82b14659d0ba4a1"), "WORLD_HUMAN_GARDENER_PLANT", 10, 1],
            ["pp_floor11", -783.7022, 328.3, 127.14, 0, langStringDefault("construction.3717a0d5c896d02e54ce7b1d010086ad"), "WORLD_HUMAN_GARDENER_PLANT", 10, 1],
            ["pp_floor12", -780.0383, 328.3, 127.14, 0, langStringDefault("construction.e05ef914e04708a4e988c1f46bfbdcbb"), "WORLD_HUMAN_GARDENER_PLANT", 10, 1],
            ["pp_floor13", -778.1489, 328.3, 127.14, 0, langStringDefault("construction.d0a91a527b6196051ba5e582445a24e2"), "WORLD_HUMAN_GARDENER_PLANT", 10, 1],
            ["pp_floor14", -773.9064, 333.7294, 127.14, 0, langStringDefault("construction.341151b75a66ef701924933782e8daee"), "WORLD_HUMAN_GARDENER_PLANT", 10, 1],
            ["pp_floor15", -769.773, 334.8942, 127.14, 0, langStringDefault("construction.13a8ed0b7fcd50d574eee7873407fad7"), "WORLD_HUMAN_GARDENER_PLANT", 10, 1],
            ["pp_floor16", -767.7822, 337.6885, 127.14, 0, langStringDefault("construction.513e96df77986a1068bf8eb5b6250f79"), "WORLD_HUMAN_GARDENER_PLANT", 10, 1],
            ["pp_floor17", -770.8292, 337.1935, 127.14, 0, langStringDefault("construction.5a8c047e58ee498de62e31606cfe52aa"), "WORLD_HUMAN_GARDENER_PLANT", 10, 1],
            ["pp_wall1", -790.6187, 319.5262, 127.14, 88, langStringDefault("construction.5ce72de12acc88a41bc3fa1767c7d1a4"), "WORLD_HUMAN_HAMMERING", 10, 2],
            ["pp_wall2", -789.3102, 323.6355, 127.14, 353, langStringDefault("construction.434725ec828d74e0c4b7b15ccc01fe0b"), "WORLD_HUMAN_HAMMERING", 10, 2],
            ["pp_wall3", -787.4655, 324.6894, 127.14, 96, langStringDefault("construction.cd51d0ff6422ecfc847a7f7637024290"), "WORLD_HUMAN_HAMMERING", 10, 2],
            ["pp_wall4", -789.3287, 325.7908, 127.14, 182, langStringDefault("construction.109725a9f592795c9fd3cedd2b7b25fc"), "WORLD_HUMAN_HAMMERING", 10, 2],
            ["pp_wall5", -790.0692, 328.319, 127.14, 93, langStringDefault("construction.c9c05df0f88105de47c24d2238e3df7c"), "WORLD_HUMAN_HAMMERING", 10, 2],
            ["pp_wall6", -785.418, 331.7086, 127.14, 359, langStringDefault("construction.bb1853029b1c2f3f188486d157b689aa"), "WORLD_HUMAN_HAMMERING", 10, 2],
            ["pp_wall7", -779.5437, 330.6489, 127.14, 356, langStringDefault("construction.4de74e85182ca4c1f7a7e0eeb6e1796a"), "WORLD_HUMAN_HAMMERING", 10, 2],
            ["pp_wall8", -774.2369, 331.459, 127.14, 358, langStringDefault("construction.f15fb2299865f347935444394ef75afb"), "WORLD_HUMAN_HAMMERING", 10, 2],
            ["pp_wall9", -773.8049, 326.1978, 127.14, 270, langStringDefault("construction.7e39dd932b0e1221f16c66b0f79a784c"), "WORLD_HUMAN_HAMMERING", 10,2],
            ["pp_wall10", -773.8049, 317.7644, 127.14, 270, langStringDefault("construction.506be6695bdf8d73507d71aacc7c350b"), "WORLD_HUMAN_HAMMERING", 10, 2],
            ["pp_wall11", -776.147, 314.5254, 127.14, 184, langStringDefault("construction.7537fb414f8deb4d372382d09d829cd3"), "WORLD_HUMAN_HAMMERING", 10, 2],
            ["pp_wall12", -780.5873, 314.2187, 127.14, 231, langStringDefault("construction.b725440b0f21e224fa7670f3055807fd"), "WORLD_HUMAN_HAMMERING", 10, 2],
            ["pp_wall13", -787.3307, 316.3463, 127.14, 88, langStringDefault("construction.249123b169a1f17eafbad7b8e081cd99"), "WORLD_HUMAN_HAMMERING", 10, 2],
            ["pp_wall14", -789.3861, 318.601, 127.14, 181, langStringDefault("construction.b4b3d0fcc56ddcb076396af3ff727636"), "WORLD_HUMAN_HAMMERING", 10, 2],
            ["pp_wall15", -777.7453, 324.7846, 127.14, 99, langStringDefault("construction.7616d6e4107ba64485b59c912e34d228"), "WORLD_HUMAN_HAMMERING", 10,2],
            ["pp_wall16", -777.9772, 332.547, 127.14, 181, langStringDefault("construction.6be9b1efc39d39ace2ef3d5615227897"), "WORLD_HUMAN_HAMMERING", 10, 2],
            ["pp_wall17", -779.3784, 333.5221, 127.14, 86, langStringDefault("construction.8666a6dbd22acaf328a815a0cf3e0d84"), "WORLD_HUMAN_HAMMERING", 10, 2],
            ["pp_wall18", -776.8394, 334.6281, 127.14, 359, langStringDefault("construction.e58ae1a5dbf5154aba66e8df8640b435"), "WORLD_HUMAN_HAMMERING", 10, 2],
            ["pp_wall19", -773.7628, 337.7965, 127.14, 91, langStringDefault("construction.68413dd2c4eb4f5741982df200c364c8"), "WORLD_HUMAN_HAMMERING", 10, 2],
            ["pp_wall20", -769.863, 339.9488, 127.14, 357, langStringDefault("construction.63aad7fccb28f325a476551d85c755ec"), "WORLD_HUMAN_HAMMERING", 10, 2],
            ["pp_wall21", -766.056, 336.4696, 127.14, 271, langStringDefault("construction.78ede0d6df7871708511a5d9f405e1e9"), "WORLD_HUMAN_HAMMERING", 10, 2],
            ["pp_wall22", -769.4066, 332.6429, 127.14, 171, langStringDefault("construction.b17ef6467969a4ad672c0dafaac61c9c"), "WORLD_HUMAN_HAMMERING", 10, 2],
            ["pp_door1", -790.5096, 321.0173, 127.14, 0, langStringDefault("construction.4e402afc4496392e145ec063a37cfd1d"), "CODE_HUMAN_MEDIC_TEND_TO_DEAD", 10, 3],
            ["pp_door2", -776.1579, 331.6445, 127.14, 0, langStringDefault("construction.128f5f84cf7128bcf466687afde8c088"), "CODE_HUMAN_MEDIC_TEND_TO_DEAD", 10, 3],
            ["pp_kitchen1", -784.2786, 330.5264, 127.14, 0, langStringDefault("construction.04a4e7b16179e404ccf7bef78adca04f"), "CODE_HUMAN_MEDIC_TEND_TO_DEAD", 10, 4],
            ["pp_kitchen2", -788.6039, 328.5783, 127.14, 0, langStringDefault("construction.840f79d16bb192bbe536c28408e77573"), "CODE_HUMAN_MEDIC_TEND_TO_DEAD", 10, 4],
            ["pp_stroykabed", -771.0731, 336.9496, 127.14, 0, langStringDefault("construction.d7cc55c36ed650dd3aca599a39f5d3e1"), "CODE_HUMAN_MEDIC_TEND_TO_DEAD", 10, 4],
            ["pp_stroykabedraz", -773.6128, 335.3019, 127.14, 0, langStringDefault("construction.f5421747e83241ad5390dce4d2a5c6a5"), "CODE_HUMAN_MEDIC_TEND_TO_DEAD", 10, 4],
            ["pp_stroykabeddec", -771.7029, 332.9954, 127.14, 0, langStringDefault("construction.fc648739e995be97fafc0691b291d599"), "CODE_HUMAN_MEDIC_TEND_TO_DEAD", 10, 4],
            ["pp_kitchendec", -783.7343, 326.3725, 127.14, 0, langStringDefault("construction.8de3296f0853253f46164c18ec852549"), "CODE_HUMAN_MEDIC_TEND_TO_DEAD", 10, 5],
            ["pp_mainlounge", -778.3633, 317.5556, 127.14, 0, langStringDefault("construction.bb0d4e0a97274efa0ce7e4317d8c2ea3"), "CODE_HUMAN_MEDIC_TEND_TO_DEAD", 10, 5],
            ["pp_maindec", -774.7797, 324.3287, 127.14, 0, langStringDefault("construction.c1092c928c6adfdbace6185ed42c06f5"), "CODE_HUMAN_MEDIC_TEND_TO_DEAD", 10, 5],
            ["pp_decorderevo", -789.1453, 322.7384, 127.14, 0, langStringDefault("construction.22f8987a9db79652969968bba6e7376a"), "CODE_HUMAN_MEDIC_TEND_TO_DEAD", 10, 5],
        ]
    }
]