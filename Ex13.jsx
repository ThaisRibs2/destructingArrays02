function Ex13() {

  const msgUser = ({ nome, email }) =>
    `User: ${nome} (${email})`

  return (
    <div>
      <h1>Exercício 13</h1>

      <p>
        {msgUser({
          nome: "Vini",
          email: "v@v.com"
        })}
      </p>
    </div>
  )
}

export default Ex13