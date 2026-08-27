import React from 'react'
import { Link } from 'react-router'
import Botao from "../Botao/Botao"

export default function Menu() {
    return (
        <nav>
            <ul>
                <li>
                    <Link to="/">Home</Link>
                </li>
                <li>
                    <Link to="/produtos">Produtos</Link>
                </li>
                <li>
                    <Link to="/conteudo">Conteudo</Link>
                </li>
            </ul>
        </nav>
    )
}
