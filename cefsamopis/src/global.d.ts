// src/global.d.ts

interface MP {
    events: {
        add(event: string, callback: (...args: any[]) => void): void;
        call(event: string, ...args: any[]): void;
        remove(event: string, callback?: (...args: any[]) => void): void;
    };
    trigger(eventName: string, ...args: any[]): void;
}

interface Window {
    store: any;
    mp?: MP; // Объявляем mp как необязательный
    router: any;
    customevent?: {
        triggerCef(eventName: string, data: string): void;
    };
}