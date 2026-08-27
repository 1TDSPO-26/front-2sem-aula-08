import { Outlet } from "react-router";
import Cabecalho from "./componentes/cabecalho/Cabecalho"
import Rodape from "./componentes/rodape/Rodape";


export default function App() {
  // Declaração de variaveis e constantes, etc.
  const nome:string = "Roberto";
  const sobrenome:string = "Park";


  return(
    <div>
      <Cabecalho />
        <Outlet/>
      <Rodape />
    </div>

    );
}