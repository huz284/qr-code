"use client";

import { useEffect, useState, useCallback } from "react";
import QRCode from "qrcode";

function Card({ item, origin, onChanged, onDeleted }) {
  const shortUrl = `${origin}/r/${item.code}`;
  const [img, setImg] = useState("");
  const [url, setUrl] = useState(item.url);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState("");

  useEffect(() => {
    QRCode.toDataURL(shortUrl, { width: 600, margin: 2 }).then(setImg);
  }, [shortUrl]);

  async function save() {
    setSaving(true);
    setMsg("");
    const res = await fetch(`/api/qr/${item.code}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ url }),
    });
    const data = await res.json();
    setSaving(false);
    if (!res.ok) return setMsg(data.error);
    onChanged(data);
    setMsg("Link update ho gaya");
  }

  async function remove() {
    if (!confirm("Ye QR delete kar dun? Chhapa hua QR kaam karna band kar dega.")) return;
    await fetch(`/api/qr/${item.code}`, { method: "DELETE" });
    onDeleted(item.code);
  }

  return (
    <div className="panel item">
      {img ? <img src={img} alt={`QR code: ${item.name}`} /> : <div />}
      <div>
        <h2>{item.name}</h2>
        <div className="short">{shortUrl}</div>
        <div className="edit">
          <input value={url} onChange={(e) => setUrl(e.target.value)} aria-label="Redirect link" />
          <button onClick={save} disabled={saving || url === item.url}>Save</button>
        </div>
        <div className="row">
          <a href={img} download={`${item.name}.png`}><button className="ghost" disabled={!img}>PNG download</button></a>
          <button className="danger" onClick={remove}>Delete</button>
          {msg && <span className="short" style={{ margin: 0 }}>{msg}</span>}
          <span className="scans">{item.scans} scans</span>
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  const [items, setItems] = useState([]);
  const [name, setName] = useState("");
  const [url, setUrl] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [origin, setOrigin] = useState("");

  const load = useCallback(async () => {
    const res = await fetch("/api/qr");
    if (res.ok) setItems(await res.json());
  }, []);

  useEffect(() => {
    setOrigin(window.location.origin);
    load();
  }, [load]);

  async function create(e) {
    e.preventDefault();
    setBusy(true);
    setError("");
    const res = await fetch("/api/qr", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, url }),
    });
    const data = await res.json();
    setBusy(false);
    if (!res.ok) return setError(data.error);
    setItems((prev) => [data, ...prev]);
    setName("");
    setUrl("");
  }

  return (
    <main>
      <h1>Dynamic QR</h1>
      <p className="sub">QR ek baar banao, link jab chaho badal do. QR dobara print nahi karna parega.</p>

      <form className="panel create" onSubmit={create}>
        <label>Naam
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Menu, Website..." />
        </label>
        <label>Redirect link
          <input value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://example.com" required />
        </label>
        <button disabled={busy}>{busy ? "Ban raha hai..." : "QR banao"}</button>
      </form>
      {error && <p className="err">{error}</p>}

      <div className="list">
        {origin && items.map((it) => (
          <Card
            key={it.code}
            item={it}
            origin={origin}
            onChanged={(u) => setItems((p) => p.map((x) => (x.code === u.code ? u : x)))}
            onDeleted={(c) => setItems((p) => p.filter((x) => x.code !== c))}
          />
        ))}
        {items.length === 0 && <div className="empty">Abhi koi QR nahi hai. Upar se pehla bana lo.</div>}
      </div>
    </main>
  );
}
