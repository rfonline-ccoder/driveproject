import { langStringDefault } from "./lang/index";
// export const MULTIHOUSE_ENTER_COORDS = {x: -774.98, y: 312.34, z: 85.70}
// export const MULTIHOUSE_PARKING_ENTER = {x: -791.54, y: 332.35, z: 84.42}

export interface HousesTeleportsItem {name: string, carExit: {x: number, y: number, z: number}, carH: number, pos: {x: number, y: number, z: number}, posH: number, inside: {x: number, y: number, z: number}, insideH: number, rooms: [number, number, number, number][]}

export const HOUSES_TELEPORT_SEPARATOR = 1000

export const HousesTeleportsList:HousesTeleportsItem[] = [
    {name: langStringDefault("houses.b5740feb5902aeeb971bd3cfa6af1515"), pos: {x: -772.91, y: 312.45, z: 84.70}, posH: 174, carExit: {x: -796.12, y: 320.12, z: 84.69}, carH: 184, inside: {x: -793.91, y: 332.37, z: 45.56}, insideH: 350, rooms: [[-792.27,339.63,45.56,90],[-795.48,339.52,45.56,265],[-792.47,347.13,45.56,84],[-795.66,347.00,45.56,271],[-800.60,350.70,45.56,280],[-799.09,351.87,45.56,180],[-794.16,352.16,45.56,179],[-789.26,352.21,45.56,175],[-787.46,351.12,45.56,84]]
    },
    {
        name: langStringDefault("houses.6e5d1d300573da9d054c600c3d99b50c"),
        pos: {x: -1447.48, y: -537.72, z: 33.74},
        posH: 210,
        carExit: {x: -1449.22, y: -513.89, z: 30.58},
        carH: 33,
        inside: {x: -793.91, y: 332.37, z: 45.56},
        insideH: 350,
        rooms: [
            [-792.27,339.63,45.56,90],
            [-795.48,339.52,45.56,265],
            [-792.47,347.13,45.56,84],
            [-795.66,347.00,45.56,271],
            [-800.60,350.70,45.56,280],
            [-799.09,351.87,45.56,180],
            [-794.16,352.16,45.56,179],
            [-789.26,352.21,45.56,175],
            [-787.46,351.12,45.56,84]
        ]
    },
    {
        name: langStringDefault("houses.8d744caae9cfbca7b3096c6841e56234"),
        pos: {x: -595.91, y: 37.10, z: 42.61},
        posH: 174,
        carExit: {x: -623.55, y: 56.63, z: 42.73},
        carH: 89,
        inside: {x: -793.91, y: 332.37, z: 45.56},
        insideH: 350,
        rooms: [
            [-792.27,339.63,45.56,90],
            [-795.48,339.52,45.56,265],
            [-792.47,347.13,45.56,84],
            [-795.66,347.00,45.56,271],
            [-800.60,350.70,45.56,280],
            [-799.09,351.87,45.56,180],
            [-794.16,352.16,45.56,179],
            [-789.26,352.21,45.56,175],
            [-787.46,351.12,45.56,84]
        ]
    },
]
