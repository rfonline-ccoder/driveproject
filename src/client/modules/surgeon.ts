import { CustomEvent } from "./custom.event";
import { NpcSpawn, npcDialog } from "./npc.dialog";
import { LangString } from "./lang";

// Создаем специальный НПС хирурга с обработчиком
const surgeonNpc = new NpcSpawn(
    new mp.Vector3(300.02, -599.00, 43.26), 
    6, 
    "s_m_m_doctor_01", 
    LangString("static.npc.e60705d9392568a29d19fa4389c4e919"), 
    () => {
        // Обработчик взаимодействия с хирургом
        npcDialog.openDialog(
            LangString("surgeon.dialog.greeting"),
            [
                LangString("surgeon.dialog.surgery_option"),
                LangString("surgeon.dialog.cancel")
            ],
            (index) => {
                if (index === 0) {
                    // Вызываем серверный ивент для операции
                    CustomEvent.triggerServer('surgeon:startSurgery');
                }
                npcDialog.closeDialog();
            },
            LangString("static.npc.e60705d9392568a29d19fa4389c4e919"),
            "surgeon"
        );
    },
    10, // range
    0,  // dimension
    2   // rangeColshape
);

// Устанавливаем анимацию
surgeonNpc.anim = "WORLD_HUMAN_CLIPBOARD_FACILITY"; 