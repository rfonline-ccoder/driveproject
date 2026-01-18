import { langStringDefault } from "./lang/index";
export const FIGHT_LIST:{
    /** Название локации */
    name: string;
    /** Центр */
    pos: {x: number, y: number, z: number};
    /** Радиус */
    radius: number;
    /** Место спавна синей команды */
    blueTeamPos: {x: number, y: number, z: number};
    /** Угол поворота синей команды */
    blueTeamH: number;
    /** Место спавна красной команды */
    redTeamPos: {x: number, y: number, z: number};
    /** Угол поворота красной команды */
    redTeamH: number;
}[] = [
        { 
            name: langStringDefault("fight.7c4b307325d8c055be71e1826df8c3e7"), 
            pos: {x: 2388.67, y: 3093.93, z: 48.15}, 
            radius: 180, 
            blueTeamPos: {x: 2426.76, y: 3153.68, z: 48.22}, 
            blueTeamH: 145,             
            redTeamPos: {x: 2350.60, y: 3034.18, z: 48.15},
            redTeamH: 323,
        },
        { 
            name: langStringDefault("fight.a9a040ad28fbe34f57ce1a5dd257a587"), 
            pos: {x: 1057.955, y: 2252.995, z: 49.11}, 
            radius: 110, 
            blueTeamPos: {x: 1041.81, y: 2280.00, z: 49.63}, 
            blueTeamH: 181,             
            redTeamPos: {x: 1074.10, y: 2225.99, z: 49.11},
            redTeamH: 27,
        },
        { 
            name: langStringDefault("fight.b16581cd93ed0c75e82d60af0eb2ee27"), 
            pos: {x: -1066.455, y: -2788.045, z: 44.56}, 
            radius: 200, 
            blueTeamPos: {x: -1012.16, y: -2777.92, z: 48.06}, 
            blueTeamH: 143,             
            redTeamPos: {x: -1082.59, y: -2815.23, z: 48.06},
            redTeamH: 327,
        },
        { 
            name: langStringDefault("fight.95fd63dbc15fe124cd1fa4d4e8fad7b6"), 
            pos: {x: -553.705, y: 5312.88, z: 70.32}, 
            radius: 200, 
            blueTeamPos: {x: -529.32, y: 5377.28, z: 70.32}, 
            blueTeamH: 112,             
            redTeamPos: {x: -578.09, y: 5248.48, z: 70.47},
            redTeamH: 339,
        },
        { 
            name: langStringDefault("fight.975a9d4b46bd46dad7198205fd363200"), 
            pos: {x: -529.14, y: -1689.065, z: 18.59}, 
            radius: 200, 
            blueTeamPos: {x: -576.00, y: -1641.39, z: 19.41}, 
            blueTeamH: 190,             
            redTeamPos: {x: -482.28, y: -1736.74, z: 18.59},
            redTeamH: 84,
        },
        { 
            name: langStringDefault("fight.4b4bee043d86afff42431d3e1ccc4dbd"), 
            pos: {x: -43.035, y: -2660.665, z: 6.01}, 
            radius: 210, 
            blueTeamPos: {x: 34.59, y: -2661.48, z: 6.01}, 
            blueTeamH: 96,             
            redTeamPos: {x: -120.66, y: -2659.85, z: 6.01},
            redTeamH: 268,
        },        
        { 
            name: langStringDefault("fight.b5b06db473fdc31182e32c9d98bc2a26"), 
            pos: {x: 227.64, y: -3227.17, z: 40.54}, 
            radius: 130, 
            blueTeamPos: {x: 233.84, y: -3154.29, z: 40.53}, 
            blueTeamH: 175,             
            redTeamPos: {x: 220.84, y: -3296.19, z: 40.54},
            redTeamH: 358,
        },
        { 
            name: langStringDefault("fight.d83ad63677cde219acb15d1fe141c455"), 
            pos: {x: -1113.42, y: 4923.52, z: 217.92}, 
            radius: 180, 
            blueTeamPos: {x: -1159.44, y: 4923.78, z: 224.11}, 
            blueTeamH: 271,             
            redTeamPos: {x: -1045.71, y: 4908.95, z: 210.44},
            redTeamH: 47,
        },
        { 
            name: langStringDefault("fight.0785f7c8b82944bc4db40fec21d43d42"), 
            pos: {x: 1349.19, y: 4347.44, z: 43.19}, 
            radius: 120, 
            blueTeamPos: {x: 1329.00, y: 4295.21, z: 37.26}, 
            blueTeamH: 327,             
            redTeamPos: {x: 1366.05, y: 4384.51, z: 44.33},
            redTeamH: 153,
        },
]