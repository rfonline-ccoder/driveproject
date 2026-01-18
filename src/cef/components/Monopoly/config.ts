import { LangString } from "../../modules/lang";
export const FIRM_ID_TO_BRAND_IMAGE = new Map<number, string>([
    [1, "apple"],
    [2, "samsung"],
    [4, "kfc"],
    [5, "mac"],
    [7, "ps"],
    [8, "xbox"],
    [10, "bmw"],
    [11, "mercedes"],
    [13, "lv"],
    [15, "gucci"],
    [17, "chanel"],
    [19, "fleeca"],
    [20, "maze"],
    [23, "bc"],
])

export const FIRM_ID_TO_COST = new Map<number, number>([
    [1, 500],
    [2, 550],
    [4, 600],
    [5, 650],
    [7, 700],
    [8, 800],
    [10, 900],
    [11, 950],
    [13, 1000],
    [15, 1200],
    [17, 1500],
    [19, 1500],
    [20, 1700],
    [23, 2000],
])

export interface IFieldDesc {
    title: string
    desc: string
}
export const FIELD_ID_TO_HINT = new Map<number, IFieldDesc>([
    [0, {desc: LangString("components.Monopoly.config.37329defa5913239b26a491a5f99eb98"), title: LangString("components.Monopoly.config.809750a0a8c7fb20153ed17c8abbf90e")}],
    [3, {desc: LangString("components.Monopoly.config.fae6e3c0c3aa46deb4803ea96bb7c815"), title: LangString("components.Monopoly.config.a4e1eaf041fe916d05f231d5b8eaaf89")}],
    [6, {desc: LangString("components.Monopoly.config.d5a473e35004363d94ec7dc89ec8915b"), title: LangString("components.Monopoly.config.8cd9ea843cf7a7308025ef748fa8115e")}],
    [9, {desc: LangString("components.Monopoly.config.687ef439e12a4f1941a6c92464ae97e4"), title: LangString("components.Monopoly.config.ec43934ef380d424151465e99dcfede1")}],
    [12, {desc: LangString("components.Monopoly.config.55686a555b2c27058f5bc50978b0fb6b"), title: LangString("components.Monopoly.config.a8068cc230278cce575c82cb9d99529e")}],
    [14, {desc: LangString("components.Monopoly.config.04d2751ab485b9627a2296c121f5cb86"), title: LangString("components.Monopoly.config.b7060b25bc74f8e1108bb7d7a3f5133f")}],
    [16, {desc: LangString("components.Monopoly.config.bfe97b83527e84d7d15fac36e24f1c9a"), title: LangString("components.Monopoly.config.aa23e0a9a70f9f0dabde5c62e47f355f")}],
    [18, {desc: LangString("components.Monopoly.config.08bb420da2816e3f22fb9341c16e41ea"), title: LangString("components.Monopoly.config.7bef4ecfc6f40895c05ee0654dbe8bb6")}],
    [21, {desc: LangString("components.Monopoly.config.49409b0fd49244d0ad45e154573fad2d"), title: LangString("components.Monopoly.config.4e1becd05eda60929c57dfae575e3f49")}],
    [22, {desc: LangString("components.Monopoly.config.5a9bffd7f09a347e11743cc24223f0ce"), title: LangString("components.Monopoly.config.3d1a2e724e34d11a01c0852ef5b7cbc5")}],
])

export const PLAYER_IDX_TO_IMAGE = new Map<number, string>([
    [0, "boat"],
    [1, "car"],
    [2, "scooter"],
    [3, "skate"],
])

export const FIRM_ID_TO_CARD_COLOR = new Map<number, string>([
    [1, "red"],
    [2, "red"],
    [4, "aqua"],
    [5, "aqua"],
    [7, "blue"],
    [8, "blue"],
    [10, "purple"],
    [11, "purple"],
    [13, "sky"],
    [15, "sky"],
    [17, "sky"],
    [19, "rose"],
    [20, "rose"],
    [23, "rose"],
])