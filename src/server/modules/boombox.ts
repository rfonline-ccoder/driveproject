import { MusicPlayer } from "./musicPlayer";
import { inventory, INVENTORY_USE_ITEM_HOOK } from "./inventory";
import { OWNER_TYPES } from "../../shared/inventory";
import { registerHookHandler } from "../../shared/hooks";
import { system } from "./system";
import { User } from "./user";
import { CustomEvent } from "./custom.event";
import { MUSIC_PLACE_DISTANCE_BETWEEN } from "../../shared/musicPlayer";
import { MusicServiceManager } from "./musicServices/MusicServiceManager";
import { MusicServiceType } from "../../shared/musicServices";
import { langString, DEFAULT_SELECTED_LANG } from "../../shared/lang";

export class BoomboxPlayer extends MusicPlayer {
    private object: ObjectMp;
    private owner: PlayerMp;
    private colshape: ColshapeMp;
    private position: Vector3Mp;
    private dimension: number;

    constructor(id: string, player: PlayerMp, position: Vector3Mp, dimension: number) {
        super(id);
        this.owner = player;
        this.position = position;
        this.dimension = dimension;

        // Создаем объект бумбокса
        this.object = mp.objects.new(mp.joaat("prop_tapeplayer_01"), position, {
            rotation: new mp.Vector3(0, 0, 0),
            dimension: dimension
        });

        // Создаем колшейп для взаимодействия
        this.colshape = mp.colshapes.newSphere(position.x, position.y, position.z, 3, dimension);
        (this.colshape as any).boomboxId = id;

        // Добавляем в глобальное хранилище
        this.addToGlobalStorage();
    }

    // Метод для добавления в глобальное хранилище
    private addToGlobalStorage(): void {
        if (!(global as any).MusicPlayer) {
            (global as any).MusicPlayer = { instances: new Map() };
        }
        (global as any).MusicPlayer.instances.set(this.playerId, this);
    }

    getAttachEntityInfo(): { id: number; type: "object" | "vehicle" } {
        return { id: this.object.id, type: "object" };
    }

    isPlayerHasAccess(player: PlayerMp): boolean {
        // Доступ есть у владельца и игроков в радиусе
        const distance = system.distanceToPos(this.position, player.position);
        return distance <= 5 && player.dimension === this.dimension;
    }

    takePlayer(player: PlayerMp): void {
        // Только владелец может забрать бумбокс
        if (player.user.id !== this.owner.user.id) {
            return player.notify("boombox.no_access", "error");
        }

        // Возвращаем предмет в инвентарь
        inventory.createItem({
            item_id: 894,
            owner_type: OWNER_TYPES.PLAYER,
            owner_id: player.user.id,
            count: 1
        }).then(() => {
            player.notify("boombox.returned_to_inventory", "success");
            this.destroy();
        }).catch(() => {
            player.notify("boombox.return_error", "error");
        });
    }

    destroy(): void {
        super.destroy();

        if (this.object && mp.objects.exists(this.object)) {
            this.object.destroy();
        }

        if (this.colshape && mp.colshapes.exists(this.colshape)) {
            this.colshape.destroy();
        }

        // Удаляем из глобального хранилища
        this.removeFromGlobalStorage();
    }

    // Метод для удаления из глобального хранилища
    private removeFromGlobalStorage(): void {
        if ((global as any).MusicPlayer && (global as any).MusicPlayer.instances) {
            (global as any).MusicPlayer.instances.delete(this.playerId);
        }
    }
}

// Обработчик использования предмета бумбокса (ID 894)
registerHookHandler(INVENTORY_USE_ITEM_HOOK, (player: PlayerMp, item: any, itemConfig: any) => {
    if (item.item_id !== 894) return; // Только для бумбокса

    // Проверяем, что игрок не в машине
    if (player.vehicle) {
        return player.notify("boombox.cant_place_in_vehicle", "error");
    }

    // Проверяем расстояние до других бумбоксов
    const position = player.position;
    const dimension = player.dimension;
    
    // Простая проверка расстояния (в реальной реализации нужно проверять все существующие бумбоксы)
    mp.objects.forEachInRange(position, MUSIC_PLACE_DISTANCE_BETWEEN, (obj) => {
        if (obj.model === mp.joaat("prop_tapeplayer_01") && obj.dimension === dimension) {
            return player.notify("boombox.too_close", "error");
        }
    });

    // Создаем уникальный ID для бумбокса
    const boomboxId = system.timestamp.toString() + "_" + player.user.id.toString();

    // Создаем новый бумбокс
    const boombox = new BoomboxPlayer(boomboxId, player, position, dimension);

    // Удаляем предмет из инвентаря
    inventory.deleteItem(item);

    player.notify("boombox.placed", "success");
});

// Обработчик взаимодействия с объектом бумбокса
CustomEvent.registerClient("object:interaction", (player: PlayerMp, objectId: number) => {
    const object = mp.objects.at(objectId);
    if (!object || object.model !== mp.joaat("prop_tapeplayer_01")) return;

    // Находим бумбокс по объекту
    const boombox = Array.from((global as any).MusicPlayer.instances.values())
        .find((box: any) => box.object && box.object.id === objectId) as BoomboxPlayer;
    
    if (boombox) {
        boombox.openForPlayer(player);
        // Открываем интерфейс на клиенте
        CustomEvent.triggerCef(player, "boombox:init", {
            id: boombox.playerId,
            playList: boombox.publicPlayList,
            currentSong: boombox.publicCurrentSong,
            volume: boombox.publicVolume,
            paused: boombox.publicPaused,
            public: boombox.publicPublic,
            repeate: boombox.publicRepeate,
            rand: boombox.publicRand
        });
    }
});

export class Boombox {
    private static readonly musicManager = MusicServiceManager.getInstance();
    private static readonly BOOMBOX_RADIUS = 15; // Радиус действия бумбокса в метрах

    public static async searchMusic(player: PlayerMp, query: string, service: MusicServiceType): Promise<void> {
        try {
            const result = await this.musicManager.searchTracks(query, service);
            
            if (!result.success) {
                player.call("boombox:searchError", [result.error.message]);
                return;
            }

            if (!result.data || result.data.length === 0) {
                player.call("boombox:searchError", [langString(DEFAULT_SELECTED_LANG, "boombox.no_results_found")]);
                return;
            }

            player.call("boombox:searchResults", [result.data]);
        } catch (error) {
            player.call("boombox:searchError", [langString(DEFAULT_SELECTED_LANG, "boombox.error.search_failed", error.message)]);
        }
    }

    public static async playTrack(player: PlayerMp, trackId: string, service: MusicServiceType): Promise<void> {
        try {
            const streamResult = await this.musicManager.getStreamUrl(trackId, service);
            
            if (!streamResult.success) {
                player.call("boombox:playError", [streamResult.error.message]);
                return;
            }

            const trackResult = await this.musicManager.getTrackInfo(trackId, service);
            
            if (!trackResult.success) {
                player.call("boombox:playError", [trackResult.error.message]);
                return;
            }

            // Проверяем, есть ли у игрока бумбокс и находится ли он в допустимой зоне
            if (!this.canPlayerUseBoombox(player)) {
                player.call("boombox:playError", [langString(DEFAULT_SELECTED_LANG, "boombox.error.cant_use_here")]);
                return;
            }

            // Воспроизводим музыку для всех игроков в радиусе
            const nearbyPlayers = this.getNearbyPlayers(player, this.BOOMBOX_RADIUS);
            nearbyPlayers.forEach(nearbyPlayer => {
                nearbyPlayer.call("boombox:startPlaying", [
                    streamResult.data,
                    trackResult.data,
                    player.position
                ]);
            });

        } catch (error) {
            player.call("boombox:playError", [langString(DEFAULT_SELECTED_LANG, "boombox.error.play_failed", error.message)]);
        }
    }

    // Проверка, может ли игрок использовать бумбокс
    private static canPlayerUseBoombox(player: PlayerMp): boolean {
        // Проверяем, что игрок находится рядом с бумбоксом
        const boomboxes = Array.from((global as any).MusicPlayer.instances.values())
            .filter((box: any) => box instanceof BoomboxPlayer) as BoomboxPlayer[];
        
        for (const boombox of boomboxes) {
            if (boombox.isPlayerHasAccess(player)) {
                return true;
            }
        }
        
        return false;
    }

    // Получение всех игроков в радиусе от указанного игрока
    private static getNearbyPlayers(player: PlayerMp, radius: number): PlayerMp[] {
        const nearbyPlayers: PlayerMp[] = [];
        const position = player.position;
        const dimension = player.dimension;
        
        mp.players.forEachInRange(position, radius, (nearbyPlayer) => {
            if (nearbyPlayer.dimension === dimension) {
                nearbyPlayers.push(nearbyPlayer);
            }
        });
        
        return nearbyPlayers;
    }
} 

// Регистрация обработчиков событий для бумбокса
CustomEvent.registerClient("boombox:search", (player: PlayerMp, query: string, service: MusicServiceType) => {
    Boombox.searchMusic(player, query, service);
});

CustomEvent.registerClient("boombox:play", (player: PlayerMp, trackId: string, service: MusicServiceType) => {
    Boombox.playTrack(player, trackId, service);
});

// Обработчик для взятия бумбокса
CustomEvent.registerClient("boombox:take", (player: PlayerMp, boomboxId: string) => {
    const boombox = Array.from((global as any).MusicPlayer.instances.values())
        .find((box: any) => box.playerId === boomboxId) as BoomboxPlayer;
    
    if (boombox) {
        boombox.takePlayer(player);
    }
}); 