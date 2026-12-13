// Pergaminho enrolado: papel envelhecido com bordas rasgadas e um rolo de madeira em cima e embaixo.
// Usado nos textos de apresentação, nos formulários de entrada e nas perguntas do jogo.
// O desenho é só CSS (masmorra.css, seção "Pergaminho enrolado"); os <span> vazios são as peças.
export default function Pergaminho({ className = "", children, ...resto }) {
  return (
    <div className={"pergaminho rolo " + className} {...resto}>
      <span className="rolo-papel" aria-hidden="true" />
      <span className="rolo-cima" aria-hidden="true" />
      <span className="rolo-baixo" aria-hidden="true" />
      <div className="rolo-conteudo">{children}</div>
    </div>
  );
}
