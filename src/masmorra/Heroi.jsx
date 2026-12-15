// Desenho do herói em SVG, no mesmo estilo dos monstros (Monstro.jsx).
// O aprendiz (e o Mestre) monta o personagem em CriarPersonagem.jsx.
// A classe muda o equipamento: guerreiro (elmo, escudo e espada), mago (chapéu e cajado),
// arqueiro (capuz e arco) e sábio, o visual do Mestre (túnica, chapéu estrelado, cajado e livro).
// normalizarPersonagem() aceita só valores conhecidos: o personagem do Mestre vem do banco
// e é mostrado no celular dos aprendizes, então nada fora das listas é desenhado.
import { useId } from "react";
import { L, tom, contorno, Membro, Balanca, Brilho, Bochechas } from "./Monstro.jsx";

// ---------- Opções ----------
export const PELES = [
  "#ffe7d1", "#ffd9b8", "#f5c9a0", "#e9b48a", "#d39a6a", "#b47a4b", "#8d5a34", "#5c3a21",
  "#a8e6a1", "#9fd0ff", "#c9b2ff", "#b9bcc8", "#ffb3c7", "#ffd27a", // fantasia: verde, azul, lilás, pedra, rosa e dourado
];
export const CORES_CABELO = [
  "#1f140d", "#3b2416", "#6b4226", "#a0683a", "#c58a3e", "#f0d06a",
  "#c2402e", "#e9e4f0", "#9aa0aa", "#4a7cff", "#ff6fb0", "#3fbf7f",
  "#8a5cff", "#2bb5b5", "#ff8a3d", "#1f2a44",
];
export const CORES_OLHOS = ["#3b2a1a", "#6b4226", "#2f6fd1", "#2e9a5c", "#8a5cff", "#b07d12", "#7a8696", "#c0392b", "#2bb5b5", "#e05fa8"];
export const CORES_ROUPA = [
  "#3f7fd9", "#d9483f", "#3aa860", "#8a5cff", "#e0a020", "#2bb5b5",
  "#e05fa8", "#5d6470", "#1f2a44", "#f2f0e6", "#7a3b1f", "#ff8a3d",
  "#9fd0ff", "#a8e6a1", "#c9b2ff", "#ffd27a", "#8b1e3f", "#0f6b5c",
];
export const CORES_CALCA = ["#4a3a5c", "#1f2a44", "#5c3a21", "#3d4a3a", "#5d6470", "#2b2340", "#7a3b1f", "#f2f0e6"];
export const CORES_DETALHE = ["#e9b949", "#cfd6e0", "#b5653a", "#2b2340", "#ff6fb0", "#7be0a0", "#d9483f", "#3f7fd9", "#8a5cff", "#f2f0e6"];

export const CABELOS = [
  { id: "curto", nome: "Curto" }, { id: "longo", nome: "Longo" }, { id: "cacheado", nome: "Cacheado" },
  { id: "afro", nome: "Black power" }, { id: "coque", nome: "Coque" }, { id: "rabo", nome: "Rabo de cavalo" },
  { id: "trancas", nome: "Tranças" }, { id: "chanel", nome: "Chanel" }, { id: "lateral", nome: "Franja de lado" },
  { id: "espetado", nome: "Espetado" }, { id: "moicano", nome: "Moicano" }, { id: "raspado", nome: "Raspado" },
  { id: "ondulado", nome: "Ondulado" }, { id: "chiquinhas", nome: "Maria-chiquinha" }, { id: "careca", nome: "Careca" },
];
export const OLHOS = [
  { id: "redondos", nome: "Redondos" }, { id: "grandes", nome: "Brilhantes" }, { id: "felizes", nome: "Felizes" },
  { id: "cilios", nome: "Com cílios" }, { id: "determinados", nome: "Determinados" }, { id: "piscando", nome: "Piscando" },
];
export const BOCAS = [
  { id: "sorriso", nome: "Sorriso" }, { id: "sorrisao", nome: "Sorrisão" }, { id: "timido", nome: "Tímido" },
  { id: "lingua", nome: "Língua de fora" }, { id: "surpreso", nome: "Surpreso" }, { id: "serio", nome: "Sério" },
];
export const BARBAS = [
  { id: "nenhuma", nome: "Sem barba" }, { id: "bigode", nome: "Bigode" }, { id: "cavanhaque", nome: "Cavanhaque" },
  { id: "curta", nome: "Barba curta" }, { id: "longa", nome: "Barba longa" },
];
export const OCULOS = [
  { id: "nenhum", nome: "Sem óculos" }, { id: "redondos", nome: "Redondos" }, { id: "quadrados", nome: "Quadrados" },
  { id: "tapa", nome: "Tapa-olho" }, { id: "escuros", nome: "Escuros" }, { id: "coracao", nome: "Coração" },
];
export const ESTAMPAS = [
  { id: "lisa", nome: "Lisa" }, { id: "listras", nome: "Listrada" }, { id: "bolinhas", nome: "Bolinhas" },
  { id: "estrelas", nome: "Estrelas" }, { id: "coracao", nome: "Coração" }, { id: "colete", nome: "Colete" },
];
export const MARCAS = [
  { id: "nenhuma", nome: "Nenhuma" }, { id: "estrela", nome: "Estrelinha" }, { id: "pintura", nome: "Pintura de guerra" },
  { id: "curativo", nome: "Curativo" }, { id: "pinta", nome: "Pinta" },
];
// Armas: cada classe tem as suas. A cor vazia ("") usa a cor original de cada arma.
export const ARMAS = {
  guerreiro: [{ id: "espada", nome: "Espada" }, { id: "machado", nome: "Machado" }, { id: "martelo", nome: "Martelo" }],
  mago: [{ id: "cristal", nome: "Cajado de cristal" }, { id: "varinha", nome: "Varinha" }, { id: "lua", nome: "Cajado da lua" }],
  arqueiro: [{ id: "arco", nome: "Arco de madeira" }, { id: "arco-magico", nome: "Arco mágico" }],
  curandeiro: [{ id: "cajado-coracao", nome: "Cajado de coração" }, { id: "cajado-estrela", nome: "Cajado de estrela" }],
  sabio: [{ id: "gema", nome: "Cajado de gema" }, { id: "estrela", nome: "Cajado de estrela" }],
};
export const CORES_ARMA = ["#dfe7f2", "#ffd23f", "#9fe8ff", "#c49bff", "#ff8fb0", "#7be0a0", "#ff6b4a", "#2b2340"];

export const ACESSORIOS = [
  { id: "nenhum", nome: "Nenhum" }, { id: "coroa", nome: "Coroa" }, { id: "laco", nome: "Laço" },
  { id: "flor", nome: "Flor" }, { id: "faixa", nome: "Faixa na testa" }, { id: "fones", nome: "Fones" },
  { id: "chifres", nome: "Chifrinhos" }, { id: "aureola", nome: "Auréola" },
];
export const ORELHAS = [{ id: "humana", nome: "Humanas" }, { id: "elfica", nome: "De elfo" }];
export const PETS = [
  { id: "nenhum", nome: "Nenhum" }, { id: "gato", nome: "Gato" }, { id: "cachorro", nome: "Cachorro" },
  { id: "raposa", nome: "Raposa" }, { id: "coruja", nome: "Coruja" }, { id: "dragao", nome: "Dragãozinho" },
  { id: "slime", nome: "Geleca" }, { id: "coelho", nome: "Coelho" }, { id: "sapo", nome: "Sapo" },
  { id: "pinguim", nome: "Pinguim" }, { id: "fada", nome: "Fadinha" },
];
// Visuais de classe: os três do jogo e o Sábio, que é o visual do Mestre.
export const VISUAIS = ["guerreiro", "mago", "arqueiro", "curandeiro", "sabio"];

export const PERSONAGEM_PADRAO = {
  classe: "guerreiro", pele: PELES[2], olhos: "redondos", corOlhos: CORES_OLHOS[0], boca: "sorriso",
  cabelo: "curto", corCabelo: CORES_CABELO[2], roupa: CORES_ROUPA[0], detalhe: CORES_DETALHE[0],
  chapeu: true, sardas: false, bochechas: true, orelhas: "humana", barba: "nenhuma", oculos: "nenhum", pet: "nenhum", acessorio: "nenhum", capa: false, estampa: "lisa", corCalca: CORES_CALCA[0], marca: "nenhuma", arma: "", corArma: "",
};

const ids = (lista) => lista.map((x) => x.id);
const COR = /^#[0-9a-f]{6}$/i;
// Fica só com valores conhecidos; o resto volta para o padrão.
export function normalizarPersonagem(entrada) {
  const e = entrada && typeof entrada === "object" ? entrada : {};
  const P = PERSONAGEM_PADRAO;
  const de = (campo, opcoes) => (opcoes.includes(e[campo]) ? e[campo] : P[campo]);
  const cor = (campo) => (typeof e[campo] === "string" && COR.test(e[campo]) ? e[campo] : P[campo]);
  const sim = (campo) => (typeof e[campo] === "boolean" ? e[campo] : P[campo]);
  return {
    classe: de("classe", VISUAIS), pele: cor("pele"), olhos: de("olhos", ids(OLHOS)), corOlhos: cor("corOlhos"),
    boca: de("boca", ids(BOCAS)), cabelo: de("cabelo", ids(CABELOS)), corCabelo: cor("corCabelo"), roupa: cor("roupa"),
    detalhe: cor("detalhe"), chapeu: sim("chapeu"), sardas: sim("sardas"), bochechas: sim("bochechas"),
    orelhas: de("orelhas", ids(ORELHAS)), barba: de("barba", ids(BARBAS)), oculos: de("oculos", ids(OCULOS)), pet: de("pet", ids(PETS)),
    acessorio: de("acessorio", ids(ACESSORIOS)), capa: sim("capa"),
    estampa: de("estampa", ids(ESTAMPAS)), corCalca: cor("corCalca"), marca: de("marca", ids(MARCAS)),
    arma: de("arma", Object.values(ARMAS).flat().map((a) => a.id)), corArma: cor("corArma"),
  };
}

// ---------- Cabelo ----------
function CabeloAtras({ estilo, cor }) {
  const c = { fill: cor, ...contorno };
  switch (estilo) {
    case "longo": return <path d="M35 44 C31 70 37 84 44 86 L76 86 C83 84 89 70 85 44 Z" {...c} />;
    case "chanel": return <path d="M33 46 C31 60 34 70 40 72 L80 72 C86 70 89 60 87 46 Z" {...c} />;
    case "afro": return <circle cx="60" cy="40" r="33" {...c} />;
    case "ondulado": return <path d="M35 44 C30 58 37 68 32 80 C38 86 44 82 48 88 L72 88 C76 82 82 86 88 80 C83 68 90 58 85 44 Z" {...c} />;
    case "chiquinhas":
      return (
        <>
          <circle cx="31" cy="36" r="10" {...c} /><circle cx="89" cy="36" r="10" {...c} />
          <circle cx="38" cy="38" r="3.5" fill="#ff6fb0" stroke={L} strokeWidth="2" />
          <circle cx="82" cy="38" r="3.5" fill="#ff6fb0" stroke={L} strokeWidth="2" />
        </>
      );
    case "coque": return <circle cx="60" cy="19" r="10" {...c} />;
    case "rabo":
      return (
        <>
          <Membro d="M80 34 C98 38 99 60 90 74" cor={cor} w={10} />
          <circle cx="82" cy="35" r="4" fill="#ff6fb0" stroke={L} strokeWidth="2" />
        </>
      );
    case "cacheado":
      return (
        <g {...c}>
          {[[36, 40], [34, 56], [40, 70], [84, 40], [86, 56], [80, 70], [46, 26], [60, 21], [74, 26]].map(([x, y]) => (
            <circle key={x + "-" + y} cx={x} cy={y} r="10" />
          ))}
        </g>
      );
    case "trancas":
      return (
        <>
          <Membro d="M38 52 C34 66 36 76 34 86" cor={cor} w={7} />
          <Membro d="M82 52 C86 66 84 76 86 86" cor={cor} w={7} />
          <circle cx="34" cy="89" r="3.5" fill="#ff6fb0" stroke={L} strokeWidth="2" />
          <circle cx="86" cy="89" r="3.5" fill="#ff6fb0" stroke={L} strokeWidth="2" />
        </>
      );
    default: return null;
  }
}

const FRANJAS = {
  padrao: "M36 46 C34 14 86 14 84 46 C78 36 68 33 60 40 C53 33 42 36 36 46 Z",
  cacheado: "M36 46 C33 13 87 13 84 46 C80 38 76 40 72 36 C68 41 64 37 60 40 C56 37 52 41 48 36 C44 40 40 38 36 46 Z",
  espetado: "M36 46 L33 30 L42 35 L43 21 L52 31 L58 16 L64 31 L73 21 L75 35 L86 30 L84 46 C76 36 66 34 60 38 C54 34 42 36 36 46 Z",
  lateral: "M36 46 C34 14 86 14 84 46 C83 40 79 35 73 33 C63 38 47 44 36 46 Z",
  chanel: "M36 45 C34 14 86 14 84 45 C84 41 80 38 74 38 L46 38 C40 38 36 41 36 45 Z",
};
function CabeloFrente({ estilo, cor }) {
  if (estilo === "careca") return null;
  const raspado = "M37 43 C35 17 85 17 83 43 C74 33 46 33 37 43 Z";
  if (estilo === "raspado") return <path d={raspado} fill={cor} opacity=".55" />;
  if (estilo === "moicano") {
    return (
      <>
        <path d={raspado} fill={cor} opacity=".45" />
        <path d="M52 30 L54 12 L58 22 L60 6 L62 22 L66 12 L68 30 C64 27 56 27 52 30 Z" fill={cor} {...contorno} />
      </>
    );
  }
  const d = estilo === "cacheado" || estilo === "afro" ? FRANJAS.cacheado : FRANJAS[estilo] || FRANJAS.padrao;
  // Espetado: uma touca de cabelo por baixo das pontas, para o topo da cabeça não aparecer entre elas.
  if (estilo === "espetado") return <><path d={FRANJAS.padrao} fill={cor} {...contorno} /><path d={d} fill={cor} {...contorno} /></>;
  return <path d={d} fill={cor} {...contorno} />;
}

// ---------- Rosto ----------
function Olhos({ estilo, cor, corCabelo }) {
  if (estilo === "felizes") {
    return <path d="M46.5 51 Q51 45.5 55.5 51 M64.5 51 Q69 45.5 73.5 51" fill="none" stroke={L} strokeWidth="2.8" strokeLinecap="round" />;
  }
  if (estilo === "piscando") {
    return (
      <>
        <g className="mo-olho">
          <ellipse cx="51" cy="50" rx="3.4" ry="4.4" fill={tom(cor, -0.35)} />
          <circle cx="50" cy="48.6" r="1.3" fill="#fff" />
        </g>
        <path d="M64.5 50.5 Q69 54 73.5 50.5" fill="none" stroke={L} strokeWidth="2.8" strokeLinecap="round" />
      </>
    );
  }
  if (estilo === "grandes") {
    return (
      <g className="mo-olho">
        {[51, 69].map((x) => (
          <g key={x}>
            <ellipse cx={x} cy="50" rx="5.2" ry="6.2" fill="#fff" stroke={L} strokeWidth="1.8" />
            <circle cx={x} cy="51" r="3.6" fill={cor} />
            <circle cx={x} cy="51" r="1.7" fill={L} />
            <circle cx={x - 1.4} cy="49" r="1.3" fill="#fff" />
          </g>
        ))}
      </g>
    );
  }
  return (
    <>
      <g className="mo-olho">
        <ellipse cx="51" cy="50" rx="3.4" ry="4.4" fill={tom(cor, -0.35)} />
        <ellipse cx="69" cy="50" rx="3.4" ry="4.4" fill={tom(cor, -0.35)} />
        <circle cx="50" cy="48.6" r="1.3" fill="#fff" />
        <circle cx="68" cy="48.6" r="1.3" fill="#fff" />
      </g>
      {estilo === "cilios" && (
        <path d="M47 46.5 l-2.5 -2 M48.5 45.5 l-1.5 -2.6 M73 46.5 l2.5 -2 M71.5 45.5 l1.5 -2.6" stroke={L} strokeWidth="1.6" strokeLinecap="round" />
      )}
      {estilo === "determinados" && (
        <path d="M45.5 43 L55.5 45.5 M74.5 43 L64.5 45.5" stroke={tom(corCabelo, -0.3)} strokeWidth="2.8" strokeLinecap="round" />
      )}
    </>
  );
}

function Boca({ estilo }) {
  switch (estilo) {
    case "sorrisao":
      return (
        <>
          <path d="M53 58 Q60 68 67 58 Z" fill="#5a1d3a" stroke={L} strokeWidth="2" strokeLinejoin="round" />
          <path d="M54.6 58.6 L65.4 58.6 L64.4 60.6 L55.6 60.6 Z" fill="#fff" />
        </>
      );
    case "timido": return <path d="M57 60.5 Q60 62.5 63 60.5" fill="none" stroke={L} strokeWidth="2.4" strokeLinecap="round" />;
    case "serio": return <path d="M55.5 60.5 L64.5 60.5" fill="none" stroke={L} strokeWidth="2.6" strokeLinecap="round" />;
    case "surpreso": return <ellipse cx="60" cy="60.5" rx="2.6" ry="3.2" fill="#5a1d3a" stroke={L} strokeWidth="2" />;
    case "lingua":
      return (
        <>
          <path d="M57.5 61.5 q2.5 5 5 0 Z" fill="#ff6b8a" stroke={L} strokeWidth="1.5" />
          <path d="M54 59 Q60 64 66 59" fill="none" stroke={L} strokeWidth="2.6" strokeLinecap="round" />
        </>
      );
    default: return <path d="M54 59 Q60 64 66 59" fill="none" stroke={L} strokeWidth="2.6" strokeLinecap="round" />;
  }
}

// A barba é desenhada em duas partes: o "corpo" fica atrás da boca e o bigode, na frente.
function Barba({ estilo, cor, parte }) {
  const c = { fill: cor, ...contorno, strokeWidth: 2.2 };
  if (parte === "bigode") {
    if (estilo === "nenhuma") return null;
    return <path d="M50 58.5 Q55 54.5 60 57.5 Q65 54.5 70 58.5 Q65 60.5 60 59 Q55 60.5 50 58.5 Z" {...c} />;
  }
  switch (estilo) {
    case "cavanhaque": return <path d="M55.5 64 Q60 73 64.5 64 Q60 66.5 55.5 64 Z" {...c} />;
    case "curta": return <path d="M37 50 C37 66 46 74 60 74 C74 74 83 66 83 50 C80 58 74 63 68 64 C64 68 56 68 52 64 C46 63 40 58 37 50 Z" {...c} />;
    case "longa": return <path d="M37 50 C36 72 48 96 60 100 C72 96 84 72 83 50 C80 58 74 63 68 64 C64 68 56 68 52 64 C46 63 40 58 37 50 Z" {...c} />;
    default: return null;
  }
}

function Oculos({ estilo }) {
  if (estilo === "redondos") {
    return (
      <g fill="rgba(255,255,255,.22)" stroke={L} strokeWidth="2.2">
        <circle cx="51" cy="50" r="6.3" /><circle cx="69" cy="50" r="6.3" />
        <path d="M57.3 50 Q60 48 62.7 50" fill="none" />
      </g>
    );
  }
  if (estilo === "quadrados") {
    return (
      <g fill="rgba(255,255,255,.22)" stroke={L} strokeWidth="2.2">
        <rect x="44" y="45" width="14" height="10" rx="2.5" /><rect x="62" y="45" width="14" height="10" rx="2.5" />
        <path d="M58 49.5 L62 49.5" fill="none" />
      </g>
    );
  }
  if (estilo === "escuros") {
    return (
      <g stroke={L} strokeWidth="2.2">
        <rect x="43.5" y="45" width="15" height="10" rx="4" fill="#1f1a33" /><rect x="61.5" y="45" width="15" height="10" rx="4" fill="#1f1a33" />
        <path d="M58.5 49 L61.5 49 M43.5 47 L37 45 M76.5 47 L83 45" fill="none" />
        <path d="M46 48 l4 0 M64 48 l4 0" stroke="#fff" strokeWidth="1.4" strokeLinecap="round" opacity=".7" />
      </g>
    );
  }
  if (estilo === "coracao") {
    const coracao = (x, y) => `M${x} ${y + 6} C${x - 9} ${y} ${x - 5} ${y - 7} ${x} ${y - 3} C${x + 5} ${y - 7} ${x + 9} ${y} ${x} ${y + 6} Z`;
    return (
      <g fill="rgba(255,111,176,.55)" stroke={L} strokeWidth="2">
        <path d={coracao(51, 50)} /><path d={coracao(69, 50)} />
        <path d="M57 48.5 Q60 47 63 48.5" fill="none" />
      </g>
    );
  }
  if (estilo === "tapa") {
    return (
      <>
        <path d="M37 43 L63 47 M75 48 L84 49.5" stroke={L} strokeWidth="2" strokeLinecap="round" />
        <ellipse cx="69" cy="50" rx="6" ry="5.5" fill={L} />
      </>
    );
  }
  return null;
}

// ---------- Marca no rosto ----------
function Marca({ estilo, pele }) {
  switch (estilo) {
    case "estrela": return <path d="M76 55 l1.3 2.6 2.9 .4 -2.1 2 .5 2.9 -2.6 -1.4 -2.6 1.4 .5 -2.9 -2.1 -2 2.9 -.4 Z" fill="#ffd23f" stroke={L} strokeWidth=".8" />;
    case "pintura": return <path d="M42 53 L49 54 M42 57 L49 57.5 M78 53 L71 54 M78 57 L71 57.5" stroke="#d9483f" strokeWidth="2.2" strokeLinecap="round" />;
    case "curativo":
      return (
        <g transform="rotate(-25 74 44)">
          <rect x="68" y="41.5" width="12" height="5" rx="2" fill="#f6d3a8" stroke={L} strokeWidth="1.2" />
          <path d="M72.5 42.5 v3 M75.5 42.5 v3" stroke={tom(pele, -0.3)} strokeWidth=".8" />
        </g>
      );
    case "pinta": return <circle cx="71" cy="60" r="1.2" fill={tom(pele, -0.5)} />;
    default: return null;
  }
}

// ---------- Estampa da roupa (recortada no formato do corpo) ----------
function Estampa({ estilo, corpo, id, detalhe, roupa }) {
  if (estilo === "lisa") return null;
  const claro = tom(roupa, 0.4);
  let conteudo = null;
  if (estilo === "listras") conteudo = [74, 80, 86, 100, 106].map((y) => <rect key={y} x="30" y={y} width="60" height="3" fill={claro} opacity=".8" />);
  if (estilo === "bolinhas") conteudo = [[50, 78], [66, 76], [58, 84], [46, 100], [72, 100], [62, 104]].map(([x, y]) => <circle key={x + "-" + y} cx={x} cy={y} r="2.2" fill={claro} />);
  if (estilo === "estrelas") conteudo = [[50, 80], [69, 78], [47, 101], [72, 103]].map(([x, y]) => <path key={x} d={`M${x} ${y - 3} l1 2 2.2 .3 -1.6 1.5 .4 2.2 -2 -1.1 -2 1.1 .4 -2.2 -1.6 -1.5 2.2 -.3 Z`} fill="#ffe26b" />);
  if (estilo === "coracao") conteudo = <path d="M60 87 C52 82 54 75 60 79 C66 75 68 82 60 87 Z" fill={detalhe} stroke={L} strokeWidth="1.5" />;
  if (estilo === "colete") conteudo = <path d="M40 72 L54 72 L60 90 L66 72 L80 72 L82 112 L38 112 Z" fill={detalhe} opacity=".9" />;
  return (
    <g>
      <clipPath id={id + "-corpo"}><path d={corpo} /></clipPath>
      <g clipPath={`url(#${id}-corpo)`}>{conteudo}</g>
      <path d={corpo} fill="none" {...contorno} />
    </g>
  );
}

// ---------- Acessórios na cabeça (aparecem quando o chapéu/elmo está desligado) ----------
function Acessorio({ estilo, detalhe }) {
  switch (estilo) {
    case "coroa":
      return (
        <>
          <path d="M46 30 L44 16 L52 23 L60 12 L68 23 L76 16 L74 30 Z" fill="#ffd23f" {...contorno} strokeWidth="2.4" />
          <circle cx="60" cy="25" r="2.4" fill="#e05f5f" stroke={L} strokeWidth="1.2" />
          <circle cx="51" cy="26.5" r="1.6" fill="#4a7cff" /><circle cx="69" cy="26.5" r="1.6" fill="#3aa860" />
        </>
      );
    case "laco":
      return (
        <g fill={detalhe} stroke={L} strokeWidth="2" strokeLinejoin="round">
          <path d="M74 28 L64 21 L65 35 Z" /><path d="M74 28 L84 21 L83 35 Z" />
          <circle cx="74" cy="28" r="3.2" />
        </g>
      );
    case "flor":
      return (
        <g stroke={L} strokeWidth="1.5">
          {[[0, -5], [4.8, -1.5], [3, 4], [-3, 4], [-4.8, -1.5]].map(([dx, dy]) => (
            <circle key={dx + "-" + dy} cx={41 + dx} cy={33 + dy} r="3.6" fill="#ff8fc0" />
          ))}
          <circle cx="41" cy="33" r="2.6" fill="#ffd23f" />
        </g>
      );
    case "fones":
      return (
        <g stroke={L} strokeWidth="2.2">
          <path d="M34 48 C30 14 90 14 86 48" fill="none" stroke={L} strokeWidth="6" strokeLinecap="round" />
          <path d="M34 48 C30 14 90 14 86 48" fill="none" stroke={detalhe} strokeWidth="3" strokeLinecap="round" />
          <rect x="29" y="42" width="9" height="14" rx="4" fill={detalhe} />
          <rect x="82" y="42" width="9" height="14" rx="4" fill={detalhe} />
        </g>
      );
    case "chifres":
      return (
        <g fill="#f6e7c8" stroke={L} strokeWidth="2" strokeLinejoin="round">
          <path d="M44 31 C40 24 40 18 43 13 C46 19 50 23 51 28 Z" /><path d="M76 31 C80 24 80 18 77 13 C74 19 70 23 69 28 Z" />
        </g>
      );
    case "aureola":
      return <ellipse cx="60" cy="14" rx="15" ry="4.5" fill="none" stroke="#ffd23f" strokeWidth="3.5" />;
    case "faixa":
      return (
        <g fill={detalhe} stroke={L} strokeWidth="2" strokeLinejoin="round">
          <path d="M84 40 L94 36 L92 44 Z M84 41 L93 47 L88 49 Z" />
          <path d="M36.5 39 Q60 29 83.5 39 L84 44 Q60 34 36 44 Z" />
        </g>
      );
    default: return null;
  }
}

function Orelhas({ estilo, pele }) {
  if (estilo === "elfica") {
    return (
      <>
        <path d="M38 45 L22 34 L34 57 Z" fill={pele} {...contorno} strokeWidth="2.5" />
        <path d="M82 45 L98 34 L86 57 Z" fill={pele} {...contorno} strokeWidth="2.5" />
      </>
    );
  }
  return (
    <>
      <ellipse cx="36" cy="50" rx="4" ry="5.5" fill={pele} {...contorno} strokeWidth="2.5" />
      <ellipse cx="84" cy="50" rx="4" ry="5.5" fill={pele} {...contorno} strokeWidth="2.5" />
    </>
  );
}

// ---------- Companheiros (no canto de baixo, à direita) ----------
const PETS_DESENHO = {
  gato: (
    <>
      <path d="M21 19 C28 15 27 6 24 5" fill="none" stroke={L} strokeWidth="5" strokeLinecap="round" />
      <path d="M21 19 C28 15 27 6 24 5" fill="none" stroke="#f2a65a" strokeWidth="2.6" strokeLinecap="round" />
      <ellipse cx="14" cy="19" rx="9" ry="6" fill="#f2a65a" {...contorno} strokeWidth="2" />
      <path d="M3 9 L4 1 L9 6 Z M9 6 L13 1 L14 9 Z" fill="#f2a65a" {...contorno} strokeWidth="2" />
      <circle cx="8.5" cy="11" r="6.5" fill="#f2a65a" {...contorno} strokeWidth="2" />
      <circle cx="6.3" cy="10.5" r="1.1" fill={L} /><circle cx="10.7" cy="10.5" r="1.1" fill={L} />
      <path d="M7.5 13.3 Q8.5 14.3 9.5 13.3" fill="none" stroke={L} strokeWidth="1" strokeLinecap="round" />
    </>
  ),
  cachorro: (
    <>
      <path d="M22 17 l5 -5" stroke={L} strokeWidth="4.5" strokeLinecap="round" />
      <path d="M22 17 l5 -5" stroke="#c68650" strokeWidth="2.4" strokeLinecap="round" />
      <ellipse cx="15" cy="20" rx="9" ry="5.5" fill="#c68650" {...contorno} strokeWidth="2" />
      <circle cx="9" cy="11" r="7" fill="#c68650" {...contorno} strokeWidth="2" />
      <ellipse cx="3.5" cy="11" rx="2.5" ry="5" fill="#7a4b2a" {...contorno} strokeWidth="1.6" />
      <ellipse cx="14.5" cy="11" rx="2.5" ry="5" fill="#7a4b2a" {...contorno} strokeWidth="1.6" />
      <ellipse cx="9" cy="14" rx="3.6" ry="2.6" fill="#f1d3b0" />
      <circle cx="9" cy="12.8" r="1.2" fill={L} />
      <circle cx="6.6" cy="9.5" r="1" fill={L} /><circle cx="11.4" cy="9.5" r="1" fill={L} />
    </>
  ),
  raposa: (
    <>
      <path d="M20 20 C30 18 30 8 25 6 C24 12 21 14 18 15 Z" fill="#ff8a3d" {...contorno} strokeWidth="2" />
      <path d="M25 6 C27 8 27 11 26 12 C24 11 24 8 25 6 Z" fill="#fff" />
      <ellipse cx="13" cy="19" rx="8" ry="5.5" fill="#ff8a3d" {...contorno} strokeWidth="2" />
      <path d="M2 9 L3 0 L8 5 Z M10 5 L15 0 L16 9 Z" fill="#ff8a3d" {...contorno} strokeWidth="2" />
      <path d="M2.5 9 C3 15 7 17 9 17 C11 17 15 15 15.5 9 C12 6 6 6 2.5 9 Z" fill="#ff8a3d" {...contorno} strokeWidth="2" />
      <path d="M5 13 C6 16 8 16.5 9 16.5 C10 16.5 12 16 13 13 C11 14 7 14 5 13 Z" fill="#fff" />
      <circle cx="6.5" cy="10.5" r="1" fill={L} /><circle cx="11.5" cy="10.5" r="1" fill={L} /><circle cx="9" cy="14.6" r="1" fill={L} />
    </>
  ),
  coruja: (
    <>
      <path d="M6 6 L7 0 L11 4 Z M15 4 L19 0 L20 6 Z" fill="#8a5a2b" {...contorno} strokeWidth="1.8" />
      <ellipse cx="13" cy="14" rx="9" ry="10.5" fill="#b5874f" {...contorno} strokeWidth="2" />
      <ellipse cx="13" cy="18" rx="5.5" ry="5" fill="#f1d3b0" />
      <circle cx="9.3" cy="10" r="3.4" fill="#fff" stroke={L} strokeWidth="1.4" /><circle cx="16.7" cy="10" r="3.4" fill="#fff" stroke={L} strokeWidth="1.4" />
      <circle cx="9.3" cy="10.4" r="1.6" fill={L} /><circle cx="16.7" cy="10.4" r="1.6" fill={L} />
      <path d="M11.8 13 L14.2 13 L13 15.5 Z" fill="#ffb347" stroke={L} strokeWidth="1" strokeLinejoin="round" />
    </>
  ),
  dragao: (
    <>
      <path d="M17 13 L25 4 L24 13 Z" fill="#3fa86a" {...contorno} strokeWidth="1.8" />
      <path d="M21 21 C28 22 28 16 25 15" fill="none" stroke={L} strokeWidth="4.5" strokeLinecap="round" />
      <path d="M21 21 C28 22 28 16 25 15" fill="none" stroke="#7be0a0" strokeWidth="2.4" strokeLinecap="round" />
      <ellipse cx="14" cy="19" rx="8" ry="6" fill="#7be0a0" {...contorno} strokeWidth="2" />
      <ellipse cx="14" cy="21" rx="4.5" ry="3" fill="#ffe7b0" />
      <path d="M5 5 L6 0 L9 4 Z" fill="#f6e7c8" stroke={L} strokeWidth="1.4" strokeLinejoin="round" />
      <circle cx="8" cy="10" r="6" fill="#7be0a0" {...contorno} strokeWidth="2" />
      <circle cx="6.2" cy="9.4" r="1.4" fill="#fff" stroke={L} strokeWidth=".8" /><circle cx="6.4" cy="9.6" r=".7" fill={L} />
      <circle cx="10.4" cy="9.4" r="1.4" fill="#fff" stroke={L} strokeWidth=".8" /><circle cx="10.6" cy="9.6" r=".7" fill={L} />
      <path d="M6 13 Q8 14.4 10 13" fill="none" stroke={L} strokeWidth="1" strokeLinecap="round" />
    </>
  ),
  slime: (
    <>
      <path d="M2 22 C1 12 7 4 14 4 C21 4 27 12 26 22 C24 25 4 25 2 22 Z" fill="#8fd3ff" {...contorno} strokeWidth="2" />
      <ellipse cx="9" cy="10" rx="2.4" ry="1.4" fill="#fff" opacity=".6" transform="rotate(-30 9 10)" />
      <circle cx="10" cy="15" r="1.6" fill={L} /><circle cx="18" cy="15" r="1.6" fill={L} />
      <path d="M11.5 18.5 Q14 20.5 16.5 18.5" fill="none" stroke={L} strokeWidth="1.2" strokeLinecap="round" />
    </>
  ),
};

PETS_DESENHO.coelho = (
  <>
    <ellipse cx="6.5" cy="2.5" rx="2" ry="5.5" fill="#f4f1f8" {...contorno} strokeWidth="1.6" />
    <ellipse cx="11.5" cy="2.5" rx="2" ry="5.5" fill="#f4f1f8" {...contorno} strokeWidth="1.6" />
    <ellipse cx="6.5" cy="3" rx=".8" ry="3.4" fill="#ffb3c7" /><ellipse cx="11.5" cy="3" rx=".8" ry="3.4" fill="#ffb3c7" />
    <circle cx="22" cy="18" r="2.8" fill="#fff" {...contorno} strokeWidth="1.6" />
    <ellipse cx="15" cy="19" rx="8" ry="6" fill="#f4f1f8" {...contorno} strokeWidth="2" />
    <circle cx="9" cy="12" r="6.2" fill="#f4f1f8" {...contorno} strokeWidth="2" />
    <circle cx="6.8" cy="11.3" r="1.1" fill={L} /><circle cx="11.2" cy="11.3" r="1.1" fill={L} />
    <path d="M8.2 13.6 L9.8 13.6 L9 14.6 Z" fill="#ff8fb0" />
  </>
);
PETS_DESENHO.sapo = (
  <>
    <ellipse cx="14" cy="18" rx="11" ry="7" fill="#5cc25c" {...contorno} strokeWidth="2" />
    <ellipse cx="14" cy="20.5" rx="6" ry="3.4" fill="#c9f2a6" />
    <circle cx="8" cy="10.5" r="4" fill="#5cc25c" {...contorno} strokeWidth="2" />
    <circle cx="20" cy="10.5" r="4" fill="#5cc25c" {...contorno} strokeWidth="2" />
    <circle cx="8" cy="10.5" r="2.3" fill="#fff" /><circle cx="20" cy="10.5" r="2.3" fill="#fff" />
    <circle cx="8.3" cy="10.8" r="1.2" fill={L} /><circle cx="20.3" cy="10.8" r="1.2" fill={L} />
    <path d="M9 16.5 Q14 20 19 16.5" fill="none" stroke={L} strokeWidth="1.3" strokeLinecap="round" />
  </>
);

PETS_DESENHO.pinguim = (
  <>
    <ellipse cx="13" cy="15" rx="9" ry="10.5" fill="#2b2340" {...contorno} strokeWidth="2" />
    <ellipse cx="13" cy="17" rx="6" ry="7.5" fill="#fff" />
    <circle cx="10.5" cy="11" r="1.2" fill={L} /><circle cx="15.5" cy="11" r="1.2" fill={L} />
    <path d="M11 13.5 L15 13.5 L13 16 Z" fill="#ffb347" stroke={L} strokeWidth=".8" strokeLinejoin="round" />
    <ellipse cx="9" cy="25.5" rx="3" ry="1.5" fill="#ffb347" /><ellipse cx="17" cy="25.5" rx="3" ry="1.5" fill="#ffb347" />
  </>
);
PETS_DESENHO.fada = (
  <>
    <ellipse cx="7" cy="10" rx="6" ry="4" fill="#c9f0ff" opacity=".85" stroke={L} strokeWidth="1.2" transform="rotate(-25 7 10)" />
    <ellipse cx="21" cy="10" rx="6" ry="4" fill="#c9f0ff" opacity=".85" stroke={L} strokeWidth="1.2" transform="rotate(25 21 10)" />
    <path d="M10 26 L14 14 L18 26 Z" fill="#ff8fc0" stroke={L} strokeWidth="1.5" strokeLinejoin="round" />
    <circle cx="14" cy="10" r="4.6" fill="#ffd9b8" stroke={L} strokeWidth="1.5" />
    <circle cx="12.5" cy="10" r=".9" fill={L} /><circle cx="15.5" cy="10" r=".9" fill={L} />
    <circle cx="14" cy="3" r="1.6" fill="#ffe26b"><animate attributeName="opacity" values="1;.3;1" dur="1.4s" repeatCount="indefinite" /></circle>
  </>
);

// ---------- Equipamento de cada classe ----------
const EQUIPAMENTO = {
  guerreiro: {
    cabeca: (p) => (
      <>
        <path d="M33 46 C32 16 88 16 87 46 L82 46 C81 30 39 30 38 46 Z" fill={`url(#${p.id}-metal)`} {...contorno} />
        <path d="M58 18 L60 8 L62 18 Z" fill={p.detalhe} {...contorno} strokeWidth="2" />
        <path d="M40 30 Q60 24 80 30" fill="none" stroke="#fff" strokeWidth="2" opacity=".5" strokeLinecap="round" />
      </>
    ),
    maoEsquerda: (p) => (
      <g>
        <path d="M18 80 L42 80 L42 94 C42 104 30 110 30 110 C30 110 18 104 18 94 Z" fill={p.roupaEscura} {...contorno} />
        <path d="M30 84 L30 104 M22 92 L38 92" stroke={p.detalhe} strokeWidth="3" strokeLinecap="round" />
      </g>
    ),
    maoDireita: (p) => (
      <Balanca cx={86} cy={96} de={-4} ate={4} dur="1.6s">
        {p.arma === "machado" || p.arma === "martelo" ? (
          <>
            <path d="M88 98 L98 56" stroke={L} strokeWidth="7" strokeLinecap="round" />
            <path d="M88 98 L98 56" stroke="#9a6a3a" strokeWidth="4" strokeLinecap="round" />
            {p.arma === "machado"
              ? <path d="M96 60 C106 54 112 68 103 75 L96 67 Z" fill={p.corArma || "#dfe7f2"} {...contorno} strokeWidth="2.5" />
              : <rect x="89" y="50" width="18" height="11" rx="2.5" fill={p.corArma || "#9aa0aa"} {...contorno} strokeWidth="2.5" transform="rotate(14 98 55)" />}
          </>
        ) : (
          <>
            <path d="M88 96 L98 58" stroke={L} strokeWidth="8" strokeLinecap="round" />
            <path d="M88 96 L98 58" stroke={p.corArma || "#dfe7f2"} strokeWidth="4.5" strokeLinecap="round" />
            <path d="M80 92 L96 97" stroke={L} strokeWidth="6" strokeLinecap="round" />
            <path d="M80 92 L96 97" stroke={p.detalhe} strokeWidth="3" strokeLinecap="round" />
          </>
        )}
      </Balanca>
    ),
  },
  mago: {
    cabeca: (p) => (
      <>
        <path d="M28 42 C26 34 44 32 52 30 C56 18 58 8 66 2 C66 14 70 24 74 30 C84 32 96 36 92 42 C78 46 42 46 28 42 Z" fill={p.roupaEscura} {...contorno} />
        <path d="M38 38 Q60 42 82 38" fill="none" stroke={p.detalhe} strokeWidth="4" strokeLinecap="round" />
        <path d="M62 16 l1.5 3 3.3 .5 -2.4 2.3 .6 3.3 -3 -1.6 -3 1.6 .6 -3.3 -2.4 -2.3 3.3 -.5 Z" fill="#ffe26b" />
      </>
    ),
    maoEsquerda: () => null,
    maoDireita: (p) => {
      if (p.arma === "varinha") {
        return (
          <>
            <path d="M84 100 L95 74" stroke={L} strokeWidth="5.5" strokeLinecap="round" />
            <path d="M84 100 L95 74" stroke="#3b2a4a" strokeWidth="3" strokeLinecap="round" />
            <path d="M96 64 l2.2 4.5 5 .7 -3.6 3.5 .9 5 -4.5 -2.4 -4.5 2.4 .9 -5 -3.6 -3.5 5 -.7 Z" fill={p.corArma || "#ffe26b"} stroke={L} strokeWidth="1.6" strokeLinejoin="round">
              <animate attributeName="opacity" values="1;.6;1" dur="1.6s" repeatCount="indefinite" />
            </path>
          </>
        );
      }
      const cor = p.corArma || "#9fe8ff";
      return (
        <>
          <path d="M86 112 L92 60" stroke={L} strokeWidth="7" strokeLinecap="round" />
          <path d="M86 112 L92 60" stroke="#9a6a3a" strokeWidth="4" strokeLinecap="round" />
          {p.arma === "lua" ? (
            <path d="M97 42 C80 42 80 64 97 64 C88 60 88 46 97 42 Z" fill={p.corArma || "#ffe26b"} {...contorno} strokeWidth="2.2" />
          ) : (
            <>
              <circle cx="92.5" cy="55" r="7" fill={cor} {...contorno} strokeWidth="2.5">
                <animate attributeName="fill" values={`${cor};#e3c7ff;${cor}`} dur="2s" repeatCount="indefinite" />
              </circle>
              <circle cx="90.5" cy="53" r="2" fill="#fff" />
            </>
          )}
        </>
      );
    },
  },
  arqueiro: {
    cabeca: (p) => (
      <path d="M31 52 C27 18 93 18 89 52 C87 40 80 30 60 30 C40 30 33 40 31 52 Z" fill={p.roupaEscura} {...contorno} />
    ),
    maoEsquerda: (p) => (
      <Balanca cx={30} cy={92} de={-3} ate={3} dur="1.8s">
        <path d="M34 64 Q12 92 34 120" fill="none" stroke={L} strokeWidth="7" strokeLinecap="round" />
        <path d="M34 64 Q12 92 34 120" fill="none" stroke={p.arma === "arco-magico" ? p.corArma || "#c49bff" : p.corArma || "#9a6a3a"} strokeWidth="4" strokeLinecap="round" />
        <path d="M34 64 L34 120" stroke={p.arma === "arco-magico" ? "#fff" : "#f4ead5"} strokeWidth="1.5" />
        {p.arma === "arco-magico" && <path d="M22 92 l2 -4 2 4 -2 4 Z" fill="#fff" stroke={L} strokeWidth="1.2" />}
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
  // Curandeiro(a): capuz claro com coração, avental de curandeiro, poção de cura numa mão e cajado com coração na outra.
  curandeiro: {
    cabeca: (p) => (
      <>
        <path d="M31 52 C27 17 93 17 89 52 C87 40 80 30 60 30 C40 30 33 40 31 52 Z" fill="#f6efe0" {...contorno} />
        <path d="M34.5 48 C37 37 46 31.5 60 31.5 C74 31.5 83 37 85.5 48" fill="none" stroke={p.detalhe} strokeWidth="3" strokeLinecap="round" />
        <path d="M60 28 C53.5 24 55 17.5 60 21 C65 17.5 66.5 24 60 28 Z" fill="#ff6b8a" stroke={L} strokeWidth="1.8" strokeLinejoin="round" />
      </>
    ),
    maoEsquerda: () => (
      <g>
        <rect x="31" y="84" width="6" height="5" rx="1" fill="#9a6a3a" stroke={L} strokeWidth="1.8" />
        <path d="M29 92 C27 98 29 104 34 104 C39 104 41 98 39 92 L36.5 89 L31.5 89 Z" fill="#ff6b8a" stroke={L} strokeWidth="2.2" strokeLinejoin="round" />
        <path d="M34 99 C31.5 97 32 94.5 34 96 C36 94.5 36.5 97 34 99 Z" fill="#fff" />
      </g>
    ),
    maoDireita: (p) => (
      <>
        <path d="M86 114 L91 62" stroke={L} strokeWidth="7" strokeLinecap="round" />
        <path d="M86 114 L91 62" stroke="#b5874f" strokeWidth="4" strokeLinecap="round" />
        {p.arma === "cajado-estrela" ? (
          <path d="M91.5 44 l2.6 5.3 5.9 .9 -4.2 4.1 1 5.8 -5.3 -2.8 -5.3 2.8 1 -5.8 -4.2 -4.1 5.9 -.9 Z" fill={p.corArma || "#ffe26b"} {...contorno} strokeWidth="2">
            <animate attributeName="opacity" values="1;.7;1" dur="1.8s" repeatCount="indefinite" />
          </path>
        ) : (
          <path d="M91.5 62 C82 55 84 46 91.5 51 C99 46 101 55 91.5 62 Z" fill={p.corArma || (p.detalhe === "#ff6fb0" ? "#ff6b8a" : "#ff6fb0")} {...contorno} strokeWidth="2.2">
            <animate attributeName="opacity" values="1;.7;1" dur="1.8s" repeatCount="indefinite" />
          </path>
        )}
      </>
    ),
  },
  // Visual do Mestre: chapéu alto com estrelas, livro numa mão e cajado com uma gema na outra.
  sabio: {
    cabeca: (p) => (
      <>
        <path d="M24 42 C22 33 42 31 49 30 C53 16 60 4 76 0 C69 9 70 21 72 30 C84 32 99 35 96 42 C80 47 40 47 24 42 Z" fill={p.roupaEscura} {...contorno} />
        <path d="M34 39 Q60 44 86 39" fill="none" stroke={p.detalhe} strokeWidth="4" strokeLinecap="round" />
        <path d="M60 18 l1.3 2.6 2.9 .4 -2.1 2 .5 2.9 -2.6 -1.4 -2.6 1.4 .5 -2.9 -2.1 -2 2.9 -.4 Z" fill="#ffe26b" />
        <circle cx="68" cy="10" r="1.6" fill="#ffe26b" /><circle cx="54" cy="30" r="1.3" fill="#ffe26b" />
      </>
    ),
    maoEsquerda: (p) => (
      <g transform="rotate(-12 34 96)">
        <rect x="24" y="86" width="20" height="16" rx="2" fill={p.roupaEscura} {...contorno} strokeWidth="2.5" />
        <rect x="27" y="88" width="14" height="12" rx="1" fill="#f4e6c4" />
        <path d="M34 88 L34 100" stroke="#b49a6a" strokeWidth="1.4" />
        <path d="M29 91 h3 M29 94 h3 M36 91 h3 M36 94 h3" stroke="#b49a6a" strokeWidth="1.2" strokeLinecap="round" />
      </g>
    ),
    maoDireita: (p) => (
      <>
        <path d="M88 116 C84 92 96 74 89 54" fill="none" stroke={L} strokeWidth="7" strokeLinecap="round" />
        <path d="M88 116 C84 92 96 74 89 54" fill="none" stroke="#8a5a2b" strokeWidth="4" strokeLinecap="round" />
        <path d={p.arma === "estrela" ? "M89 40 l2.6 5.3 5.9 .9 -4.2 4.1 1 5.8 -5.3 -2.8 -5.3 2.8 1 -5.8 -4.2 -4.1 5.9 -.9 Z" : "M89 42 L95 50 L89 58 L83 50 Z"} fill={p.corArma || (p.arma === "estrela" ? "#ffe26b" : p.detalhe === "#2b2340" ? "#c49bff" : "#9fe8ff")} {...contorno} strokeWidth="2.2">
          <animate attributeName="opacity" values="1;.65;1" dur="2.2s" repeatCount="indefinite" />
        </path>
        <circle cx="87.5" cy="47.5" r="1.4" fill="#fff" />
      </>
    ),
  },
};

const CORPO = "M41 102 C40 82 47 70 60 70 C73 70 80 82 79 102 Z";
const CORPO_SABIO = "M38 110 C37 84 46 70 60 70 C74 70 83 84 82 110 Z";

// tamanho em "em": acompanha o font-size do lugar onde o herói aparece.
export default function Heroi({ personagem = PERSONAGEM_PADRAO, tamanho = "1.45em", nome = "Seu personagem", className = "" }) {
  const id = "he" + useId().replace(/[^a-zA-Z0-9]/g, "");
  const h = normalizarPersonagem(personagem);
  const eq = EQUIPAMENTO[h.classe] || EQUIPAMENTO.guerreiro;
  const p = { id, roupa: h.roupa, roupaEscura: tom(h.roupa, -0.3), detalhe: h.detalhe, arma: h.arma, corArma: h.corArma };
  const pele = h.pele;
  const sabio = h.classe === "sabio";
  return (
    <svg className={"monstro-svg heroi-svg " + className} viewBox="0 0 120 120" width={tamanho} height={tamanho} role="img" aria-label={nome}>
      <defs>
        <radialGradient id={id + "-roupa"} cx="38%" cy="30%" r="80%">
          <stop offset="0" stopColor={tom(h.roupa, 0.35)} />
          <stop offset=".55" stopColor={h.roupa} />
          <stop offset="1" stopColor={tom(h.roupa, -0.35)} />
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
      {h.classe === "arqueiro" && <path d="M40 72 C30 92 32 108 38 112 L82 112 C88 108 90 92 80 72 Z" fill={p.roupaEscura} {...contorno} />}
      {h.capa && <path d="M43 74 C30 90 29 108 33 115 L87 115 C91 108 90 90 77 74 Z" fill={tom(h.detalhe, -0.15)} {...contorno} />}
      <CabeloAtras estilo={h.cabelo} cor={h.corCabelo} />

      {/* Pernas e botas (o sábio usa túnica até os pés) */}
      {!sabio && (
        <>
          <rect x="47" y="98" width="10" height="12" rx="3" fill={h.corCalca} {...contorno} strokeWidth="2.5" />
          <rect x="63" y="98" width="10" height="12" rx="3" fill={h.corCalca} {...contorno} strokeWidth="2.5" />
        </>
      )}
      <ellipse cx="51" cy="111" rx="8" ry="4" fill="#5a3a22" {...contorno} strokeWidth="2.5" />
      <ellipse cx="69" cy="111" rx="8" ry="4" fill="#5a3a22" {...contorno} strokeWidth="2.5" />

      {/* Braços */}
      <Membro d="M45 76 L36 92" cor={h.roupa} w={8} />
      <Membro d="M75 76 L84 92" cor={h.roupa} w={8} />
      <circle cx="35" cy="94" r="5" fill={pele} {...contorno} strokeWidth="2.5" />
      <circle cx="85" cy="94" r="5" fill={pele} {...contorno} strokeWidth="2.5" />

      {/* Corpo */}
      {sabio ? (
        <>
          <path d={CORPO_SABIO} fill={`url(#${id}-roupa)`} {...contorno} />
          <Estampa estilo={h.estampa} corpo={CORPO_SABIO} id={id} detalhe={h.detalhe} roupa={h.roupa} />
          <path d="M60 72 L60 109 M39 106 Q60 110 81 106" fill="none" stroke={h.detalhe} strokeWidth="3" strokeLinecap="round" />
          <path d="M48 88 l1 2 2 .3 -1.5 1.4 .4 2 -1.9 -1 -1.9 1 .4 -2 -1.5 -1.4 2 -.3 Z M71 96 l1 2 2 .3 -1.5 1.4 .4 2 -1.9 -1 -1.9 1 .4 -2 -1.5 -1.4 2 -.3 Z" fill="#ffe26b" opacity=".9" />
        </>
      ) : (
        <>
          <path d={CORPO} fill={`url(#${id}-roupa)`} {...contorno} />
          <Estampa estilo={h.estampa} corpo={CORPO} id={id} detalhe={h.detalhe} roupa={h.roupa} />
          {h.classe === "curandeiro" && (
            <>
              <path d="M52.5 71 L67.5 71 L68 102 L52 102 Z" fill="#f6efe0" stroke={L} strokeWidth="2" strokeLinejoin="round" />
              <path d="M60 85 C55 81.5 56 77 60 79.6 C64 77 65 81.5 60 85 Z" fill="#ff6b8a" stroke={L} strokeWidth="1.2" />
            </>
          )}
          <rect x="42" y="90" width="36" height="6" fill={p.roupaEscura} stroke={L} strokeWidth="2" />
          <rect x="56.5" y="89" width="7" height="8" rx="1.5" fill={h.detalhe} stroke={L} strokeWidth="2" />
          {h.classe === "mago" && <path d="M60 72 L60 89" stroke={h.detalhe} strokeWidth="3" strokeLinecap="round" />}
        </>
      )}

      {/* Cabeça */}
      <circle cx="60" cy="48" r="24" fill={`url(#${id}-pele)`} {...contorno} />
      <Orelhas estilo={h.orelhas} pele={pele} />
      <Olhos estilo={h.olhos} cor={h.corOlhos} corCabelo={h.corCabelo} />
      {h.sardas && (
        <g fill={tom(pele, -0.35)}>
          {[[45, 55], [47.5, 57.5], [43.5, 58], [75, 55], [72.5, 57.5], [76.5, 58]].map(([x, y]) => <circle key={x} cx={x} cy={y} r=".95" />)}
        </g>
      )}
      {h.bochechas && <Bochechas x1={45} x2={75} y={57} />}
      <Marca estilo={h.marca} pele={pele} />
      <Barba estilo={h.barba} cor={h.corCabelo} parte="corpo" />
      <Boca estilo={h.boca} />
      <Barba estilo={h.barba} cor={h.corCabelo} parte="bigode" />
      <Oculos estilo={h.oculos} />
      <CabeloFrente estilo={h.cabelo} cor={h.corCabelo} />
      <Brilho x={46} y={36} rx={5} ry={3} />
      {h.chapeu ? eq.cabeca(p) : <Acessorio estilo={h.acessorio} detalhe={h.detalhe} />}

      {eq.maoEsquerda(p)}
      {eq.maoDireita(p)}

      {PETS_DESENHO[h.pet] && (
        <g transform="translate(91 92)">
          <g className="heroi-pet">{PETS_DESENHO[h.pet]}</g>
        </g>
      )}
    </svg>
  );
}
