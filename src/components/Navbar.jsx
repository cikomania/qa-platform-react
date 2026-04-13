import { Link } from "react-router-dom";

function Navbar(){
    return (
        <nav style={{display: "flex", gap: "20px", padding: "10px"}}>
            <Link to="/">Ana Sayfa</Link>
            <Link to="/matematik">Matematik</Link>
            <Link to="/fizik">Fizik</Link>
            <Link to="/hakkimda">Hakkımda</Link>
        </nav>
    );
}

export default Navbar;