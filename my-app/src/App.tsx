import { Outlet } from "react-router";
import Cabecalho from "./components/Cabecalho/Cabecalho"
import Rodape from "./components/Rodape/Rodape";

export default function App() {
  //Declaração de variáveis e
  //Constantes etc;

  return(
    <div className="flex flex-col w-max-screen h-max-screen">
      {/**Aqui colocamos a 
       * Apresentação
       */}
       <Cabecalho />
        <Outlet />
        <Rodape />
    </div>
  );
}