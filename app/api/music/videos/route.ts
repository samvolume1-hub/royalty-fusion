import { NextResponse } from "next/server";
export const revalidate = 900;
const CHANNEL_ID = "UCPEvrdm58UvdWrkwBdgvqEQ";
const UPLOADS_PLAYLIST_ID = "UUPEvrdm58UvdWrkwBdgvqEQ";
function decodeXml(value: string) {
  return value.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">");
}
function tag(entry: string, name: string) {
  const match = entry.match(new RegExp("<" + name + "(?:\\s[^>]*)?>([\\s\\S]*?)<\\/" + name + ">"));
  return match ? decodeXml(match[1].trim()) : "";
}
export async function GET() {
  try {
    const response = await fetch("https://www.youtube.com/feeds/videos.xml?channel_id=" + CHANNEL_ID, { headers: { "User-Agent": "Mozilla/5.0 RoyaltyFusionMusicRoom/1.0" }, next: { revalidate: 900 } });
    if (!response.ok) throw new Error("YouTube channel feed unavailable");
    const xml = await response.text();
    const entries = [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)].map((match) => match[1]);
    let videos = entries.map((entry) => {
      const id = tag(entry, "yt:videoId");
      const title = tag(entry, "title");
      const publishedAt = tag(entry, "published");
      if (!id || !title) return null;
      return { id, title, publishedAt: publishedAt || new Date(0).toISOString(), thumbnail: "https://i.ytimg.com/vi/" + id + "/hqdefault.jpg", views: null as string | null, likes: null as string | null };
    }).filter((video): video is NonNullable<typeof video> => video !== null);
    const apiKey = process.env.YOUTUBE_DATA_API_KEY;
    if (apiKey) {
      const playlistResponse = await fetch("https://www.googleapis.com/youtube/v3/playlistItems?part=snippet&playlistId=" + UPLOADS_PLAYLIST_ID + "&maxResults=50&key=" + encodeURIComponent(apiKey), { next: { revalidate: 900 } });
      if (playlistResponse.ok) {
        const playlist = await playlistResponse.json() as { items?: Array<{ snippet?: { title?: string; publishedAt?: string; resourceId?: { videoId?: string }; thumbnails?: { medium?: { url?: string }; high?: { url?: string } } } }> };
        const listed = (playlist.items ?? []).map((item) => {
          const snippet = item.snippet;
          const id = snippet?.resourceId?.videoId;
          if (!id || !snippet?.title) return null;
          return { id, title: snippet.title, publishedAt: snippet.publishedAt ?? new Date(0).toISOString(), thumbnail: snippet.thumbnails?.medium?.url ?? snippet.thumbnails?.high?.url ?? "https://i.ytimg.com/vi/" + id + "/hqdefault.jpg", views: null as string | null, likes: null as string | null };
        }).filter((video): video is NonNullable<typeof video> => video !== null);
        if (listed.length) videos = listed;
      }
      if (videos.length) {
        const ids = videos.map((video) => video.id).join(",");
        const statsResponse = await fetch("https://www.googleapis.com/youtube/v3/videos?part=statistics&id=" + encodeURIComponent(ids) + "&key=" + encodeURIComponent(apiKey), { next: { revalidate: 900 } });
        if (statsResponse.ok) {
          const stats = await statsResponse.json() as { items?: Array<{ id: string; statistics?: { viewCount?: string; likeCount?: string } }> };
          const byId = new Map((stats.items ?? []).map((item) => [item.id, item.statistics]));
          for (const video of videos) { const item = byId.get(video.id); video.views = item?.viewCount ?? null; video.likes = item?.likeCount ?? null; }
        }
      }
    }
    return NextResponse.json({ videos, playlistId: UPLOADS_PLAYLIST_ID }, { headers: { "Cache-Control": "public, s-maxage=900, stale-while-revalidate=3600" } });
  } catch (error) {
    console.error("Unable to load SamShane Music World feed:", error);
    return NextResponse.json({ error: "The channel playlist is temporarily unavailable." }, { status: 503 });
  }
}
