import { Outlet } from "react-router";
import Cabecalho from "./components/Cabecalho/cabecalho"
import Rodape from "./components/Rodape/rodape";

export default function App() {

  return (
    <div className="flex flex-col justify-between w-screen h-screen">
      <Cabecalho />
        <Outlet/>
      <Rodape />
    </div>
  );

}