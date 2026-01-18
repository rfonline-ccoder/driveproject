declare module '@/modules/RAGE/rage' {
    export interface RAGEInterface {
        Server(eventName: string, ...args: any[]): void;
        Client(eventName: string, ...args: any[]): void;
        Command(command: string): void;
    }

    const RAGE: RAGEInterface;
    export default RAGE;
}