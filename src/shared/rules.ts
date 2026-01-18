import { langStringDefault } from "./lang/index";
import { DEFAULT_VEHICLE_PLAYER_LIMIT } from "./economy";

export type rulesType = "ban" | "kick" | "mute" | "warn" | "jail";
export type rulesTimeType = "m" | "h" | "d";
export type ruleItem = [number, string, rulesType, rulesTimeType, number]
export const rules: string [] = [langStringDefault("rules.600ddafe8ca0201a14e62d5fd97456f9")
    
]


//! Настройки стартового диалога. Этот диалог покажется лишь однажды игроку после первого создания персонажа
/** Текст стартового диалога */
export const START_DIALOG = langStringDefault("rules.6477e4853c4bf62b325101c640512da7")
/** Сколько минут будет показыватся текст */
export const START_DIALOG_CLOSE_TIME = 10;
/** Текст на кнопке */
export const START_DIALOG_ACCEPT = langStringDefault("rules.a249a047c1f259757989a19cc913707a");


export const helpInfo: [string, string][] = [
    
    [langStringDefault("rules.83b1ac4da196633f8314fd6fc3b30a05"), langStringDefault("rules.7c76b96a99abdd01c70f4915412d2589")],
    
    [langStringDefault("rules.8678987077bb1211f4bca2a11d933214"),langStringDefault("rules.3211a8c58c43135252890a6df98807e0")],
    
    [langStringDefault("rules.63532f467301dcf87a4b07ca1b5b5857"), langStringDefault("rules.68464697fe58738f557bbac275bb0b6d")],

    [langStringDefault("rules.e1f65e736a2d32a41307e60215a57c35"), langStringDefault("rules.b1261785fdc593fc66c0d3c7f735a609", DEFAULT_VEHICLE_PLAYER_LIMIT)],

    [langStringDefault("rules.0192e1618273996650834739aebca409"), langStringDefault("rules.d7b785aff67bd330a9634b8e87b39f84")],

    [langStringDefault("rules.c605e43a67f1fc2b5ad41f88f7b32119"),langStringDefault("rules.96c67dd4aec8c0edb3d3935e656962ac") ],
    
    [langStringDefault("rules.e865f2f78d222289e47d6260b52b82f2"), langStringDefault("rules.0c80ab6a7b18d914be5f2eda542a0bd7")],

    [langStringDefault("rules.cc7787af001808ea396e4ac491617738"), langStringDefault("rules.06ec900d8e891b9746842302a32add5e")],

    [langStringDefault("rules.506ed0fc81a0101eadafb985cd7c660a"),langStringDefault("rules.636e43e55645f0dc444ffb829ed1c655")],


]