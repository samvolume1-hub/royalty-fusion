"use client";
import { useEffect, useState } from "react";
import type { PortfolioProject } from "@/lib/default-projects";
import { CARD_THEMES, getCardTheme } from "@/lib/card-themes";
type EditableProject = PortfolioProject & { is_active: boolean; card_theme?: string | null; logo_url?: string | null; carousel_images?: Array<{src:string;alt:string;title:string;eyebrow:string}> };
type PortfolioLayout = "grid" | "list" | "compact";
async function optimizeImage(file: File, maxSide = 1400): Promise<Blob> {
  const objectUrl = URL.createObjectURL(file);
  try {
    const image = new Image(); image.src = objectUrl; await image.decode();
    const scale = Math.min(1, maxSide / Math.max(image.naturalWidth, image.naturalHeight));
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(image.naturalWidth * scale)); canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
    const context = canvas.getContext("2d");
    if (!context) throw new Error("Image processing is unavailable in this browser.");
    context.drawImage(image, 0, 0, canvas.width, canvas.height);
    const blob = await new Promise<Blob>((resolve, reject) => canvas.toBlob((result) => result ? resolve(result) : reject(new Error("Could not compress image.")), "image/webp", 0.78));
    if (blob.size > 1_000_000) throw new Error("This image is still larger than 1 MB after compression. Please choose a smaller image.");
    return blob;
  } finally { URL.revokeObjectURL(objectUrl); }
}
async function uploadImage(file: File, projectId: string, maxSide = 1400): Promise<string> {
  const blob = await optimizeImage(file, maxSide);
  const prepared = await fetch("/api/admin/media/upload-url", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ projectId, contentType: blob.type, size: blob.size }) });
  const data = await prepared.json();
  if (!prepared.ok) throw new Error(data.error || "Could not prepare upload.");
  const uploaded = await fetch(data.uploadUrl, { method: "PUT", headers: { "Content-Type": blob.type }, body: blob });
  if (!uploaded.ok) throw new Error("The image upload did not complete. Please try again.");
  return data.publicUrl as string;
}
function imageTitle(fileName: string) { return fileName.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ").trim(); }
export default function AdminDashboard() {
  const [projects, setProjects] = useState<EditableProject[]>([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [layout, setLayout] = useState<PortfolioLayout>("grid");
  const [savingLayout, setSavingLayout] = useState(false);
  const [backupLoading, setBackupLoading] = useState(false);
  const [form, setForm] = useState({ name: "", description: "", url: "", category: "Platform" });
  async function refresh() {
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
  // Initial data loading is an external fetch; state updates occur after the requests settle.
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => { void refresh(); }, []);
  async function downloadBackup() {
    setBackupLoading(true); setMessage("");
    try {
      const response = await fetch("/api/admin/backup", { cache: "no-store" });
      if (!response.ok) {
        const data = await response.json().catch(() => ({}));
        throw new Error(data.error || "Could not create the portfolio backup.");
      }
      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = "royalty-fusion-backup-" + new Date().toISOString().slice(0, 10) + ".json";
      document.body.appendChild(link); link.click(); link.remove();
      URL.revokeObjectURL(url);
      setMessage("Portfolio backup downloaded. Keep it somewhere safe.");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Could not download the portfolio backup.");
    } finally { setBackupLoading(false); }
  }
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
    <div className="admin-section-head"><div><p className="eyebrow">YOUR PLATFORMS</p><h2>Manage the collection</h2></div><div className="admin-head-actions"><span className="count-pill">{projects.length} cards</span><button className="button button-outline" type="button" onClick={() => void downloadBackup()} disabled={backupLoading}>{backupLoading ? "Preparing backup…" : "↓ Download backup"}</button></div></div><p className="muted backup-hint">Export your platform details, layout settings and image references as a JSON backup. Uploaded images remain safely in your configured media storage.</p>
    <div className="layout-settings">
      <div><p className="eyebrow">PUBLIC PRESENTATION</p><strong>Choose your portfolio layout</strong><p className="muted">This changes the way every visitor sees your platform cards.</p></div>
      <label>Display style<select value={layout} disabled={savingLayout} onChange={(event) => void saveLayout(event.target.value as PortfolioLayout)}><option value="grid">Royal grid</option><option value="list">Editorial list</option><option value="compact">Compact tiles</option></select></label>
    </div>
    {message && <p className="status-message" role="status">{message}</p>}
    {loading ? <p className="muted">Loading your portfolio…</p> : <div className="manage-list">{projects.map((project, index) => <article className="manage-card" key={project.id}>
      <div className="manage-card-head"><span className="order-number">0{index + 1}</span><strong>{project.name}</strong><div className="move-controls"><button type="button" onClick={() => void moveProject(index, -1)} disabled={index === 0} aria-label="Move up">↑</button><button type="button" onClick={() => void moveProject(index, 1)} disabled={index === projects.length - 1} aria-label="Move down">↓</button></div></div>
      <div className="brand-media-editor">
        <div className="logo-upload-block"><p className="eyebrow">PLATFORM EMBLEM</p><div className="logo-upload-preview">{project.logo_url ? <img src={project.logo_url} alt={project.name + " logo preview"} /> : <span>Auto emblem</span>}</div><label>Upload / replace logo<input type="file" accept="image/*" onChange={async (event) => { const file = event.target.files?.[0]; if (!file) return; try { const logo_url = await uploadImage(file, project.id, 700); updateProject(project.id, { logo_url }); setMessage("Logo ready — save changes to publish it."); } catch (error) { setMessage(error instanceof Error ? error.message : "Could not process logo."); } event.target.value = ""; }} /></label><button className="delete-link" type="button" onClick={() => updateProject(project.id, { logo_url: null })}>Use built-in emblem</button></div>
        <div className="gallery-upload-block"><p className="eyebrow">CAROUSEL GALLERY <span className="count-pill">{project.carousel_images?.length ?? 0}/8 images</span></p><p className="muted media-hint">Add up to eight images. Uploads are optimized for faster loading; captions and image descriptions can be edited below.</p><label>Add carousel images (multiple)<input type="file" accept="image/*" multiple disabled={(project.carousel_images?.length ?? 0) >= 8} onChange={async (event) => { const files = Array.from(event.target.files ?? []).slice(0, 8 - (project.carousel_images?.length ?? 0)); try { const additions = await Promise.all(files.map(async (file) => { const src = await uploadImage(file, project.id, 1400); const title = imageTitle(file.name); return { src, alt: title, title, eyebrow: project.category.toUpperCase() }; })); updateProject(project.id, { carousel_images: [...(project.carousel_images ?? []), ...additions] }); setMessage("Images ready — save changes to publish the gallery."); } catch (error) { setMessage(error instanceof Error ? error.message : "Could not process gallery images."); } event.target.value = ""; }} /></label>
          {(project.carousel_images?.length ?? 0) > 0 && <div className="gallery-manage">{project.carousel_images?.map((image, imageIndex) => <div className="gallery-manage-item" key={project.id + "-" + imageIndex}><img src={image.src} alt={image.alt} /><div><strong>{image.title}</strong><input aria-label="Image caption" value={image.title} onChange={(e) => updateProject(project.id, { carousel_images: project.carousel_images?.map((item, i) => i === imageIndex ? { ...item, title: e.target.value } : item) })} /><input aria-label="Image eyebrow" value={image.eyebrow} onChange={(e) => updateProject(project.id, { carousel_images: project.carousel_images?.map((item, i) => i === imageIndex ? { ...item, eyebrow: e.target.value } : item) })} /><input aria-label="Image alt text" value={image.alt} onChange={(e) => updateProject(project.id, { carousel_images: project.carousel_images?.map((item, i) => i === imageIndex ? { ...item, alt: e.target.value } : item) })} /></div><div className="gallery-item-controls"><button type="button" disabled={imageIndex === 0} onClick={() => { const next = [...(project.carousel_images ?? [])]; [next[imageIndex - 1], next[imageIndex]] = [next[imageIndex], next[imageIndex - 1]]; updateProject(project.id, { carousel_images: next }); }}>↑</button><button type="button" disabled={imageIndex === (project.carousel_images?.length ?? 0) - 1} onClick={() => { const next = [...(project.carousel_images ?? [])]; [next[imageIndex + 1], next[imageIndex]] = [next[imageIndex], next[imageIndex + 1]]; updateProject(project.id, { carousel_images: next }); }}>↓</button><button type="button" onClick={() => updateProject(project.id, { carousel_images: project.carousel_images?.filter((_, i) => i !== imageIndex) })}>×</button></div></div>)}</div>}
        </div>
      </div>
      <div className="manage-fields">
        <label>Platform name<input value={project.name} onChange={(e) => updateProject(project.id, { name: e.target.value })} /></label>
        <label>Short description<input value={project.description} onChange={(e) => updateProject(project.id, { description: e.target.value })} /></label>
        <label>Destination URL<input type="url" value={project.url} onChange={(e) => updateProject(project.id, { url: e.target.value })} /></label>
        <label>Category<input value={project.category} onChange={(e) => updateProject(project.id, { category: e.target.value })} /></label>
        <label>Card colour<select value={project.card_theme ?? "royal-plum"} onChange={(e) => updateProject(project.id, { card_theme: e.target.value })}>{CARD_THEMES.map((theme) => <option key={theme.id} value={theme.id}>{theme.label}</option>)}</select><span className="theme-swatch" style={{ background: getCardTheme(project.card_theme).background, borderColor: getCardTheme(project.card_theme).accent }} /></label>
      </div>
      <div className="manage-actions"><label className="visibility-toggle"><input type="checkbox" checked={project.is_active} onChange={(e) => updateProject(project.id, { is_active: e.target.checked })} /> Visible on portfolio</label><button className="button button-outline" type="button" onClick={() => void saveProject(project)}>Save changes</button><button className="delete-link" type="button" onClick={() => void removeProject(project.id)}>Remove</button></div>
    </article>)}</div>}
    <div className="add-panel"><p className="eyebrow">GROW THE ECOSYSTEM</p><h2>Add a platform</h2><p className="muted">New platforms receive an unused premium card colour automatically. You can change that colour at any time in the platform card above.</p>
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
