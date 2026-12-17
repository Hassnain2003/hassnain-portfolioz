"use client";
import { useEffect, useState } from "react";
import { Play, Pause, RotateCcw, ArrowRight } from "lucide-react";
const stages = [
  ["WhatsApp", "A customer sends “2 zinger burgers please” on WhatsApp."],
  [
    "FastAPI",
    "FastAPI checks the signature and saves the message ID to prevent duplicate orders.",
  ],
  [
    "LangGraph",
    "The waiter reads the order. Kitchen rules check the items and quantities.",
  ],
  [
    "PostgreSQL",
    "PostgreSQL reserves stock under a row lock. The outbox queues the confirmation.",
  ],
];
const surface =
  "M-129 -4 L-10 -63 Q0 -68 10 -63 L129 -4 Q139 1 128 6 L10 65 Q0 70 -10 65 L-128 6 Q-139 1 -129 -4Z";
const edges = [
  "M-98 -11h45l22 -11h46l15 -8h38",
  "M-99 4h38l18 9h40l26 13h56",
  "M-37 41l24 -12h19l21 11h21",
  "M-49 -33h36l20 10h38l19 10h22",
];
const pins = [
  [-98, -11],
  [-99, 4],
  [-37, 41],
  [-49, -33],
  [68, -30],
  [79, 26],
  [48, 40],
  [86, -13],
];
const labs = [
  { x: 25, y: 52, target: "M102 65h31l69 36" },
  { x: 411, y: 128, target: "M404 142h-31l-45 22" },
  { x: 8, y: 239, target: "M98 250h37l38 -19" },
  { x: 402, y: 304, target: "M397 316h-39l-38 -19" },
];
export function OrderFlow() {
  const [step, setStep] = useState(-1);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    if (!playing) return;
    const tick = setTimeout(() => {
      if (step >= 3) setPlaying(false);
      else setStep(step + 1);
    }, 3000);
    return () => clearTimeout(tick);
  }, [playing, step]);
  function toggle() {
    if (!playing && (step === -1 || step === 3)) setStep(0);
    setPlaying(!playing);
  }
  return (
    <figure
      data-started={step >= 0}
      className="flow"
      aria-label="AgentDine order architecture"
    >
      <svg
        viewBox="0 0 510 405"
        role="img"
        aria-label="WhatsApp to FastAPI, LangGraph and PostgreSQL"
      >
        <defs>
          <pattern
            id="mesh"
            width="48"
            height="24"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M0 0L48 24M0 24L48 0"
              stroke="#4569a7"
              strokeOpacity=".34"
              strokeWidth=".7"
            />
            <circle r="1.35" cx="24" cy="12" fill="#659aff" opacity=".48" />
          </pattern>
          <radialGradient id="fade">
            <stop offset=".34" stopColor="white" />
            <stop offset="1" stopColor="white" stopOpacity="0" />
          </radialGradient>
          <mask id="zone">
            <ellipse cx="255" cy="217" rx="298" ry="204" fill="url(#fade)" />
          </mask>
          <linearGradient id="side">
            <stop stopColor="#3156ab" />
            <stop offset=".44" stopColor="#122956" />
            <stop offset=".5" stopColor="#406dc8" />
            <stop offset=".55" stopColor="#193a82" />
            <stop offset="1" stopColor="#0d1933" />
          </linearGradient>
          <linearGradient id="face" x2=".7" y2="1">
            <stop stopColor="#223c74" />
            <stop offset=".5" stopColor="#0b1935" />
            <stop offset="1" stopColor="#214791" />
          </linearGradient>
          <linearGradient id="top" x1=".1" x2=".75" y2="1">
            <stop stopColor="#609cff" />
            <stop offset=".5" stopColor="#214ed4" />
            <stop offset="1" stopColor="#132862" />
          </linearGradient>
          <filter id="halo" x="-70%" width="240%" y="-80%" height="260%">
            <feGaussianBlur stdDeviation="8" />
          </filter>
          <filter id="shine" x="-100%" width="300%" y="-100%" height="300%">
            <feGaussianBlur stdDeviation="2.3" />
          </filter>
        </defs>
        <g mask="url(#zone)">
          <rect width="510" height="405" fill="url(#mesh)" />
          {[0, 1, 2, 3].map((i) => (
            <g
              key={i}
              transform={
                "translate(255 271) scale(" +
                (i % 2 ? -1 : 1) +
                " " +
                (i < 2 ? -1 : 1) +
                ")"
              }
            >
              <path
                d="M75 12l38 19h35l62 31m-162-36 60 30v12l86 43m-139-70 27 14v23l40 20v16l32 16"
                stroke="#476eb3"
                strokeWidth="1"
                fill="none"
              />
              <circle cx="148" cy="31" r="2" fill="#9dcaff" />
              <circle cx="108" cy="68" r="2" fill="#498aff" />
            </g>
          ))}
        </g>
        {[3, 2, 1, 0].map((i) => (
          <g
            key={i}
            transform={"translate(255 " + (109 + i * 57) + ")"}
            data-layer={i}
            className={step === i ? "illuminated" : "slab"}
          >
            <path
              d={surface}
              transform="translate(0 17)"
              fill="#2264ff"
              stroke="#4082ff"
              strokeWidth="5"
              filter="url(#halo)"
              opacity={step === i ? 1 : 0.54}
            />
            <path
              d="M-134 0v14q0 3 6 6l118 59q10 5 20 0l118-59q6-3 6-6V0Z"
              fill="url(#side)"
              stroke="#588ffc"
            />
            <path
              d="M-133 12l123 62q10 5 20 0l123-62"
              fill="none"
              stroke="#438cff"
              strokeWidth="4"
              filter="url(#shine)"
            />
            <path
              d="M-133 12l123 62q10 5 20 0l123-62"
              fill="none"
              stroke="#9ae1ff"
              strokeWidth="1.4"
            />
            {[20, 26, 32, 38].map((x) => (
              <circle key={x} cx={x} cy={73 - x / 2} r="1.4" fill="#b2eaff" />
            ))}
            <path
              d={surface}
              fill={i === 0 || step === i ? "url(#top)" : "url(#face)"}
              stroke="#95c4ff"
              strokeWidth="1.4"
            />
            <path
              d={surface}
              transform="scale(.92)"
              stroke="#82aeff"
              fill="none"
              opacity=".5"
            />
            <g opacity={i === 0 ? 0.35 : 0.78}>
              {edges.map((e) => (
                <path
                  key={e}
                  d={e}
                  stroke="#7ebaff"
                  strokeWidth=".9"
                  fill="none"
                />
              ))}
              {pins.map(([x, y]) => (
                <circle key={x} cx={x} cy={y} fill="#e0efff" r="1.9" />
              ))}
            </g>
            {i === 0 && (
              <g transform="matrix(1 .5 -1 .5 0 0)">
                <rect
                  x="-28"
                  y="-28"
                  width="56"
                  height="56"
                  rx="13"
                  fill="#143ba5"
                  stroke="#98c7ff"
                />
                <path
                  d="M-15 15l9-30h8L-2 -4h10l3-11h8l-9 30H2L6 3H-4l-3 12Z"
                  fill="white"
                />
              </g>
            )}
          </g>
        ))}
        {labs.map(({ x, y, target }, i) => (
          <g key={x} data-layer={i} className={i === step ? "lit" : ""}>
            <path
              d={target}
              stroke={step === i ? "#bbecff" : "#799bdb"}
              fill="none"
            />
            <circle
              cx={[202, 328, 173, 320][i]}
              cy={[101, 164, 231, 297][i]}
              r="3.4"
              stroke="#9fd4ff"
              fill="#3263f2"
            />
            <text
              x={x}
              y={y + 13}
              fontSize="13"
              fill={step === i ? "white" : "#b9c9e5"}
            >
              {stages[i][0]}
            </text>
          </g>
        ))}
      </svg>
      <figcaption>
        <button className="play" type="button" onClick={toggle}>
          {playing ? <Pause /> : step === 3 ? <RotateCcw /> : <Play />}
          {playing
            ? "Pause"
            : step === 3
              ? "Replay order"
              : step >= 0
                ? "Resume"
                : "Run sample order"}
        </button>
        {step < 0 ? (
          <span>AgentDine · 4 steps</span>
        ) : (
          <button
            className="advance"
            onClick={() => {
              setPlaying(false);
              setStep((step + 1) % 4);
            }}
          >
            Step {step + 1} / 4 <ArrowRight />
          </button>
        )}
      </figcaption>
      <div aria-live="polite" className="flow-caption">
        {step >= 0 && <span key={step}>{stages[step][1]}</span>}
      </div>
    </figure>
  );
}
