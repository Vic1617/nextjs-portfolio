import Link from "next/link";

export default function Navbar() {
  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "center",
        gap: "20px",
        padding: "20px",
        backgroundColor: "#333",
      }}
    >
      <Link href="/" style={{ color: "white", textDecoration: "none" }}>
        Home
      </Link>

      <Link href="/about" style={{ color: "white", textDecoration: "none" }}>
        About
      </Link>

      <Link href="/projects" style={{ color: "white", textDecoration: "none" }}>
        Projects
      </Link>

      <Link href="/contact" style={{ color: "white", textDecoration: "none" }}>
        Contact
      </Link>
    </nav>
  );
}