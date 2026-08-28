import { useEffect, useState } from "react";

import { listaDadosTechStore } from "../../data/listaDadosTech";

export default function Produtos() {

  const [dadosTechLista, setDadosTechLista] = useState(listaDadosTechStore);
  
  useEffect(() => {

    }, []);

    return (
        <main>
            <h2>Produtos</h2>
        </main>
    );
}

