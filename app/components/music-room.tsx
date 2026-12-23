"use client";
import { FormEvent, useCallback, useEffect, useState } from "react";
type MusicVideo = { id: string; title: string; publishedAt: string; thumbnail: string; views: string | null; likes: string | null };
type MusicComment = { id: string; display_name: string; body: string; created_at: string };
const CHANNEL_URL = "https://www.youtube.com/channel/UCPEvrdm58UvdWrkwBdgvqEQ";
function numberLabel(value: string | null) {
  if (value === null) return "—";
  const parsed = Number(value);
  return Number.isFinite(parsed) ? new Intl.NumberFormat().format(parsed) : "—";
}
export default function MusicRoom() {
  const [videos, setVideos] = useState<MusicVideo[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [autoplaySelected, setAutoplaySelected] = useState(false);
  const [comments, setComments] = useState<MusicComment[]>([]);
  const [loadingVideos, setLoadingVideos] = useState(true);
  const [loadingComments, setLoadingComments] = useState(false);
  const [videoError, setVideoError] = useState("");
  const [commentMessage, setCommentMessage] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [commentBody, setCommentBody] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const activeVideo = videos[activeIndex] ?? null;

  const loadComments = useCallback(async (videoId: string) => {
    setLoadingComments(true);
    try {
      const response = await fetch("/api/music/comments?video_id=" + encodeURIComponent(videoId), { cache: "no-store" });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error ?? "Comments could not be loaded.");
      setComments(data.comments ?? []);
    } catch { setComments([]); }
    finally { setLoadingComments(false); }
  }, []);

  useEffect(() => {
    let live = true;
    fetch("/api/music/videos", { cache: "no-store" })
      .then(async (response) => { if (!response.ok) throw new Error("The music playlist is temporarily unavailable."); return response.json(); })
      .then((data: { videos?: MusicVideo[] }) => { if (live) { const loaded = data.videos ?? []; setVideos(loaded); if (loaded[0]) void loadComments(loaded[0].id); } })
      .catch((error: unknown) => { if (live) setVideoError(error instanceof Error ? error.message : "Unable to load the playlist."); })
      .finally(() => { if (live) setLoadingVideos(false); });
    return () => { live = false; };
  }, [loadComments]);


  const selectVideo = (index: number) => { if (index >= 0 && index < videos.length) { setActiveIndex(index); setAutoplaySelected(true); setCommentMessage(""); void loadComments(videos[index].id); } };
  const previousVideo = () => selectVideo(activeIndex > 0 ? activeIndex - 1 : videos.length - 1);
  const nextVideo = () => selectVideo(activeIndex < videos.length - 1 ? activeIndex + 1 : 0);

  async function submitComment(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!activeVideo || submitting) return;
    setSubmitting(true); setCommentMessage("");
    try {
      const response = await fetch("/api/music/comments", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ video_id: activeVideo.id, display_name: displayName, body: commentBody })
      });
      const data = await response.json();
      if (!response.ok) setCommentMessage(data.error ?? "Your comment could not be submitted.");
      else {
        setCommentMessage(data.message ?? "Your comment was submitted.");
        setCommentBody("");
        if (data.status === "approved") await loadComments(activeVideo.id);
      }
    } catch { setCommentMessage("Connection issue. Please try again."); }
    finally { setSubmitting(false); }
  }

  return <section className="fusion-music-room" aria-labelledby="fusion-music-heading">
    <div className="music-room-heading">
      <div><p className="music-room-kicker">ROYALTY FUSION PRESENTS</p><h2 id="fusion-music-heading">THE MUSIC ROOM</h2><p>Listen, discover and stay connected — without leaving Fusion.</p></div>
      <a className="music-channel-link" href={CHANNEL_URL} target="_blank" rel="noreferrer">VISIT YOUTUBE CHANNEL <span aria-hidden="true">↗</span></a>
    </div>
    <div className="music-room-layout">
      <div className="music-feature-column">
        <div className="music-player-frame">
          {activeVideo ? <iframe key={activeVideo.id} src={"https://www.youtube-nocookie.com/embed/" + activeVideo.id + "?controls=1&rel=0&modestbranding=1&playsinline=1&enablejsapi=1&autoplay=" + (autoplaySelected ? "1" : "0")} title={activeVideo.title} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen /> : <div className="music-player-empty">{loadingVideos ? "Loading the channel playlist…" : videoError || "No videos are available right now."}</div>}
        </div>
        {activeVideo && <>
          <div className="music-now-playing"><div className="music-now-copy"><span>NOW PLAYING</span><h3>{activeVideo.title}</h3></div><a href={"https://www.youtube.com/watch?v=" + activeVideo.id} target="_blank" rel="noreferrer" className="music-youtube-button">GO TO YOUTUBE <span aria-hidden="true">↗</span></a></div>
          <div className="music-transport" aria-label="Playlist navigation"><button type="button" onClick={previousVideo} aria-label="Previous video">⏮ <span>PREVIOUS</span></button><span className="music-track-position">{activeIndex + 1} / {videos.length}</span><button type="button" onClick={nextVideo} aria-label="Next video"><span>NEXT</span> ⏭</button></div>
          <div className="music-stats"><div><span>VIEWS</span><strong>{numberLabel(activeVideo.views)}</strong></div><div><span>LIKES</span><strong>{numberLabel(activeVideo.likes)}</strong></div><div><span>IMPRESSIONS</span><strong>—</strong><small>Studio access required</small></div></div>
          <p className="music-stats-note">{activeVideo.views === null && activeVideo.likes === null ? "Public YouTube counts appear when a YouTube Data API key is connected. Impressions require channel-owner YouTube Studio analytics access." : "Public counts are supplied by YouTube and may update after YouTube refreshes its statistics. Impressions require channel-owner YouTube Studio analytics access."}</p>
        </>}
        <div className="fusion-comments">
          <div className="fusion-comments-heading"><div><span>THE COMMUNITY</span><h3>Leave a comment</h3></div><small>{comments.length} approved</small></div>
          <form className="fusion-comment-form" onSubmit={submitComment}>
            <label><span>Your display name</span><input value={displayName} onChange={(event) => setDisplayName(event.target.value)} maxLength={40} required placeholder="How should we call you?" /></label>
            <label><span>Your message</span><textarea value={commentBody} onChange={(event) => setCommentBody(event.target.value)} maxLength={1000} rows={3} required placeholder="Share a respectful thought about this music…" /></label>
            <div className="fusion-comment-submit"><small>Comments are screened before they can appear publicly.</small><button type="submit" disabled={submitting || !activeVideo}>{submitting ? "CHECKING…" : "POST COMMENT"}</button></div>
            {commentMessage && <p className="fusion-comment-feedback" role="status">{commentMessage}</p>}
          </form>
          <div className="fusion-comment-list">
            {loadingComments ? <p className="music-empty-note">Loading comments…</p> : comments.length === 0 ? <p className="music-empty-note">Be the first to leave a respectful comment.</p> : comments.slice(0, 4).map((comment) => <article className="fusion-comment" key={comment.id}><div className="fusion-comment-avatar" aria-hidden="true">{comment.display_name.slice(0, 1).toUpperCase()}</div><div><strong>{comment.display_name}</strong><p>{comment.body}</p><time dateTime={comment.created_at}>{new Date(comment.created_at).toLocaleDateString()}</time></div></article>)}
          </div>
          {comments.length > 4 && <details className="fusion-comments-dropdown"><summary>SHOW THE NEXT {comments.length - 4} COMMENTS</summary><div className="fusion-comment-list">{comments.slice(4).map((comment) => <article className="fusion-comment" key={comment.id}><div className="fusion-comment-avatar" aria-hidden="true">{comment.display_name.slice(0, 1).toUpperCase()}</div><div><strong>{comment.display_name}</strong><p>{comment.body}</p><time dateTime={comment.created_at}>{new Date(comment.created_at).toLocaleDateString()}</time></div></article>)}</div></details>}
        </div>
      </div>
      <aside className="music-playlist" aria-label="SamShane Music World playlist">
        <div className="music-playlist-heading"><div><span>FROM THE CHANNEL</span><h3>PLAYLIST</h3></div><small>{videos.length} videos</small></div>
        <div className="music-playlist-scroll">
          {loadingVideos && <p className="music-empty-note">Finding the latest music…</p>}
          {!loadingVideos && videos.map((video, index) => <button type="button" key={video.id} onClick={() => selectVideo(index)} className={"music-playlist-item" + (index === activeIndex ? " is-active" : "")} aria-current={index === activeIndex ? "true" : undefined}><span className="music-playlist-thumb"><img src={video.thumbnail} alt="" loading="lazy" /><span>{index === activeIndex ? "NOW" : String(index + 1).padStart(2, "0")}</span></span><span className="music-playlist-meta"><strong>{video.title}</strong><small>{new Date(video.publishedAt).toLocaleDateString()}</small></span></button>)}
          {!loadingVideos && videos.length === 0 && <p className="music-empty-note">{videoError || "The channel playlist is temporarily unavailable."}</p>}
        </div>
        <a className="music-playlist-footer" href={CHANNEL_URL} target="_blank" rel="noreferrer">EXPLORE MORE ON YOUTUBE ↗</a>
      </aside>
    </div>
  </section>;
}
