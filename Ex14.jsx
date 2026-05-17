function Ex14() {

  const statusNums = [10, 15].map(
    n => ({
      valor: n,
      par: n % 2 === 0
    })
  )

  return (
    <div>
      <h1>Exercício 14</h1>

      {statusNums.map((item, index) => (
        <p key={index}>
          Valor: {item.valor} |
          Par: {item.par ? "Sim" : "Não"}
        </p>
      ))}
    </div>
  )
}

export default Ex14