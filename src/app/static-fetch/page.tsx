import type { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
  await fetch("https://example.com");

  return {
    title: "Static fetch page",
    description: "Testing static metadata fetch",
  };
}

export default function StaticFetchPage() {
  return (
    <main className="p-10 font-sans">
      <h1>Static fetch page</h1>
    </main>
  );
}
