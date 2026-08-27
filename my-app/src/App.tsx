import { Outlet } from "react-router";
import Cabecalho from "./components/Cabecalho/Cabecalho";
import Rodape from "./components/Rodape/Rodape";


export default function App() {

  // Declaração de variáveis e constantes etc

  return (
    // Conteúdo de apresentação, sempre o primeiro é elemento de bloco html como div
    <div className="flex flex-col justify-between w-screen h-screen">
      {/** Aqui colocamos a
       * Apresentação
       */}
      <Cabecalho />
      <Outlet />
      <Rodape />
    </div>
  );
}