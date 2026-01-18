import { spawnContainer } from './container';
import { IContainer, IDiverSystem } from './types';

export class DiverSystem implements IDiverSystem {
    private static instance: DiverSystem | null = null;
    private containers: IContainer[] = [];

    private constructor() {
        this.init();
    }

    public static getInstance(): DiverSystem {
        if (!DiverSystem.instance) {
            DiverSystem.instance = new DiverSystem();
        }
        return DiverSystem.instance;
    }

    private init(): void {
        try {
            // Спавним все контейнеры
            this.containers = spawnContainer();
        } catch (error) {
            console.error('Error initializing DiverSystem:', error);
        }
    }

    public getContainers(): IContainer[] {
        return this.containers;
    }
}

// Экспортируем экземпляр для обратной совместимости
export const diverSystem = DiverSystem.getInstance();
