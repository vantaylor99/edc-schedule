import { useState } from "react";

const stages = {
  "kineticFIELD":     { emoji: "⚡", color: "#ff6b35", glow: "#ff6b3566", text: "#fff8f0", short: "KF" },
  "circuitGROUNDS":   { emoji: "🔵", color: "#00d4ff", glow: "#00d4ff55", text: "#e0f9ff", short: "CG" },
  "quantumVALLEY":    { emoji: "🌿", color: "#00e676", glow: "#00e67655", text: "#e0fff0", short: "QV" },
  "stereoBLOOM":      { emoji: "🌸", color: "#ff4fa3", glow: "#ff4fa355", text: "#fff0f8", short: "SB" },
  "bionicJUNGLE":     { emoji: "🌴", color: "#a78bfa", glow: "#a78bfa55", text: "#f5f0ff", short: "BJ" },
  "cosmicMEADOW":     { emoji: "🌠", color: "#ffd93d", glow: "#ffd93d55", text: "#fffbe0", short: "CM" },
  "neonGARDEN":       { emoji: "🌱", color: "#69ffb4", glow: "#69ffb455", text: "#e0fff5", short: "NG" },
  "Casa Bacardi":     { emoji: "🥃", color: "#ff9f43", glow: "#ff9f4355", text: "#fff5e0", short: "CB" },
  "Insomniac Fridays":{ emoji: "🎙️", color: "#ff6b6b", glow: "#ff6b6b55", text: "#fff0f0", short: "IF" },
};

const artists = [
  { time: "7:00", ampm: "PM", name: "Alves", stage: "bionicJUNGLE", genre: "Minimal House", bpm: "120–126", gc: false, pop: false },
  { time: "8:00", ampm: "PM", name: "Ship Wrek", stage: "kineticFIELD", genre: "Progressive House", bpm: "124–130", gc: true, gcLabel: "GC Alum", pop: false },
  { time: "8:00", ampm: "PM", name: "Murphy's Law", stage: "stereoBLOOM", genre: "Tech House", bpm: "126–132", gc: false, pop: false },
  { time: "8:00", ampm: "PM", name: "Nostalgix", stage: "cosmicMEADOW", genre: "Melodic Electronic", bpm: "122–128", gc: true, gcLabel: "GC Alum", pop: false },
  { time: "8:15", ampm: "PM", name: "Frankie Bones", stage: "neonGARDEN", genre: "OG House", bpm: "126–132", gc: false, pop: false },
  { time: "9:00", ampm: "PM", name: "Layton Giordani", stage: "kineticFIELD", genre: "Tech House", bpm: "132–138", gc: true, gcLabel: "GC Alum", pop: false },
  { time: "9:00", ampm: "PM", name: "William Black", stage: "cosmicMEADOW", genre: "Pop Electronic", bpm: "124–130", gc: true, gcLabel: "GC Alum", pop: true },
  { time: "9:00", ampm: "PM", name: "Rebuke", stage: "quantumVALLEY", genre: "Progressive House", bpm: "124–130", gc: false, pop: false },
  { time: "9:00", ampm: "PM", name: "Doozie", stage: "Casa Bacardi", genre: "House", bpm: "122–128", gc: false, pop: false },
  { time: "9:15", ampm: "PM", name: "Sidney Charles B2B Bushbaby", stage: "stereoBLOOM", genre: "Deep / Tech House", bpm: "124–130", gc: false, pop: false },
  { time: "10:00", ampm: "PM", name: "Funk Tribu", stage: "kineticFIELD", genre: "Deep House / Nu-Disco", bpm: "120–126", gc: false, pop: false },
  { time: "10:00", ampm: "PM", name: "Beltran", stage: "circuitGROUNDS", genre: "Tech House", bpm: "128–134", gc: false, pop: false },
  { time: "10:00", ampm: "PM", name: "Cristoph", stage: "quantumVALLEY", genre: "Melodic House", bpm: "128–135", gc: true, gcLabel: "GC Alum", pop: false },
  { time: "10:00", ampm: "PM", name: "San Holo", stage: "cosmicMEADOW", genre: "Melodic Pop Electronic", bpm: "122–128", gc: false, pop: true },
  { time: "10:00", ampm: "PM", name: "Brosa", stage: "Casa Bacardi", genre: "House / Tech House", bpm: "124–130", gc: false, pop: false },
  { time: "10:30", ampm: "PM", name: "Skream", stage: "stereoBLOOM", genre: "UK Bass House", bpm: "128–134", gc: false, pop: false },
  { time: "10:30", ampm: "PM", name: "Kinahau", stage: "bionicJUNGLE", genre: "House / Minimal", bpm: "125–132", gc: false, pop: false },
  { time: "11:00", ampm: "PM", name: "Eli & Fur", stage: "quantumVALLEY", genre: "Melodic House", bpm: "122–128", gc: false, pop: false },
  { time: "11:30", ampm: "PM", name: "Chris Stussy", stage: "circuitGROUNDS", genre: "Tech House", bpm: "126–132", gc: false, pop: false },
  { time: "11:45", ampm: "PM", name: "Hamdi", stage: "stereoBLOOM", genre: "UK Bass House", bpm: "130–136", gc: false, pop: false },
  { time: "12:00", ampm: "AM", name: "Tinlicker", stage: "quantumVALLEY", genre: "Melodic House", bpm: "124–128", gc: false, pop: false },
  { time: "12:00", ampm: "AM", name: "Tiga", stage: "bionicJUNGLE", genre: "Electro / Tech House", bpm: "124–130", gc: false, pop: false },
  { time: "12:05", ampm: "AM", name: "Alison Wonderland", stage: "cosmicMEADOW", genre: "Pop Electronic", bpm: "120–128", gc: false, pop: true },
  { time: "12:15", ampm: "AM", name: "Frankie Bones", stage: "Insomniac Fridays", genre: "OG House", bpm: "126–132", gc: false, pop: false },
  { time: "12:32", ampm: "AM", name: "Zedd", stage: "kineticFIELD", genre: "Electro Pop", bpm: "126–132", gc: false, pop: true },
  { time: "1:00", ampm: "AM", name: "Solomun", stage: "circuitGROUNDS", genre: "Deep / Melodic House", bpm: "122–128", gc: false, pop: false },
  { time: "1:00", ampm: "AM", name: "Cassian", stage: "quantumVALLEY", genre: "Melodic House", bpm: "122–128", gc: true, gcLabel: "GC Alum", pop: false },
  { time: "1:00", ampm: "AM", name: "Chris Lorenzo B2B Bullet Tooth", stage: "stereoBLOOM", genre: "Tech House / UK Bass", bpm: "126–132", gc: true, gcLabel: "GC Alum", pop: false },
  { time: "1:05", ampm: "AM", name: "Seven Lions", stage: "cosmicMEADOW", genre: "Melodic Bass / Progressive", bpm: "124–132", gc: true, gcLabel: "GC 2027 ⭐", pop: false },
  { time: "1:30", ampm: "AM", name: "Donald Glaude", stage: "Insomniac Fridays", genre: "Chicago House", bpm: "125–130", gc: false, pop: false },
  { time: "1:30", ampm: "AM", name: "DJ Tennis B2B Red Axes", stage: "bionicJUNGLE", genre: "House / Disco", bpm: "120–126", gc: false, pop: false },
  { time: "1:47", ampm: "AM", name: "Martin Garrix", stage: "kineticFIELD", genre: "Progressive House / Pop", bpm: "128–132", gc: false, pop: true },
  { time: "2:15", ampm: "AM", name: "Silva Bumpa", stage: "stereoBLOOM", genre: "Tech House", bpm: "126–132", gc: false, pop: false },
  { time: "2:15", ampm: "AM", name: "Massano", stage: "quantumVALLEY", genre: "Melodic House", bpm: "128–134", gc: false, pop: false },
  { time: "2:30", ampm: "AM", name: "Vintage Culture", stage: "circuitGROUNDS", genre: "Afro / Tech House", bpm: "122–128", gc: false, pop: false },
  { time: "2:45", ampm: "AM", name: "Close Friends Only", stage: "Casa Bacardi", genre: "House", bpm: "122–128", gc: false, pop: false },
  { time: "2:45", ampm: "AM", name: "Charles Feelgood", stage: "Insomniac Fridays", genre: "Detroit House", bpm: "125–130", gc: false, pop: false },
  { time: "3:01", ampm: "AM", name: "Cloonee", stage: "kineticFIELD", genre: "Tech House", bpm: "126–130", gc: true, gcLabel: "GC Alum", pop: false },
  { time: "3:30", ampm: "AM", name: "Morgan Seatree", stage: "stereoBLOOM", genre: "Tech House", bpm: "126–132", gc: false, pop: false },
  { time: "3:30", ampm: "AM", name: "Innellea", stage: "quantumVALLEY", genre: "Melodic Progressive", bpm: "128–134", gc: false, pop: false },
  { time: "3:30", ampm: "AM", name: "Beltran B2B Simas", stage: "bionicJUNGLE", genre: "Tech House", bpm: "128–135", gc: false, pop: false },
  { time: "4:00", ampm: "AM", name: "Kevin de Vries", stage: "circuitGROUNDS", genre: "Melodic Progressive", bpm: "130–136", gc: false, pop: false },
  { time: "4:14", ampm: "AM", name: "Armin van Buuren", stage: "kineticFIELD", genre: "Trance / Progressive", bpm: "132–138", gc: false, pop: false },
  { time: "4:30", ampm: "AM", name: "Kream", stage: "quantumVALLEY", genre: "Tech House", bpm: "124–130", gc: true, gcLabel: "GC Alum", pop: false },
  { time: "4:30", ampm: "AM", name: "Lu.Re", stage: "stereoBLOOM", genre: "Deep House", bpm: "120–126", gc: false, pop: false },
];

const FILTERS = [
  { key: "all", label: "🎉 All Sets" },
  { key: "gc", label: "⚓ Groove Cruise" },
  { key: "pop", label: "🎵 Pop Vibes" },
  { key: "house", label: "🏠 Pure House" },
];

const timeSort = (a) => {
  const [h, m] = a.time.split(":").map(Number);
  let total = h * 60 + m;
  if (a.ampm === "PM" && h !== 12) total += 12 * 60;
  if (a.ampm === "AM" && h < 7) total += 24 * 60;
  return total;
};

export default function EDCSchedule() {
  const [filter, setFilter] = useState("all");
  const [stageFilter, setStageFilter] = useState("all");
  const [hovered, setHovered] = useState(null);

  const sorted = [...artists].sort((a, b) => timeSort(a) - timeSort(b));

  const filtered = sorted.filter((a) => {
    const stageOk = stageFilter === "all" || a.stage === stageFilter;
    if (filter === "gc") return a.gc && stageOk;
    if (filter === "pop") return a.pop && stageOk;
    if (filter === "house") return !a.pop && stageOk;
    return stageOk;
  });

  // Group by time block
  const blocks = {};
  filtered.forEach((a) => {
    const key = `${a.time} ${a.ampm}`;
    if (!blocks[key]) blocks[key] = [];
    blocks[key].push(a);
  });

  const stageList = Object.keys(stages);

  return (
    <div style={{
      minHeight: "100vh",
      background: "#060614",
      fontFamily: "'Trebuchet MS', sans-serif",
      color: "#fff",
      padding: "0 0 80px",
      overflowX: "hidden",
      position: "relative",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Boogaloo&family=Nunito:wght@400;600;700;900&display=swap');

        .artist-card {
          transition: transform 0.18s cubic-bezier(.34,1.56,.64,1), box-shadow 0.18s ease;
        }
        .artist-card:hover {
          transform: scale(1.025) translateY(-2px);
        }
        .filter-btn {
          transition: all 0.2s ease;
          cursor: pointer;
        }
        .filter-btn:hover {
          transform: translateY(-2px);
        }
        .stage-pill {
          transition: all 0.15s ease;
          cursor: pointer;
        }
        .stage-pill:hover {
          transform: scale(1.06);
        }
        .pulse-anchor {
          animation: pulseA 2s ease-in-out infinite;
        }
        @keyframes pulseA {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.7; transform: scale(1.15); }
        }
        .shimmer {
          background: linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.07) 50%, transparent 100%);
          background-size: 200% 100%;
          animation: shimmer 2.5s infinite;
        }
        @keyframes shimmer {
          0% { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }
        .time-badge {
          animation: glow 3s ease-in-out infinite alternate;
        }
        @keyframes glow {
          from { text-shadow: 0 0 10px rgba(255,255,255,0.3); }
          to { text-shadow: 0 0 20px rgba(255,220,100,0.8), 0 0 40px rgba(255,220,100,0.4); }
        }
        .float {
          animation: float 4s ease-in-out infinite;
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-6px); }
        }
      `}</style>

      {/* Neon bokeh blobs */}
      {[
        { top: "5%", left: "10%", color: "#ff6b35", size: 300 },
        { top: "20%", right: "5%", color: "#00d4ff", size: 250 },
        { top: "50%", left: "5%", color: "#ff4fa3", size: 200 },
        { top: "70%", right: "10%", color: "#00e676", size: 280 },
        { top: "90%", left: "30%", color: "#a78bfa", size: 220 },
      ].map((b, i) => (
        <div key={i} style={{
          position: "fixed", top: b.top, left: b.left, right: b.right,
          width: b.size, height: b.size,
          borderRadius: "50%",
          background: b.color,
          opacity: 0.04,
          filter: "blur(80px)",
          pointerEvents: "none", zIndex: 0,
        }} />
      ))}

      <div style={{ position: "relative", zIndex: 1, maxWidth: 680, margin: "0 auto", padding: "0 14px" }}>

        {/* HEADER */}
        <div style={{
          textAlign: "center",
          padding: "36px 0 24px",
          position: "relative",
        }}>
          {/* Confetti dots */}
          {["#ff6b35","#00d4ff","#ff4fa3","#ffd93d","#00e676","#a78bfa"].map((c, i) => (
            <div key={i} className="float" style={{
              position: "absolute",
              top: `${10 + Math.sin(i * 1.2) * 30}%`,
              left: `${(i * 17) % 90 + 2}%`,
              width: 8, height: 8, borderRadius: "50%",
              background: c, opacity: 0.6,
              animationDelay: `${i * 0.4}s`,
            }} />
          ))}

          <div style={{
            fontFamily: "'Boogaloo', cursive",
            fontSize: "clamp(38px, 10vw, 60px)",
            lineHeight: 1,
            background: "linear-gradient(135deg, #ff6b35 0%, #ff4fa3 35%, #a78bfa 65%, #00d4ff 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            letterSpacing: 2,
            marginBottom: 4,
          }}>
            EDC Las Vegas
          </div>
          <div style={{
            fontFamily: "'Nunito', sans-serif",
            fontSize: "clamp(14px, 4vw, 20px)",
            fontWeight: 900,
            letterSpacing: 6,
            color: "#ffd93d",
            textTransform: "uppercase",
            marginBottom: 10,
          }}>
            Sunday · May 17
          </div>
          <div style={{
            display: "inline-flex", alignItems: "center", gap: 6,
            background: "linear-gradient(135deg, rgba(255,215,0,0.15), rgba(255,150,0,0.1))",
            border: "2px solid rgba(255,215,0,0.4)",
            borderRadius: 30, padding: "8px 18px",
            fontSize: 13,
            fontFamily: "'Nunito', sans-serif",
            fontWeight: 700,
          }}>
            <span className="pulse-anchor" style={{ fontSize: 16 }}>⚓</span>
            <span style={{ color: "#ffd93d" }}>
              {artists.filter(a => a.gc).length} artists also on Groove Cruise
            </span>
          </div>
        </div>

        {/* FILTER BUTTONS */}
        <div style={{
          display: "flex", gap: 8, justifyContent: "center",
          flexWrap: "wrap", marginBottom: 16,
        }}>
          {FILTERS.map((f) => (
            <button key={f.key} className="filter-btn" onClick={() => setFilter(f.key)} style={{
              padding: "9px 18px",
              borderRadius: 30,
              border: "2px solid",
              borderColor: filter === f.key ? "#ffd93d" : "rgba(255,255,255,0.15)",
              background: filter === f.key
                ? "linear-gradient(135deg, #ffd93d22, #ff9f4322)"
                : "rgba(255,255,255,0.04)",
              color: filter === f.key ? "#ffd93d" : "#9ca3af",
              fontFamily: "'Nunito', sans-serif",
              fontWeight: 800,
              fontSize: 13,
              letterSpacing: 0.5,
            }}>
              {f.label}
            </button>
          ))}
        </div>

        {/* STAGE PILLS */}
        <div style={{
          display: "flex", gap: 6, flexWrap: "wrap",
          justifyContent: "center", marginBottom: 28,
          padding: "12px 10px",
          background: "rgba(255,255,255,0.02)",
          borderRadius: 20,
          border: "1px solid rgba(255,255,255,0.05)",
        }}>
          <button className="stage-pill" onClick={() => setStageFilter("all")} style={{
            padding: "5px 14px", borderRadius: 20,
            border: `2px solid ${stageFilter === "all" ? "#fff" : "rgba(255,255,255,0.1)"}`,
            background: stageFilter === "all" ? "rgba(255,255,255,0.12)" : "transparent",
            color: stageFilter === "all" ? "#fff" : "#6b7280",
            fontFamily: "'Nunito', sans-serif",
            fontWeight: 800, fontSize: 12,
          }}>
            🌐 All
          </button>
          {stageList.map((s) => {
            const st = stages[s];
            const active = stageFilter === s;
            return (
              <button key={s} className="stage-pill" onClick={() => setStageFilter(s)} style={{
                padding: "5px 14px", borderRadius: 20,
                border: `2px solid ${active ? st.color : st.color + "44"}`,
                background: active ? st.color + "30" : "transparent",
                color: active ? st.color : st.color + "99",
                fontFamily: "'Nunito', sans-serif",
                fontWeight: 800, fontSize: 12,
                whiteSpace: "nowrap",
              }}>
                {st.emoji} {st.short}
              </button>
            );
          })}
        </div>

        {/* COUNT */}
        <div style={{
          textAlign: "center", marginBottom: 20,
          fontFamily: "'Nunito', sans-serif",
          fontSize: 12, color: "#4b5563", letterSpacing: 2,
          textTransform: "uppercase",
        }}>
          {filtered.length} sets · House & Pop · 120–138 BPM
        </div>

        {/* TIME BLOCKS */}
        {Object.entries(blocks).map(([timeLabel, sets]) => (
          <div key={timeLabel} style={{ marginBottom: 32 }}>
            {/* Time header */}
            <div style={{
              display: "flex", alignItems: "center", gap: 12, marginBottom: 12,
            }}>
              <div className="time-badge" style={{
                fontFamily: "'Boogaloo', cursive",
                fontSize: "clamp(22px, 6vw, 30px)",
                color: "#ffd93d",
                letterSpacing: 1,
                minWidth: 80,
              }}>
                {timeLabel}
              </div>
              <div style={{
                flex: 1, height: 2,
                background: "linear-gradient(90deg, rgba(255,217,61,0.4), transparent)",
                borderRadius: 2,
              }} />
            </div>

            {/* Cards */}
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {sets.map((a, i) => {
                const st = stages[a.stage] || { color: "#888", glow: "#88888855", emoji: "🎵", text: "#fff", short: "?" };
                const isGC27 = a.gcLabel?.includes("2027");

                return (
                  <div
                    key={i}
                    className="artist-card"
                    onMouseEnter={() => setHovered(`${timeLabel}-${i}`)}
                    onMouseLeave={() => setHovered(null)}
                    style={{
                      borderRadius: 16,
                      overflow: "hidden",
                      border: `2px solid`,
                      borderColor: a.gc
                        ? (isGC27 ? "#ffd93d" : "rgba(255,215,0,0.35)")
                        : `${st.color}44`,
                      background: a.gc
                        ? `linear-gradient(135deg, ${st.color}18 0%, rgba(255,215,0,0.06) 100%)`
                        : `linear-gradient(135deg, ${st.color}12 0%, rgba(6,6,20,0.9) 100%)`,
                      boxShadow: hovered === `${timeLabel}-${i}`
                        ? `0 8px 30px ${st.glow}, inset 0 0 20px ${st.color}10`
                        : a.gc ? `0 4px 20px rgba(255,215,0,0.15)` : "none",
                      position: "relative",
                    }}
                  >
                    {/* GC gold shimmer for 2027 confirmed */}
                    {isGC27 && (
                      <div className="shimmer" style={{
                        position: "absolute", inset: 0, borderRadius: 14, zIndex: 0, pointerEvents: "none",
                      }} />
                    )}

                    <div style={{ position: "relative", zIndex: 1, padding: "14px 16px" }}>
                      {/* Top row */}
                      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 8 }}>
                        <div style={{ flex: 1, minWidth: 0 }}>
                          {/* Artist name */}
                          <div style={{
                            fontFamily: "'Boogaloo', cursive",
                            fontSize: "clamp(17px, 5vw, 22px)",
                            color: a.gc ? "#fde68a" : st.text,
                            letterSpacing: 0.5,
                            lineHeight: 1.1,
                            marginBottom: 4,
                          }}>
                            {a.name}
                          </div>
                          {/* Genre */}
                          <div style={{
                            fontFamily: "'Nunito', sans-serif",
                            fontSize: 12, color: "#9ca3af", fontWeight: 600,
                          }}>
                            {a.genre}
                          </div>
                        </div>

                        {/* Badges column */}
                        <div style={{ display: "flex", flexDirection: "column", gap: 5, alignItems: "flex-end" }}>
                          {/* Stage badge */}
                          <div style={{
                            display: "inline-flex", alignItems: "center", gap: 4,
                            background: `${st.color}25`,
                            border: `1.5px solid ${st.color}66`,
                            borderRadius: 20, padding: "3px 10px",
                            fontFamily: "'Nunito', sans-serif",
                            fontSize: 11, fontWeight: 800, color: st.color,
                            whiteSpace: "nowrap",
                          }}>
                            {st.emoji} {st.short}
                          </div>

                          {/* GC badge */}
                          {a.gc && (
                            <div style={{
                              display: "inline-flex", alignItems: "center", gap: 4,
                              background: isGC27
                                ? "linear-gradient(135deg, #ffd93d, #ff9f43)"
                                : "rgba(255,215,0,0.12)",
                              border: `1.5px solid ${isGC27 ? "#ffd93d" : "rgba(255,215,0,0.4)"}`,
                              borderRadius: 20, padding: "3px 10px",
                              fontFamily: "'Nunito', sans-serif",
                              fontSize: 11, fontWeight: 800,
                              color: isGC27 ? "#1a0a00" : "#ffd93d",
                              whiteSpace: "nowrap",
                            }}>
                              ⚓ {a.gcLabel}
                            </div>
                          )}

                          {/* Pop badge */}
                          {a.pop && (
                            <div style={{
                              display: "inline-flex", alignItems: "center", gap: 4,
                              background: "rgba(255,79,163,0.15)",
                              border: "1.5px solid rgba(255,79,163,0.4)",
                              borderRadius: 20, padding: "3px 10px",
                              fontFamily: "'Nunito', sans-serif",
                              fontSize: 11, fontWeight: 800, color: "#ff4fa3",
                            }}>
                              🎵 pop
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Bottom row - BPM */}
                      <div style={{
                        display: "flex", alignItems: "center", justifyContent: "flex-end",
                        marginTop: 8,
                      }}>
                        <div style={{
                          display: "flex", alignItems: "center", gap: 6,
                          background: "rgba(255,255,255,0.04)",
                          borderRadius: 10, padding: "3px 10px",
                        }}>
                          <span style={{ fontSize: 10, color: "#4b5563", fontFamily: "'Nunito', sans-serif", fontWeight: 700 }}>BPM</span>
                          <span style={{
                            fontFamily: "'Boogaloo', cursive",
                            fontSize: 14, color: st.color, letterSpacing: 1,
                          }}>
                            {a.bpm}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}

        {/* STAGE LEGEND */}
        <div style={{
          marginTop: 16, padding: "20px",
          background: "rgba(255,255,255,0.02)",
          border: "1px solid rgba(255,255,255,0.07)",
          borderRadius: 20,
        }}>
          <div style={{
            fontFamily: "'Boogaloo', cursive",
            fontSize: 18, color: "#ffd93d", marginBottom: 14, letterSpacing: 1,
          }}>
            🗺️ Stage Legend
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {stageList.map((s) => {
              const st = stages[s];
              return (
                <div key={s} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <div style={{
                    width: 12, height: 12, borderRadius: "50%",
                    background: st.color,
                    boxShadow: `0 0 8px ${st.color}`,
                    flexShrink: 0,
                  }} />
                  <span style={{
                    fontFamily: "'Nunito', sans-serif",
                    fontSize: 13, fontWeight: 700, color: st.color, minWidth: 28,
                  }}>{st.short}</span>
                  <span style={{ fontFamily: "'Nunito', sans-serif", fontSize: 13, color: "#6b7280" }}>
                    {st.emoji} {s}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Badge legend */}
          <div style={{ marginTop: 16, paddingTop: 14, borderTop: "1px solid rgba(255,255,255,0.06)" }}>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <span style={{ fontSize: 13, background: "rgba(255,215,0,0.12)", border: "1.5px solid rgba(255,215,0,0.4)", borderRadius: 20, padding: "2px 10px", color: "#ffd93d", fontFamily: "'Nunito', sans-serif", fontWeight: 800, fontSize: 11 }}>⚓ GC Alum</span>
                <span style={{ fontSize: 12, color: "#6b7280", fontFamily: "'Nunito', sans-serif" }}>past Groove Cruise artist</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <span style={{ fontSize: 11, background: "linear-gradient(135deg,#ffd93d,#ff9f43)", borderRadius: 20, padding: "2px 10px", color: "#1a0a00", fontFamily: "'Nunito', sans-serif", fontWeight: 800 }}>⚓ GC 2027 ⭐</span>
                <span style={{ fontSize: 12, color: "#6b7280", fontFamily: "'Nunito', sans-serif" }}>confirmed GC 2027</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <span style={{ fontSize: 11, background: "rgba(255,79,163,0.15)", border: "1.5px solid rgba(255,79,163,0.4)", borderRadius: 20, padding: "2px 10px", color: "#ff4fa3", fontFamily: "'Nunito', sans-serif", fontWeight: 800 }}>🎵 pop</span>
                <span style={{ fontSize: 12, color: "#6b7280", fontFamily: "'Nunito', sans-serif" }}>pop-leaning dancefloor energy</span>
              </div>
            </div>
          </div>
        </div>

        <div style={{
          textAlign: "center", marginTop: 28,
          fontFamily: "'Boogaloo', cursive",
          fontSize: 14, color: "#374151", letterSpacing: 3,
        }}>
          ✨ SEE YOU ON THE DANCEFLOOR ✨
        </div>
      </div>
    </div>
  );
}