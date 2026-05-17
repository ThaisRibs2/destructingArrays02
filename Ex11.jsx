function Ex11() {

  const curso = { id: 1, title: 'JavaScript' }

  const { title: tituloCurso } = curso

  return (
    <div>
      <h1>Exercício 11</h1>

      <p>{tituloCurso}</p>
    </div>
  )
}

export default Ex11