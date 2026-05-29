function ListaFiltrada({ itens, filtro }) {
  return (
    <ul className="lista-filtrada">
      {itens
        .filter((item) => item.includes(filtro))
        .map((item, index) => (
          <li key={index}>{item}</li>
        ))}
    </ul>
  );
}

export default ListaFiltrada;
