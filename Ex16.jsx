function Ex16() {

  const statusIdade =
    [15, 20, 18].map(
      i => i < 18 ? "Menor" : "Maior"
    )

  return (
    <div>
      <h1>Exercício 16</h1>

      {statusIdade.map((item, index) => (
        <p key={index}>{item}</p>
      ))}
    </div>
  )
}

export default Ex16