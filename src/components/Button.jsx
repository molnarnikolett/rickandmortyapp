import { useNavigate } from "react-router-dom"

function Button() {
    const navigate = useNavigate()
    return <button onClick={() => navigate("/")}>Back</button>;
}

export default Button;