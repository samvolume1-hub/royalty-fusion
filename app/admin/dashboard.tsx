"use client";
import { useEffect, useState } from "react";
import type { PortfolioProject } from "@/lib/default-projects";
type EditableProject = PortfolioProject & { is_active: boolean };
type PortfolioLayout = "grid" | "list" | "compact";
export default function AdminDashboard() {
  const [projects, setProjects] = useState<EditableProject[]>([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [layout, setLayout] = useState<PortfolioLayout>("grid");
  const [savingLayout, setSavingLayout] = useState(false);
  const [form, setForm] = useState({ name: "", description: "", url: "", category: "Platform" });
  async function refresh() {
    setLoading(true);
    try {
      const [projectsResponse, settingsResponse] = await Promise.all([
        fetch("/api/admin/projects", { cache: "no-store" }),
        fetch("/api/admin/settings", { cache: "no-store" })
      ]);
      const data = await projectsResponse.json();
      const settings = await settingsResponse.json();
      if (!projectsResponse.ok) throw new Error(data.error || "Could not load projects.");
      if (!settingsResponse.ok) throw new Error(settings.error || "Could not load portfolio settings.");
      setProjects(data.projects);
      setLayout(settings.layout);
    } catch (error) { setMessage(error instanceof Error ? error.message : "Could not load your portfolio."); }
    finally { setLoading(false); }
  }
  useEffect(() => { void refresh(); }, []);
  async function saveLayout(nextLayout: PortfolioLayout) {
    setLayout(nextLayout); setSavingLayout(true); setMessage("");
    try {
      const response = await fetch("/api/admin/settings", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ layout: nextLayout }) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Could not save layout.");
      setMessage("Portfolio presentation updated for every visitor.");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Could not save layout.");
      await refresh();
    } finally { setSavingLayout(false); }
  }
  async function addProject(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault(); setMessage("");
    const response = await fetch("/api/admin/projects", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
    const data = await response.json();
    if (!response.ok) return setMessage(data.error || "Could not add project.");
    setForm({ name: "", description: "", url: "", category: "Platform" }); setMessage("Platform added."); await refresh();
  }
  async function saveProject(project: EditableProject) {
    setMessage("");
    const response = await fetch("/api/admin/projects", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify(project) });
    const data = await response.json();
    if (!response.ok) return setMessage(data.error || "Could not save project.");
    setMessage("Changes saved."); await refresh();
  }
  async function removeProject(id: string) {
    if (!window.confirm("Permanently remove this platform card?")) return;
    const response = await fetch(`/api/admin/projects?id=${encodeURIComponent(id)}`, { method: "DELETE" });
    const data = await response.json();
    if (!response.ok) return setMessage(data.error || "Could not remove project.");
    setMessage("Platform removed."); await refresh();
  }
  async function moveProject(index: number, direction: -1 | 1) {
    const next = [...projects]; const target = index + direction;
    if (target < 0 || target >= next.length) return;
    [next[index], next[target]] = [next[target], next[index]];
    const ordered = next.map((project, position) => ({ ...project, sort_order: position }));
    setProjects(ordered);
    for (const project of ordered) {
      const response = await fetch("/api/admin/projects", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify(project) });
      if (!response.ok) { setMessage("The new order could not be saved."); await refresh(); return; }
    }
    setMessage("Portfolio order updated.");
  }
  function updateProject(id: string, patch: Partial<EditableProject>) {
    setProjects((current) => current.map((project) => project.id === id ? { ...project, ...patch } : project));
  }
  return <section className="admin-content">
    <div className="admin-section-head"><div><p className="eyebrow">YOUR PLATFORMS</p><h2>Manage the collection</h2></div><span className="count-pill">{projects.length} cards</span></div>
    <div className="layout-settings">
      <div><p className="eyebrow">PUBLIC PRESENTATION</p><strong>Choose your portfolio layout</strong><p className="muted">This changes the way every visitor sees your platform cards.</p></div>
      <label>Display style<select value={layout} disabled={savingLayout} onChange={(event) => void saveLayout(event.target.value as PortfolioLayout)}><option value="grid">Royal grid</option><option value="list">Editorial list</option><option value="compact">Compact tiles</option></select></label>
    </div>
    {message && <p className="status-message" role="status">{message}</p>}
    {loading ? <p className="muted">Loading your portfolio…</p> : <div className="manage-list">{projects.map((project, index) => <article className="manage-card" key={project.id}>
      <div className="manage-card-head"><span className="order-number">0{index + 1}</span><strong>{project.name}</strong><div className="move-controls"><button type="button" onClick={() => void moveProject(index, -1)} disabled={index === 0} aria-label="Move up">↑</button><button type="button" onClick={() => void moveProject(index, 1)} disabled={index === projects.length - 1} aria-label="Move down">↓</button></div></div>
      <div className="manage-fields">
        <label>Platform name<input value={project.name} onChange={(e) => updateProject(project.id, { name: e.target.value })} /></label>
        <label>Short description<input value={project.description} onChange={(e) => updateProject(project.id, { description: e.target.value })} /></label>
        <label>Destination URL<input type="url" value={project.url} onChange={(e) => updateProject(project.id, { url: e.target.value })} /></label>
        <label>Category<input value={project.category} onChange={(e) => updateProject(project.id, { category: e.target.value })} /></label>
      </div>
      <div className="manage-actions"><label className="visibility-toggle"><input type="checkbox" checked={project.is_active} onChange={(e) => updateProject(project.id, { is_active: e.target.checked })} /> Visible on portfolio</label><button className="button button-outline" type="button" onClick={() => void saveProject(project)}>Save changes</button><button className="delete-link" type="button" onClick={() => void removeProject(project.id)}>Remove</button></div>
    </article>)}</div>}
    <div className="add-panel"><p className="eyebrow">GROW THE ECOSYSTEM</p><h2>Add a platform</h2>
      <form className="add-form" onSubmit={addProject}>
        <label>Platform name<input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></label>
        <label>Short description<input required value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} /></label>
        <label>Destination URL<input required type="url" placeholder="https://" value={form.url} onChange={(e) => setForm({ ...form, url: e.target.value })} /></label>
        <label>Category<input value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} /></label>
        <button className="button button-primary" type="submit">Add platform +</button>
      </form>
    </div>
  </section>;
}
