function Ex15() {

  const empresa = {
    motor: {
      cavalos: 300
    }
  }

  const {
    motor: { cavalos: hp }
  } = empresa

  return (
    <div>
      <h1>Exercício 15</h1>

      <p>{hp}</p>
    </div>
  )
}

export default Ex15