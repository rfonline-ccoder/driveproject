import { langString } from "./lang";

export type MusicServiceType = "youtube" | "vk" | "yandex" | "zvuk" | "local" | "url";

export interface MusicServiceConfig {
    type: MusicServiceType;
    nameKey: string;
    enabled: boolean;
    maxBitrate: number;
    supportsHiFi: boolean;
    apiEndpoint?: string;
    apiVersion?: string;
}

export interface MusicTrack {
    id: string;
    title: string;
    artist: string;
    duration: number;
    serviceType: MusicServiceType;
    url: string;
    coverUrl: string;
}

export interface MusicServiceError {
    code: string;
    message: string;
}

export interface MusicServiceResponse<T> {
    success: boolean;
    data?: T;
    error?: MusicServiceError;
}

export interface MusicServiceInterface {
    searchTracks(query: string): Promise<MusicServiceResponse<MusicTrack[]>>;
    getTrackInfo?(trackId: string): Promise<MusicServiceResponse<MusicTrack>>;
    getStreamUrl?(trackId: string): Promise<MusicServiceResponse<string>>;
}

export const MUSIC_SERVICES: Record<MusicServiceType, MusicServiceConfig> = {
    youtube: {
        type: "youtube",
        nameKey: "boombox.service.youtube",
        enabled: true,
        maxBitrate: 256,
        supportsHiFi: false,
        apiEndpoint: "https://www.googleapis.com/youtube/v3",
        apiVersion: "v3"
    },
    vk: {
        type: "vk",
        nameKey: "boombox.service.vk",
        enabled: true,
        maxBitrate: 320,
        supportsHiFi: false,
        apiEndpoint: "https://api.vk.com/method",
        apiVersion: "5.131"
    },
    yandex: {
        type: "yandex",
        nameKey: "boombox.service.yandex",
        enabled: true,
        maxBitrate: 320,
        supportsHiFi: true,
        apiEndpoint: "https://api.music.yandex.net",
        apiVersion: "v2.1"
    },
    zvuk: {
        type: "zvuk",
        nameKey: "boombox.service.zvuk",
        enabled: true,
        maxBitrate: 320,
        supportsHiFi: true,
        apiEndpoint: "https://zvuk.com/api",
        apiVersion: "v1"
    },
    local: {
        type: "local",
        nameKey: "boombox.service.local",
        enabled: true,
        maxBitrate: 0,
        supportsHiFi: false
    },
    url: {
        type: "url",
        nameKey: "boombox.service.url",
        enabled: true,
        maxBitrate: 0,
        supportsHiFi: false
    }
}; 