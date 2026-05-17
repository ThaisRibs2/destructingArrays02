function Ex12() {

  const produtos = [
    { nome: "Pão", preco: 5 },
    { nome: "Leite", preco: 10 }
  ]

  const etiquetas = produtos.map(
    p => `O produto ${p.nome} custa R$ ${p.preco}`
  )

  return (
    <div>
      <h1>Exercício 12</h1>

      {etiquetas.map((item, index) => (
        <p key={index}>{item}</p>
      ))}
    </div>
  )
}

export default Ex12