import { useState } from "react";

import { listaDadosTechStore } from "../../data/listaDadosTech";
import type { TipoProduto } from "../../types/tipoProduto";

export default function Produtos() {

    const [dadosTechLista] = useState<TipoProduto[]>(listaDadosTechStore);

    // useEffect(() => {
    //     setDadosTechLista(listaDadosTechStore)
    // }, [])


    return (
        <main>
            <h2>Produtos</h2>
             
             <div>
                <table>
                    <thead>
                        <tr>
                            <th>Nome</th>
                            <th>Preço</th>
                            <th>Categoria</th>
                            <th>Estoque</th>
                            <th>Imagem</th>
                        </tr>
                    </thead>
                    
                    <tbody>
                            {dadosTechLista.map((produto) => (
                                    <tr key={produto.id}>
                                        <td>{produto.nome}</td>
                                        <td>{produto.preco}</td>
                                        <td>{produto.categoria}</td>
                                        <td>{produto.estoque}</td>
                                        <td><img src={produto.imagem} alt={produto.categoria} width="100" height="100" /></td>
                                    </tr>
                           ))}
                    </tbody>
                    
                    <tfoot>
                        <tr>
                            <td colSpan={5}>
                                    Qtd de produtos : {dadosTechLista.length}
                            </td>
                        </tr>
                    </tfoot>
                </table>
             </div>

        </main>
    );
}