"use client";

import { useEffect, useState } from "react";

type PendingComment = {
  id: string;
  video_id: string;
  display_name: string;
  body: string;
  moderation_category: string | null;
  created_at: string;
};

export default function MusicModerationQueue() {
  const [comments, setComments] = useState<PendingComment[]>([]);
  const [message, setMessage] = useState("Loading held comments…");
  const [busyId, setBusyId] = useState("");

  useEffect(() => {
    let active = true;

    async function loadComments() {
      try {
        const response = await fetch("/api/admin/music-comments", {
          method: "GET",
          cache: "no-store",
        });
        const data = await response.json();
        if (!response.ok) {
          throw new Error(data.error ?? "Unable to load held comments.");
        }

        const pending = Array.isArray(data.comments) ? data.comments as PendingComment[] : [];
        if (!active) return;
        setComments(pending);
        setMessage(pending.length === 0 ? "There are no held comments awaiting review." : "");
      } catch (error) {
        if (!active) return;
        setMessage(error instanceof Error ? error.message : "Unable to load held comments.");
      }
    }

    void loadComments();
    return () => {
      active = false;
    };
  }, []);

  const decide = async (id: string, decision: "approve" | "reject") => {
    setBusyId(id);
    try {
      const response = await fetch("/api/admin/music-comments", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, decision }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error ?? "Moderation action failed.");
      setComments((current) => current.filter((comment) => comment.id !== id));
      setMessage(decision === "approve" ? "Comment approved." : "Comment rejected.");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Moderation action failed.");
    } finally {
      setBusyId("");
    }
  };

  return (
    <div className="music-review-queue">
      {message && <p role="status">{message}</p>}
      {comments.map((comment) => (
        <article key={comment.id}>
          <div>
            <strong>{comment.display_name}</strong>
            <small>
              {comment.moderation_category ?? "Contextual review"} · {new Date(comment.created_at).toLocaleString()}
            </small>
          </div>
          <p>{comment.body}</p>
          <div className="music-review-actions">
            <button disabled={busyId === comment.id} onClick={() => void decide(comment.id, "approve")}>APPROVE</button>
            <button disabled={busyId === comment.id} onClick={() => void decide(comment.id, "reject")}>REJECT</button>
          </div>
        </article>
      ))}
    </div>
  );
}
