import CardProduto from './CardProduto.jsx';

function ListaProdutos({ produtos }) {
  return (
    <div className="lista-produtos">
      {produtos.map((produto, index) => (
        <CardProduto key={index} {...produto} />
      ))}
    </div>
  );
}

export default ListaProdutos;
