// Lang file ready
import { langStringDefault } from "./lang/index";
import {JobId} from "./jobs";
import {BUSINESS_TYPE} from "./business";
import {LicenceType} from "./licence";
import {OWNER_TYPES} from "./inventory";
import {systemUtil} from "./system";
export const DEFAULT_USER_ACHIEV: [number, number] = [0, 0]


export type UserAchievmentItem = typeof DEFAULT_USER_ACHIEV
export type UserAchievmentData = {[param in UserAchievmentKey]?: UserAchievmentItem}
export interface AchievementItemBase {
    key: UserAchievmentKey,
    /** Название ачивки */
    name: string,
    /** Описание ачивки */
    desc: string,
    /** Сколько нужно выполнить задания чтобы достижение было выполнено */
    max: number,
    /** Награда при получении достижения */
    reward: {
        /** Выдать предметы при получении награды */
        item?:number[];
        /** Выдать деньги при получении награды */
        money?:number;
        /** Выдать опыт при получении награды */
        exp?:number;
        /** Выдать донат валюту при получении награды */
        donate?:number;
    }
}

/** Интерфейс заработка денег на работе */
export interface AchievementItemJob extends AchievementItemBase { type: "jobmoney" | "jobexp"; jobId?: JobId }
/** Интерфейс отыгранного времени на сервере */
export interface AchievementItemPlayTime extends AchievementItemBase { type: "playTime" }
/** Проехать на такси */
export interface AchievementItemTaxi extends AchievementItemBase { type: "taxiDriverCount" | "taxiPassengerCount" | "taxiDriverSum" | "taxiPassengerSum" }
/** Задание в инкаске */
export interface AchievementItemGR6 extends AchievementItemBase { type: "gr6count" | "gr6sum" }
/** Задание в дальнобойщиках */
export interface AchievementItemDeliver extends AchievementItemBase { type: "deliverCount" | "deliverSum" }
/** Дуэли */
export interface AchievementItemDuel extends AchievementItemBase { type: "duelCount" | "duelSum" }
/** Победа в БР */
export interface AchievementItemBR extends AchievementItemBase { type: "brCount" | "brSum" }
/** Победа в гонках */
export interface AchievementItemRace extends AchievementItemBase { type: "raceWinPLace" | "raceFirst" | "raceSum" }
/** Покупка в бизнесах */
export interface AchievementItemBiz extends AchievementItemBase { type: "buyShopSum", typeBiz?: BUSINESS_TYPE, subtypeBiz?:number }
/** Использование предмета */
export interface AchievementItemUse extends AchievementItemBase { type: "useItem", item_id: number[] }
/** Получение лицензии */
export interface AchievementItemLicense extends AchievementItemBase { type: "giveLicense", license: LicenceType[] }
/** Получение лицензии */
export interface AchievementItemDocument extends AchievementItemBase { type: "giveDocument", document: string[] }
/** Ловля рыбы */
export interface AchievementItemFish extends AchievementItemBase { type: "fishCount" }
/** Вскрыть ТС */
export interface AchievementItemVehJack extends AchievementItemBase { type: "vehJack" }
/** Угнать ТС для Ламара */
export interface AchievementItemVehJackLamar extends AchievementItemBase { type: "vehJackLamar" }
/** Выполнить другое достижение (НЕ ИСПОЛЬЗОВАТЬ ДЛЯ ВРЕМЕННЫХ ДОСТИЖЕНИЙ) */
export interface AchievementItemComplete extends AchievementItemBase { type: "achieveComplete", achieve?:UserAchievmentKey[] }
/** Познакомится */
export interface AchievementItemMeet extends AchievementItemBase { type: "newMeet" }
/** Купить дом */
export interface AchievementItemBuyHouse extends AchievementItemBase { type: "buyHouse" }
/** Прописать человека */
export interface AchievementItemResidentHouse extends AchievementItemBase { type: "inviteResident" }
/** Оказаться прописаным в доме */
export interface AchievementItemBeResidentHouse extends AchievementItemBase { type: "beResident" }
/** Оказаться прописаным в доме */
export interface AchievementItemFlat extends AchievementItemBase { type: "flatCount" | "flatSum" }
/** Продать ТС */
export interface AchievementItemVehSell extends AchievementItemBase { type: "vehSellGos" | "vehSellPlayer" }
/** Переместить предмет */
export interface AchievementItemMove extends AchievementItemBase { type: "itemMove", owner_types?: OWNER_TYPES[] }
/** Принять участие в МП */
export interface AchievementItemEvent extends AchievementItemBase { type: "eventEnter" }
/** Заработок по безработице */
export interface AchievementItemNoWork extends AchievementItemBase { type: "noWorkMoneySum" }
/** Наработать очки по дрифту */
export interface AchievementItemDrift extends AchievementItemBase { type: "driftPoints" }
/** Наработать очки по дрифту */
export interface AchievementItemHunt extends AchievementItemBase { type: "animalHunt" }
/** Казино */
export interface AchievementItemCasino extends AchievementItemBase { type:
    /** Количество побед где либо кроме крупье */
        "casinoWinCount"
        /** Сумма побед где либо кроме крупье */
        | "casinoWinSum"
        /** Количество побед в рулетке */
        | "casinoRouletteWinCount"
        /** Сумма побед в рулетке */
        | "casinoRouletteWinSum"
        /** Количество побед в костях */
        | "casinoDiceWinCount"
        /** Сумма побед в рулетке */
        | "casinoDiceWinSum"
        /** Количество побед в слотах */
        | "casinoSlotsWinCount"
        /** Сумма побед в рулетке */
        | "casinoSlotsWinSum"
        /** Сколько дилер на костях провёл успешных игр */
        | "casinoDiceDealerWinCount"
        /** Комиссия диллера в костях */
        | "casinoDiceDealerWinSum"
}

export type AchievementItem = AchievementItemJob | AchievementItemPlayTime | AchievementItemTaxi | AchievementItemGR6 | AchievementItemDeliver | AchievementItemDuel | AchievementItemBR | AchievementItemRace | AchievementItemBiz | AchievementItemUse | AchievementItemLicense | AchievementItemDocument | AchievementItemFish | AchievementItemVehJack | AchievementItemVehJackLamar | AchievementItemComplete | AchievementItemMeet | AchievementItemBuyHouse | AchievementItemResidentHouse | AchievementItemBeResidentHouse | AchievementItemFlat | AchievementItemVehSell | AchievementItemMove | AchievementItemEvent | AchievementItemNoWork | AchievementItemDrift | AchievementItemCasino | AchievementItemHunt

/** Ключи */
export type UserAchievmentKey = "24hours" | "48hours" | "1hours" | "2hours" | "jobferma" | "jobferma2" | "jobferma3" | "jobbuilder" | "jobbuilder1" | "jobbuilder2" | "jobwash" | "jobwash1" | "jobwash2" | "jobtoni" | "jobtoni1" | "jobtoni2" | "72hours" | "500hours" | "buyhouse" | "buylic" | "buylic1" | "Fishman" | "duelman" | "duelman1" | "freeworkman" | "meet" | "adminevent" | "invitehouse" | "jobmoneyall" | "247magazine" | "buytunning" | "buyweapons" | "winsbattle" | "buyclotches" | "winsplacerace" | "winsrace" | "sellcarsruki" | "sellcarsgos" | "passtaxi" | "drivetaxi" | "drivetruck" | "vzlommachin" | "buylic2" | "otdelkahati" | "otdelkahati1" | "achiev" | "achiev1" | "achiev2" | "duelstemp" | "racetemp" | "healtemp" | "drinktemp" | "eattemp" | "narkotemp" | "247magazinetemp" | "buyclotchestemp" | "buytunningtemp" | "buyaptekatemp" | "buyfueltemp" | "buyprokattemp" | "buytatu" | "modweaponstemp" | "fishtemp" | "worktemp1" | "worktemp2" | "worktemp3" | "worktemp4" | "taxipastemp" | "meettemp" | "vehvzlomtemp" | "jobtimetemp" | "canoiltemp" | "buyweaponstemp" | "buybarbertemp" | "drinkvodkatemp" | "eatnaggtemp" | "eatcheestemp" | "drinkcofetemp" | "drinenergytemp" | "eatappletemp" | "eatbanantemp" | "eatpotfreetemp" | "masfishtemp" | "putinsotragetemp" | "drinkrichtemp" | "drinkvinetemp" | "drinkpivotemp" | "buylic3" | "buylic4" | "buylic5" | "buybarber" | "driftpoint1" | "driftpoint2" | "driftpoint3" | "rouleteCountWins" | "rouleteCountWins100" | "diceWinsCount20" | "diceWinsCount100" | "slotWinsCount20" | "slotWinsCount100" | "rouleteWinsSum2" | "rouleteWinsSum15" | "diceWinsSum2" | "diceWinsSum25" | "slotsWinsSum2" | "slotsWinsSum50" | "usecartpirat" | "usecarttreasures" | "usecartlocman"

/** Список постоянных достижений. Можно добавлять, нельзя удалять */
export const ACHIEVEMENT_LIST:AchievementItem[] = [
    { key: "24hours", name: langStringDefault("achievements.f56c457d68dfba1429360fd1d7abc5d6"), desc: langStringDefault("achievements.0239496f41d5efbddade08786d662043"),  max: 24, reward: {money: 3000}, type: "playTime" },
    { key: "48hours", name: langStringDefault("achievements.caab6b93d6f7982be67ab483fdb0a95f"), desc: langStringDefault("achievements.ae3059c1df614fe94a037a7740ed0986"),  max: 48, reward: {money: 7000}, type: "playTime" },
    { key: "72hours", name: langStringDefault("achievements.58b11c26564bc4b345c8771e82060609"), desc: langStringDefault("achievements.fb490abce14159981174119a749344e4"),  max: 72, reward: {money: 10000}, type: "playTime" },
    { key: "500hours", name: langStringDefault("achievements.3c6579ee33ed1131f89817eba2a3a8d5"), desc: langStringDefault("achievements.ff3dccf75b02e545b3ef9f5e98e5be4a"),  max: 500, reward: {money: 500000}, type: "playTime" },
    { key: "jobferma", name: langStringDefault("achievements.45fa7a90056ed11b75adf0ddf0c2f055"), desc: langStringDefault("achievements.5243342fb5a9ff4d63bd0b5014506fee", systemUtil.numberFormat(3000)), max: 3000, reward: { money: 1000 }, type: "jobmoney", jobId: "garden"},
    { key: "jobferma2", name: langStringDefault("achievements.25830b7a5334e1f4aee75aa235373a56"), desc: langStringDefault("achievements.8c8cf2532872ce2d2c25f02dced75cd2", systemUtil.numberFormat(6000)), max: 6000, reward: { money: 2000 }, type: "jobmoney", jobId: "garden"},
    { key: "jobferma3", name: langStringDefault("achievements.dca34e027b789b8de4a03ccb65f95aa8"), desc: langStringDefault("achievements.8f5e9b9e1084f664b6cf683df34f0d98", systemUtil.numberFormat(12000)), max: 12000, reward: { money: 3000 }, type: "jobmoney", jobId: "garden"},
    { key: "jobbuilder", name: langStringDefault("achievements.5091e679d02c1270f6bd892838dee1b8"), desc: langStringDefault("achievements.8977f31a1760939b114d1e83a4ed5a82", systemUtil.numberFormat(3000)), max: 3000, reward: { money: 1000 }, type: "jobmoney", jobId: "builder"},
    { key: "jobbuilder1", name: langStringDefault("achievements.37e2fb6cedd5e44893d5bc28361f10fb"), desc: langStringDefault("achievements.e6285b9ee7f318d0847ec29383449bcf", systemUtil.numberFormat(6000)), max: 6000, reward: { money: 2000 }, type: "jobmoney", jobId: "builder" },
    { key: "jobbuilder2", name: langStringDefault("achievements.755740df5739944402cb6ee30d14d169"), desc: langStringDefault("achievements.b9abb1fabe56d02b7d5a2e1307a0511d", systemUtil.numberFormat(12000)), max: 12000, reward: { money: 3000 }, type: "jobmoney", jobId: "builder" },
    { key: "jobwash", name: langStringDefault("achievements.eb3b31bce42e8c662705897fdcf90147"), desc: langStringDefault("achievements.f10ed02ff2425f26d2352964e84599db", systemUtil.numberFormat(2000)), max: 2000, reward: { money: 1000 }, type: "jobmoney", jobId: "cleaning" },
    { key: "jobwash1", name: langStringDefault("achievements.9962c57667ae4ecf9b215ea5ba4bf925"), desc: langStringDefault("achievements.ce199d3b2b3a23adad8fbea981130527", systemUtil.numberFormat(4000)), max: 4000, reward: { money: 1500 }, type: "jobmoney", jobId: "cleaning" },
    { key: "jobwash2", name: langStringDefault("achievements.2b4a665d890fca71b0c0ef50d471ed70"), desc: langStringDefault("achievements.a11d3a3dba1fe81b57a92bfebb5e0582", systemUtil.numberFormat(8000)), max: 8000, reward: { money: 2000 }, type: "jobmoney", jobId: "cleaning" },
    { key: "jobtoni", name: langStringDefault("achievements.fa0af32407bfe6ac5556db50de221928"), desc: langStringDefault("achievements.f277f67dcff608d9ca370a3fa6943c81", systemUtil.numberFormat(3000)), max: 3000, reward: { money: 1000 }, type: "jobmoney", jobId: "marihuana" },
    { key: "jobtoni1", name: langStringDefault("achievements.013b77cca5efa469c5767b6a760161b4"), desc: langStringDefault("achievements.06f9ffd9c310fafdbca31d20de03f277", systemUtil.numberFormat(6000)), max: 6000, reward: { money: 2000 }, type: "jobmoney", jobId: "marihuana" },
    { key: "jobtoni2", name: langStringDefault("achievements.8fbd1a22dbd88ef637b51f8e759866bd"), desc: langStringDefault("achievements.e02bae5252e71adc1ad1533d4585d527", systemUtil.numberFormat(12000)), max: 12000, reward: { money: 3000 }, type: "jobmoney", jobId: "marihuana" },
    { key: "buyhouse", name: langStringDefault("achievements.a5a5c25a47ce50c8694d4cbcee46d89c"), desc: langStringDefault("achievements.649b1dc4dbf61bfe4b65fc8ae0899873"), max: 1, reward: { exp: 2 }, type: "buyHouse"},
    { key: "buylic", name: langStringDefault("achievements.f6e2afe495a5846b8f48256addce74a5"), desc: langStringDefault("achievements.94b1f1093ad930d3b9d73c7162dbe08c"), max: 1, reward: { exp: 2 }, type: "giveLicense", license:["car"]},
    { key: "buylic1", name: langStringDefault("achievements.9cedba12c26a5b743e693d429ab41004"), desc: langStringDefault("achievements.731aead342845b1c292c1bdc9b41c31d"), max: 1, reward: { exp: 2, item: [855] }, type: "giveLicense", license:["fishrod"]},
    { key: "buylic2", name: langStringDefault("achievements.3623309b4fc7c30a1180b2b1dfd9a4fb"), desc: langStringDefault("achievements.bb55c99a6c5dde904610c6426af7e5dc"), max: 1, reward: { exp: 2, item: [902], money: 500 }, type: "giveLicense", license:["med"]},
    { key: "buylic3", name: langStringDefault("achievements.3c4871aa45ea508dc7ab3b1e85f9f3b3"), desc: langStringDefault("achievements.9b5389f51b280e1a01f53a0eb5e0d939"), max: 1, reward: { exp: 2, money: 1500 }, type: "giveLicense", license:["weapon"]},
    { key: "buylic4", name: langStringDefault("achievements.68d2ab76e872b70ce244935c4faa7ff8"), desc: langStringDefault("achievements.8a5ae164c97e634176d4d3a946888667"), max: 1, reward: { exp: 1, money: 300 }, type: "giveLicense", license:["moto"]},
    { key: "buylic5", name: langStringDefault("achievements.e4088b9602513aee11e1c4186534c5e4"), desc: langStringDefault("achievements.0bb298135baeaa65a0e03afe3c422808"), max: 1, reward: { exp: 1, money: 3000 }, type: "giveLicense", license:["truck"]},
    { key: "Fishman", name: langStringDefault("achievements.e5d709d0000cc4a51e190a9ce3059840"), desc: langStringDefault("achievements.db0a71bf9316f013f362d124074dc91a", systemUtil.numberFormat(2000)), max: 2000, reward: { exp: 1, item: [211, 25] }, type: "fishCount"},
    { key: "duelman", name: langStringDefault("achievements.67de79b80fa2a60e274de7d2f6ef6748"), desc: langStringDefault("achievements.6cfb3ea29b2ac0693ef955b1ae845ee0"), max: 100, reward: { money: 10000, exp: 1 }, type: "duelCount"},
    { key: "duelman1", name: langStringDefault("achievements.af5b1300cef42adab7e20f5fd9dcb738"), desc: langStringDefault("achievements.eefedf1dab97d3d38907b92bd0e8b68b", systemUtil.numberFormat(100000)), max: 100000, reward: { item: [1102] }, type: "duelSum"},
    { key: "freeworkman", name: langStringDefault("achievements.36870add001331e150e5b7a798c95cbf"), desc: langStringDefault("achievements.04c5a13929c8b0420949937ee6af8df2", systemUtil.numberFormat(200000)), max: 200000, reward: { money: 5000, item: [2, 24] }, type: "noWorkMoneySum"},
    { key: "meet", name: langStringDefault("achievements.0e2ca56429e9d0167fe72737ae93dffa"), desc: langStringDefault("achievements.5154b0d739f21da778615f494f4e691d"), max: 100, reward: { money: 5000 }, type: "newMeet"},
    { key: "adminevent", name: langStringDefault("achievements.708e5ebea3c1c0947fde74c67b35fa29"), desc: langStringDefault("achievements.a8b58dc837136f610cc8b6bec489ac50"), max: 5, reward: { money: 10000 }, type: "eventEnter"},
    { key: "invitehouse", name: langStringDefault("achievements.e9f2c792e4f7d8687300d21dba0bb8c7"), desc: langStringDefault("achievements.24b544dca7880d4642a1d46c63c49558"), max: 5, reward: { exp: 2 }, type: "inviteResident"},
    { key: "jobmoneyall", name: langStringDefault("achievements.1b4c628567f70148bb68cce6c4792825"), desc: langStringDefault("achievements.e2233b96ff329deb5418eb3e9918047d", systemUtil.numberFormat(40000)), max: 40000, reward: { money: 10000, exp: 2 }, type: "jobmoney"},
    { key: "247magazine", name: langStringDefault("achievements.51201d142b952185276d88ec562def91"), desc: langStringDefault("achievements.32c712f9287395e3ee32e8e14dadc2df", systemUtil.numberFormat(100000)), max: 100000, reward: { money: 5000, exp: 1 }, type: "buyShopSum", typeBiz: BUSINESS_TYPE.ITEM_SHOP, subtypeBiz: 0},
    { key: "buytunning", name: langStringDefault("achievements.719ea7b9a0554142c1743eaa5a255e6f"), desc: langStringDefault("achievements.08af03d1466b14a0d8ba81a8c4ca49c2", systemUtil.numberFormat(1000000)), max: 1000000, reward: { item: [865, 815, 817] }, type: "buyShopSum", typeBiz: BUSINESS_TYPE.TUNING },
    { key: "buyweapons", name: langStringDefault("achievements.89eed7e67f6733d46d07c88db724fbbe"), desc: langStringDefault("achievements.cc98f254e9c7e9e78436d364faea468c", systemUtil.numberFormat(1000000)), max: 1000000, reward: { item: [532, 1601, 1101, 1102, 1005, 1100] }, type: "buyShopSum", typeBiz: BUSINESS_TYPE.ITEM_SHOP, subtypeBiz: 2},
    { key: "buyclotches", name: langStringDefault("achievements.fa9279c310c6d6395036c6029bb9c592"), desc: langStringDefault("achievements.f3d23ef4a5197c1b126887b5be81f8a2", systemUtil.numberFormat(1000000)), max: 1000000, reward: { item: [26], money: 10000, exp: 1 }, type: "buyShopSum", typeBiz: BUSINESS_TYPE.DRESS_SHOP},
    { key: "buytatu", name: langStringDefault("achievements.26ccfd56030814bbab95fce0c8103923"), desc: langStringDefault("achievements.cdd1091cfbda4c553b31627cf667a320", systemUtil.numberFormat(50000)), max: 50000, reward: { money: 5000, exp: 1 }, type: "buyShopSum", typeBiz: BUSINESS_TYPE.TATTOO_SALON},
    { key: "buybarber", name: langStringDefault("achievements.a19cbfa1b4347e03bada1580a31d263f"), desc: langStringDefault("achievements.c200bc048236674d422ef1dfdd20beec", systemUtil.numberFormat(50000)), max: 50000, reward: { money: 5000, exp: 1 }, type: "buyShopSum", typeBiz: BUSINESS_TYPE.BARBER},
    // { key: "winsbattle", name: langStringDefault("achievements.080c0cf70b13346cdd0e0d00d5d4d45a"), desc: langStringDefault("achievements.677b58c6d6edac81fd9261a84df22d02"), max: 20, reward: { item: [532, 1601, 1101, 1102, 1005, 1100, 860], money: 250000 }, type: "brCount"},
    { key: "winsplacerace", name: langStringDefault("achievements.b7bcfce21fd04861163db7f3a3529bd6"), desc: langStringDefault("achievements.644f9e985f99e534a58d2411eab080f4"), max: 100, reward: { item: [815], money: 50000, exp: 2 }, type: "raceWinPLace"},
    { key: "winsrace", name: langStringDefault("achievements.d5fbd3b9cf42345000b0aca699efdd66"), desc: langStringDefault("achievements.929177cc29bb544c68c907e46356b0b5"), max: 1, reward: { item: [815], money: 2000 }, type: "raceFirst"},
    { key: "sellcarsruki", name: langStringDefault("achievements.ba4db808beeb2c3bda59dc09a33ff866"), desc: langStringDefault("achievements.04eb63267958f03fbd764b62daa54468"), max: 5, reward: { item: [817, 815], money: 10000 }, type: "vehSellPlayer"},
    { key: "sellcarsgos", name: langStringDefault("achievements.a556d38f313b7638a8b4343deac8209f"), desc: langStringDefault("achievements.5946b48352651815ff005c714bc2458d"), max: 10, reward: { item: [817] }, type: "vehSellGos"},
    { key: "passtaxi", name: langStringDefault("achievements.ecfd724d41d3b5b2419e3518cd66282a"), desc: langStringDefault("achievements.d3c0acbe78210452eddef1e7c8d41bc2"), max: 100, reward: { item: [209, 29], money: 2000, exp: 2 }, type: "taxiPassengerCount"},
    { key: "drivetaxi", name: langStringDefault("achievements.2ad1228bf4e357888ace759075cb1fc9"), desc: langStringDefault("achievements.3712548d73a7a2785b1ff2ec11b5f9d7"), max: 100, reward: { item: [817, 815], money: 10000, exp: 1 }, type: "taxiDriverCount"},
    { key: "drivetruck", name: langStringDefault("achievements.0fba1d75068b2f20f2955617eda5da82"), desc: langStringDefault("achievements.5eec016f58a19922100e4026d47d62ab"), max: 100, reward: { money: 35000 }, type: "deliverCount"},
    { key: "vzlommachin", name: langStringDefault("achievements.2fad8af01f66d2a2b7b3e0ec0dd8ae8d"), desc: langStringDefault("achievements.73281d0621a59c406c7de7d276a5e3cf"), max: 100, reward: { money: 20000 }, type: "vehJackLamar"},
    { key: "otdelkahati", name: langStringDefault("achievements.e946871c1d60354d4f996e3e8c38b3cf"), desc: langStringDefault("achievements.b56b0c3edf317396f8862971961f849c"), max: 1, reward: { exp: 2, item: [24, 2] }, type: "flatCount"},
    { key: "otdelkahati1", name: langStringDefault("achievements.2e5d9d2e65f58996189fb02992e99a5c"), desc: langStringDefault("achievements.95edaa97c1ca32a1adc37ab2043f12a3"), max: 10, reward: { exp: 3, item: [24, 2] }, type: "flatCount"},
    { key: "achiev", name: langStringDefault("achievements.c5ad3569a32f8575b075e6cbd3e29806"), desc: langStringDefault("achievements.96c3fea422bc06c0a8811a191fb92d07"), max: 5, reward: { money: 5000, exp: 1 }, type: "achieveComplete", achieve: ["247magazine", "24hours", "48hours", "500hours", "72hours", "Fishman", "adminevent", "buyclotches", "buyhouse", "buylic", "buylic1", "buylic2", "buytunning", "buyweapons", "drivetaxi", "drivetruck", "duelman", "duelman1", "freeworkman", "invitehouse", "jobbuilder", "jobbuilder1", "jobbuilder2", "jobferma", "jobferma2", "jobferma3", "jobmoneyall", "jobtoni", "jobtoni1", "jobtoni2", "jobwash", "jobwash1", "jobwash2", "meet", "otdelkahati", "otdelkahati1", "passtaxi", "sellcarsgos", "sellcarsruki", "vzlommachin", "winsbattle", "winsplacerace", "winsrace", "buytatu", "buylic3", "buylic4", "buylic5", "buybarber", "driftpoint1", "driftpoint2", "driftpoint3"]},
    { key: "achiev1", name: langStringDefault("achievements.6035967298b0b9f2f102db0e6a08ccb4"), desc: langStringDefault("achievements.e7606c174596e4c4ec9b6f067fa9c4d6"), max: 20, reward: { money: 7000, exp: 1 }, type: "achieveComplete", achieve: ["247magazine", "24hours", "48hours", "500hours", "72hours", "Fishman", "adminevent", "buyclotches", "buyhouse", "buylic", "buylic1", "buylic2", "buytunning", "buyweapons", "drivetaxi", "drivetruck", "duelman", "duelman1", "freeworkman", "invitehouse", "jobbuilder", "jobbuilder1", "jobbuilder2", "jobferma", "jobferma2", "jobferma3", "jobmoneyall", "jobtoni", "jobtoni1", "jobtoni2", "jobwash", "jobwash1", "jobwash2", "meet", "otdelkahati", "otdelkahati1", "passtaxi", "sellcarsgos", "sellcarsruki", "vzlommachin", "winsbattle", "winsplacerace", "winsrace", "buytatu", "buylic3", "buylic4", "buylic5", "buybarber", "driftpoint1", "driftpoint2", "driftpoint3"]},
    { key: "achiev2", name: langStringDefault("achievements.647fb22801108435d34e8e8cc417b5da"), desc: langStringDefault("achievements.6f2e5ed8299b7255573ab54b65c03660"), max: 40, reward: { money: 10000 }, type: "achieveComplete", achieve: ["247magazine", "24hours", "48hours", "500hours", "72hours", "Fishman", "adminevent", "buyclotches", "buyhouse", "buylic", "buylic1", "buylic2", "buytunning", "buyweapons", "drivetaxi", "drivetruck", "duelman", "duelman1", "freeworkman", "invitehouse", "jobbuilder", "jobbuilder1", "jobbuilder2", "jobferma", "jobferma2", "jobferma3", "jobmoneyall", "jobtoni", "jobtoni1", "jobtoni2", "jobwash", "jobwash1", "jobwash2", "meet", "otdelkahati", "otdelkahati1", "passtaxi", "sellcarsgos", "sellcarsruki", "vzlommachin", "winsbattle", "winsplacerace", "winsrace", "buytatu", "buylic3", "buylic4", "buylic5", "buybarber", "driftpoint1", "driftpoint2", "driftpoint3"]},
    { key: "driftpoint1", name: langStringDefault("achievements.f5fd0956c0afdcc49c76c1a8531103cb"), desc: langStringDefault("achievements.7388551cbe1ea4e7eee0629621c8d992", systemUtil.numberFormat(150000)), max: 150000, reward: { money: 15000, item: [815, 817] }, type: "driftPoints" },
    { key: "driftpoint2", name: langStringDefault("achievements.f80d44914c504066c20c973fb0901288"), desc: langStringDefault("achievements.4805b178c9d64dc8b859d5eb2f285a6a", systemUtil.numberFormat(500000)), max: 500000, reward: { money: 25000, item: [815, 817] }, type: "driftPoints" },
    { key: "driftpoint3", name: langStringDefault("achievements.526a037ef43a5ff97834c3a4c89ee43a"), desc: langStringDefault("achievements.e8a84cec05da937f71eae33ce66283c0", systemUtil.numberFormat(1000000)), max: 1000000, reward: { money: 50000, item: [815, 817] }, type: "driftPoints" },
    { key: "rouleteCountWins", name: langStringDefault("achievements.9db56d37fb2f4af8c1b3252d50c629e0"), desc: langStringDefault("achievements.825bacb85b36466c6519703df20da2ea"), max: 20, reward: {exp: 2}, type: "casinoRouletteWinCount" },
    { key: "rouleteCountWins100", name: langStringDefault("achievements.cac95a28fa0d5d5c2d81fc321d529772"), desc: langStringDefault("achievements.60ed79fce2075b9873e3e097b80d6a26"), max: 100, reward: {exp: 3}, type: "casinoRouletteWinCount" },
    { key: "diceWinsCount20", name: langStringDefault("achievements.bd2d53b3fcf1739f5f52a25d9aea710d"), desc: langStringDefault("achievements.a8cf09bf995af22ad12f42e1731705c0"), max: 20, reward: {exp: 2}, type: "casinoDiceWinCount" },
    { key: "diceWinsCount100", name: langStringDefault("achievements.08830d573fa9751b991061829ee29b03"), desc: langStringDefault("achievements.f17d0f37c227d32e643496015f9d8145"), max: 100, reward: {exp: 3}, type: "casinoDiceWinCount" },
    { key: "slotWinsCount20", name: langStringDefault("achievements.a9cb3f408a2a315d5c70fe8fcce705df"), desc: langStringDefault("achievements.5e6adcf5b2b4464551a7315846c0efdc"), max: 20, reward: {exp: 2}, type: "casinoSlotsWinCount" },
    { key: "slotWinsCount100", name: langStringDefault("achievements.5725c0d1bc3c2a5356a158c38d05a8c9"), desc: langStringDefault("achievements.96a6aaec190087eb0b9666b3a4fad79b"), max: 100, reward: {exp: 3}, type: "casinoSlotsWinCount" },
    { key: "rouleteWinsSum2", name: langStringDefault("achievements.ed4f19cf1bf77397a746b27cdbbfa0b8"), desc: langStringDefault("achievements.a72c365d78951dbb52f721719f5f134f", systemUtil.numberFormat(2000)), max: 2000, reward: {exp: 2}, type: "casinoRouletteWinSum" },
    { key: "rouleteWinsSum15", name: langStringDefault("achievements.03a80efea8d3fd587ec9441560ee90bd"), desc: langStringDefault("achievements.c8997dea46e73a27c4b47d92ef222579", systemUtil.numberFormat(15000)), max: 15000, reward: {exp: 3}, type: "casinoRouletteWinSum" },
    { key: "diceWinsSum2", name: langStringDefault("achievements.e1befbbe75679a9339cd9910612ba8c0"), desc: langStringDefault("achievements.b98962988b9e3b4d1c980cc13867db10", systemUtil.numberFormat(2000)), max: 2000, reward: {exp: 2}, type: "casinoDiceWinSum" },
    { key: "diceWinsSum25", name: langStringDefault("achievements.2dd7d6fe27318e5bdcb7dce982387d65"), desc: langStringDefault("achievements.5e10ea8b38a708dfbad2af5fc595900c", systemUtil.numberFormat(25000)), max: 25000, reward: {exp: 3}, type: "casinoDiceWinSum" },
    { key: "slotsWinsSum2", name: langStringDefault("achievements.b13c72003e49246f0e289f2803b427d7"), desc: langStringDefault("achievements.c470551e5a1a6ed82a8727635a2de127", systemUtil.numberFormat(2000)), max: 2000, reward: {exp: 2}, type: "casinoSlotsWinSum" },
    { key: "slotsWinsSum50", name: langStringDefault("achievements.863dc6a70f963efd5f130b24ef214b35"), desc: langStringDefault("achievements.a4bb06a44e34f9ca54e5178d97cf7042", systemUtil.numberFormat(50000)), max: 50000, reward: {exp: 3}, type: "casinoSlotsWinSum" },
    // Zum Tauchen
    { key: "usecartpirat", name: langStringDefault("achievements.c70650ac76079b2ece568e99fe526fb8"), desc: langStringDefault("achievements.d6a3141856fcc2489ed231c3823317f9"), max: 1, reward: { money: 20000}, type: "useItem", item_id: [6526]},
    { key: "usecarttreasures", name: langStringDefault("achievements.5cc4f9a1ce608fa6d815b3ddf38dce12"), desc: langStringDefault("achievements.eee67f865949a783691cece9ce95c926"), max: 1, reward: { money: 50000}, type: "useItem", item_id: [6527]},
    { key: "usecartlocman", name: langStringDefault("achievements.7923b210473bc97e3897c3cbe45577e9"), desc: langStringDefault("achievements.0950ebaf6aa31fd324b695e1c6aee5cd"), max: 1, reward: { money: 100000}, type: "useItem", item_id: [6528]},
]

/** Liste der täglichen Erfolge. Kann hinzugefügt werden, kann nicht gelöscht werden */
export const ACHIEVEMENT_TEMP_LIST:AchievementItem[] = [
    { key: "1hours", name: langStringDefault("achievements.e422e31515699b546539e0d83f2b31b6"), desc: langStringDefault("achievements.b987cd4a9d4a199da5e24d03bf060ad1"), max: 1, reward: { money: 300, item: [1] }, type: "playTime"},
    { key: "2hours", name: langStringDefault("achievements.ac338caf7720988668acf04d401608f8"), desc: langStringDefault("achievements.d386b30c0df2f79aee4d0dc82631dc1b"), max: 2, reward: { money: 400, item: [21] }, type: "playTime"},
    { key: "duelstemp", name: langStringDefault("achievements.afe4cfe3526199408150386414fe1d27"), desc: langStringDefault("achievements.9bdb059b6257cfe0743c835615be6d6c"), max: 5, reward: { money: 1000, item: [1] }, type: "duelCount"},
    { key: "racetemp", name: langStringDefault("achievements.21938e3445619ac21cacace647ceb2a0"), desc: langStringDefault("achievements.9f9a605b06ea61f8830ca8fb19c974b7"), max: 1, reward: { money: 1000, item: [21] }, type: "raceWinPLace"},
    { key: "healtemp", name: langStringDefault("achievements.12bb370f3d8ff3707454556a0fb49115"), desc: langStringDefault("achievements.8a3e91856b62f75b75170c751912e327"), max: 1, reward: { money: 150, item: [1]}, type: "useItem", item_id: [902]},
    { key: "drinktemp", name: langStringDefault("achievements.44ad66fcc576b7756249965437973b40"), desc: langStringDefault("achievements.ca8d9c816b92d6e2941cfdb5fdf76ed4"), max: 1, reward: { money: 150, item: [21] }, type: "useItem", item_id: [209]},
    { key: "eattemp", name: langStringDefault("achievements.7d13b65bd3e199b19357ca4821c327fc"), desc: langStringDefault("achievements.837c7f62077fd9ad3032a7d912f21729"), max: 1, reward: { money: 150, item: [1] }, type: "useItem", item_id: [24, 2]},
    { key: "narkotemp", name: langStringDefault("achievements.0ff921c21faf2a1ef863bdf7af20dbfb"), desc: langStringDefault("achievements.8c66656524eba7a6785536553e7902ae"), max: 1, reward: { money: 200, item: [21] }, type: "useItem", item_id: [54]},
    { key: "247magazinetemp", name: langStringDefault("achievements.f83467edf0f120849e60299308e5e21b"), desc: langStringDefault("achievements.543f5432226ce69a70ce5becc629e7d2", systemUtil.numberFormat(1000)), max: 1000, reward: { money: 400, item: [1] }, type: "buyShopSum", typeBiz: BUSINESS_TYPE.ITEM_SHOP, subtypeBiz: 0 },
    { key: "buyclotchestemp", name: langStringDefault("achievements.cea2362dcc2e31fa1849f7c63dc8a70f"), desc: langStringDefault("achievements.ee51107d51673612079b1151d8034911", systemUtil.numberFormat(5000)), max: 5000, reward: { money: 1000, item: [21] }, type: "buyShopSum", typeBiz: BUSINESS_TYPE.DRESS_SHOP },
    { key: "buytunningtemp", name: langStringDefault("achievements.6f742c0506d29edf933914e2ca57fdce"), desc: langStringDefault("achievements.e207f47ba6393314adc4f5e9fd358733", systemUtil.numberFormat(500)), max: 500, reward: { item: [815] }, type: "buyShopSum", typeBiz: BUSINESS_TYPE.TUNING },
    { key: "buyaptekatemp", name: langStringDefault("achievements.449020d620a07782536c469744355577"), desc: langStringDefault("achievements.a3f0585c6ab1093cbf8752905a3272b4", systemUtil.numberFormat(2000)), max: 2000, reward: { item: [902], money: 500 }, type: "buyShopSum", typeBiz: BUSINESS_TYPE.ITEM_SHOP, subtypeBiz: 3 },
    { key: "buyfueltemp", name: langStringDefault("achievements.f4f8d1ae3bd3cace9b86d1a49f2ba5b5"), desc: langStringDefault("achievements.bf45dc4cf348c0249e4bdc6a7bd47e9e", systemUtil.numberFormat(500)), max: 500, reward: { item: [817], money: 100 }, type: "buyShopSum", typeBiz: BUSINESS_TYPE.FUEL, subtypeBiz: 0 },
    { key: "buyprokattemp", name: langStringDefault("achievements.1223f13a812933dc924f2b94d09f2836"), desc: langStringDefault("achievements.26c33311f52d8706993034b7fd3b368e", systemUtil.numberFormat(100)), max: 100, reward: { money: 50, item: [1] }, type: "buyShopSum", typeBiz: BUSINESS_TYPE.VEHICLE_SHOP, subtypeBiz: 0 },
    { key: "modweaponstemp", name: langStringDefault("achievements.24132fddace37522d4414f2c2f3117c4"), desc: langStringDefault("achievements.18d65470086746dd9f2706fcc8f52618"), max: 1, reward: { money: 500 }, type: "itemMove", owner_types: [23] },
    { key: "fishtemp", name: langStringDefault("achievements.6ff0684fc19e97d50ae579180f5ce1e9"), desc: langStringDefault("achievements.8884a27b9c291bc82d7f152794ed0a9c"), max: 10, reward: { money: 1000 }, type: "fishCount" },
    { key: "worktemp1", name: langStringDefault("achievements.fb4462d95f48a33861ee4da23b6613d0"), desc: langStringDefault("achievements.f9d5152315055605719d64e769503bc6", systemUtil.numberFormat(500)), max: 500, reward: { money: 500 }, type: "jobmoney", jobId: "builder" },
    { key: "worktemp2", name: langStringDefault("achievements.adb188c9d42b395c0366fb9f5587dc04"), desc: langStringDefault("achievements.930ca48805f980e807e6f1d61ee6bb04", systemUtil.numberFormat(500)), max: 500, reward: { money: 500 }, type: "jobmoney", jobId: "garden" },
    { key: "worktemp3", name: langStringDefault("achievements.5286d067bb006f9e887110c1cd519aee"), desc: langStringDefault("achievements.73785a1188e6bc40ed2b02853216f5cd", systemUtil.numberFormat(500)), max: 500, reward: { money: 500 }, type: "jobmoney", jobId: "cleaning" },
    { key: "worktemp4", name: langStringDefault("achievements.28e3ca3aa7f29f08be65e89acc8ff80c"), desc: langStringDefault("achievements.24a468db076fbbbaa0b70b1d52726fa3", systemUtil.numberFormat(500)), max: 500, reward: { money: 500 }, type: "jobmoney", jobId: "marihuana" },
    { key: "taxipastemp", name: langStringDefault("achievements.14de637360e453fc9f8b732de416693b"), desc: langStringDefault("achievements.79faf2ac52ccbee58973055a25d82b34"), max: 1, reward: { money: 250 }, type: "taxiPassengerCount" },
    { key: "meettemp", name: langStringDefault("achievements.611eaa2479a564246398050bd1ccb815"), desc: langStringDefault("achievements.e023cdd57e2474934f3456ddeb71706c"), max: 1, reward: { item: [7] }, type: "newMeet" },
    { key: "vehvzlomtemp", name: langStringDefault("achievements.3645bd3295ff776319f03cb320850db2"), desc: langStringDefault("achievements.2ba1377e31b058d56b0bf513b8190cae"), max: 1, reward: { money: 500 }, type: "vehJack" },
    { key: "jobtimetemp", name: langStringDefault("achievements.f215d1dc6d0800bb709f04aa6b0fad5a"), desc: langStringDefault("achievements.4d0f2889d94a31993962244c74097432", systemUtil.numberFormat(500)), max: 500, reward: { money: 250 }, type: "jobmoney" },
    { key: "canoiltemp", name: langStringDefault("achievements.9defcc16838252006a004bbc725bba85"), desc: langStringDefault("achievements.9f0221b302d1388a9199cc41621d0b1c"), max: 1, reward: { money: 250, item: [817] }, type: "useItem", item_id: [817] },
    { key: "buyweaponstemp", name: langStringDefault("achievements.993063d95161d09bcd8f0fea73814550"), desc: langStringDefault("achievements.d61d027651a1a2e6084ca5bc49d091ed", systemUtil.numberFormat(1000)), max: 1000, reward: { item: [206] }, type: "buyShopSum", typeBiz: BUSINESS_TYPE.ITEM_SHOP, subtypeBiz: 2 },
    { key: "buybarbertemp", name: langStringDefault("achievements.4d51a21b2a180ff2f8e4f121813894f8"), desc: langStringDefault("achievements.20c57ab5e49d49f7dec448219543f637", systemUtil.numberFormat(1000)), max: 1000, reward: { money: 500 }, type: "buyShopSum", typeBiz: BUSINESS_TYPE.BARBER },
    { key: "drinkvodkatemp", name: langStringDefault("achievements.e52cd1218cb52314e1203e06007d2c9e"), desc: langStringDefault("achievements.d14d595a5fe2a05cb656504dad3f4652"), max: 1, reward: { money: 250 }, type: "useItem", item_id: [211]},
    { key: "eatnaggtemp", name: langStringDefault("achievements.07a3247f93844e532591dedada106a28"), desc: langStringDefault("achievements.e8eae520135ab0129859a1cec7b20a4a"), max: 20, reward: { money: 150 }, type: "useItem", item_id: [27]},
    { key: "eatcheestemp", name: langStringDefault("achievements.a4ad5702c6e1e92c7ca813c28db73fb2"), desc: langStringDefault("achievements.ab4ee9e4c30ff5687e281b501e1b854d"), max: 10, reward: { money: 1200 }, type: "useItem", item_id: [20]},
    { key: "drinkcofetemp", name: langStringDefault("achievements.713026805276d5d832f11ed6998808e5"), desc: langStringDefault("achievements.3d0c217996f725dca5da4c5df971081a"), max: 8, reward: { money: 1000 }, type: "useItem", item_id: [5]},
    { key: "drinenergytemp", name: langStringDefault("achievements.286fb06da69ab1b4e3a2a28a4486d2c2"), desc: langStringDefault("achievements.f32474b2e1352e82875356a67bfebf23"), max: 5, reward: { money: 600 }, type: "useItem", item_id: [7]},
    { key: "eatappletemp", name: langStringDefault("achievements.541206b8036e329316b1a854c605f311"), desc: langStringDefault("achievements.3040c3e1af23f4bb7aa5ab86e6fa4ea7"), max: 1, reward: { money: 100 }, type: "useItem", item_id: [28]},
    { key: "eatbanantemp", name: langStringDefault("achievements.55312fbb92ef1c386d62dacfe31c0ff3"), desc: langStringDefault("achievements.513ebd010a241ffd39b26aa8f53591a7"), max: 20, reward: { money: 1000 }, type: "useItem", item_id: [25]},
    { key: "eatpotfreetemp", name: langStringDefault("achievements.ca0656f1fa3b7a76bb006761f0f06730"), desc: langStringDefault("achievements.df7447796ea6ad64f6734e3a4fce5ef9"), max: 1, reward: { money: 150 }, type: "useItem", item_id: [22]},
    { key: "masfishtemp", name: langStringDefault("achievements.1db750f893ae8e282ea697b9297c1200"), desc: langStringDefault("achievements.bff994ff8c6fdf56e6cbbc9731bee2e7"), max: 20, reward: { money: 1000 }, type: "fishCount"},
    { key: "putinsotragetemp", name: langStringDefault("achievements.ac7ba3008f3a8bc358ab782f43f149a2"), desc: langStringDefault("achievements.eef414d332bcc1fb9266083a2ca24746"), max: 1, reward: { item: [1] }, type: "itemMove"},
    { key: "drinkrichtemp", name: langStringDefault("achievements.fa297dd83514f7e98159f5f85ea62508"), desc: langStringDefault("achievements.40549df0acb6dfcd3b6edb9e37f65010"), max: 5, reward: { money: 1000 }, type: "useItem", item_id: [209, 210, 215] },
    { key: "drinkvinetemp", name: langStringDefault("achievements.764e54c6a53934aecbd3201dcc77c643"), desc: langStringDefault("achievements.29216bf1c6aa2e1fbdfc78c187210921"), max: 3, reward: { money: 1000 }, type: "useItem", item_id: [212, 213, 214] },
    { key: "drinkpivotemp", name: langStringDefault("achievements.1666fe4b3a5cecba3708cbaf0fe84fe5"), desc: langStringDefault("achievements.4fe6c33adb046bf5952a480960a59f1a"), max: 8, reward: { money: 2000 }, type: "useItem", item_id: [201, 202, 203, 204, 205, 206, 207, 208] },
]

export const getAchievConfigBiz = (typeBiz: BUSINESS_TYPE, subtypeBiz:number) => {
    return ACHIEVEMENT_LIST.filter(q => q.type === "buyShopSum" && (!q.typeBiz || q.typeBiz == typeBiz) && (!q.subtypeBiz || q.subtypeBiz == subtypeBiz)) as AchievementItemBiz[]
}

export const getAchievConfig = (key: UserAchievmentKey) => {
    return ACHIEVEMENT_LIST.find(q => q.key === key);
}
export const getTempAchievConfig = (key: UserAchievmentKey) => {
    return ACHIEVEMENT_TEMP_LIST.find(q => q.key === key);
}
export const getAchievConfigByType = (type: typeof ACHIEVEMENT_LIST[number]["type"]):AchievementItem[] => {
    return ACHIEVEMENT_LIST.filter(q => q.type === type);
}
export const getTempAchievConfigByType = (type: typeof ACHIEVEMENT_LIST[number]["type"]):AchievementItem[] => {
    return ACHIEVEMENT_LIST.filter(q => q.type === type);
}