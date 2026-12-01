// Desenho do herói do aprendiz em SVG, no mesmo estilo dos monstros (Monstro.jsx).
// O aprendiz monta o personagem em CriarPersonagem.jsx: classe, tom de pele, cabelo e roupa.
// A classe muda o equipamento: guerreiro (elmo, escudo e espada), mago (chapéu e cajado)
// e arqueiro (capuz e arco).
import { useId } from "react";
import { L, tom, contorno, Membro, Balanca, Brilho, Bochechas } from "./Monstro.jsx";

export const PELES = ["#ffe0c7", "#f5c9a0", "#e0a878", "#c68650", "#8d5a34", "#5c3a21"];
export const CORES_CABELO = ["#2b1d14", "#6b4226", "#c58a3e", "#f0d06a", "#c2402e", "#e9e4f0", "#4a7cff", "#ff6fb0"];
export const CORES_ROUPA = ["#3f7fd9", "#d9483f", "#3aa860", "#8a5cff", "#e0a020", "#2bb5b5", "#e05fa8", "#5d6470"];
export const CABELOS = [
  { id: "curto", nome: "Curto" },
  { id: "longo", nome: "Longo" },
  { id: "cacheado", nome: "Cacheado" },
  { id: "coque", nome: "Coque" },
  { id: "trancas", nome: "Tranças" },
  { id: "raspado", nome: "Raspado" },
];

export const PERSONAGEM_PADRAO = { classe: "guerreiro", pele: PELES[1], cabelo: "curto", corCabelo: CORES_CABELO[1], roupa: CORES_ROUPA[0] };

// Cabelo que fica atrás da cabeça.
function CabeloAtras({ estilo, cor }) {
  const c = { fill: cor, ...contorno };
  if (estilo === "longo") return <path d="M35 44 C31 70 37 84 44 86 L76 86 C83 84 89 70 85 44 Z" {...c} />;
  if (estilo === "cacheado") {
    return (
      <g {...c}>
        {[[36, 40], [34, 56], [40, 70], [84, 40], [86, 56], [80, 70], [46, 26], [60, 21], [74, 26]].map(([x, y]) => (
          <circle key={x + "-" + y} cx={x} cy={y} r="10" />
        ))}
      </g>
    );
  }
  if (estilo === "coque") return <circle cx="60" cy="19" r="10" {...c} />;
  if (estilo === "trancas") {
    return (
      <>
        <Membro d="M38 52 C34 66 36 76 34 86" cor={cor} w={7} />
        <Membro d="M82 52 C86 66 84 76 86 86" cor={cor} w={7} />
        <circle cx="34" cy="89" r="3.5" fill="#ff6fb0" stroke={L} strokeWidth="2" />
        <circle cx="86" cy="89" r="3.5" fill="#ff6fb0" stroke={L} strokeWidth="2" />
      </>
    );
  }
  return null;
}

// Franja e topo do cabelo, por cima da cabeça.
function CabeloFrente({ estilo, cor }) {
  if (estilo === "raspado") return <path d="M38 40 C40 26 80 26 82 40 C74 32 46 32 38 40 Z" fill={cor} opacity=".55" />;
  const franja = estilo === "cacheado"
    ? "M36 46 C34 26 86 26 84 46 C80 38 76 40 72 36 C68 41 64 37 60 40 C56 37 52 41 48 36 C44 40 40 38 36 46 Z"
    : "M36 46 C35 24 85 24 84 46 C78 36 68 33 60 40 C53 33 42 36 36 46 Z";
  return <path d={franja} fill={cor} {...contorno} />;
}

function Rosto() {
  return (
    <>
      <g className="mo-olho">
        <ellipse cx="51" cy="50" rx="3.4" ry="4.4" fill={L} />
        <ellipse cx="69" cy="50" rx="3.4" ry="4.4" fill={L} />
        <circle cx="50" cy="48.6" r="1.3" fill="#fff" />
        <circle cx="68" cy="48.6" r="1.3" fill="#fff" />
      </g>
      <path d="M54 59 Q60 64 66 59" fill="none" stroke={L} strokeWidth="2.6" strokeLinecap="round" />
      <Bochechas x1={45} x2={75} y={57} />
    </>
  );
}

const EQUIPAMENTO = {
  guerreiro: {
    cabeca: (p) => (
      <>
        <path d="M33 46 C32 16 88 16 87 46 L82 46 C81 30 39 30 38 46 Z" fill={`url(#${p.id}-metal)`} {...contorno} />
        <path d="M58 18 L60 8 L62 18 Z" fill="#e9b949" {...contorno} strokeWidth="2" />
        <path d="M40 30 Q60 24 80 30" fill="none" stroke="#fff" strokeWidth="2" opacity=".5" strokeLinecap="round" />
      </>
    ),
    maoEsquerda: (p) => (
      <g>
        <path d="M18 80 L42 80 L42 94 C42 104 30 110 30 110 C30 110 18 104 18 94 Z" fill={p.roupaEscura} {...contorno} />
        <path d="M30 84 L30 104 M22 92 L38 92" stroke="#e9b949" strokeWidth="3" strokeLinecap="round" />
      </g>
    ),
    maoDireita: () => (
      <Balanca cx={86} cy={96} de={-4} ate={4} dur="1.6s">
        <path d="M88 96 L98 58" stroke={L} strokeWidth="8" strokeLinecap="round" />
        <path d="M88 96 L98 58" stroke="#dfe7f2" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M80 92 L96 97" stroke={L} strokeWidth="6" strokeLinecap="round" />
        <path d="M80 92 L96 97" stroke="#e9b949" strokeWidth="3" strokeLinecap="round" />
      </Balanca>
    ),
  },
  mago: {
    cabeca: (p) => (
      <>
        <path d="M28 42 C26 34 44 32 52 30 C56 18 58 8 66 2 C66 14 70 24 74 30 C84 32 96 36 92 42 C78 46 42 46 28 42 Z" fill={p.roupaEscura} {...contorno} />
        <path d="M38 38 Q60 42 82 38" fill="none" stroke="#e9b949" strokeWidth="4" strokeLinecap="round" />
        <path d="M62 16 l1.5 3 3.3 .5 -2.4 2.3 .6 3.3 -3 -1.6 -3 1.6 .6 -3.3 -2.4 -2.3 3.3 -.5 Z" fill="#ffe26b" />
      </>
    ),
    maoEsquerda: () => null,
    maoDireita: () => (
      <>
        <path d="M86 112 L92 60" stroke={L} strokeWidth="7" strokeLinecap="round" />
        <path d="M86 112 L92 60" stroke="#9a6a3a" strokeWidth="4" strokeLinecap="round" />
        <circle cx="92.5" cy="55" r="7" fill="#9fe8ff" {...contorno} strokeWidth="2.5">
          <animate attributeName="fill" values="#9fe8ff;#e3c7ff;#9fe8ff" dur="2s" repeatCount="indefinite" />
        </circle>
        <circle cx="90.5" cy="53" r="2" fill="#fff" />
      </>
    ),
  },
  arqueiro: {
    cabeca: (p) => (
      <path d="M31 52 C27 18 93 18 89 52 C87 40 80 30 60 30 C40 30 33 40 31 52 Z" fill={p.roupaEscura} {...contorno} />
    ),
    maoEsquerda: () => (
      <Balanca cx={30} cy={92} de={-3} ate={3} dur="1.8s">
        <path d="M34 64 Q12 92 34 120" fill="none" stroke={L} strokeWidth="7" strokeLinecap="round" />
        <path d="M34 64 Q12 92 34 120" fill="none" stroke="#9a6a3a" strokeWidth="4" strokeLinecap="round" />
        <path d="M34 64 L34 120" stroke="#f4ead5" strokeWidth="1.5" />
      </Balanca>
    ),
    maoDireita: () => null,
    costas: () => (
      <g>
        <rect x="74" y="58" width="10" height="26" rx="3" fill="#8a5a2b" {...contorno} strokeWidth="2.5" transform="rotate(20 79 71)" />
        <path d="M84 56 l4 -8 l2 9 Z M88 58 l6 -6 l-1 9 Z" fill="#e05f5f" stroke={L} strokeWidth="1.5" strokeLinejoin="round" />
      </g>
    ),
  },
};

// tamanho em "em": acompanha o font-size do lugar onde o herói aparece.
export default function Heroi({ personagem = PERSONAGEM_PADRAO, tamanho = "1.45em", nome = "Seu personagem", className = "" }) {
  const id = "he" + useId().replace(/[^a-zA-Z0-9]/g, "");
  const p0 = { ...PERSONAGEM_PADRAO, ...personagem };
  const eq = EQUIPAMENTO[p0.classe] || EQUIPAMENTO.guerreiro;
  const p = { id, roupa: p0.roupa, roupaEscura: tom(p0.roupa, -0.3) };
  const pele = p0.pele;
  return (
    <svg className={"monstro-svg heroi-svg " + className} viewBox="0 0 120 120" width={tamanho} height={tamanho} role="img" aria-label={nome}>
      <defs>
        <radialGradient id={id + "-roupa"} cx="38%" cy="30%" r="80%">
          <stop offset="0" stopColor={tom(p0.roupa, 0.35)} />
          <stop offset=".55" stopColor={p0.roupa} />
          <stop offset="1" stopColor={tom(p0.roupa, -0.35)} />
        </radialGradient>
        <radialGradient id={id + "-pele"} cx="40%" cy="32%" r="75%">
          <stop offset="0" stopColor={tom(pele, 0.25)} />
          <stop offset="1" stopColor={tom(pele, -0.12)} />
        </radialGradient>
        <linearGradient id={id + "-metal"} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#eef3fa" />
          <stop offset="1" stopColor="#8d99ad" />
        </linearGradient>
      </defs>

      {eq.costas && eq.costas(p)}
      {p0.classe === "arqueiro" && <path d="M40 72 C30 92 32 108 38 112 L82 112 C88 108 90 92 80 72 Z" fill={p.roupaEscura} {...contorno} />}
      <CabeloAtras estilo={p0.cabelo} cor={p0.corCabelo} />

      {/* Pernas e botas */}
      <rect x="47" y="98" width="10" height="12" rx="3" fill="#4a3a5c" {...contorno} strokeWidth="2.5" />
      <rect x="63" y="98" width="10" height="12" rx="3" fill="#4a3a5c" {...contorno} strokeWidth="2.5" />
      <ellipse cx="51" cy="111" rx="8" ry="4" fill="#5a3a22" {...contorno} strokeWidth="2.5" />
      <ellipse cx="69" cy="111" rx="8" ry="4" fill="#5a3a22" {...contorno} strokeWidth="2.5" />

      {/* Braços */}
      <Membro d="M45 76 L36 92" cor={p0.roupa} w={8} />
      <Membro d="M75 76 L84 92" cor={p0.roupa} w={8} />
      <circle cx="35" cy="94" r="5" fill={pele} {...contorno} strokeWidth="2.5" />
      <circle cx="85" cy="94" r="5" fill={pele} {...contorno} strokeWidth="2.5" />

      {/* Corpo */}
      <path d="M41 102 C40 82 47 70 60 70 C73 70 80 82 79 102 Z" fill={`url(#${id}-roupa)`} {...contorno} />
      <rect x="42" y="90" width="36" height="6" fill={p.roupaEscura} stroke={L} strokeWidth="2" />
      <rect x="56.5" y="89" width="7" height="8" rx="1.5" fill="#e9b949" stroke={L} strokeWidth="2" />
      {p0.classe === "mago" && <path d="M60 72 L60 89" stroke="#e9b949" strokeWidth="3" strokeLinecap="round" />}

      {/* Cabeça */}
      <circle cx="60" cy="48" r="24" fill={`url(#${id}-pele)`} {...contorno} />
      <ellipse cx="36" cy="50" rx="4" ry="5.5" fill={pele} {...contorno} strokeWidth="2.5" />
      <ellipse cx="84" cy="50" rx="4" ry="5.5" fill={pele} {...contorno} strokeWidth="2.5" />
      <Rosto />
      <CabeloFrente estilo={p0.cabelo} cor={p0.corCabelo} />
      <Brilho x={46} y={36} rx={5} ry={3} />
      {eq.cabeca(p)}

      {eq.maoEsquerda(p)}
      {eq.maoDireita(p)}
    </svg>
  );
}
