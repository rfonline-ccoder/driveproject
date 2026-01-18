import { langStringDefault } from "../../shared/lang";
import {getDocumentName} from "../../shared/documents";
import {DOCUMENT_GIVE_MONEY_FOR_PLAYER_PERCENT, DOCUMENT_GIVE_POSITIONS} from "../../shared/documents.pos";
import {LicenseName} from "../../shared/licence";
import {CustomEvent} from "./custom.event";
import {system} from "./system";
import {User} from "./user";
import {getBaseItemNameById} from "../../shared/inventory";
import {menu} from "./menu";
import {MoneyChestClass} from "./money.chest";

CustomEvent.registerClient('document:pos:get', async (player, id: number, type: 'doc' | "lic" | "item", ids: number, val: number) => {
    const user = player.user;
    if(!user) return;
    const cfg = DOCUMENT_GIVE_POSITIONS[id];
    if(!cfg) return;
    const target = User.get(val);

    const check = () => {
        if(!mp.players.exists(player)) return false;
        if(!target || !mp.players.exists(target)) {
            player.notify(player.user.LangString("document.pos.5b74dee22648626a31b7fcb47f9a6f4c"), 'error');
            return false;
        }
        if(system.distanceToPos(player.position, target.position) > 5 || player.dimension != target.dimension) {
            player.notify(player.user.LangString("document.pos.2d5807b7c260804903432093a7e9a229"), 'error');
            return false;
        }
        return true
    }
    if(!check()) return;

    const tuser = target.user

    if(type === "lic"){
        if(!await menu.accept(target, target.user.LangString("document.pos.e9cdfcd6453b86fd5e17805f43b16ed2", system.numberFormat(cfg.license[ids].cost), LicenseName[cfg.license[ids].id]), 'small')) return;
        if(!check()) return;
        if (tuser.money < cfg.license[ids].cost) return player.notify(player.user.LangString("document.pos.b4f0b098fa9ee958a933e99ec98a1ba8"), 'error');
        tuser.removeMoney(cfg.license[ids].cost, true, target.user.LangString("document.pos.a48b77e04730c21c6da91e03e985c23c", LicenseName[cfg.license[ids].id], cfg.name))
        tuser.giveLicense(cfg.license[ids].id, cfg.license[ids].days)
        const total = cfg.license[ids].cost
        const forplayer = ((total / 100) * DOCUMENT_GIVE_MONEY_FOR_PLAYER_PERCENT)
        user.addMoney(forplayer, true, user.LangString("document.pos.8e2dcd9204be165226d84ece33806c49", LicenseName[cfg.license[ids].id], cfg.name))
        const chest = MoneyChestClass.getByPlayer(player);
        if(chest) chest.addMoney(player, total - forplayer, false)
        player.notify(player.user.LangString("document.pos.22f64671442f2626f7c52a4238b44557"));
    } else if(type === 'item'){
        const item = cfg.items[ids]
        if(item.cost && item.cost > 0){
            if(!await menu.accept(target, target.user.LangString("document.pos.0c2857f63c05ddc2d7175953a83eaf13", system.numberFormat(item.cost), getBaseItemNameById(item.id)), 'small')) return;
            if(!check()) return;
            if (tuser.money < item.cost) return player.notify(player.user.LangString("document.pos.560fa7466875cb7b21ea0a9432a13822"), 'error');
            const give = tuser.tryGiveItem(item.id, true, true);
            player.notify(player.user.LangString("document.pos.64494e6de8ddedcc83c94f85adaefd08", give ? player.user.LangString("document.pos.dca381999e7ca530adbd1b9ab57b74ab") : player.user.LangString("document.pos.59ccb20ce2f9c8ce6374e353c7fcf937")), give ? 'success' : 'error');
            if(give) {
                tuser.removeMoney(item.cost, true, langStringDefault("document.pos.6d28e2ea8c93507c3db321de62e4324f", getBaseItemNameById(item.id), cfg.name))
                const total = item.cost
                const forplayer = ((total / 100) * DOCUMENT_GIVE_MONEY_FOR_PLAYER_PERCENT)
                user.addMoney(forplayer, true, user.LangString("document.pos.6504c1b190823fe15ade8ca6150dc84e", getBaseItemNameById(item.id)))
                const chest = MoneyChestClass.getByPlayer(player);
                if(chest) chest.addMoney(player, total - forplayer, false)
            }
        } else {
            const give = tuser.tryGiveItem(item.id, true, true);
            player.notify(player.user.LangString("document.pos.ddc81526fd23e1bcac8f5bb77027eab3", give ? player.user.LangString("document.pos.57ed2202a7110fd2e983d953e1f0859a") : player.user.LangString("document.pos.5bc5f2fb8e1fd2002417e419b64da232")), give ? 'success' : 'error');
        }
    } else {
        if(!await menu.accept(target, target.user.LangString("document.pos.b752ef3683aeb50eb7bd0fe425cfcded", system.numberFormat(cfg.documents[ids].cost), getDocumentName(cfg.documents[ids].id)), 'small')) return;
        if(!check()) return;
        if (tuser.money < cfg.documents[ids].cost) return player.notify(player.user.LangString("document.pos.f88c1f9cf51cfa2c7ec0005a50417438"), 'error');
        tuser.removeMoney(cfg.documents[ids].cost, true, langStringDefault("document.pos.bb0e59598f9f8ecb9e9bdf77e021a8d0", getDocumentName(cfg.documents[ids].id), cfg.name))
        tuser.giveDocument(cfg.documents[ids].id, player);
        const total = cfg.documents[ids].cost
        const forplayer = ((total / 100) * DOCUMENT_GIVE_MONEY_FOR_PLAYER_PERCENT)
        user.addMoney(forplayer, true, user.LangString("document.pos.756868386b84ea1c08e0d11fffb0127a", getDocumentName(cfg.documents[ids].id), cfg.name))
        const chest = MoneyChestClass.getByPlayer(player);
        if(chest) chest.addMoney(player, total - forplayer, false)
        player.notify(player.user.LangString("document.pos.82df0e7fab3b8db902f4637244b0d59c"));
    }
})