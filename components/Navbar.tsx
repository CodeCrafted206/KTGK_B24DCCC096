import { NavLink, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  return (
    <nav style={{ display: "flex", justifyContent: "space-between", padding: "10px 20px", background: "#eee" }}>
      <div onClick={() => navigate("/")} style={{ cursor: "pointer", fontWeight: "bold" }}>
        📰 My Blog
      </div>
      <div>
        <NavLink to="/" style={{ marginRight: 10 }}>Trang chủ</NavLink>
        <button onClick={() => navigate("/create")}>✍️ Viết bài</button>
      </div>
    </nav>
  );
}

export default Navbar;