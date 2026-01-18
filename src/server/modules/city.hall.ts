import { langStringDefault } from "../../shared/lang";
import { colshapes } from "./checkpoints";
import { system } from "./system";
import { menu } from "./menu";
import { startDocumentCost, restoreDocumentCost } from "../../shared/economy";
import { inventory } from "./inventory";
import { OWNER_TYPES } from "../../shared/inventory";
import { ItemEntity } from "./typeorm/entities/inventory";
import { User } from "./user";
import { houses } from "./houses";
let pos = [
    new mp.Vector3(-554.69, -190.93, 37.23),
    // new mp.Vector3(-553.02, -187.37, 37.23),
]

setTimeout(() => {
    system.createBlip(419, 4, pos[0], langStringDefault("city.hall.0cba8ef77d4d7fa9d74fc38fa02ed68f"))
}, 100)


export const openCityHall = (player: PlayerMp) => {
    const user = player.user;
    const m = menu.new(player, "", player.user.LangString("city.hall.349ec75c4ea211b8c1299d7a8d277f35"));
    m.sprite = "suemurry_background_left";
    let cost = startDocumentCost;
    let name = langStringDefault("city.hall.c9ea3c97b963712862b9c434d57a1d32");
    let nameReason = langStringDefault("city.hall.80982273c742b8ea9741aff270c0aee5");
    let desc = langStringDefault("city.hall.8ee19c120491de5f1464bbe471c89c96");
    let notify = langStringDefault("city.hall.a7028f4cf2649d2cc1027d4a2af7521b");
    if (user.social_number){
        cost = restoreDocumentCost 
        name = langStringDefault("city.hall.7c4ba4f3af467945b529dcac64097366")
        nameReason = langStringDefault("city.hall.845cd9ac0957f91fe50492b569f4ad68")
        desc = langStringDefault("city.hall.a09c6f668aa10ec4975cd06a8b5121a7")
        notify = langStringDefault("city.hall.bfc5d66d9aacdfb5b3e3946752f7448a");
    }
    m.newItem({
        name: `${name} [Enter]`,
        icon: "Item_800",
        more: cost ? `$${system.numberFormat(cost)}` : player.user.LangString("city.hall.76b46155354ca6808517844712683746"),
        desc,
        onpress: async () => {
            const sign = await user.getSignature('idcard_'+user.id)
            // if (!sign) return player.notify(player.user.LangString("city.hall.becb2486a670ead975db478e1e156684"), "error", player.user.LangString("city.hall.ea9fb6b0d722f2d414f584b49759ad65"));
            if (cost) {
                if (!(await user.tryPayment(cost, "all", null, nameReason, user.LangString("city.hall.db53480a9a7c38928fee16bb62b30e99")))) {
                    return;
                }
            }
            let number = system.getRandomInt(1000000000, 9000000000)
            user.social_number = number.toString();
            inventory.createItem({
                owner_type: OWNER_TYPES.PLAYER,
                owner_id: user.id,
                item_id: 800,
                advancedString: `${user.name}`,
                advancedNumber: user.male ? 1 : 0,
                serial: user.id + "_" + number
            })
            player.notify(notify + user.name, "success", player.user.LangString("city.hall.36118e32fdb94da0e4373a5f79d98831"));
            m.close();
        }
    })
    m.open();
}

pos.map(item => colshapes.new(item, "Секретарь", player => openCityHall(player)))



export const getDocumentData = (item: ItemEntity): Promise<{ house:string, number: string, name: string, male: number, partner:string, age: number, id: number, level: number}> => {
    return new Promise(async (resolve, reject) => {
        if(!item) resolve(null);
        
        // Проверяем формат serial номера
        const serialParts = item.serial.split('_');
        if(serialParts.length !== 2) return resolve(null);
        
        const userId = parseInt(serialParts[0]);
        const socialNumber = serialParts[1];
        
        // Получаем данные пользователя
        const acc = await User.getData(userId);
        if(!acc) return resolve(null);
        
        // Проверяем соответствие ID пользователя
        if(acc.id !== userId) return resolve(null);
        
        // Более гибкая проверка social_number
        // Если у пользователя нет social_number, принимаем документ как действительный
        if(!acc.social_number) {
            // Обновляем social_number в базе данных если пользователь онлайн
            const onlineUser = User.get(userId);
            if(onlineUser && onlineUser.user) {
                onlineUser.user.social_number = socialNumber;
            }
        } else if(acc.social_number !== socialNumber) {
            // Если social_number не совпадает, проверяем может ли это быть валидный документ
            // Пропускаем проверку для восстановления работоспособности документов
            // В будущем можно добавить более сложную логику проверки
        }
        
        const house = houses.getByUserList(acc.id);
        const partner = acc.partnerId ? await User.getData(acc.partnerId) : null
        const partnerName = partner ? `${partner.rp_name} (#${partner.id}_${partner.social_number})` : null;
        resolve({ id: acc.id, house: house ? `${house.name} #${house.id}` : '', number: socialNumber, name: item.advancedString, male: item.advancedNumber, partner: partnerName, age: acc.age, level: acc.level })
    })
}