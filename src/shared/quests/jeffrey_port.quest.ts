import { QuestConfig } from './interfaces/quest.interface';

export const JeffreyPortQuest: QuestConfig = {
    id: 'jeffrey_port',
    title: 'Знакомство с Джеффри',
    description: 'Первый квест, знакомство с Джеффри Портом и получение начальной информации о городе',
    stages: [
        {
            id: 'meet_jeffrey',
            type: 'talk_to_npc',
            target: 'jeffrey_port',
            description: 'Найдите и поговорите с Джеффри Портом'
        },
        {
            id: 'city_info',
            type: 'dialog_choice',
            description: 'Узнайте информацию о городе',
            requiredPreviousStage: 'meet_jeffrey'
        },
        {
            id: 'first_task',
            type: 'delivery',
            description: 'Выполните первое поручение Джеффри',
            requiredPreviousStage: 'city_info'
        }
    ],
    rewards: {
        money: 500,
        experience: 100
    },
    requirements: {
        minLevel: 1,
        maxLevel: 5
    }
}; 