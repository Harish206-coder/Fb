import { useNavigate } from "react-router-dom";

 export const Navbar= () => {
  const navigate = useNavigate();

  return (
    <div className="navbar">
      <h3>Facebook</h3>

        <>
          <button onClick={() => navigate("/content")}>Home</button>
          <button onClick={() => navigate("/account")}>Account</button>
          <button onClick={() => {
            logout();
            navigate("/login");
          }}>
            Logout
          </button>
        </>
      : (
        <button onClick={() => navigate("/login")}>Login</button>
      )
    </div>
  );
};

export default Navbar;
