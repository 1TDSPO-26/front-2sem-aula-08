
import { Outlet } from 'react-router'
import Cabecalho from './components/Cabecalho/Cabecalho'

import Rodape from './components/Rodape/Rodape'


function App() {

  return (
    <div className="flex flex-col w-screen h-screen justify-between">
      <Cabecalho />
      <Outlet/>
      <Rodape />
    </div>
  )
}

export default App
