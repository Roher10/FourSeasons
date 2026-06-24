"use client";

import { useState } from "react";
import { PageHeader } from "@/components/Chrome";

const TREATMENTS = [
  { name: "Signature Massage", desc: "90 min · Full-body restoration", price: 320 },
  { name: "Caviar Facial", desc: "60 min · La Prairie ritual", price: 410 },
  { name: "Hammam & Gommage", desc: "75 min · Traditional cleanse", price: 280 },
  { name: "Couple's Suite", desc: "120 min · Private spa suite", price: 760 },
];

const SLOTS = ["10:00", "11:30", "1:00", "2:30", "4:00", "5:30"];

export default function Spa() {
  const [pick, setPick] = useState(null);
  const [slot, setSlot] = useState(null);
  const [done, setDone] = useState(null);

  if (done) {
    return (
      <div className="page" style={{ textAlign: "center", paddingTop: 60 }}>
        <div className="eyebrow" style={{ marginBottom: 10 }}>Appointment booked</div>
        <h1 style={{ fontSize: 25, fontWeight: 400, marginBottom: 8 }}>{done.name}</h1>
        <p className="sans" style={{ fontSize: 14, color: "var(--slate)", marginBottom: 26 }}>Today · {done.slot}</p>
        <button className="btn btn-ghost" onClick={() => { setDone(null); setPick(null); setSlot(null); }}>
          Book another treatment
        </button>
      </div>
    );
  }

  return (
    <div className="page">
      <PageHeader eyebrow="Spa & Wellness" title="The Spa" sub="Treatments by appointment, daily." />

      <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 22 }}>
        {TREATMENTS.map((t) => {
          const sel = pick?.name === t.name;
          return (
            <button key={t.name} onClick={() => setPick(t)} className="card"
              style={{ textAlign: "left", cursor: "pointer", borderColor: sel ? "var(--champ)" : "var(--line)", borderWidth: sel ? 2 : 1, padding: 16 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                <div style={{ fontSize: 16.5 }}>{t.name}</div>
                <div className="sans" style={{ fontSize: 13, color: "var(--champ)" }}>€{t.price}</div>
              </div>
              <div className="sans" style={{ fontSize: 12, color: "var(--slate)", marginTop: 5 }}>{t.desc}</div>
            </button>
          );
        })}
      </div>

      {pick && (
        <>
          <label className="label">Available today</label>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8, marginBottom: 24 }}>
            {SLOTS.map((s) => (
              <button key={s} onClick={() => setSlot(s)} className="sans"
                style={{ padding: "11px 0", fontSize: 12.5, border: `1px solid ${slot === s ? "var(--champ)" : "var(--line)"}`, background: slot === s ? "var(--champ)" : "transparent", color: slot === s ? "var(--paper)" : "var(--slate)", borderRadius: 2, cursor: "pointer" }}>
                {s}
              </button>
            ))}
          </div>
          <button className="btn" disabled={!slot} onClick={() => setDone({ name: pick.name, slot })}>
            Confirm appointment
          </button>
        </>
      )}
    </div>
  );
}
