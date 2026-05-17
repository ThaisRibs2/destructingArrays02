function Ex19() {

  const rawData = [
    {
      id: 1,
      log: "err",
      user: "Vini"
    }
  ]

  const cleanData =
    rawData.map(
      ({ id, user }) => ({
        id,
        user
      })
    )

  return (
    <div>
      <h1>Exercício 19</h1>

      {cleanData.map((item, index) => (
        <p key={index}>
          ID: {item.id} |
          User: {item.user}
        </p>
      ))}
    </div>
  )
}

export default Ex19