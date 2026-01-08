import { langStringDefault } from "../../shared/lang";
import {NPC_SELLERS_LIST} from "../../shared/npc.seller";
import {NpcSpawn} from "./npc";
import {LicenseName} from "../../shared/licence";
import {menu} from "./menu";
import {getBaseItemNameById} from "../../shared/inventory";
import {system} from "./system";
import {CustomEvent} from "./custom.event";
import {MoneyChestClass} from "./money.chest";

NPC_SELLERS_LIST.map(npc => {
    let current = npc.items.map(q => q.start);
    let currentC = npc.items.map(q => typeof q.cost === "number" ? q.cost : system.getRandomIntStep(q.cost[0], q.cost[1], 10));
    new NpcSpawn(npc.pos, npc.heading, npc.model, npc.name, player => {
        const user = player.user;
        if(!user) return;
        if(npc.factions && !npc.factions.includes(user.fraction)) return player.notify(player.user.LangString("npc.seller.fa832afb7736c447e85bb8fe640dff98"), 'error')
        if(npc.forFamily && !user.family) return player.notify(player.user.LangString("npc.seller.15ad3d359c095c4e9fa4c056ab010a56"), 'error')
        if(npc.license && !user.haveActiveLicense(npc.license)) return player.notify(player.user.LangString("npc.seller.8d8f2c2d9a8394a84ec9933a02b3e536", LicenseName[npc.license]), 'error');
        const m = menu.new(player, npc.name);

        npc.items.map((item, itemid) => {
            let cost = currentC[itemid]
            m.newItem({
                name: getBaseItemNameById(item.item),
                more: `$${system.numberFormat(cost)}`,
                desc: `${item.max && current[itemid] <= item.max ? player.user.LangString("npc.seller.3d9a741527959696b567660310a1ca98", current[itemid], item.max) : ``}`,
                onpress: () => {
                    if(item.max && current[itemid] <= 0) return player.notify(player.user.LangString("npc.seller.2afc83f01e25f0c16938bdb37c461e99"), 'error');
                    if(user.money < cost) return player.notify(player.user.LangString("npc.seller.f58a559fcd7bce36fcdfffc4d78a9ac9"), 'error');
                    if(!user.tryGiveItem(item.item, true, true)) return;
                    user.removeMoney(cost, true, user.LangString("npc.seller.9f48a208b85ba4f2391813fbadb00a4f", getBaseItemNameById(item.item)));
                    let sumtofraction = npc.partToFraction ? ((cost / 100) * npc.partToFraction) : 0
                    if(sumtofraction){
                        if(user.fraction){
                            const safe = MoneyChestClass.getByFraction(user.fraction);
                            if (safe) safe.money = safe.money + sumtofraction;
                        }
                    }
                    if(item.max) current[itemid]--;
                }
            })
        })

        m.open();
    })
    CustomEvent.register('newHour', () => {
        npc.items.map((item, itemid) => {
            if(item.max) current[itemid] = Math.min(current[itemid] + item.perhour, item.max);
        })
        currentC = npc.items.map(q => typeof q.cost === "number" ? q.cost : system.getRandomIntStep(q.cost[0], q.cost[1], 10));
    })
})