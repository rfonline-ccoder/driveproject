export interface Weapon_Type {
    current: number,
    max: number,
}

export interface Punishment_Type {
    admin: string,
    reason: string,
    time: number,
}

export interface Vehicle_Type {
    speedType: number,
    speed: number,
    petrol: number,
    maxPetrol: number,
    gear: number,
    mileage: number,
    turns: number,
    locked: boolean,
    engine: boolean,
}

export interface Quest_Type {
    title: string,
    text: string,
    reward: number,
}

export interface Interect_Type {
    title: string,
    description: string,
}

export interface Lvl_Type {
    current: number,
    exp: { current: number, need: number }
}

export interface Capture_Type {
    attack: { name: string, score: number },
    defense: { name: string, score: number },
    time: number,
}

export interface BattlePass_Type {
    currentExp: number,
    ending: number,
    freeExp: { exp: number, time: number },
    quests: BattlePassQuests_type,
    rating: BattlePassRating_type[],
    list: BattlePassList_type[]
}

export interface BattlePassQuests_type {
    list: { id: number, award: number, title: string, description: string, progress: { current: number, need: number } }[],
    unical: {
        id: number, award: number, update: number, title: string, description: string, progress: { current: number, need: number }
    }
}

export interface BattlePassRating_type {
    position: { value: number, state: number },
    name: string,
    id: number,
    lvl: number,
    lvlPass: number,
    quests: number
}

export interface BattlePassList_type {
    lvl: number,
    exp: number,
    free: {
        type: string,
        awards?: []
    },
    premium: {
        type: string,
        awards?: {
            id: number,
            img: string,
            count: number,
            take: boolean,
        }[],
        img?: string,
        count?: number,
        text?: string,
        take?: boolean,
    }
}