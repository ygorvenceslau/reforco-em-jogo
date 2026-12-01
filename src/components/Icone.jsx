// Ícones do site (no lugar dos emojis, que mudam de cara em cada celular).
// Vêm da biblioteca react-icons:
//  - Game Icons (game-icons.net, licença CC BY 3.0): ícones de RPG, como espada, escudo e poção.
//  - Lucide (licença ISC): ícones simples para as telas do Mestre.
// O crédito dos autores aparece na página de Privacidade e créditos.
// Uso: <Icone nome="espada" />. O tamanho acompanha o texto (1em) e a cor vem do CSS (.ic-<nome>).
import {
  GiBroadsword, GiBrokenHeart, GiCastle, GiCheckedShield, GiClawSlashes, GiCrossedSwords, GiCrown, GiCrystalBall,
  GiDragonHead, GiExplosionRays, GiFlame, GiHearts, GiKnockedOutStars, GiLaurelsTrophy, GiMagicPotion, GiMedal,
  GiOpenTreasureChest, GiPocketBow, GiRibbonMedal, GiScrollUnfurled, GiSparkles, GiSpellBook, GiSwordman,
  GiTrophyCup, GiWizardFace, GiOpenBook, GiPuzzle,
} from "react-icons/gi";
import {
  LuChartColumn, LuCheck, LuClipboardList, LuEyeOff, LuLibrary, LuMail, LuMaximize, LuMonitor, LuMoon, LuPencil,
  LuPlus, LuRotateCcw, LuSmartphone, LuSun, LuTriangleAlert, LuVolume2, LuVolumeX, LuX,
} from "react-icons/lu";

const ICONES = {
  // Jogo
  espadas: GiCrossedSwords,
  espada: GiBroadsword,
  escudo: GiCheckedShield,
  cristal: GiCrystalBall,
  arco: GiPocketBow,
  coracao: GiHearts,
  "coracao-partido": GiBrokenHeart,
  bau: GiOpenTreasureChest,
  coroa: GiCrown,
  dragao: GiDragonHead,
  pocao: GiMagicPotion,
  brilho: GiSparkles,
  fogo: GiFlame,
  critico: GiExplosionRays,
  garras: GiClawSlashes,
  tonto: GiKnockedOutStars,
  castelo: GiCastle,
  pergaminho: GiScrollUnfurled,
  livro: GiSpellBook,
  "livro-aberto": GiOpenBook,
  quebra: GiPuzzle,
  mestre: GiWizardFace,
  aprendiz: GiSwordman,
  trofeu: GiTrophyCup,
  louros: GiLaurelsTrophy,
  medalha: GiMedal,
  fita: GiRibbonMedal,
  // Telas
  "ao-vivo": LuChartColumn,
  certo: LuCheck,
  errado: LuX,
  lista: LuClipboardList,
  esconder: LuEyeOff,
  questoes: LuLibrary,
  email: LuMail,
  "tela-cheia": LuMaximize,
  lousa: LuMonitor,
  celular: LuSmartphone,
  lua: LuMoon,
  sol: LuSun,
  lapis: LuPencil,
  mais: LuPlus,
  revisao: LuRotateCcw,
  aviso: LuTriangleAlert,
  som: LuVolume2,
  mudo: LuVolumeX,
};

export default function Icone({ nome, titulo, className = "" }) {
  const Componente = ICONES[nome];
  if (!Componente) return null;
  return (
    <Componente
      className={`icone ic-${nome} ${className}`}
      aria-hidden={titulo ? undefined : "true"}
      aria-label={titulo}
      role={titulo ? "img" : undefined}
      title={titulo}
    />
  );
}
