import {CustomEvent} from "./custom.event";
import {
    BATTLEROYALE_PHASE_CLOSE_SECONDS,
    BATTLEROYALE_PHASE_CLOSE_SECONDS_LAST,
    BATTLEROYALE_PHASE_MINUTES,
    BATTLEROYALE_SPAWN_Z,
    BATTLEROYALE_START_ZONE_SECONDS,
    BATTLEROYALE_TEST_ID,
    BATTLEROYALE_ZONES,
    BattleroyaleZoneDamage,
    BR_COMMANDS_COLOR
} from "../../shared/battleroyale";
import {system} from "./system";
import {hudBar} from "./hudBar";
import {TextTimerBar} from "./bars/classes/TextTimerBar";
import {nowPutIntoVehicleBlock, user} from "./user";
import {disableControlGroup} from "./controls";

const player = mp.players.local

/** Игрок в матче */
let inMatch = false;
export const inBattleRoyale = () => {
    return inMatch
}
export let myTeamIds: number[] = []
let damage = 0;
let currentZoneIndex = -1
let currentPos: {x: number, y: number, r: number};
let blip: BlipMp;
let blipnext: BlipMp;
const intervalMs = 100

export let flyBr = false;
let text: TextTimerBar;

BATTLEROYALE_ZONES.map(zone => {
    mp.blips.new(4, new mp.Vector3(zone.center.x, zone.center.y, 1.0),
        {
            alpha: 190,
            color: 2,
            rotation: 0,
            dimension: BATTLEROYALE_TEST_ID,
            radius: zone.radius,
        });

    zone.cars.map(car => {
        mp.blips.new(225, new mp.Vector3(car.x, car.y, 1.0),
            {
                scale: 0.5,
                color: 73,
                dimension: BATTLEROYALE_TEST_ID,
                shortRange: true
            });
    })

    zone.loots.map(loot => {
        mp.blips.new(484, new mp.Vector3(loot.x, loot.y, 1.0),
            {
                scale: 0.5,
                color: 74,
                dimension: BATTLEROYALE_TEST_ID,
                shortRange: true
            });
    })
})



CustomEvent.registerServer('battleroyale:stop', async () => {
    inMatch = false;
})
let teamSocket = new Map<number, [Vector3Mp, number, number, boolean]>();
CustomEvent.registerSocket('team:position', (datas: string) => {
    teamSocket = new Map();
    if(datas.length > 3){
        const data: [number, number, number, number, number, number, boolean][] = JSON.parse(datas);
        data.map(item => teamSocket.set(item[0], [new mp.Vector3(item[1], item[2], item[3]), item[4], item[5], item[6]]))
    }
})
CustomEvent.registerServer('battleroyale:start', async (configid: number, zones: {x: number, y: number, r: number}[], vehid: number, playersCount: number, team: {
    id: number,
    name: string,
}[]) => {
    teamSocket = new Map();
    const config = BATTLEROYALE_ZONES[configid]
    inMatch = true;
    currentZoneIndex = -1

    currentPos = {x: config.center.x, y: config.center.y, r: config.radius}

    let lastBlipPos = {x: 0, y: 0, r: 0}

    myTeamIds = team.map(q => q.id)
    CustomEvent.triggerCef('hud:pubg', 0, playersCount)
    mp.game.invoke('0xD0D7B1E680ED4A1A', player.handle, 0xFBAB5776, true)
    let res: {player: string, hp: number, arm: number}[] = [];
    let teamInt = setInterval(() => {
        res = [];
        team.map((data, index) => {
            const target = mp.players.atRemoteId(data.id);
            if(target) {
                const socket = system.distanceToPos(target.position, new mp.Vector3(0,0,0)) < 1 && teamSocket.get(target.remoteId) && target.remoteId !== player.remoteId
                if(target.remoteId !== player.remoteId){
                    const inVeh = socket ? teamSocket.get(target.remoteId)[3] : !!target.vehicle
                    const position = socket ? teamSocket.get(target.remoteId)[0] : target.position;
                    const waypointId = data.id + 1000
                    if(teamWaypoints.has(waypointId) && mp.blips.exists(teamWaypoints.get(waypointId))) teamWaypoints.get(waypointId).destroy()
                    teamWaypoints.set(waypointId, system.createBlip(inVeh ? 562 : 1, BR_COMMANDS_COLOR[index][0], position, `Союзник ${data.name}`, player.dimension, false))
                    teamWaypointsColor.set(waypointId, index)
                }
                res.push({player: data.name, hp: socket ? teamSocket.get(target.remoteId)[1] : target.getHealth(), arm: socket ? teamSocket.get(target.remoteId)[2] : target.getArmour()})
            }
        })
    }, 100)

    let teamInt2 = setInterval(() => {
        CustomEvent.triggerCef('hud:pubgfriends', res)
        if(system.distanceToPos2D(player.position, currentPos) > currentPos.r) player.applyDamageTo(BattleroyaleZoneDamage[damage] || BattleroyaleZoneDamage[BattleroyaleZoneDamage.length - 1], true);
    }, 1000)

    let int = setInterval(() => {
        if(!inMatch){
            if(text && text.exists()) text.destroy()
            if(blip && mp.blips.exists(blip)) blip.destroy()
            if(blipnext && mp.blips.exists(blipnext)) blipnext.destroy()
            teamWaypoints.forEach(blip => {
                if(blip && mp.blips.exists(blip)) blip.destroy()
            })
            teamWaypoints = new Map();
            teamWaypointsColor = new Map();
            blip = null;
            blipnext = null;
            CustomEvent.triggerCef('hud:pubghide')
            clearInterval(int)
            clearInterval(teamInt)
            clearInterval(teamInt2)
            myTeamIds = []
            mp.game.graphics.stopScreenEffect('DrugsMichaelAliensFightIn');
        } else {
            if(lastBlipPos.x !== currentPos.x || lastBlipPos.y !== currentPos.y){
                lastBlipPos = {...currentPos}
                if(blip && mp.blips.exists(blip)) blip.destroy()
                blip = mp.blips.new(10, new mp.Vector3(currentPos.x, currentPos.y, mp.players.local.position.z),
                    {
                        alpha: 255,
                        color: 2,
                        rotation: 0,
                        dimension: -1,
                        radius: currentPos.r,
                    });
            }

        }
    }, 100)

    setTimeout(() => {
        flyBr = true;
    }, 5000)

    let inveh = false;

    let vehint = setInterval(() => {
        if(player.vehicle && player.vehicle.remoteId === vehid){
            clearInterval(vehint)
        } else {
            const veh = mp.vehicles.atRemoteId(vehid);
            if(veh && veh.handle){
                nowPutIntoVehicleBlock()
                player.setIntoVehicle(veh.handle, -1);
                let cnt = 0;
                let q = setInterval(() => {
                    if(veh.getHeightAboveGround() < 1 && veh.getSpeed() === 0 && !player.vehicle) cnt++;
                    else cnt = 0;

                    if(cnt === 1){
                        clearInterval(q);
                        CustomEvent.triggerServer('battleroyale:onground', vehid)
                    }
                }, 1000)
            }
        }
    }, 100)


    damage = 0;
    const names = ['первой', 'второй', 'третьей', 'четвертой', 'пятой', 'шестой', 'седьмой', 'восьмой', 'девятой', 'десятой']
    for(let zoneid in zones){
        if(inMatch){
            if(blipnext && mp.blips.exists(blipnext)) blipnext.destroy()
            const zone = zones[zoneid]
            if(text && text.exists()) text.destroy()
            text = hudBar.timer(`Появление ${names[zoneid]} зоны`, BATTLEROYALE_START_ZONE_SECONDS)
            await system.sleep(BATTLEROYALE_START_ZONE_SECONDS * 1000)
            if(!inMatch) return;
            if(text && text.exists()) text.destroy()
            blipnext = mp.blips.new(10, new mp.Vector3(zone.x, zone.y, mp.players.local.position.z),
                {
                    alpha: 255,
                    color: 3,
                    rotation: 0,
                    dimension: -1,
                    radius: zone.r,
                });
            text = hudBar.timer(`Закрытие ${names[zoneid]} зоны через`, BATTLEROYALE_PHASE_MINUTES * 60)
            await system.sleep(BATTLEROYALE_PHASE_MINUTES * 60000)
            if(!inMatch) return;
            const oldpos = {...currentPos}


            const counts = ((BATTLEROYALE_PHASE_CLOSE_SECONDS * 1000) / intervalMs) * 4;
            let cnt = 0;
            if(text && text.exists()) text.destroy()
            text = hudBar.timer(`Зона закрывается`, BATTLEROYALE_PHASE_CLOSE_SECONDS)
            let end = false;


            const tick = () => {
                if(!inMatch){
                    end = true;
                    clearInterval(int)
                    if(int2) clearInterval(int2)
                    if(int3) clearInterval(int3)
                    if(int4) clearInterval(int4)
                    clearTimeout(nexttm)
                    return;
                }
                const newpos = system.lerp2d(oldpos, zone, cnt / counts)
                const r = system.lerp(oldpos.r, zone.r, cnt / counts)
                currentPos = {...newpos, r}
                cnt++
                if(cnt >= counts){
                    end = true;
                    clearInterval(int)
                    if(int2) clearInterval(int2)
                    if(int3) clearInterval(int3)
                    if(int4) clearInterval(int4)
                }
            }

            let int = setInterval(() => {
                tick()
            }, intervalMs)

            let int2: NodeJS.Timeout;
            let int3: NodeJS.Timeout;
            let int4: NodeJS.Timeout;

            setTimeout(() => {
                int2 = setInterval(() => {
                    tick();
                }, intervalMs)
                setTimeout(() => {
                    int3 = setInterval(() => {
                        tick();
                    }, intervalMs)
                    setTimeout(() => {
                        int4 = setInterval(() => {
                            tick();
                        }, intervalMs)
                    }, intervalMs / 4)
                }, intervalMs / 4)
            }, intervalMs / 4)

            let nexttm = setTimeout(() => {
                end = true;
            }, BATTLEROYALE_PHASE_CLOSE_SECONDS * 1000)

            while(!end && inMatch) await system.sleep(100)
        }

        damage++;
    }
    damage++;
    if(blipnext && mp.blips.exists(blipnext)) blipnext.destroy()

    if(inMatch){
        if(text && text.exists()) text.destroy()
        text = hudBar.timer(`Окончание матча`, BATTLEROYALE_START_ZONE_SECONDS)
        await system.sleep(BATTLEROYALE_START_ZONE_SECONDS * 1000)

        if(inMatch){
            if(text && text.exists()) text.destroy()
            text = hudBar.timer(`Окончание матча`, BATTLEROYALE_PHASE_CLOSE_SECONDS_LAST)
            const oldr = currentPos.r;
            const counts = (BATTLEROYALE_PHASE_CLOSE_SECONDS_LAST * 1000) / intervalMs;
            for(let cnt = 0; cnt <= counts; cnt++){
                if(inMatch){
                    const r = system.lerp(oldr, 0.0, cnt / counts)
                    currentPos.r = r
                    await system.sleep(intervalMs)
                }
            }
        }
    }


})

export let teamWaypoints = new Map<number, BlipMp>();
export let teamWaypointsColor = new Map<number, number>();

CustomEvent.registerServer('battleroyale:gps', (position: {x: number, y: number, z: number}, id: number, index: number, name: string) => {
    if(teamWaypoints.has(id) && mp.blips.exists(teamWaypoints.get(id))) teamWaypoints.get(id).destroy()
    if(!position){
        teamWaypoints.delete(id)
        teamWaypointsColor.delete(id)
        return;
    }
    teamWaypoints.set(id, system.createBlip(162, BR_COMMANDS_COLOR[index][0], position, `Метка ${name}`, player.dimension, false))
    teamWaypointsColor.set(id, index)
})

let lastCheck:{x: number, y: number, z: number}



mp.events.add("playerCreateWaypoint", (position: {x: number, y: number, z: number}) => {
    if(!inMatch) return;
    lastCheck = position;
    CustomEvent.triggerServer('battleroyale:gps', position)
});

mp.events.add("playerReachWaypoint", (player: PlayerMp) => {
    if(!inMatch) return;
    if(!lastCheck) return;
    if(player !== mp.players.local) return;
    CustomEvent.triggerServer('battleroyale:gps', null)
});


mp.events.add('render', async () => {
    if(!inMatch) return;
    if(myTeamIds){
        myTeamIds.map(id => {
            const target = mp.players.atRemoteId(id);
            if(target && target.handle){
                if(mp.game.player.isFreeAimingAtEntity(target.handle)) disableControlGroup.saveZone()
            }
        })
    }
    if(player.vehicle){
        mp.game.controls.disableControlAction(0, 68, true);
        mp.game.controls.disableControlAction(27, 68, true);
    }
    if(lastCheck){
        const pos = user.getWaypoint();
        if(!pos || pos.x !== lastCheck.x || pos.y !== lastCheck.y){
            lastCheck = pos;
            CustomEvent.triggerServer('battleroyale:gps', pos)
        }
    }
    /*
    mp.game.graphics.drawMarker(1,
        currentPos.x, currentPos.y, mp.players.local.position.z - BATTLEROYALE_SPAWN_Z,
        0, 0, 0,
        0, 0, 0,
        currentPos.r * 2, currentPos.r * 2, BATTLEROYALE_SPAWN_Z * 2,
        255, 0, 0, 200,
        false, false, 2,
        false, "", "",false
    );
     */
    if(system.distanceToPos2D(player.position, currentPos) > currentPos.r){
        mp.game.graphics.startScreenEffect('DrugsMichaelAliensFightIn', 0, true);
    } else {
        mp.game.graphics.stopScreenEffect('DrugsMichaelAliensFightIn');
    }
})