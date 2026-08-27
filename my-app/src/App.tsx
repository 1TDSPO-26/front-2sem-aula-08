import { Outlet } from "react-router";
import Cabecalho from "./components/Cabecalho/Cabecalho"

import Rodape from "./components/Rodape/Rodape";


export default function App() {
  //Declaração de variáveis e
  //constante e etc;

  const nome: string = "Mateus";
  const sobrenome: string = "Isaque";
  return (
    <div className="flex flex-col justify-between w-screen h-screen">
      <Cabecalho />
        <Outlet/>
      <Rodape />
    </div>
  );
}