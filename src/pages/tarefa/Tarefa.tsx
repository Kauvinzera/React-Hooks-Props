import { useEffect, useState } from "react"

function Tarefa() {

  const [completo, setCompleto] = useState(false);
  const [tarefa, setTarefa] = useState("")

  useEffect(() => {
    if (completo) {
      setTarefa("Tarefa Concluída")
  }else {
    setTarefa("Pendente")
  }
}, [completo]);

  return (
    <div style={{marginTop: "100px"}}>
      <h2>Componente Tarefa</h2>
      <h3>{tarefa}</h3>
      <p>Conclua a tarefa</p>
      <button onClick={() => setCompleto(!completo)}>{
        completo ? "Não Concluído" : "Concluído"
        }</button>
    </div>
  )
}

export default Tarefa