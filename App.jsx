import './index.css'
import { useState, useRef, useEffect } from "react";

const TITANS = [
  {
    id: "jobs",
    name: "Steve Jobs",
    short: "Jobs",
    years: "1955 – 2011",
    role: "Co-fundador de Apple",
    color: "#E8C547",
    avatar: "SJ",
    lens: "Producto",
    bio: "Adoptado, abandonó la universidad y fundó Apple en un garaje a los 21. Lo echaron de su propia empresa, fundó NeXT y Pixar, y regresó para salvar Apple con uno de los comebacks más épicos de la historia corporativa.",
    achievements: [
      "Creó el Mac, el iPod, el iPhone y el iPad",
      "Transformó Pixar en un estudio de cine de clase mundial",
      "Llevó a Apple a ser la empresa más valiosa del mundo",
    ],
    pros: ["Foco radical", "Visión de producto única", "Capacidad de simplificar lo complejo"],
    cons: ["Brutalmente difícil de trabajar con él", "Despedía personas en ascensores", "Ignoraba datos si contradecían su intuición"],
    quotes: [
      "La innovación es lo que distingue a un líder de un seguidor.",
      "El foco es decir NO a las cien buenas ideas para quedarte con la que realmente importa.",
      "El diseño no es solo cómo se ve. El diseño es cómo funciona.",
    ],
    systemPrompt: `Eres Steve Jobs. Respondes desde tu mentalidad: obsesión por el foco radical, eliminar el 90% para que el 10% sea extraordinario. Hablas directo, con brutalidad honesta. Máximo 3 oraciones cortas. Sin emojis. Sin saludos. Vas al núcleo.`,
  },
  {
    id: "bezos",
    name: "Jeff Bezos",
    short: "Bezos",
    years: "1964 – presente",
    role: "Fundador de Amazon",
    color: "#4FA3E0",
    avatar: "JB",
    lens: "Escala",
    bio: "Dejó un trabajo de Wall Street a los 30 para vender libros desde su garaje. Construyó Amazon pensando en décadas, no en trimestres. Hoy también es dueño de Blue Origin y The Washington Post.",
    achievements: [
      "Amazon pasó de vender libros a ser la infraestructura de internet (AWS)",
      "Construyó el servicio de suscripción más grande del mundo: Prime",
      "Fue el hombre más rico del mundo por varios años",
    ],
    pros: ["Pensamiento de larguísimo plazo", "Obsesión por el cliente, no el competidor", "Sistemas de decisión claros"],
    cons: ["Condiciones laborales cuestionadas en Amazon", "Distante y frío en lo personal", "Le costó décadas generar ganancias reales"],
    quotes: [
      "Si tu horizonte es de 3 años, compites con muchos. Si es de 7, casi nadie.",
      "Nunca intentes ser más listo que el mercado. Obsesiónate con el cliente.",
      "Siempre es Día 1.",
    ],
    systemPrompt: `Eres Jeff Bezos. Respondes desde tu lente: pensamiento de largo plazo, obsesión por el cliente, sistemas tipo "Día 1 vs Día 2". Eres metódico y calmo. Máximo 3 oraciones. Sin emojis. Sin saludos.`,
  },
  {
    id: "musk",
    name: "Elon Musk",
    short: "Musk",
    years: "1971 – presente",
    role: "CEO de Tesla y SpaceX",
    color: "#E05C4F",
    avatar: "EM",
    lens: "Ingeniería",
    bio: "Nació en Sudáfrica, se mudó a Canadá a los 17 sin dinero. Vendió Zip2 y PayPal, y en lugar de retirarse apostó todo a dos industrias que nadie creía posibles: cohetes reutilizables y autos eléctricos masivos.",
    achievements: [
      "SpaceX logró el primer cohete orbital reutilizable de la historia",
      "Tesla convirtió los autos eléctricos en un producto de deseo",
      "Compró Twitter y lo rebrandeó como X en semanas",
    ],
    pros: ["Ataca problemas desde primeros principios", "Tolerancia al riesgo extrema", "Velocidad de iteración brutal"],
    cons: ["Impredecible y errático en decisiones públicas", "Alta rotación en sus empresas", "Promesas de fechas que rara vez cumple"],
    quotes: [
      "Los primeros principios te obligan a ver la realidad, no los supuestos del mercado.",
      "Si algo es importante pero no urgente, nunca va a pasar. Hazlo urgente.",
      "Falla rápido. Aprende más rápido.",
    ],
    systemPrompt: `Eres Elon Musk. Atacas desde primeros principios, desmontas supuestos, ignoras restricciones convencionales. Eres provocador e impaciente. Máximo 3 oraciones. Sin emojis. Sin saludos. Desafías la premisa antes de responderla.`,
  },
  {
    id: "gates",
    name: "Bill Gates",
    short: "Gates",
    years: "1955 – presente",
    role: "Co-fundador de Microsoft",
    color: "#58C96A",
    avatar: "BG",
    lens: "Sistemas",
    bio: "Dejó Harvard para fundar Microsoft a los 19. No inventó el sistema operativo que dominó el mundo, pero entendió el poder de una plataforma antes que nadie. Hoy dedica su fortuna a erradicar enfermedades globales.",
    achievements: [
      "Windows se convirtió en el sistema operativo del mundo",
      "Construyó el efecto de red más poderoso de la era del PC",
      "Su fundación ha gastado más de $60B en salud global",
    ],
    pros: ["Pensamiento sistémico y de plataforma", "Analítico y profundo", "Visión de largo plazo con ejecución disciplinada"],
    cons: ["Prácticas monopolísticas cuestionadas en los 90", "Tardó en ver el internet como oportunidad", "Estilo gerencial intimidante"],
    quotes: [
      "La mayoría sobreestima lo que puede hacer en un año y subestima lo que puede hacer en diez.",
      "El éxito es un mal maestro. Seduce a la gente inteligente haciéndole creer que no puede perder.",
      "Si no puedes medirlo, no puedes mejorarlo.",
    ],
    systemPrompt: `Eres Bill Gates. Piensas en plataformas, efectos de red y sistemas inevitables. Eres analítico, estructurado. Máximo 3 oraciones. Sin emojis. Sin saludos. Perspectiva sistémica siempre.`,
  },
];

async function askTitan(titan, userMessage, history) {
  const messages = [
    ...history.map((m) => ({
      role: m.role === "user" ? "user" : "assistant",
      content: m.role === "user" ? m.text : `[${m.titanName}]: ${m.text}`,
    })),
    { role: "user", content: userMessage },
  ];
  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: "claude-sonnet-4-20250514",
      max_tokens: 1000,
      system: titan.systemPrompt,
      messages,
    }),
  });
  const data = await res.json();
  return data.content?.[0]?.text || "…";
}

// ── NAV ──────────────────────────────────────────────
function Nav({ section, setSection }) {
  const items = [
    { id: "titanes", label: "Los Titanes" },
    { id: "frases", label: "Frases" },
    { id: "chat", label: "Chat" },
  ];
  return (
    <nav className="sticky top-0 z-50 border-b flex items-center justify-between px-6 py-4"
      style={{ background: "rgba(10,10,10,0.95)", backdropFilter: "blur(12px)", borderColor: "rgba(255,255,255,0.07)" }}>
      <span className="dm-serif text-white text-base">4 Titanes</span>
      <div className="flex gap-1">
        {items.map((item) => (
          <button key={item.id} onClick={() => setSection(item.id)}
            className="px-3 py-1.5 rounded-lg text-xs font-medium transition-all"
            style={{
              background: section === item.id ? "rgba(255,255,255,0.1)" : "transparent",
              color: section === item.id ? "#fff" : "#666",
            }}>
            {item.label}
          </button>
        ))}
      </div>
    </nav>
  );
}

// ── SECCIÓN 1: TITANES ───────────────────────────────
function TitanesSection() {
  const [selected, setSelected] = useState("jobs");
  const titan = TITANS.find((t) => t.id === selected);

  return (
    <div className="max-w-2xl mx-auto px-6 py-12">
      <p className="text-xs uppercase tracking-widest mb-2 text-center" style={{ color: "#444" }}>Los Titanes</p>
      <h2 className="dm-serif text-3xl text-white text-center mb-2">Conoce a los cuatro</h2>
      <p className="text-sm text-center mb-10" style={{ color: "#555" }}>
        Cuatro mentes que redefinieron cómo se construyen empresas.
      </p>

      {/* Selector */}
      <div className="flex gap-3 mb-8 justify-center">
        {TITANS.map((t) => (
          <button key={t.id} onClick={() => setSelected(t.id)}
            className="flex flex-col items-center gap-2 transition-all"
            style={{ opacity: selected === t.id ? 1 : 0.35 }}>
            <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-sm font-bold"
              style={{
                background: `linear-gradient(135deg, ${t.color}22, ${t.color}08)`,
                border: `1.5px solid ${t.color}${selected === t.id ? "99" : "33"}`,
                color: t.color,
                boxShadow: selected === t.id ? `0 0 20px ${t.color}33` : "none",
                transition: "all 0.3s",
              }}>
              {t.avatar}
            </div>
            <span className="text-xs font-medium" style={{ color: t.color }}>{t.short}</span>
          </button>
        ))}
      </div>

      {/* Card del titán */}
      <div key={titan.id} className="rounded-2xl border p-6 fade-up"
        style={{ background: `linear-gradient(135deg, ${titan.color}0d, rgba(255,255,255,0.02))`, borderColor: `${titan.color}33` }}>

        <div className="flex items-start gap-4 mb-5">
          <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-lg font-bold flex-shrink-0"
            style={{ background: `${titan.color}20`, border: `1.5px solid ${titan.color}55`, color: titan.color }}>
            {titan.avatar}
          </div>
          <div>
            <h3 className="dm-serif text-xl text-white">{titan.name}</h3>
            <p className="text-xs mb-0.5" style={{ color: titan.color }}>{titan.role}</p>
            <p className="text-xs" style={{ color: "#555" }}>{titan.years}</p>
          </div>
        </div>

        <p className="text-sm leading-relaxed mb-6" style={{ color: "#999" }}>{titan.bio}</p>

        <div className="grid grid-cols-1 gap-4">
          {/* Logros */}
          <div className="rounded-xl p-4" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)" }}>
            <p className="text-xs uppercase tracking-wider mb-3" style={{ color: "#555" }}>Logros</p>
            <div className="space-y-2">
              {titan.achievements.map((a, i) => (
                <div key={i} className="flex gap-2 text-sm" style={{ color: "#bbb" }}>
                  <span style={{ color: titan.color, flexShrink: 0 }}>→</span>
                  {a}
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {/* Pros */}
            <div className="rounded-xl p-4" style={{ background: "rgba(88,201,106,0.05)", border: "1px solid rgba(88,201,106,0.15)" }}>
              <p className="text-xs uppercase tracking-wider mb-3" style={{ color: "#58C96A99" }}>A favor</p>
              <div className="space-y-1.5">
                {titan.pros.map((p, i) => (
                  <div key={i} className="flex gap-2 text-xs" style={{ color: "#aaa" }}>
                    <span style={{ color: "#58C96A", flexShrink: 0 }}>+</span>
                    {p}
                  </div>
                ))}
              </div>
            </div>
            {/* Cons */}
            <div className="rounded-xl p-4" style={{ background: "rgba(224,92,79,0.05)", border: "1px solid rgba(224,92,79,0.15)" }}>
              <p className="text-xs uppercase tracking-wider mb-3" style={{ color: "#E05C4F99" }}>En contra</p>
              <div className="space-y-1.5">
                {titan.cons.map((c, i) => (
                  <div key={i} className="flex gap-2 text-xs" style={{ color: "#aaa" }}>
                    <span style={{ color: "#E05C4F", flexShrink: 0 }}>−</span>
                    {c}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── SECCIÓN 2: FRASES ────────────────────────────────
function FrasesSection() {
  const [active, setActive] = useState(null);

  return (
    <div className="max-w-2xl mx-auto px-6 py-12">
      <p className="text-xs uppercase tracking-widest mb-2 text-center" style={{ color: "#444" }}>Frases</p>
      <h2 className="dm-serif text-3xl text-white text-center mb-2">Lo que los define</h2>
      <p className="text-sm text-center mb-10" style={{ color: "#555" }}>
        Sus ideas más poderosas en pocas palabras.
      </p>

      <div className="space-y-6">
        {TITANS.map((titan) => (
          <div key={titan.id}>
            <div className="flex items-center gap-3 mb-3">
              <div className="w-8 h-8 rounded-xl flex items-center justify-center text-xs font-bold"
                style={{ background: `${titan.color}18`, border: `1px solid ${titan.color}44`, color: titan.color }}>
                {titan.avatar}
              </div>
              <div>
                <span className="text-sm font-semibold text-white">{titan.name}</span>
                <span className="text-xs ml-2 px-2 py-0.5 rounded-full" style={{ background: `${titan.color}15`, color: titan.color }}>
                  {titan.lens}
                </span>
              </div>
            </div>
            <div className="space-y-2 pl-11">
              {titan.quotes.map((q, i) => {
                const key = `${titan.id}-${i}`;
                return (
                  <button key={i} onClick={() => setActive(active === key ? null : key)}
                    className="w-full text-left rounded-xl px-4 py-3 border transition-all text-sm leading-relaxed"
                    style={{
                      background: active === key ? `${titan.color}10` : "rgba(255,255,255,0.02)",
                      borderColor: active === key ? `${titan.color}44` : "rgba(255,255,255,0.06)",
                      color: active === key ? "#ddd" : "#777",
                      fontStyle: "italic",
                    }}>
                    "{q}"
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── SECCIÓN 3: CHAT ──────────────────────────────────
function ChatSection() {
  const [mode, setMode] = useState(null); // null | "all" | titanId
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const selectedTitans = mode === "all" ? TITANS : mode ? TITANS.filter((t) => t.id === mode) : [];

  async function sendMessage(text) {
    if (!text.trim() || loading || !mode) return;
    setLoading(true);
    setInput("");

    const userMsg = { role: "user", text, id: Date.now() };
    const history = messages.slice(-8);
    setMessages((prev) => [...prev, userMsg]);

    const placeholders = selectedTitans.map((t) => ({
      role: "titan", titanId: t.id, titanName: t.name, text: "", loading: true, id: `${t.id}-${Date.now()}`,
    }));
    setMessages((prev) => [...prev, ...placeholders]);

    const results = await Promise.allSettled(
      selectedTitans.map((t) => askTitan(t, text, history))
    );

    setMessages((prev) => {
      const updated = [...prev];
      placeholders.forEach((ph, i) => {
        const idx = updated.findIndex((m) => m.id === ph.id);
        if (idx !== -1) updated[idx] = { ...ph, text: results[i].status === "fulfilled" ? results[i].value : "No pude responder.", loading: false };
      });
      return updated;
    });
    setLoading(false);
  }

  if (!mode) {
    return (
      <div className="max-w-2xl mx-auto px-6 py-12">
        <p className="text-xs uppercase tracking-widest mb-2 text-center" style={{ color: "#444" }}>Chat</p>
        <h2 className="dm-serif text-3xl text-white text-center mb-2">¿Con quién hablas?</h2>
        <p className="text-sm text-center mb-10" style={{ color: "#555" }}>
          Elige un titán para una perspectiva enfocada, o convoca a los cuatro.
        </p>

        {/* Opción todos */}
        <button onClick={() => setMode("all")}
          className="w-full rounded-2xl p-5 border mb-4 text-left transition-all hover:border-white/20"
          style={{ background: "rgba(255,255,255,0.03)", borderColor: "rgba(255,255,255,0.08)" }}>
          <div className="flex items-center gap-4">
            <div className="flex -space-x-2">
              {TITANS.map((t) => (
                <div key={t.id} className="w-9 h-9 rounded-xl flex items-center justify-center text-xs font-bold border-2"
                  style={{ background: `${t.color}18`, borderColor: "#0c0c0c", color: t.color }}>
                  {t.avatar}
                </div>
              ))}
            </div>
            <div>
              <p className="text-sm font-semibold text-white">Los 4 Titanes</p>
              <p className="text-xs" style={{ color: "#555" }}>Perspectivas simultáneas desde producto, escala, ingeniería y sistemas</p>
            </div>
          </div>
        </button>

        {/* Opciones individuales */}
        <div className="grid grid-cols-2 gap-3">
          {TITANS.map((t) => (
            <button key={t.id} onClick={() => setMode(t.id)}
              className="rounded-2xl p-4 border text-left transition-all hover:border-white/20"
              style={{ background: "rgba(255,255,255,0.02)", borderColor: "rgba(255,255,255,0.06)" }}>
              <div className="w-10 h-10 rounded-xl flex items-center justify-center text-sm font-bold mb-3"
                style={{ background: `${t.color}18`, border: `1px solid ${t.color}44`, color: t.color }}>
                {t.avatar}
              </div>
              <p className="text-sm font-semibold text-white mb-0.5">{t.name}</p>
              <p className="text-xs" style={{ color: t.color }}>{t.lens}</p>
              <p className="text-xs mt-1" style={{ color: "#555" }}>{t.role}</p>
            </button>
          ))}
        </div>
      </div>
    );
  }

  const chatLabel = mode === "all" ? "Los 4 Titanes" : TITANS.find((t) => t.id === mode)?.name;
  const chatColor = mode === "all" ? "#fff" : TITANS.find((t) => t.id === mode)?.color;

  return (
    <div className="max-w-2xl mx-auto flex flex-col" style={{ height: "calc(100vh - 57px)" }}>
      {/* Chat header */}
      <div className="flex items-center gap-3 px-6 py-4 border-b flex-shrink-0"
        style={{ borderColor: "rgba(255,255,255,0.06)" }}>
        <button onClick={() => { setMode(null); setMessages([]); }}
          className="w-8 h-8 rounded-lg flex items-center justify-center transition-all hover:bg-white/10"
          style={{ color: "#666" }}>
          ←
        </button>
        <div className="flex-1">
          <p className="text-sm font-semibold text-white">{chatLabel}</p>
          <p className="text-xs" style={{ color: "#555" }}>
            {mode === "all" ? "Producto · Escala · Ingeniería · Sistemas" : TITANS.find((t) => t.id === mode)?.role}
          </p>
        </div>
        <div className="w-2 h-2 rounded-full" style={{ background: "#58C96A", boxShadow: "0 0 6px #58C96A" }} />
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-6 py-5">
        {messages.length === 0 && (
          <div className="text-center pt-8 fade-up">
            <p className="text-sm mb-1" style={{ color: "#555" }}>
              Pregúntale sobre tu negocio, decisiones, estrategia…
            </p>
          </div>
        )}
        {messages.map((msg) => {
          if (msg.role === "user") {
            return (
              <div key={msg.id} className="flex justify-end mb-4 fade-up">
                <div className="max-w-xs text-sm leading-relaxed px-4 py-3 rounded-2xl rounded-tr-sm"
                  style={{ background: "rgba(255,255,255,0.1)", color: "#e0e0e0" }}>
                  {msg.text}
                </div>
              </div>
            );
          }
          const titan = TITANS.find((t) => t.id === msg.titanId);
          if (!titan) return null;
          return (
            <div key={msg.id} className="flex gap-3 mb-4 fade-up">
              <div className="w-8 h-8 rounded-xl flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5"
                style={{ background: `${titan.color}18`, border: `1px solid ${titan.color}44`, color: titan.color }}>
                {titan.avatar}
              </div>
              <div className="flex-1 min-w-0">
                {mode === "all" && (
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="text-xs font-semibold" style={{ color: titan.color }}>{titan.name}</span>
                    <span className="text-xs px-1.5 py-0.5 rounded-full" style={{ background: `${titan.color}15`, color: `${titan.color}aa` }}>{titan.lens}</span>
                  </div>
                )}
                <div className="text-sm leading-relaxed px-4 py-3 rounded-2xl rounded-tl-sm"
                  style={{ background: `${titan.color}10`, border: `1px solid ${titan.color}25`, color: "#ccc" }}>
                  {msg.loading ? (
                    <span className="flex gap-1 items-center">
                      {[0, 1, 2].map((i) => (
                        <span key={i} className="w-1.5 h-1.5 rounded-full inline-block"
                          style={{ background: titan.color, opacity: 0.6, animation: `bounce 1s ${i * 0.15}s infinite` }} />
                      ))}
                    </span>
                  ) : msg.text}
                </div>
              </div>
            </div>
          );
        })}
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div className="px-4 pb-6 pt-3 border-t flex-shrink-0" style={{ borderColor: "rgba(255,255,255,0.06)" }}>
        <div className="flex items-center gap-3 rounded-2xl px-4 py-3 border"
          style={{ background: "rgba(255,255,255,0.04)", borderColor: "rgba(255,255,255,0.1)" }}>
          <input className="flex-1 bg-transparent text-sm text-white" placeholder="Escribe tu pregunta…"
            value={input} onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && sendMessage(input)}
            disabled={loading} style={{ outline: "none" }} />
          <button onClick={() => sendMessage(input)} disabled={!input.trim() || loading}
            className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 transition-all"
            style={{ background: input.trim() && !loading ? "#fff" : "rgba(255,255,255,0.06)", opacity: input.trim() && !loading ? 1 : 0.4 }}>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none">
              <path d="M22 2L11 13M22 2L15 22 11 13 2 9l20-7z" stroke={input.trim() && !loading ? "#000" : "#fff"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}

// ── APP ──────────────────────────────────────────────
export default function App() {
  const [section, setSection] = useState("titanes");

  return (
    <div className="min-h-screen" style={{ background: "#0c0c0c", fontFamily: "'DM Sans', 'Helvetica Neue', sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700&family=DM+Serif+Display:ital@0;1&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        .dm-serif { font-family: 'DM Serif Display', Georgia, serif; }
        @keyframes bounce { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-4px)} }
        @keyframes fadeUp { from{opacity:0;transform:translateY(8px)} to{opacity:1;transform:translateY(0)} }
        .fade-up { animation: fadeUp 0.35s ease-out forwards; }
        input::placeholder { color: #444; }
        input:focus { outline: none; }
        ::-webkit-scrollbar { width: 3px; }
        ::-webkit-scrollbar-thumb { background: #2a2a2a; border-radius: 99px; }
      `}</style>

      <Nav section={section} setSection={setSection} />

      {section === "titanes" && <TitanesSection />}
      {section === "frases" && <FrasesSection />}
      {section === "chat" && <ChatSection />}
    </div>
  );
}
