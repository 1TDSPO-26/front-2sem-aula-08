import { Link } from "react-router";

export default function Menu() {

    return (
        <header className="bg-amber-200 w-screen text-black flex justify-around">
            <nav>
                <ul>
                    <li><Link to="/">Home</Link></li>
                    <li><Link to="/produtos">Produtos</Link></li>
                    <li><Link to="/conteudo">Conteudo</Link></li>
                </ul>
            </nav>
        </header>
        
    );

}