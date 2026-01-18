export interface QuestConfig {
    id: string;
    name: string;
    description: string;
    reward: {
        money: number;
        exp: number;
    };
    steps: QuestStep[];
}

export interface QuestStep {
    id: string;
    name: string;
    description: string;
    type: QuestStepType;
    data: any;
}

export type QuestStepType = "talkWithNpc" | "collectItems" | "reachLocation"; 