function CardProduto({ nome, preco, descricao }) {
  return (
    <div className="produto">
      <h3>{nome}</h3>
      <p>{descricao}</p>
      <strong>R$ {preco}</strong>
    </div>
  );
}

export default CardProduto;
