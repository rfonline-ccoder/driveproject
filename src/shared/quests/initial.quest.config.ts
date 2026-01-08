import { QuestConfig } from "./interfaces/quest.config";
import { INITIAL_NPC_ID } from "../../server/modules/advancedNpc/config/initial.npc";

export const INITIAL_QUEST_ID = "initial_quest";

export const initialQuestConfig: QuestConfig = {
    id: INITIAL_QUEST_ID,
    name: "initial.quest.name",
    description: "initial.quest.description",
    reward: {
        money: 1000,
        exp: 100
    },
    steps: [
        {
            id: "initial_quest_step_1",
            name: "initial.quest.step1.name",
            description: "initial.quest.step1.description",
            type: "talkWithNpc",
            data: {
                npcId: INITIAL_NPC_ID,
                dialogId: "initial_quest_dialog_step1"
            }
        }
    ]
}; 