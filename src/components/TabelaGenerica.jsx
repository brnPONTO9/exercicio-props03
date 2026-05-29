function TabelaGenerica({ colunas, dados }) {
  return (
    <table>
      <thead>
        <tr>
          {colunas.map((coluna, index) => (
            <th key={index}>{coluna}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {dados.map((linha, indexLinha) => (
          <tr key={indexLinha}>
            {linha.map((item, indexItem) => (
              <td key={indexItem}>{item}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default TabelaGenerica;
