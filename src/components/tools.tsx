"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { CopyButton } from "./interactive";

function Shell({ children, note }: { children: React.ReactNode; note?: string }) {
  return <div className="card p-6">{children}{note && <p className="muted text-sm mt-5">{note}</p>}</div>;
}

function PasswordStrength() {
  const [pw, setPw] = useState("");
  const score = useMemo(() => {
    if (!pw) return 0;
    let s = 0;
    if (pw.length >= 8) s++; if (pw.length >= 12) s++; if (pw.length >= 16) s++;
    if (/[a-z]/.test(pw) && /[A-Z]/.test(pw)) s++;
    if (/\d/.test(pw)) s++; if (/[^A-Za-z0-9]/.test(pw)) s++;
    if (/(.)\1\1/.test(pw)) s--; if (/password|1234|qwerty/i.test(pw)) s -= 2;
    return Math.max(0, Math.min(6, s));
  }, [pw]);
  const labels = ["Very weak", "Weak", "Weak", "Fair", "Good", "Strong", "Excellent"];
  return <Shell note="Checked entirely in your browser. The password is never sent anywhere, stored, or logged.">
    <label htmlFor="pw" className="font-display font-bold">Type a password to test</label>
    <input id="pw" type="password" autoComplete="off" className="input mt-2" value={pw} onChange={(e) => setPw(e.target.value)} placeholder="Length beats complexity" />
    <div className="progress-track mt-4"><div className="progress-fill" style={{ width: `${(score / 6) * 100}%` }} /></div>
    <p className="mt-3" role="status"><strong>{pw ? labels[score] : "Waiting for input"}</strong>{pw && <span className="muted"> · {pw.length} characters. {pw.length < 12 ? "Aim for 12 or more, ideally a passphrase of unrelated words." : "Good length. Make sure it is unique to one account."}</span>}</p>
  </Shell>;
}

function PasswordGenerator() {
  const [len, setLen] = useState(18); const [out, setOut] = useState("");
  const gen = () => {
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789!@#$%^&*()-_=+";
    const arr = new Uint32Array(len); crypto.getRandomValues(arr);
    setOut([...arr].map((n) => chars[n % chars.length]).join(""));
  };
  useEffect(gen, []); // eslint-disable-line
  return <Shell note="Generated with your device cryptographic random source. Nothing is sent or stored.">
    <label htmlFor="pwlen" className="font-display font-bold">Length: {len}</label>
    <input id="pwlen" type="range" min={10} max={40} value={len} onChange={(e) => setLen(+e.target.value)} className="w-full mt-2" />
    <div className="flex flex-wrap items-center gap-3 mt-4">
      <code className="mono text-lg break-all px-4 py-3 rounded-xl flex-1" style={{ background: "var(--surface2)" }}>{out}</code>
      <CopyButton text={out} label="Copy password" />
      <button className="btn" onClick={gen}>Generate new</button>
    </div>
  </Shell>;
}

function WordCounter() {
  const [text, setText] = useState("");
  const words = text.trim() ? text.trim().split(/\s+/).length : 0;
  const sentences = (text.match(/[.!?]+/g) || []).length;
  return <Shell>
    <label htmlFor="wc" className="font-display font-bold">Paste or type your text</label>
    <textarea id="wc" rows={8} className="input mt-2" value={text} onChange={(e) => setText(e.target.value)} placeholder="Start typing" />
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-4 text-center">
      {[["Words", words], ["Characters", text.length], ["Sentences", sentences], ["Reading time", `${Math.max(0, Math.round(words / 200 * 10) / 10)} min`]].map(([k, v]) => (
        <div key={k as string} className="p-4 rounded-xl" style={{ background: "var(--surface2)" }}><p className="font-display font-bold text-2xl">{v}</p><p className="muted text-sm">{k}</p></div>
      ))}
    </div>
  </Shell>;
}

function JsonTool() {
  const [input, setInput] = useState('{"name":"Tech / How-to","guides":45,"free":true}');
  const [out, setOut] = useState(""); const [err, setErr] = useState("");
  const run = (minify: boolean) => {
    try { const parsed = JSON.parse(input); setOut(JSON.stringify(parsed, null, minify ? 0 : 2)); setErr(""); }
    catch (e) { setErr(e instanceof Error ? e.message : "Invalid JSON"); setOut(""); }
  };
  return <Shell note="Runs locally. Safe for config snippets, though never paste real secrets into any web tool.">
    <label htmlFor="json-in" className="font-display font-bold">JSON input</label>
    <textarea id="json-in" rows={7} className="input mono mt-2" value={input} onChange={(e) => setInput(e.target.value)} />
    <div className="flex flex-wrap gap-2 mt-3">
      <button className="btn" onClick={() => run(false)}>Format and validate</button>
      <button className="btn btn-ghost" onClick={() => run(true)}>Minify</button>
      {out && <CopyButton text={out} label="Copy result" />}
    </div>
    {err && <p className="mt-4" role="alert" style={{ color: "var(--error)" }}>Invalid JSON: {err}</p>}
    {out && <pre className="code mt-4" tabIndex={0}><code>{out}</code></pre>}
  </Shell>;
}

function Base64Tool() {
  const [input, setInput] = useState(""); const [out, setOut] = useState(""); const [err, setErr] = useState("");
  const encode = () => { try { setOut(btoa(String.fromCharCode(...new TextEncoder().encode(input)))); setErr(""); } catch { setErr("Could not encode that text."); } };
  const decode = () => { try { setOut(new TextDecoder().decode(Uint8Array.from(atob(input.trim()), (c) => c.charCodeAt(0)))); setErr(""); } catch { setErr("That is not valid Base64."); } };
  return <Shell note="Base64 is encoding, not encryption. Anyone can decode it. Runs locally.">
    <label htmlFor="b64" className="font-display font-bold">Text or Base64</label>
    <textarea id="b64" rows={5} className="input mono mt-2" value={input} onChange={(e) => setInput(e.target.value)} />
    <div className="flex flex-wrap gap-2 mt-3">
      <button className="btn" onClick={encode}>Encode</button>
      <button className="btn btn-ghost" onClick={decode}>Decode</button>
      {out && <CopyButton text={out} label="Copy result" />}
    </div>
    {err && <p className="mt-4" role="alert" style={{ color: "var(--error)" }}>{err}</p>}
    {out && <pre className="code mt-4" tabIndex={0}><code>{out}</code></pre>}
  </Shell>;
}

function ColorTool() {
  const [hex, setHex] = useState("#2563eb");
  const rgb = useMemo(() => {
    const m = hex.replace("#", "");
    if (!/^[0-9a-fA-F]{6}$/.test(m)) return null;
    return [parseInt(m.slice(0, 2), 16), parseInt(m.slice(2, 4), 16), parseInt(m.slice(4, 6), 16)];
  }, [hex]);
  const hsl = useMemo(() => {
    if (!rgb) return "";
    const [r, g, b] = rgb.map((v) => v / 255);
    const max = Math.max(r, g, b), min = Math.min(r, g, b); const l = (max + min) / 2;
    if (max === min) return `hsl(0, 0%, ${Math.round(l * 100)}%)`;
    const d = max - min; const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    let h = 0;
    if (max === r) h = ((g - b) / d + (g < b ? 6 : 0)); else if (max === g) h = (b - r) / d + 2; else h = (r - g) / d + 4;
    return `hsl(${Math.round(h * 60)}, ${Math.round(s * 100)}%, ${Math.round(l * 100)}%)`;
  }, [rgb]);
  return <Shell>
    <div className="flex flex-wrap items-center gap-5">
      <input type="color" aria-label="Pick a colour" value={/^#[0-9a-fA-F]{6}$/.test(hex) ? hex : "#2563eb"} onChange={(e) => setHex(e.target.value)} className="w-20 h-20 rounded-xl cursor-pointer" style={{ background: "transparent", border: "1px solid var(--border)" }} />
      <div className="flex-1 min-w-[220px]">
        <label htmlFor="hex" className="font-display font-bold">HEX value</label>
        <input id="hex" className="input mono mt-1" value={hex} onChange={(e) => setHex(e.target.value)} />
        {rgb ? <div className="mt-3 space-y-1 mono text-sm">
          <p>HEX {hex.toLowerCase()} <CopyButton text={hex.toLowerCase()} /></p>
          <p>RGB rgb({rgb.join(", ")}) <CopyButton text={`rgb(${rgb.join(", ")})`} /></p>
          <p>HSL {hsl} <CopyButton text={hsl} /></p>
        </div> : <p className="mt-3" style={{ color: "var(--error)" }}>Enter a 6-digit hex colour like #2563eb.</p>}
      </div>
      <div className="w-full h-24 rounded-xl border" style={{ background: rgb ? hex : "transparent", borderColor: "var(--border)" }} aria-hidden="true" />
    </div>
  </Shell>;
}

const UNITS: Record<string, [string, number][]> = {
  Length: [["Metres", 1], ["Kilometres", 1000], ["Centimetres", 0.01], ["Miles", 1609.344], ["Feet", 0.3048], ["Inches", 0.0254]],
  Weight: [["Kilograms", 1], ["Grams", 0.001], ["Pounds", 0.453592], ["Ounces", 0.0283495], ["Tonnes", 1000]],
  Data: [["Bytes", 1], ["Kilobytes", 1000], ["Megabytes", 1e6], ["Gigabytes", 1e9], ["Terabytes", 1e12]],
};
function UnitTool() {
  const [kind, setKind] = useState("Length"); const [val, setVal] = useState("1");
  const [from, setFrom] = useState(0); const [to, setTo] = useState(3);
  const [temp, setTemp] = useState("25"); const [tempDir, setTempDir] = useState("c2f");
  const units = UNITS[kind];
  const result = (parseFloat(val) || 0) * units[from][1] / units[to][1];
  const tempResult = tempDir === "c2f" ? (parseFloat(temp) || 0) * 9 / 5 + 32 : ((parseFloat(temp) || 0) - 32) * 5 / 9;
  return <Shell>
    <div className="flex flex-wrap gap-2">{[...Object.keys(UNITS), "Temperature"].map((k) => (
      <button key={k} onClick={() => { setKind(k); setFrom(0); setTo(1); }} aria-pressed={kind === k} className="chip" style={kind === k ? { color: "var(--blue)", borderColor: "var(--blue)", fontWeight: 700 } : undefined}>{k}</button>
    ))}</div>
    {kind !== "Temperature" ? (
      <div className="grid sm:grid-cols-3 gap-3 mt-5 items-end">
        <label className="text-sm">Value<input className="input mt-1" inputMode="decimal" value={val} onChange={(e) => setVal(e.target.value)} /></label>
        <label className="text-sm">From<select className="input mt-1" value={from} onChange={(e) => setFrom(+e.target.value)}>{units.map(([n], i) => <option key={n} value={i}>{n}</option>)}</select></label>
        <label className="text-sm">To<select className="input mt-1" value={to} onChange={(e) => setTo(+e.target.value)}>{units.map(([n], i) => <option key={n} value={i}>{n}</option>)}</select></label>
        <p className="font-display font-bold text-2xl sm:col-span-3" role="status">{val || 0} {units[from][0]} = {Number(result.toPrecision(8))} {units[to][0]}</p>
      </div>
    ) : (
      <div className="grid sm:grid-cols-2 gap-3 mt-5 items-end">
        <label className="text-sm">Temperature<input className="input mt-1" inputMode="decimal" value={temp} onChange={(e) => setTemp(e.target.value)} /></label>
        <label className="text-sm">Direction<select className="input mt-1" value={tempDir} onChange={(e) => setTempDir(e.target.value)}>
          <option value="c2f">Celsius to Fahrenheit</option><option value="f2c">Fahrenheit to Celsius</option></select></label>
        <p className="font-display font-bold text-2xl sm:col-span-2" role="status">{temp || 0}°{tempDir === "c2f" ? "C" : "F"} = {Math.round(tempResult * 10) / 10}°{tempDir === "c2f" ? "F" : "C"}</p>
      </div>
    )}
  </Shell>;
}

function DeviceInfo() {
  const [info, setInfo] = useState<[string, string][]>([]);
  useEffect(() => {
    const nav = navigator as Navigator & { connection?: { effectiveType?: string; downlink?: number }; deviceMemory?: number };
    setInfo([
      ["Screen resolution", `${screen.width} × ${screen.height}`],
      ["Available screen", `${screen.availWidth} × ${screen.availHeight}`],
      ["Window size", `${window.innerWidth} × ${window.innerHeight}`],
      ["Device pixel ratio", String(window.devicePixelRatio)],
      ["Platform", nav.platform || "Unknown"],
      ["Language", nav.language],
      ["CPU cores reported", String(nav.hardwareConcurrency || "Unknown")],
      ["Device memory reported", nav.deviceMemory ? `${nav.deviceMemory} GB (approximate)` : "Not reported by this browser"],
      ["Connection type", nav.connection?.effectiveType || "Not reported by this browser"],
      ["Online", nav.onLine ? "Yes" : "No"],
      ["Browser user agent", nav.userAgent],
    ]);
  }, []);
  return <Shell note="Read from your browser locally. Nothing is sent anywhere.">
    <dl className="divide-y" style={{ borderColor: "var(--border)" }}>
      {info.map(([k, v]) => <div key={k} className="py-3 grid sm:grid-cols-3 gap-1"><dt className="font-semibold">{k}</dt><dd className="muted sm:col-span-2 break-words">{v}</dd></div>)}
    </dl>
  </Shell>;
}

const PASSAGE = "Technology becomes easier when each step is clear. Good guides explain what to do, why it works, and how to recover when something looks different on your screen.";
function TypingTest() {
  const [typed, setTyped] = useState(""); const [start, setStart] = useState<number | null>(null); const [done, setDone] = useState(false);
  const onChange = (v: string) => {
    if (start === null && v.length === 1) setStart(Date.now());
    setTyped(v.slice(0, PASSAGE.length));
    if (v.length >= PASSAGE.length) setDone(true);
  };
  const minutes = start ? Math.max((Date.now() - start) / 60000, 0.01) : 0;
  const correct = [...typed].filter((c, i) => c === PASSAGE[i]).length;
  const wpm = start ? Math.round((correct / 5) / minutes) : 0;
  const acc = typed.length ? Math.round((correct / typed.length) * 100) : 100;
  return <Shell>
    <p className="font-display text-lg leading-relaxed" aria-label="Passage to type">
      {[...PASSAGE].map((c, i) => <span key={i} style={{ color: i < typed.length ? (typed[i] === c ? "var(--success)" : "var(--error)") : "var(--muted)" }}>{c}</span>)}
    </p>
    <label htmlFor="typing" className="sr-only">Type the passage</label>
    <textarea id="typing" rows={3} className="input mt-4" value={typed} onChange={(e) => onChange(e.target.value)} placeholder="Start typing here" disabled={done} />
    <div className="flex flex-wrap items-center gap-4 mt-4">
      <p role="status"><strong>{wpm} WPM</strong> · {acc}% accuracy{done ? " · Test complete" : ""}</p>
      <button className="btn btn-ghost !py-2" onClick={() => { setTyped(""); setStart(null); setDone(false); }}>Restart test</button>
    </div>
  </Shell>;
}

function StopwatchTimer() {
  const [mode, setMode] = useState<"stopwatch" | "timer">("stopwatch");
  const [elapsed, setElapsed] = useState(0); const [running, setRunning] = useState(false);
  const [laps, setLaps] = useState<number[]>([]);
  const [mins, setMins] = useState("5"); const [remain, setRemain] = useState(300);
  const raf = useRef<number>(0); const base = useRef(0);
  useEffect(() => {
    if (!running) return;
    base.current = Date.now() - (mode === "stopwatch" ? elapsed : (parseFloat(mins) * 60 - remain)) * 1000;
    const tick = () => {
      const s = (Date.now() - base.current) / 1000;
      if (mode === "stopwatch") setElapsed(s);
      else { const r = parseFloat(mins) * 60 - s; setRemain(Math.max(0, r)); if (r <= 0) { setRunning(false); return; } }
      raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [running, mode]);
  const fmt = (s: number) => {
    const m = Math.floor(s / 60), sec = Math.floor(s % 60), cs = Math.floor((s % 1) * 100);
    return `${String(m).padStart(2, "0")}:${String(sec).padStart(2, "0")}.${String(cs).padStart(2, "0")}`;
  };
  return <Shell>
    <div className="flex gap-2">
      {(["stopwatch", "timer"] as const).map((m) => <button key={m} aria-pressed={mode === m} className="chip capitalize" style={mode === m ? { color: "var(--blue)", borderColor: "var(--blue)", fontWeight: 700 } : undefined}
        onClick={() => { setMode(m); setRunning(false); }}>{m}</button>)}
    </div>
    {mode === "timer" && <label className="block text-sm mt-4">Minutes
      <input className="input mt-1 max-w-[160px]" inputMode="decimal" value={mins} onChange={(e) => { setMins(e.target.value); setRemain((parseFloat(e.target.value) || 0) * 60); }} /></label>}
    <p className="font-display font-bold text-6xl mono mt-5" role="timer" aria-live="off">{fmt(mode === "stopwatch" ? elapsed : remain)}</p>
    {mode === "timer" && remain === 0 && <p className="mt-2 font-semibold" style={{ color: "var(--success)" }} role="status">Time is up.</p>}
    <div className="flex flex-wrap gap-2 mt-5">
      <button className="btn" onClick={() => setRunning(!running)}>{running ? "Pause" : "Start"}</button>
      {mode === "stopwatch" && <button className="btn btn-ghost" onClick={() => setLaps([elapsed, ...laps])}>Lap</button>}
      <button className="btn btn-ghost" onClick={() => { setRunning(false); setElapsed(0); setLaps([]); setRemain((parseFloat(mins) || 0) * 60); }}>Reset</button>
    </div>
    {laps.length > 0 && <ol className="mt-4 space-y-1 mono text-sm">{laps.map((l, i) => <li key={i}>Lap {laps.length - i}: {fmt(l)}</li>)}</ol>}
  </Shell>;
}

function CaseConverter() {
  const [text, setText] = useState("");
  const conv: [string, string][] = [
    ["UPPERCASE", text.toUpperCase()],
    ["lowercase", text.toLowerCase()],
    ["Title Case", text.toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase())],
    ["Sentence case", text.toLowerCase().replace(/(^\s*\w|[.!?]\s*\w)/g, (c) => c.toUpperCase())],
    ["camelCase", text.toLowerCase().replace(/[^a-zA-Z0-9]+(.)/g, (_, c: string) => c.toUpperCase())],
    ["snake_case", text.trim().toLowerCase().replace(/[^a-z0-9]+/g, "_")],
    ["kebab-case", text.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-")],
  ];
  return <Shell>
    <label htmlFor="case-in" className="font-display font-bold">Your text</label>
    <textarea id="case-in" rows={4} className="input mt-2" value={text} onChange={(e) => setText(e.target.value)} placeholder="Type or paste text" />
    <div className="mt-4 space-y-3">
      {conv.map(([k, v]) => <div key={k} className="flex flex-wrap items-center gap-3">
        <span className="chip w-32 justify-center">{k}</span>
        <span className="flex-1 break-words min-w-[180px]">{v || <span className="muted">Result appears here</span>}</span>
        {v && <CopyButton text={v} />}
      </div>)}
    </div>
  </Shell>;
}

export function ToolWidget({ slug }: { slug: string }) {
  switch (slug) {
    case "password-strength-checker": return <PasswordStrength />;
    case "password-generator": return <PasswordGenerator />;
    case "word-counter": return <WordCounter />;
    case "json-formatter": return <JsonTool />;
    case "base64-encoder": return <Base64Tool />;
    case "color-converter": return <ColorTool />;
    case "unit-converter": return <UnitTool />;
    case "device-info": return <DeviceInfo />;
    case "typing-speed-test": return <TypingTest />;
    case "stopwatch-timer": return <StopwatchTimer />;
    case "case-converter": return <CaseConverter />;
    default: return null;
  }
}
