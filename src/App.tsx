import './App.css'
import Contador from './pages/contador/Contador'
import Home from './pages/home/Home'
import Tarefa from './pages/tarefa/Tarefa'

function App() {

  return (
    <>
        <Home titulo='Componente Home' texto='testando o teste'/>
        <Contador></Contador>
        <Tarefa></Tarefa>
    </>
  )
}

export default App
