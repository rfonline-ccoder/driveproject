export interface IContainer {
    object: any; // Объект гриба
    position: any; // Позиция объекта
    shape?: any; // Колшейп (опционально)
    config: IMushroomConfig; // Конфигурация гриба
}

export interface IDiverSystem {
    getContainers(): IContainer[];
}

export interface IMushroomConfig {
    ITEM_ID: number;
    MODEL: string;
    POSITION: Vector3Mp;
    DIMENSION: number;
    INTERACTION_RADIUS: number;
    ANIMATION: {
        TASK: string;
        DURATION: number;
        TEXT: string;
        HEADING: boolean;
    };
    RESPAWN_TIME: number;
}
