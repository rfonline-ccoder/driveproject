import { LangString, langStringDefault } from "./lang";
import {DOORS_LIST} from "../../shared/doors"
import {CustomEvent} from "./custom.event"
import {gui} from "./gui";
import {system} from "./system";
import {user} from "./user";
import {systemUtil} from "../../shared/system";
import { colshapes } from "./checkpoints"
import { Raycast } from "./raycast"

const player = mp.players.local;
/** Текущий статус двери */
let doorsStatus = new Map<number, boolean>();
let drawText: { id: number, text: string, x: number, y: number, z: number, locked: boolean }[] = []

const doorsRechange = new Map<string, { sourceObj: number, createdObj: number }>();


setInterval(async () => {
    if (doorsStatus.size === 0) {
        return;
    }

    drawText = [];
    DOORS_LIST.map((item, id) => {
        const dist = system.distanceToPos(mp.players.local.position, item.pos)
        if (dist > 30) return;
        const intId = mp.game.interior.getInteriorAtCoords(item.pos.x, item.pos.y, item.pos.z);
        if (intId && !mp.game.interior.isInteriorReady(intId)) return;

        if (dist < 4) {
            drawText.push({
                id,
                text: `${item.text}`,
                locked: getDoorStatus(id),
                x: item.pos.x,
                y: item.pos.y,
                z: item.pos.z
            })
        }

        item.doors.map(async (data, idx) => {
            const locked = getDoorStatus(id);
            
            // Fix for doors in interiors - force update door state regardless of dimension
            const doorHash = data.hash;
            const doorX = data.x;
            const doorY = data.y;
            const doorZ = data.z;
            
            // Check if door exists in this dimension and force state update
            const doorObj = mp.game.object.getClosestObjectOfType(
                doorX, doorY, doorZ, 
                2.0, doorHash, 
                false, false, false
            );
            
            if (doorObj) {
                // Force set door state directly if object exists
                if (locked) {
                    mp.game.invoke('0x6BAB9442830C7F53', doorObj, 1); // _SET_DOOR_ACCELERATION_LIMIT
                    mp.game.invoke('0x3ED2B83AB2E82799', doorObj, 1); // _SET_DOOR_AJAR_ANGLE
                } else {
                    mp.game.invoke('0x6BAB9442830C7F53', doorObj, 0); // _SET_DOOR_ACCELERATION_LIMIT
                    mp.game.invoke('0x3ED2B83AB2E82799', doorObj, 0); // _SET_DOOR_AJAR_ANGLE
                }
            }
            
            // Standard door control as backup
            mp.game.object.doorControl(doorHash, doorX, doorY, doorZ, locked, 0.0, 0.0, 0.0);
        })
    })
}, 1000)

mp.events.add("render", () => {
    drawText.map(item => gui.drawText3D(`${item.text} (${item.locked ? LangString("doors.31808a29b64a6f790ab7f72e793a6194") : LangString("doors.9bc49ff870c58d1417c20f2d5ea24a75")}~w~)`, item.x, item.y, item.z, null, true))
})

/** true - закрыта, false - открыта */
export const getDoorStatus = (id: number) => {
    return doorsStatus.get(id);
}
export const setDoorStatus = (
    id: number,
    /** true - закрыта, false - открыта */
    status: boolean,
    /** Игнорировать доступ */
    ignoreAccess = false
) => {
    CustomEvent.triggerServer("door:status", id, status, ignoreAccess);
}
export const getDoorData = (id: number) => {
    return DOORS_LIST[id]
}

CustomEvent.registerServer("doors:data", (list: [number, boolean][]) => {
    list.map(q => {
        doorsStatus.set(q[0], q[1]);
    })
})

export const doorEvent = () => {
    const door = drawText.find(q => system.distanceToPos(player.position, q) < 2)
    if (!door) return false;
    clickDoor(door.id);
    return true;
}
/** Можем ли мы сейчас использовать двери */
export const doorEventHave = () => {
    const door = drawText.find(q => system.distanceToPos(player.position, q) < 2)
    if (!door) return null;
    return door.text;
}

const clickDoor = async (id: number) => {
    let data = getDoorData(id);

    if (!user.isAdminNow() && user.fraction != data.fraction)
        return user.notify(LangString("doors.3b80f4c266757bdd4c5f8c62cbf4b8db"), "error");

    if (!await CustomEvent.callServer("fraction:haveDoorRights"))
        return user.notify(LangString("doors.e11bb24d55b5b6e3311a52c33a61350c"), "error");

    // Remove dimension check to allow door control in interiors
    // if (player.dimension)
    //     return user.notify(LangString("doors.d423739d50e8246ad99c15b7e78f137a"), "error");

    player.taskGoStraightToCoord(data.pos.x, data.pos.y, data.pos.z, 1.0, 10000,
        mp.game.gameplay.getHeadingFromVector2d(player.position.x - data.pos.x, player.position.y - data.pos.y) + 180,
        0.6);

    let c = 0;
    while (c < 100 && system.distanceToPos2D(player.position, data.pos) > 0.6) {
        await system.sleep(10)
        c++;
    }

    if (system.distanceToPos2D(player.position, data.pos) > 0.8)
        return;

    user.playAnim([["mp_common", "givetake2_a"]], false, false).then(() => {
        setDoorStatus(id, !getDoorStatus(id))
    });
}