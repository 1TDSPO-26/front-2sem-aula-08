import { Link } from "react-router";

export default function Menu() {
    return (
            <nav>
                <ul className="flex justify-around w-screen text-black">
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