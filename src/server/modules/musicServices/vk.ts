import { MusicTrack } from "../../../shared/musicServices";

export class VKMusicService {
    private static readonly API_KEY = process.env.VK_API_KEY;
    private static readonly API_VERSION = "5.131";
    private static readonly API_URL = "https://api.vk.com/method";

    public static async searchTracks(query: string): Promise<MusicTrack[]> {
        try {
            if (!this.API_KEY) {
                throw new Error("VK API key not configured");
            }

            const response = await fetch(`${this.API_URL}/audio.search?q=${encodeURIComponent(query)}&access_token=${this.API_KEY}&v=${this.API_VERSION}`);
            const data = await response.json();

            if (!data.response || !data.response.items) {
                return [];
            }

            return data.response.items.map((item: any) => ({
                id: `${item.owner_id}_${item.id}`,
                title: item.title,
                artist: item.artist,
                duration: item.duration,
                serviceType: "vk",
                url: item.url,
                coverUrl: item.album?.thumb?.photo_300 || ""
            }));
        } catch (error) {
            console.error("VK Music API error:", error);
            return [];
        }
    }
} 