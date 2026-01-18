import { langStringDefault } from "../../../../shared/lang";
import {
    agencies,
    AGENCY_BLIP_COLOR,
    AGENCY_BLIP_NAME,
    AGENCY_BLIP_SPRITE, AGENCY_NPC_MODELS, cost, IAgencyData, IAgencyHouseDTO
} from "../../../../shared/houses/agency/config";
import {colshapes} from "../../checkpoints";
import {houses} from "../../houses";
import {HouseEntity} from "../../typeorm/entities/houses";
import {system} from "../../system";
import {CustomEvent} from "../../custom.event";
import {getInteriorGarageById, getInteriorHouseById, interriors} from "../../../../shared/inrerriors";
import {HousesTeleportsList} from "../../../../shared/houses";

class Agency {
    private freeHouses: HouseEntity[] = [];

    constructor() {
        this.spawn();

        setTimeout(() => {
            setInterval(this.updateFreeHousesHandler, 3000);
        }, 2500);

        CustomEvent.registerCef("agency:setBlip", this.setBlipHandler);
        
        // Новое событие для открытия интерфейса
        mp.events.add('agency:openInterface', (player: PlayerMp) => {
            this.interactionHandler(player);
        });
        
    }

    protected spawn(): void {
        agencies.map(el => {
            const position = el.position;

            mp.blips.new(AGENCY_BLIP_SPRITE, position, {
                color: AGENCY_BLIP_COLOR,
                shortRange: true,
                name: AGENCY_BLIP_NAME,
                scale: 1.5
            });

            const ped = mp.peds.new(
                mp.joaat(AGENCY_NPC_MODELS[Math.floor(Math.random() * AGENCY_NPC_MODELS.length)]),
                el.npcPosition,
                el.npcHeading
            );
            ped.setVariable('frozen', true);
            ped.setVariable('invincible', true);
            ped.setVariable('aggressive', false); // Отключаем агрессивность

            // Создаем колшейп для каждого агентства используя систему checkpoints
            colshapes.new(position, 'Нажмите E для взаимодействия с риелтором', (player: PlayerMp) => {
                this.interactionHandler(player);
            });
        });
    }

    private setBlipHandler = (player: PlayerMp, houseId: number) => {
        if (!player.user) return;

        const house = houses.get(houseId);

        if (player.user.money < cost)
            return player.notify(player.user.LangString("index.1dce53971c264e2b9796c7a80ec3e4af"), "error");

        if (!house) return;

        player.user.log("houses", langStringDefault("index.b698f445c6c3e62150d9a25500d7d0b4", house.id));

        player.user.money = player.user.money - cost;

        let pos: Vector3Mp = new mp.Vector3(house.x, house.y, house.z);

        if (house.name.includes(langStringDefault("index.073566d7336f48289208a46ea21444e0"))) {
            const h = HousesTeleportsList.find(el => el.name === house.name);

            if (h !== undefined) {
                pos = new mp.Vector3(h.pos.x, h.pos.y, h.pos.z);
            }
        }

        player.user.setWaypointBlips([{
            x: pos.x,
            y: pos.y,
            name: langStringDefault("index.cfa9f6a35eb8129d231295710486f1c3"),
            shortRange: true,
            color: 2,
            type: 492,
            distDestroy: 1
        }])
    }

    private updateFreeHousesHandler = () => {
        this.freeHouses = this.getHouses();
    }

    private getHouses(): HouseEntity[] {
        const array: HouseEntity[] = [];

        houses.data.forEach(el => {
            if (el.canPurchase && !el.userId && !el.familyId)
                array.push(el);
        })

        return array;
    }

    interactionHandler = (player: PlayerMp): void => {
        if (!player.user) {
            return;
        }

        try {
            const agency: IAgencyData = this.getAgency(player.position);
            if (!agency) {
                console.log('[AGENCY] Agency not found for player', player.name, 'at position', player.position);
                return player.notify('Агентство не найдено', 'error');
            }

            const houses: IAgencyHouseDTO[] = this.freeHouses.map(el => ({
                id: el.id,
                name: el.name,
                repository: el.stock !== 0,
                garageSpaces: el.car_interrior 
                    ? (getInteriorGarageById(el.car_interrior)?.cars?.length || -1)
                    : -1,
                stock: el.haveChest !== 0,
                interior: getInteriorHouseById(el.interrior)?.name || 'Неизвестный интерьер',
                helicopter: el.air_x !== 0
            }));

            player.user.setGui("realEstateAgency");
            CustomEvent.triggerCef(player, "agency:setData", {
                name: agency.name,
                id: agency.id,
            });

            const arr = system.chunkArray(houses, 5);
            arr.forEach(el => {
                CustomEvent.triggerCef(player, "agency:addHouse", el);
            });

            console.log('[AGENCY] Successfully processed interaction for player', player.name);
        } catch (error) {
            console.error('[AGENCY] Error in interaction handler:', error);
            player.notify('Ошибка при взаимодействии с агентством', 'error');
        }
    }

    public getTimeForPurchase(): number {
        return system.timestamp + Math.floor(Math.random() * 59400 + 600)
    }

    private getAgency(pos: Vector3Mp) {
        let currentAgency: IAgencyData,
            lastDist: number = 9999;

        agencies.map(el => {
            const dist = system.distanceToPos(pos, el.position);

            if (dist < lastDist) {
                lastDist = dist;
                currentAgency = el;
            }
        })

        return currentAgency;
    }
}

export const agency = new Agency();