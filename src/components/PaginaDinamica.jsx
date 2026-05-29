function PaginaDinamica({ titulo, conteudo, rodape }) {
  return (
    <div className="pagina-dinamica">
      <h2>{titulo}</h2>
      <main>{conteudo}</main>
      <footer>{rodape}</footer>
    </div>
  );
}

export default PaginaDinamica;
