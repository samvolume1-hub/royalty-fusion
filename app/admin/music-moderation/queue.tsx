"use client";
import { useEffect, useState } from "react";
type PendingComment = { id: string; video_id: string; display_name: string; body: string; moderation_category: string | null; created_at: string };
export default function MusicModerationQueue() {
  const [comments, setComments] = useState<PendingComment[]>([]);
  const [message, setMessage] = useState("Loading held comments…");
  const [busyId, setBusyId] = useState("");
  const refresh = async () => {
    try {
      const response = await fetch("/api/admin/music-comments", { cache: "no-store" });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error ?? "Unable to load queue.");
      setComments(data.comments ?? []);
      setMessage(data.comments?.length ? "" : "There are no comments waiting for review.");
    } catch (error) { setMessage(error instanceof Error ? error.message : "Unable to load queue."); }
  };
  useEffect(() => { void refresh(); }, []);
  const decide = async (id: string, decision: "approve" | "reject") => {
    setBusyId(id);
    try {
      const response = await fetch("/api/admin/music-comments", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id, decision }) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error ?? "Moderation action failed.");
      setComments((current) => current.filter((comment) => comment.id !== id));
      setMessage(decision === "approve" ? "Comment approved." : "Comment rejected.");
    } catch (error) { setMessage(error instanceof Error ? error.message : "Moderation action failed."); }
    finally { setBusyId(""); }
  };
  return <div className="music-review-queue">{message && <p role="status">{message}</p>}{comments.map((comment) => <article key={comment.id}><div><strong>{comment.display_name}</strong><small>{comment.moderation_category ?? "Contextual review"} · {new Date(comment.created_at).toLocaleString()}</small></div><p>{comment.body}</p><div className="music-review-actions"><button disabled={busyId === comment.id} onClick={() => void decide(comment.id, "approve")}>APPROVE</button><button disabled={busyId === comment.id} onClick={() => void decide(comment.id, "reject")}>REJECT</button></div></article>)}</div>;
}
