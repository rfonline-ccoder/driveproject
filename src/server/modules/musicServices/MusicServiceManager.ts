import { MusicServiceType, MusicTrack, MusicServiceResponse } from "../../../shared/musicServices";
import { YouTubeMusicService } from "./youtube";
import { VKMusicService } from "./vk";
import { langString, DEFAULT_SELECTED_LANG } from "../../../shared/lang";

export class MusicServiceManager {
    private static instance: MusicServiceManager;

    private constructor() {}

    public static getInstance(): MusicServiceManager {
        if (!MusicServiceManager.instance) {
            MusicServiceManager.instance = new MusicServiceManager();
        }
        return MusicServiceManager.instance;
    }

    public async searchTracks(query: string, service: MusicServiceType): Promise<MusicServiceResponse<MusicTrack[]>> {
        try {
            switch (service) {
                case "youtube":
                    return {
                        success: true,
                        data: await YouTubeMusicService.searchTracks(query)
                    };
                case "vk":
                    return {
                        success: true,
                        data: await VKMusicService.searchTracks(query)
                    };
                case "yandex":
                case "zvuk":
                    return {
                        success: false,
                        error: {
                            code: "SERVICE_NOT_IMPLEMENTED",
                            message: langString(DEFAULT_SELECTED_LANG, "boombox.error.service_not_implemented", service)
                        }
                    };
                default:
                    return {
                        success: false,
                        error: {
                            code: "INVALID_SERVICE",
                            message: langString(DEFAULT_SELECTED_LANG, "boombox.error.invalid_service", service)
                        }
                    };
            }
        } catch (error) {
            return {
                success: false,
                error: {
                    code: "SEARCH_ERROR",
                    message: langString(DEFAULT_SELECTED_LANG, "boombox.error.search_failed", error.message)
                }
            };
        }
    }

    public async getTrackInfo(trackId: string, service: MusicServiceType): Promise<MusicServiceResponse<MusicTrack>> {
        try {
            switch (service) {
                case "youtube":
                    // Получаем информацию о треке YouTube
                    try {
                        // Для YouTube нам нужно создать объект трека на основе ID
                        const duration = await YouTubeMusicService.getTrackDuration(trackId);
                        const track: MusicTrack = {
                            id: trackId,
                            title: "YouTube Video", // Будет заменено при воспроизведении
                            artist: "YouTube",
                            duration: duration,
                            serviceType: "youtube",
                            url: `https://www.youtube.com/watch?v=${trackId}`,
                            coverUrl: `https://img.youtube.com/vi/${trackId}/hqdefault.jpg`
                        };
                        return {
                            success: true,
                            data: track
                        };
                    } catch (error) {
                        return {
                            success: false,
                            error: {
                                code: "YOUTUBE_TRACK_ERROR",
                                message: langString(DEFAULT_SELECTED_LANG, "boombox.error.youtube_track_error", error.message)
                            }
                        };
                    }
                case "vk":
                    // Для VK нам нужно получить информацию о треке по ID
                    try {
                        // Предполагаем, что ID имеет формат "owner_id_audio_id"
                        const parts = trackId.split('_');
                        if (parts.length < 2) {
                            throw new Error("Invalid VK track ID");
                        }
                        
                        // Здесь должен быть запрос к VK API для получения информации о треке
                        // Но для примера создадим заглушку
                        const track: MusicTrack = {
                            id: trackId,
                            title: "VK Audio",
                            artist: "VK",
                            duration: 0,
                            serviceType: "vk",
                            url: "", // Будет заполнено при получении streamUrl
                            coverUrl: ""
                        };
                        return {
                            success: true,
                            data: track
                        };
                    } catch (error) {
                        return {
                            success: false,
                            error: {
                                code: "VK_TRACK_ERROR",
                                message: langString(DEFAULT_SELECTED_LANG, "boombox.error.vk_track_error", error.message)
                            }
                        };
                    }
                case "url":
                    // Для прямых URL создаем простой объект трека
                    try {
                        const track: MusicTrack = {
                            id: trackId,
                            title: "Direct URL",
                            artist: "URL",
                            duration: 0,
                            serviceType: "url",
                            url: trackId, // Прямой URL
                            coverUrl: ""
                        };
                        return {
                            success: true,
                            data: track
                        };
                    } catch (error) {
                        return {
                            success: false,
                            error: {
                                code: "URL_TRACK_ERROR",
                                message: langString(DEFAULT_SELECTED_LANG, "boombox.error.url_track_error", error.message)
                            }
                        };
                    }
                default:
                    return {
                        success: false,
                        error: {
                            code: "INVALID_SERVICE",
                            message: langString(DEFAULT_SELECTED_LANG, "boombox.error.invalid_service", service)
                        }
                    };
            }
        } catch (error) {
            return {
                success: false,
                error: {
                    code: "TRACK_INFO_ERROR",
                    message: langString(DEFAULT_SELECTED_LANG, "boombox.error.track_info_failed", error.message)
                }
            };
        }
    }

    public async getStreamUrl(trackId: string, service: MusicServiceType): Promise<MusicServiceResponse<string>> {
        try {
            switch (service) {
                case "youtube":
                    // Для YouTube возвращаем прямую ссылку на видео
                    // В реальности здесь должен быть код для получения потоковой ссылки
                    try {
                        // Используем прямую ссылку для YouTube (в реальном проекте нужен ytdl-core или подобная библиотека)
                        return {
                            success: true,
                            data: `https://www.youtube.com/watch?v=${trackId}`
                        };
                    } catch (error) {
                        return {
                            success: false,
                            error: {
                                code: "YOUTUBE_STREAM_ERROR",
                                message: langString(DEFAULT_SELECTED_LANG, "boombox.error.youtube_stream_error", error.message)
                            }
                        };
                    }
                case "vk":
                    // Для VK возвращаем URL из API
                    try {
                        // В реальном проекте здесь должен быть запрос к VK API
                        // Для примера возвращаем заглушку
                        return {
                            success: true,
                            data: `https://vk.com/audio${trackId}`
                        };
                    } catch (error) {
                        return {
                            success: false,
                            error: {
                                code: "VK_STREAM_ERROR",
                                message: langString(DEFAULT_SELECTED_LANG, "boombox.error.vk_stream_error", error.message)
                            }
                        };
                    }
                case "url":
                    // Для прямых URL просто возвращаем сам URL
                    return {
                        success: true,
                        data: trackId
                    };
                default:
                    return {
                        success: false,
                        error: {
                            code: "INVALID_SERVICE",
                            message: langString(DEFAULT_SELECTED_LANG, "boombox.error.invalid_service", service)
                        }
                    };
            }
        } catch (error) {
            return {
                success: false,
                error: {
                    code: "STREAM_URL_ERROR",
                    message: langString(DEFAULT_SELECTED_LANG, "boombox.error.stream_url_failed", error.message)
                }
            };
        }
    }
} 