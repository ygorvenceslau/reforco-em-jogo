import { Link } from "react-router-dom";

export default function Privacidade() {
  return (
    <main>
      <Link to="/">‹ Início</Link>
      <h1>Privacidade e créditos</h1>
      <div className="card">
        <h2>O que guardamos do aprendiz</h2>
        <p>Só o primeiro nome ou apelido digitado e as respostas do jogo. Não pedimos e-mail, senha, telefone, foto nem localização.</p>
      </div>
      <div className="card">
        <h2>Quem vê os dados</h2>
        <p>Somente o Mestre que criou a sala. Um Mestre não vê os dados de outro.</p>
      </div>
      <div className="card">
        <h2>O que não fazemos</h2>
        <p>Não temos anúncios, não usamos rastreadores e não vendemos nem compartilhamos dados.</p>
      </div>
      <div className="card">
        <h2>Para escolas e famílias</h2>
        <p>O uso com crianças depende de autorização da escola e dos responsáveis. O Mestre pode excluir uma sala a qualquer momento, e os dados dela são apagados junto.</p>
      </div>
      <div className="card">
        <h2>O personagem do aprendiz</h2>
        <p>A aparência do herói (classe, cabelo, cores) fica guardada só no próprio celular. Ela não vai para o servidor e o Mestre não vê.</p>
      </div>
      <div className="card">
        <h2>Créditos</h2>
        <p>
          Ícones de RPG: <a href="https://game-icons.net" target="_blank" rel="noopener">game-icons.net</a>, de Lorc, Delapouite e
          colaboradores, sob licença <a href="https://creativecommons.org/licenses/by/3.0/" target="_blank" rel="noopener">CC BY 3.0</a>.
          Ícones das telas: <a href="https://lucide.dev" target="_blank" rel="noopener">Lucide</a> (licença ISC).
          Os dois vêm pela biblioteca react-icons. Monstros e heróis foram desenhados para este projeto.
        </p>
      </div>
    </main>
  );
}
