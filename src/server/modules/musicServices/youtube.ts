import { MusicTrack } from "../../../shared/musicServices";

export class YouTubeMusicService {
    private static readonly API_KEY = process.env.YOUTUBE_API_KEY;
    private static readonly API_URL = "https://www.googleapis.com/youtube/v3";

    public static async searchTracks(query: string): Promise<MusicTrack[]> {
        try {
            if (!this.API_KEY) {
                throw new Error("YouTube API key not configured");
            }

            const response = await fetch(`${this.API_URL}/search?part=snippet&type=video&q=${encodeURIComponent(query)}&key=${this.API_KEY}`);
            const data = await response.json();

            return data.items.map((item: any) => ({
                id: item.id.videoId,
                title: item.snippet.title,
                artist: item.snippet.channelTitle,
                duration: 0, // Нужен дополнительный запрос для получения длительности
                serviceType: "youtube",
                url: `https://www.youtube.com/watch?v=${item.id.videoId}`,
                coverUrl: item.snippet.thumbnails.high.url
            }));
        } catch (error) {
            console.error("YouTube Music API error:", error);
            return [];
        }
    }

    public static async getTrackDuration(videoId: string): Promise<number> {
        try {
            if (!this.API_KEY) {
                throw new Error("YouTube API key not configured");
            }

            const response = await fetch(`${this.API_URL}/videos?part=contentDetails&id=${videoId}&key=${this.API_KEY}`);
            const data = await response.json();

            if (!data.items || !data.items[0]) {
                return 0;
            }

            const duration = data.items[0].contentDetails.duration;
            return this.parseDuration(duration);
        } catch (error) {
            console.error("YouTube Music API error:", error);
            return 0;
        }
    }

    private static parseDuration(duration: string): number {
        const matches = duration.match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/);
        if (!matches) {
            return 0;
        }

        const hours = parseInt(matches[1] || "0");
        const minutes = parseInt(matches[2] || "0");
        const seconds = parseInt(matches[3] || "0");

        return hours * 3600 + minutes * 60 + seconds;
    }
} 