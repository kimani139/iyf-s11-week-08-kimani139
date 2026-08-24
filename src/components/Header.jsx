function Header() {
  return (
    <header
      style={{
        padding: "20px 40px",
        backgroundColor: "#2c3e50",
        color: "white",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
      }}
    >
      <h1 style={{ margin: 0, fontSize: "24px" }}>🏠 CommunityHub</h1>
      <nav style={{ display: "flex", gap: "25px" }}>
        <a
          href="#"
          style={{
            color: "white",
            textDecoration: "none",
            fontWeight: "500",
          }}
        >
          Home
        </a>
        <a
          href="#"
          style={{
            color: "white",
            textDecoration: "none",
            fontWeight: "500",
          }}
        >
          Posts
        </a>
        <a
          href="#"
          style={{
            color: "white",
            textDecoration: "none",
            fontWeight: "500",
          }}
        >
          About
        </a>
      </nav>
      <button
        style={{
          padding: "8px 20px",
          backgroundColor: "#3498db",
          color: "white",
          border: "none",
          borderRadius: "4px",
          cursor: "pointer",
          fontWeight: "500",
        }}
      >
        Login
      </button>
    </header>
  );
}

export default Header;
