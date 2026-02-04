import { useNavigate } from "react-router-dom";
import "./Home.css";

export const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="home">
      <img
        src="https://upload.wikimedia.org/wikipedia/commons/0/05/Facebook_Logo_%282019%29.png"
        alt="Facebook Logo"
        className="fb-logo"
      />

      <h1>Facebook</h1>
      <p>Login to use Facebook</p>

      <button onClick={() => navigate("/login")}>
        Login / Sign up
      </button>
    </div>
  );
};

export default Home;
