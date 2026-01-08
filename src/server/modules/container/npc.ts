import {ServerNpc} from "../advancedNpc";
import {registerDialog} from "../advancedNpc/dialogs/dialogs";
import {
    CONTAINER_NPC_ID,
    CONTAINER_NPC_NAME,
    CONTAINER_NPC_PARAMETERS,
} from "./conteinerEnums";

const CONTAINER_DIALOG_ID = 'conteiner';
const exchangeNpc = new ServerNpc(CONTAINER_NPC_ID, CONTAINER_NPC_PARAMETERS, CONTAINER_DIALOG_ID);

// Контейнер нпс


registerDialog({
    id: CONTAINER_DIALOG_ID,
    characterName: CONTAINER_NPC_NAME,
    nodes: [
        {
            id: 0,
            npcReplies: [
                { text: 'Привет! Мы тут устраиваем розыгрыши брошенных контейнеров. Никогда не знаешь, что там может быть внутри. Если тебе интересно, ты можешь принять участие. Что скажешь?' }
            ],
            answers: [
                {
                    text: 'Да, давай',
                    toNode: 2
                }
            ]
        },
        {
            id: 2,
            npcReplies: [
                { text: "Каждый день, в 18:00 стартует аукцион контейнеров, победителем становится участник, сделавший последнюю ставку. В одном из четырех контейнеров гарантировано содержится крайне ценный приз." }
            ],
            answers: [
                { text: 'Спасибо', isExit: true,}
            ]
        }
    ]
})