declare global {
    const mp: {
        Vector3: new (x: number, y: number, z: number) => Vector3Mp;
        objects: {
            new(model: string, position: Vector3Mp, options?: {
                dimension?: number;
                rotation?: Vector3Mp;
            }): ObjectMp;
        };
    };

    interface Vector3Mp {
        x: number;
        y: number;
        z: number;
    }

    interface ObjectMp {
        position: Vector3Mp;
        dimension: number;
        rotation: Vector3Mp;
    }
}

export {};
