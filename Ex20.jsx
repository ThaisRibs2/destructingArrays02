function Ex20() {

  const notas = [10, 20, 30]

  const percent = notas.map(
    (v, _, arr) =>
      (v / arr.length).toFixed(1) + "%"
  )

  return (
    <div>
      <h1>Exercício 20</h1>

      <p>{JSON.stringify(percent)}</p>
    </div>
  )
}

export default Ex20