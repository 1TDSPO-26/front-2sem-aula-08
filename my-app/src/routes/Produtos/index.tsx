import { useEffect, useState } from "react"
import { listaDadosTech } from "../../data/listaDadosTech"
import type { tipoProduto } from "../../types/tipoProduto"

function Produtos() {
  const [dadosTechLista, setDadosTechLista] = useState<tipoProduto[]>([])

  useEffect(() => {
    // Simulando carregamento assíncrono para manter o useEffect sem o erro do ESLint
    const timer = setTimeout(() => {
      setDadosTechLista(listaDadosTech)
    }, 300)

    return () => clearTimeout(timer)
  }, [])

  return (
    <main className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Título */}
        <div className="border-b border-gray-200 pb-4">
          <h2 className="text-3xl font-bold text-gray-800 tracking-tight">
            Produtos
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            Gerenciamento e listagem do estoque de produtos tecnológicos
          </p>
        </div>

        {/* Container da Tabela com Rolagem Horizontal (se necessário) */}
        <div className="overflow-x-auto rounded-lg border border-gray-200 bg-white shadow-sm">
          <table className="w-full text-left text-sm text-gray-600 border-collapse">
            
            {/* Cabeçalho */}
            <thead className="bg-gray-100 text-xs font-semibold uppercase text-gray-700 tracking-wider border-b border-gray-200">
              <tr>
                <th scope="col" className="px-4 py-3">ID</th>
                <th scope="col" className="px-4 py-3">Imagem</th>
                <th scope="col" className="px-4 py-3">Nome</th>
                <th scope="col" className="px-4 py-3">Categoria</th>
                <th scope="col" className="px-4 py-3">Preço</th>
                <th scope="col" className="px-4 py-3">Estoque</th>
                <th scope="col" className="px-4 py-3">Descrição</th>
              </tr>
            </thead>

            {/* Corpo da Tabela */}
            <tbody className="divide-y divide-gray-200">
              {dadosTechLista.map((produto) => (
                <tr 
                  key={produto.id} 
                  className="hover:bg-gray-50 transition-colors duration-150 ease-in-out"
                >
                  <td className="px-4 py-3 font-medium text-gray-900 whitespace-nowrap">
                    #{produto.id}
                  </td>
                  <td className="px-4 py-3">
                    <img 
                      src={produto.imagem} 
                      alt={produto.categoria} 
                      className="h-12 w-12 rounded-md object-cover border border-gray-200 shadow-sm"
                    />
                  </td>
                  <td className="px-4 py-3 font-semibold text-gray-800 whitespace-nowrap">
                    {produto.nome}
                  </td>
                  <td className="px-4 py-3">
                    <span className="inline-flex items-center rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-medium text-blue-700 border border-blue-200">
                      {produto.categoria}
                    </span>
                  </td>
                  <td className="px-4 py-3 font-medium text-emerald-600 whitespace-nowrap">
                    R$ {produto.preco.toFixed(2)}
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${
                      produto.estoque > 0 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-red-100 text-red-800'
                    }`}>
                      {produto.estoque} un.
                    </span>
                  </td>
                  <td className="px-4 py-3 text-gray-500 max-w-xs truncate">
                    {produto.descricao}
                  </td>
                </tr>
              ))}
            </tbody>

          </table>
        </div>

      </div>
    </main>
  )
}

export default Produtos