import Image from "next/image";

export default function Projects() {
  return (
    <main style={{ textAlign: "center", padding: "40px" }}>
      <h1>Projects</h1>

      <h3>Portfolio Website</h3>

      <Image
        src="/project1.jpg"
        alt="Project"
        width={300}
        height={180}
      />

      <p>Built using Next.js.</p>
    </main>
  );
}