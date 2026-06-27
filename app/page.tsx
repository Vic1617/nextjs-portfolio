import Image from "next/image";

export default function Home() {
  return (
    <main
      style={{
        textAlign: "center",
        padding: "40px",
      }}
    >
      <h1>Hi, I'm Amen 👋</h1>

      <p>Welcome to my Next.js portfolio.</p>

      <Image
        src="/profile.jpg"
        alt="Profile"
        width={200}
        height={200}
      />
    </main>
  );
}