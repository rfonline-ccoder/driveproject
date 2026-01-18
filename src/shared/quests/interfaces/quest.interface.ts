export interface QuestStage {
    id: string;
    type: 'talk_to_npc' | 'dialog_choice' | 'delivery' | 'collect' | 'kill' | 'interact';
    target?: string;
    description: string;
    requiredPreviousStage?: string;
}

export interface QuestRewards {
    money?: number;
    experience?: number;
    items?: Array<{id: string; count: number}>;
}

export interface QuestRequirements {
    minLevel?: number;
    maxLevel?: number;
    completedQuests?: string[];
    reputation?: {[fractionId: string]: number};
}

export interface QuestConfig {
    id: string;
    title: string;
    description: string;
    stages: QuestStage[];
    rewards?: QuestRewards;
    requirements?: QuestRequirements;
    faction?: string;
    repeatable?: boolean;
    hidden?: boolean;
} 