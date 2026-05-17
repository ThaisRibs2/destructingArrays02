function Ex18() {

  const produtos = [
    { nome: "Pão", preco: 5 },
    { nome: "Leite", preco: 10 }
  ]

  const produtosDesc =
    produtos.map(
      p => ({
        ...p,
        preco: p.preco * 0.9
      })
    )

  return (
    <div>
      <h1>Exercício 18</h1>

      {produtosDesc.map((item, index) => (
        <p key={index}>
          {item.nome} - R$ {item.preco}
        </p>
      ))}
    </div>
  )
}

export default Ex18