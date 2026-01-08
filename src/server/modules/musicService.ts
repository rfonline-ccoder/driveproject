/// <reference path="../../declaration/rage-server.ts" />

import { MusicServiceType, MusicTrack, MUSIC_SERVICES } from "../../shared/musicServices";
import { langString, langStringDefault } from "../../shared/lang";
import { AlertType, DEFAULT_ALERT_TIME } from "../../shared/alert";
import { CustomEvent } from "./custom.event";
import { PlayerMp } from "./playerMp";

export class MusicService {
    private static instance: MusicService;
    private serviceHandlers: Map<MusicServiceType, (query: string, player: PlayerMp) => Promise<MusicTrack[]>>;

    private constructor() {
        this.serviceHandlers = new Map();
        this.initializeHandlers();
    }

    public static getInstance(): MusicService {
        if (!MusicService.instance) {
            MusicService.instance = new MusicService();
        }
        return MusicService.instance;
    }

    private initializeHandlers() {
        // YouTube Music Handler
        this.serviceHandlers.set("youtube", async (query: string, player: PlayerMp) => {
            try {
                // Здесь будет реализация поиска через YouTube API
                return [];
            } catch (error) {
                CustomEvent.triggerCef(player, "cef:alert:setAlert", "error", langStringDefault("boombox.error.service_unavailable" as any), null, DEFAULT_ALERT_TIME);
                return [];
            }
        });

        // VK Music Handler
        this.serviceHandlers.set("vk", async (query: string, player: PlayerMp) => {
            try {
                // Здесь будет реализация поиска через VK API
                return [];
            } catch (error) {
                CustomEvent.triggerCef(player, "cef:alert:setAlert", "error", langStringDefault("boombox.error.service_unavailable" as any), null, DEFAULT_ALERT_TIME);
                return [];
            }
        });

        // Yandex.Music Handler
        this.serviceHandlers.set("yandex", async (query: string, player: PlayerMp) => {
            try {
                // Здесь будет реализация поиска через Yandex.Music API
                return [];
            } catch (error) {
                CustomEvent.triggerCef(player, "cef:alert:setAlert", "error", langStringDefault("boombox.error.service_unavailable" as any), null, DEFAULT_ALERT_TIME);
                return [];
            }
        });

        // Zvuk Handler
        this.serviceHandlers.set("zvuk", async (query: string, player: PlayerMp) => {
            try {
                // Здесь будет реализация поиска через Zvuk API
                return [];
            } catch (error) {
                CustomEvent.triggerCef(player, "cef:alert:setAlert", "error", langStringDefault("boombox.error.service_unavailable" as any), null, DEFAULT_ALERT_TIME);
                return [];
            }
        });
    }

    public async searchTracks(serviceType: MusicServiceType, query: string, player: PlayerMp): Promise<MusicTrack[]> {
        const handler = this.serviceHandlers.get(serviceType);
        if (!handler) {
            CustomEvent.triggerCef(player, "cef:alert:setAlert", "error", langStringDefault("boombox.error.service_unavailable" as any), null, DEFAULT_ALERT_TIME);
            return [];
        }

        const service = MUSIC_SERVICES[serviceType];
        if (!service.enabled) {
            CustomEvent.triggerCef(player, "cef:alert:setAlert", "error", langStringDefault("boombox.error.service_unavailable" as any), null, DEFAULT_ALERT_TIME);
            return [];
        }

        return handler(query, player);
    }

    public isServiceAvailable(serviceType: MusicServiceType): boolean {
        return MUSIC_SERVICES[serviceType]?.enabled ?? false;
    }

    public getServiceConfig(serviceType: MusicServiceType) {
        return MUSIC_SERVICES[serviceType];
    }
} 