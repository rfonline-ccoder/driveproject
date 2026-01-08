import { CustomEvent } from "./custom.event";
import { inventory } from "./inventory";
import { OWNER_TYPES } from "../../shared/inventory";
import { MUSIC_PLACE_DISTANCE_BETWEEN, MUSIC_PLAYER_DIST, MusicGuiData, MUSIC_GUI_TASKS, MUSIC_GUI_SONG_TYPE } from "../../shared/musicPlayer";
import { system } from "./system";
import { colshapes, colshapeHandle } from "./checkpoints";
import { langStringDefault } from "../../shared/lang";
import { MusicServiceType } from "../../shared/musicServices";
import { MusicServiceManager } from "./musicServices/MusicServiceManager";
// @ts-ignore
import ytdl from 'ytdl-core';

export abstract class MusicPlayer {
    protected readonly id: string;
    private readonly players: Set<PlayerMp> = new Set();
    private currentSong: { id: string; time: number; url?: string } | null = null;
    private playList: { id: string; name: string; duration: number; url?: string }[] = [];
    private volume: number = 100;
    private paused: boolean = false;
    private repeate: boolean = false;
    private rand: boolean = false;
    private public: boolean = true;

    constructor(id: string) {
        this.id = id;
        MusicPlayer.instances.set(id, this);
    }

    get playerId(): string {
        return this.id;
    }

    static instances: Map<string, MusicPlayer> = new Map();

    static get(id: string): MusicPlayer | undefined {
        return MusicPlayer.instances.get(id);
    }

    destroy() {
        this.players.forEach(player => {
            CustomEvent.triggerClient(player, "boxplayer:exit", this.id);
        });
        this.players.clear();
        MusicPlayer.instances.delete(this.id);
    }

    openForPlayer(player: PlayerMp) {
        if (!this.isPlayerHasAccess(player)) {
            return player.notify(
                player.user.LangString("musicPlayer.noAccess") || langStringDefault("musicPlayer.noAccess"),
                "error"
            );
        }

        this.addPlayer(player);
        
        // Открываем GUI бумбокса
        player.user.setGui("boombox");
        
        // Отправляем данные плеера (используем правильное событие boombox:init)
        CustomEvent.triggerCef(player, "boombox:init", {
            id: this.id,
            playList: this.playList,
            currentSong: this.currentSong,
            volume: this.volume,
            paused: this.paused,
            repeate: this.repeate,
            rand: this.rand,
            public: this.public,
            attachInfo: this.getAttachEntityInfo()
        });

        // Синхронизируем данные для интерфейса
        this.syncToPlayer(player);

        // Отправляем звук текущего трека (если есть)
        this.sendSoundToPlayer(player);
        
        console.log(`[BOOMBOX] Player ${player.name} opened boombox ${this.id}`);
    }

    addPlayer(player: PlayerMp) {
        this.players.add(player);
        console.log(`[BOOMBOX] Added player ${player.name} to boombox ${this.id}. Total players: ${this.players.size}`);
    }

    removePlayer(player: PlayerMp) {
        this.players.delete(player);
        console.log(`[BOOMBOX] Removed player ${player.name} from boombox ${this.id}. Total players: ${this.players.size}`);
    }

    private syncToPlayer(player: PlayerMp) {
        CustomEvent.triggerCef(player, "boombox:sync", {
            id: this.id,
            playList: this.playList,
            currentSong: this.currentSong,
            volume: this.volume,
            paused: this.paused,
            repeate: this.repeate,
            rand: this.rand,
            public: this.public
        });
    }

    public syncToAllPlayers() {
        this.players.forEach(player => this.syncToPlayer(player));
    }

    private buildSoundData() {
        if (!this.currentSong || this.paused) return null;

        const currentTrack = this.playList.find(t => t.id === this.currentSong.id);
        if (!currentTrack || !currentTrack.url) return null;

        const attachInfo = this.getAttachEntityInfo();

        return {
            id: this.currentSong.id,
            remoteId: attachInfo.id,
            entityType: attachInfo.type,
            url: currentTrack.url,
            duration: currentTrack.duration,
            current: this.currentSong.time,
            volume: this.volume,
        };
    }

    private sendSoundToPlayer(player: PlayerMp) {
        const data = this.buildSoundData();

        // Если нет активного трека – просто останавливаем звук у клиента
        if (!data) {
            CustomEvent.triggerClient(player, "boxplayer:exit", this.id);
            return;
        }

        CustomEvent.triggerClient(player, "boxplayer:data", this.id, data);
    }

    public sendSoundToNearbyPlayers() {
        const nearbyPlayers = Array.from(this.players);
        console.log(`[BOOMBOX] Sending sound data to ${nearbyPlayers.length} players`);
        
        if (this.currentSong && !this.paused) {
            nearbyPlayers.forEach(player => this.sendSoundToPlayer(player));
        } else {
            // Останавливаем звук для всех игроков
            nearbyPlayers.forEach(player => {
                CustomEvent.triggerClient(player, "boxplayer:exit", this.id);
            });
        }
    }

    public updateNearbyPlayers() {
        // Получаем информацию о позиции из подкласса
        const attachInfo = this.getAttachEntityInfo();
        let position: Vector3Mp | null = null;
        let dimension = 0;

        if (attachInfo.type === "object") {
            const object = mp.objects.at(attachInfo.id);
            if (object) {
                position = object.position;
                dimension = object.dimension;
            }
        } else if (attachInfo.type === "vehicle") {
            const vehicle = mp.vehicles.at(attachInfo.id);
            if (vehicle) {
                position = vehicle.position;
                dimension = vehicle.dimension;
            }
        }

        if (!position) return;

        // Находим игроков в радиусе слышимости
        const nearbyPlayers = mp.players.toArray().filter(player => {
            if (!player.user || player.dimension !== dimension) return false;
            const distance = system.distanceToPos(player.position, position);
            return distance <= 15; // Радиус слышимости 15 метров
        });

        // Добавляем новых игроков
        nearbyPlayers.forEach(player => {
            if (!this.players.has(player)) {
                this.addPlayer(player);
                // Отправляем текущий трек новому игроку (если есть)
                this.sendSoundToPlayer(player);
            }
        });

        // Удаляем игроков, которые ушли
        const currentPlayers = Array.from(this.players);
        currentPlayers.forEach(player => {
            if (!nearbyPlayers.includes(player)) {
                this.removePlayer(player);
                CustomEvent.triggerClient(player, "boxplayer:exit", this.id);
            }
        });
    }

    abstract getAttachEntityInfo(): { id: number; type: "object" | "vehicle" };
    abstract isPlayerHasAccess(player: PlayerMp): boolean;
    abstract takePlayer(player: PlayerMp): void;

    async handleTask(player: PlayerMp, task: MUSIC_GUI_TASKS, ...args: any[]) {
        console.log(`[BOOMBOX] Player ${player.name} task: ${task}, args:`, args);

        switch (task) {
            case "load":
                const [type, url] = args as [MUSIC_GUI_SONG_TYPE, string];
                await this.addTrack(player, type, url);
                break;
                
            case "delete":
                const removeId = args[0];
                if (removeId) {
                    this.playList = this.playList.filter(track => track.id !== removeId);
                    this.syncToAllPlayers();
                }
                break;
                
            case "play":
                const playId = args[0];
                if (playId) {
                    const track = this.playList.find(t => t.id === playId);
                    if (track) {
                        this.currentSong = { id: playId, time: 0, url: track.url };
                        this.paused = false;
                        console.log(`[BOOMBOX] Playing track: ${track.name}`);
                        this.syncToAllPlayers();
                        this.sendSoundToNearbyPlayers();
                    }
                }
                break;
                
            case "paused":
                this.paused = !this.paused;
                console.log(`[BOOMBOX] Paused: ${this.paused}`);
                this.syncToAllPlayers();
                this.sendSoundToNearbyPlayers();
                break;

                
            case "volume":
                const newVolume = args[0];
                if (typeof newVolume === "number" && newVolume >= 0 && newVolume <= 100) {
                    this.volume = newVolume;
                    console.log(`[BOOMBOX] Volume changed to ${this.volume}`);
                    this.players.forEach(player => {
                        CustomEvent.triggerClient(player, "boxplayer:dataVolume", this.id, this.volume);
                    });
                }
                break;
                
            case "shuffle":
                this.rand = !this.rand;
                console.log(`[BOOMBOX] Shuffle mode: ${this.rand ? 'enabled' : 'disabled'}`);
                this.syncToAllPlayers();
                break;
                
            case "repeate":
                this.repeate = !this.repeate;
                console.log(`[BOOMBOX] Repeat mode: ${this.repeate ? 'enabled' : 'disabled'}`);
                this.syncToAllPlayers();
                break;
                
            case "private":
                this.public = !this.public;
                console.log(`[BOOMBOX] Privacy mode: ${this.public ? 'public' : 'private'}`);
                this.syncToAllPlayers();
                break;
                
            case "next":
                if (this.playList.length > 0 && this.currentSong) {
                    let nextIndex: number;
                    
                    if (this.rand) {
                        // Случайный трек
                        nextIndex = Math.floor(Math.random() * this.playList.length);
                    } else {
                        // Следующий по порядку
                        const currentIndex = this.playList.findIndex(t => t.id === this.currentSong.id);
                        nextIndex = (currentIndex + 1) % this.playList.length;
                    }
                    
                    this.currentSong = { 
                        id: this.playList[nextIndex].id, 
                        time: 0, 
                        url: this.playList[nextIndex].url 
                    };
                    this.paused = false;
                    console.log(`[BOOMBOX] Next song: ${this.playList[nextIndex].name}`);
                    this.syncToAllPlayers();
                    this.sendSoundToNearbyPlayers();
                }
                break;
                
            case "prev":
                if (this.playList.length > 0 && this.currentSong) {
                    const currentIndex = this.playList.findIndex(t => t.id === this.currentSong.id);
                    const prevIndex = currentIndex > 0 ? currentIndex - 1 : this.playList.length - 1;
                    this.currentSong = { 
                        id: this.playList[prevIndex].id, 
                        time: 0, 
                        url: this.playList[prevIndex].url 
                    };
                    this.paused = false;
                    console.log(`[BOOMBOX] Previous song: ${this.playList[prevIndex].name}`);
                    this.syncToAllPlayers();
                    this.sendSoundToNearbyPlayers();
                }
                break;
                
            case "moveUp":
                const moveUpId = args[0];
                if (moveUpId) {
                    const currentIndex = this.playList.findIndex(t => t.id === moveUpId);
                    if (currentIndex > 0) {
                        // Меняем местами с предыдущим треком
                        [this.playList[currentIndex], this.playList[currentIndex - 1]] = 
                        [this.playList[currentIndex - 1], this.playList[currentIndex]];
                        console.log(`[BOOMBOX] Moved track up: ${this.playList[currentIndex - 1].name}`);
                        this.syncToAllPlayers();
                    }
                }
                break;
                
            case "moveDown":
                const moveDownId = args[0];
                if (moveDownId) {
                    const currentIndex = this.playList.findIndex(t => t.id === moveDownId);
                    if (currentIndex < this.playList.length - 1) {
                        // Меняем местами со следующим треком
                        [this.playList[currentIndex], this.playList[currentIndex + 1]] = 
                        [this.playList[currentIndex + 1], this.playList[currentIndex]];
                        console.log(`[BOOMBOX] Moved track down: ${this.playList[currentIndex + 1].name}`);
                        this.syncToAllPlayers();
                    }
                }
                break;
                
            case "block":
                const blockId = args[0];
                if (blockId) {
                    // Администраторская функция - блокировка трека
                    console.log(`[BOOMBOX] Admin ${player.name} blocked track ID: ${blockId}`);
                    // TODO: Добавить в базу данных заблокированных треков
                    player.notify(player.user.LangString("boombox.trackBlocked"), "info");
                }
                break;
                
            case "seek":
                const seekTime = args[0];
                if (typeof seekTime === "number" && this.currentSong) {
                    const currentTrack = this.playList.find(t => t.id === this.currentSong.id);
                    if (currentTrack) {
                        this.currentSong.time = Math.max(0, Math.min(currentTrack.duration, seekTime));
                        console.log(`[BOOMBOX] Seeking to time: ${this.currentSong.time}s`);
                        this.syncToAllPlayers();
                        this.sendSoundToNearbyPlayers();
                    }
                }
                break;
                
            default:
                console.log(`[BOOMBOX] Unknown task: ${task}`);
                break;
        }
    }

    public async addTrackFromService(player: PlayerMp, service: MusicServiceType, trackId: string) {
        console.log(`[BOOMBOX] addTrackFromService: service=${service}, trackId=${trackId}`);

        const manager = MusicServiceManager.getInstance();
        const streamResult = await manager.getStreamUrl(trackId, service);

        if (!streamResult.success || !streamResult.data) {
            const message = streamResult.error?.message || (player.user?.LangString("boombox.error.stream_url_failed") || "boombox.error.stream_url_failed");
            player.notify(message, "error");
            return;
        }

        let songType: MUSIC_GUI_SONG_TYPE | null = null;

        switch (service) {
            case "youtube":
                songType = "youtube";
                break;
            case "vk":
                songType = "vk";
                break;
            case "url":
                songType = "direct";
                break;
            default:
                console.log(`[BOOMBOX] Unsupported service for addTrackFromService: ${service}`);
                player.notify(player.user?.LangString("boombox.error.invalid_service") || "boombox.error.invalid_service", "error");
                return;
        }

        await this.addTrack(player, songType, streamResult.data);
    }

    private async addTrack(player: PlayerMp, type: MUSIC_GUI_SONG_TYPE, url: string) {
        console.log(`[BOOMBOX] Adding track: type=${type}, url=${url}`);
        
        // Валидация URL
        if (!validateMusicUrl(type, url)) {
            console.log(`[BOOMBOX] Invalid URL for type ${type}: ${url}`);
            return;
        }
        
        // Получаем информацию о треке
        let songInfo = getMusicInfo(type, url);
        if (!songInfo) {
            console.log(`[BOOMBOX] Could not get song info for: ${url}`);
            return;
        }

        // Для YouTube пытаемся получить прямую ссылку на аудиопоток
        try {
            if (type === 'youtube') {
                // @ts-ignore
                const info = await ytdl.getInfo(url);
                const format = ytdl.chooseFormat(info.formats, { quality: 'highestaudio', filter: 'audioonly' });
                if (format && format.url) {
                    songInfo.url = format.url;
                } else {
                    player.notify(player.user?.LangString("boombox.error.loadingFailed") || "boombox.error.loadingFailed", "error");
                    return;
                }
            }
        } catch (err) {
            console.error('[BOOMBOX] YouTube direct stream fetch error:', err);
            player.notify(player.user?.LangString("boombox.error.loadingFailed") || "boombox.error.loadingFailed", "error");
            return;
        }

        // Проверяем, нет ли уже такого трека
        const existingTrack = this.playList.find(track => track.url === songInfo.url);
        if (existingTrack) {
            console.log(`[BOOMBOX] Track already exists: ${songInfo.name}`);
            return;
        }
        
        // Добавляем трек в плейлист
        this.playList.push(songInfo);
        console.log(`[BOOMBOX] Added track: ${songInfo.name}, playlist size: ${this.playList.length}`);
        
        // Если это первый трек и ничего не играет, начинаем воспроизведение
        if (this.playList.length === 1 && !this.currentSong) {
            this.currentSong = { id: songInfo.id, time: 0, url: songInfo.url };
            this.paused = false;
            console.log(`[BOOMBOX] Auto-starting playback for first track: ${songInfo.name}`);
            this.sendSoundToNearbyPlayers();
        }
        
        // Синхронизируем обновленные данные с клиентом
        this.syncToAllPlayers();
        console.log(`[BOOMBOX] Synced updated playlist to all players`);

        // Сообщаем интерфейсу, что URL можно очистить
        CustomEvent.triggerCef(player, "boombox:clearUrl", this.id);
    }

    get publicPlayList() {
        return this.playList;
    }
    get publicCurrentSong() {
        return this.currentSong;
    }
    get publicVolume() {
        return this.volume;
    }
    get publicPaused() {
        return this.paused;
    }
    get publicRepeate() {
        return this.repeate;
    }
    get publicRand() {
        return this.rand;
    }
    get publicPublic() {
        return this.public;
    }
}

// Класс для бумбокса как объекта на земле
export class BoomboxPlayer extends MusicPlayer {
    public readonly object: ObjectMp;
    private readonly interaction: colshapeHandle;

    constructor(object: ObjectMp) {
        super(`boombox_${object.id}`);
        this.object = object;
        // Расширяем объект для хранения ссылки на музыкальный плеер
        (this.object as any).entity = (this.object as any).entity || {};
        (this.object as any).entity.musicPlayer = this;

        // Создаем колшейп для взаимодействия
        this.interaction = colshapes.new(
            this.object.position,
            (player: PlayerMp) => player?.user?.LangString("musicPlayer.interact") || langStringDefault("musicPlayer.interact"),
            (player: PlayerMp) => this.openForPlayer(player),
            {
                dimension: this.object.dimension,
                radius: 3,
                type: 1
            }
        );
    }

    destroy() {
        super.destroy();
        if (this.interaction) {
            this.interaction.destroy();
        }
        if (this.object && (this.object as any).entity) {
            (this.object as any).entity.musicPlayer = null;
        }
    }

    getAttachEntityInfo(): { id: number; type: "object" | "vehicle" } {
        const remoteId = (this.object as any).remoteId;
        return { id: typeof remoteId === "number" ? remoteId : this.object.id, type: "object" };
    }

    isPlayerHasAccess(player: PlayerMp): boolean {
        return system.distanceToPos(player.position, this.object.position) <= 5;
    }

    takePlayer(player: PlayerMp): void {
        if (!this.isPlayerHasAccess(player)) {
            return player.notify(
                player.user.LangString("musicPlayer.tooFar") || langStringDefault("musicPlayer.tooFar"),
                "error"
            );
        }

        // Даем предмет бумбокса обратно в инвентарь
        const success = player.user.giveItem({
            item_id: 894,
            count: 1,
            serial: ""
        }, true);

        if (success) {
            player.notify(
                player.user.LangString("musicPlayer.taken") || langStringDefault("musicPlayer.taken"),
                "success"
            );
            
            // Уничтожаем объект и плеер
            this.destroy();
            if (this.object && mp.objects.exists(this.object)) {
                this.object.destroy();
            }
        }
    }
}

// Обработчики событий
CustomEvent.registerCef("boombox:task", (player: PlayerMp, id: string, task: MUSIC_GUI_TASKS, ...args: any[]) => {
    const musicPlayer = MusicPlayer.get(id);
    if (musicPlayer) {
        void musicPlayer.handleTask(player, task, ...args);
    }
});

CustomEvent.registerCef("boombox:take", (player: PlayerMp, id: string) => {
    const musicPlayer = MusicPlayer.get(id);
    if (musicPlayer) {
        musicPlayer.takePlayer(player);
    }
});

CustomEvent.registerCef("boombox:search", async (player: PlayerMp, service: MusicServiceType, query: string) => {
    try {
        console.log(`[BOOMBOX] Search request from ${player.name}: service=${service}, query=${query}`);

        // Для прямых URL отдельная логика: не ходим в MusicServiceManager
        if (service === "url") {
            const trimmed = (query || "").trim();
            if (!trimmed) {
                const message = player.user?.LangString("boombox.error.url_track_error") || "boombox.error.url_track_error";
                CustomEvent.triggerCef(player, "boombox:searchError", message);
                return;
            }

            const singleTrack = [{
                id: trimmed,
                title: "Direct URL",
                artist: "URL",
                duration: 0,
                serviceType: "url" as MusicServiceType,
                url: trimmed,
                coverUrl: "",
            }];

            CustomEvent.triggerCef(player, "boombox:searchResults", singleTrack);
            return;
        }

        const manager = MusicServiceManager.getInstance();
        const result = await manager.searchTracks(query, service);

        if (!result.success) {
            const message = result.error?.message || (player.user?.LangString("boombox.error.search_failed") || "boombox.error.search_failed");
            CustomEvent.triggerCef(player, "boombox:searchError", message);
            return;
        }

        CustomEvent.triggerCef(player, "boombox:searchResults", result.data || []);
    } catch (err) {
        console.error("[BOOMBOX] Search error:", err);
        const message = player.user?.LangString("boombox.error.search_failed") || "boombox.error.search_failed";
        CustomEvent.triggerCef(player, "boombox:searchError", message);
    }
});

CustomEvent.registerCef("boombox:addFromService", async (player: PlayerMp, id: string, service: MusicServiceType, trackId: string) => {
    const musicPlayer = MusicPlayer.get(id);
    if (!musicPlayer) {
        console.log(`[BOOMBOX] addFromService: musicPlayer ${id} not found`);
        return;
    }

    if (typeof (musicPlayer as any).addTrackFromService === "function") {
        await (musicPlayer as any).addTrackFromService(player, service, trackId);
    } else {
        console.log("[BOOMBOX] addTrackFromService method is not available on musicPlayer", id);
    }
});

// Обработчик взаимодействия с бумбоксом через клик
CustomEvent.registerClient("boombox:interact", (player: PlayerMp, objectId: number) => {
    console.log(`[BOOMBOX] Player ${player.name} (${player.user?.id}) interacting with boombox object ID: ${objectId}`);
    
    const object = mp.objects.at(objectId);
    if (!object || !mp.objects.exists(object)) {
        console.log(`[BOOMBOX] Object with ID ${objectId} not found or doesn't exist`);
        return;
    }

    if (object.model !== mp.joaat("prop_tapeplayer_01")) {
        console.log(`[BOOMBOX] Object with ID ${objectId} is not a boombox (model: ${object.model})`);
        return;
    }

    // Ищем BoomboxPlayer по объекту
    let boomboxPlayer: BoomboxPlayer | null = null;
    for (const [id, musicPlayer] of MusicPlayer.instances) {
        if (musicPlayer instanceof BoomboxPlayer && musicPlayer.object?.id === objectId) {
            boomboxPlayer = musicPlayer;
            break;
        }
    }

    if (!boomboxPlayer) {
        console.log(`[BOOMBOX] BoomboxPlayer not found for object ID ${objectId}`);
        return;
    }

    console.log(`[BOOMBOX] Found BoomboxPlayer with ID ${boomboxPlayer.playerId}, opening interface`);
    boomboxPlayer.openForPlayer(player);
});

// Система автоматического обновления игроков в зоне слышимости бумбоксов
function updateAllBoomboxPlayers() {
    MusicPlayer.instances.forEach((musicPlayer, id) => {
        if (musicPlayer instanceof BoomboxPlayer) {
            musicPlayer.updateNearbyPlayers();
        }
    });
}

// Запускаем обновление каждые 2 секунды
setInterval(updateAllBoomboxPlayers, 2000);

console.log("[BOOMBOX] Music player system initialized with auto-update every 2 seconds");

// Функция валидации URL
function validateMusicUrl(type: MUSIC_GUI_SONG_TYPE, url: string): boolean {
    const urlLower = url.toLowerCase();

    switch (type) {
        case "youtube":
            return urlLower.includes("youtube.com") || urlLower.includes("youtu.be");
        case "spotify":
            return urlLower.includes("spotify.com");
        case "yandex":
            return urlLower.includes("music.yandex");
        case "vk":
            return urlLower.includes("vk.com");
        case "soundcloud":
            return urlLower.includes("soundcloud.com");
        case "radio":
            return urlLower.includes("radio.ru") || urlLower.includes("101.ru") || urlLower.includes("nashe.ru");
        case "direct":
            return /\.(mp3|wav|ogg|m4a|aac|flac)(\?|$)/i.test(url);
        case "player":
            return url.toLowerCase().startsWith("w") && !isNaN(parseInt(url.substring(1)));
        default:
            return false;
    }
}

// Функция получения информации о треке
function getMusicInfo(type: MUSIC_GUI_SONG_TYPE, url: string): { id: string; name: string; duration: number; url: string } | null {
    const trackId = system.randomStr(10);

    switch (type) {
        case "youtube":
            const ytId = extractYouTubeId(url);
            return ytId ? {
                id: trackId,
                name: `YouTube Track ${ytId}`,
                duration: 180, // По умолчанию 3 минуты
                url: url
            } : null;

        case "spotify":
            return {
                id: trackId,
                name: "Spotify Track",
                duration: 200,
                url: url
            };

        case "yandex":
            return {
                id: trackId,
                name: "Yandex.Music",
                duration: 180,
                url: url
            };

        case "vk":
            return {
                id: trackId,
                name: "VK Music",
                duration: 180,
                url: url
            };

        case "soundcloud":
            return {
                id: trackId,
                name: "SoundCloud Track",
                duration: 200,
                url: url
            };

        case "radio":
            let radioName = "Radio";
            if (url.includes("nashe.ru")) radioName = "Nashe Radio";
            else if (url.includes("101.ru")) radioName = "101.ru";
            else if (url.includes("radio.ru")) radioName = "Radio.ru";
            
            return {
                id: trackId,
                name: radioName,
                duration: 999999, // Радио играет бесконечно
                url: url
            };

        case "direct":
            const fileName = url.split('/').pop()?.split('?')[0] || "Audio File";
            return {
                id: trackId,
                name: fileName,
                duration: 180,
                url: url
            };

        case "player":
            return {
                id: trackId,
                name: `Player ${url}`,
                duration: 180,
                url: url
            };

        default:
            return null;
    }
}

// Функция извлечения YouTube ID
function extractYouTubeId(url: string): string | null {
    const regex = /(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/;
    const match = url.match(regex);
    return match ? match[1] : null;
}

// Функция для создания бумбокса при использовании предмета
export function createBoombox(player: PlayerMp): boolean {
    console.log(`[BOOMBOX] Player ${player.name} (${player.user?.id}) trying to create boombox`);
    
    // Проверяем, можно ли поставить бумбокс здесь
    const nearbyBoomboxes = mp.objects.toArray().filter(obj => 
        obj.model === mp.joaat("prop_tapeplayer_01") &&
        system.distanceToPos(player.position, obj.position) <= MUSIC_PLACE_DISTANCE_BETWEEN
    );

    if (nearbyBoomboxes.length > 0) {
        console.log(`[BOOMBOX] Player ${player.name} too close to existing boombox`);
        player.notify(
            player.user.LangString("musicPlayer.tooClose") || langStringDefault("musicPlayer.tooClose"),
            "error"
        );
        return false;
    }

    if (player.vehicle) {
        console.log(`[BOOMBOX] Player ${player.name} is in vehicle, cannot create boombox`);
        player.notify(
            player.user.LangString("musicPlayer.notInVehicle") || langStringDefault("musicPlayer.notInVehicle"),
            "error"
        );
        return false;
    }

    // Создаем объект бумбокса
    const dropPos = player.user.dropPos;
    const boomboxObject = mp.objects.new(
        mp.joaat("prop_tapeplayer_01"),
        dropPos,
        {
            rotation: new mp.Vector3(0, 0, player.heading),
            dimension: player.dimension
        }
    );

    console.log(`[BOOMBOX] Created boombox object with ID ${boomboxObject.id} at position ${JSON.stringify(dropPos)}`);

    // Создаем музыкальный плеер для этого бумбокса
    const boomboxPlayer = new BoomboxPlayer(boomboxObject);
    console.log(`[BOOMBOX] Created BoomboxPlayer with ID ${boomboxPlayer.playerId}`);

    player.notify(
        player.user.LangString("musicPlayer.placed") || langStringDefault("musicPlayer.placed"),
        "success"
    );

    return true;
}
