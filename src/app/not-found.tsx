import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-2xl flex-col justify-center px-6">
      <p className="font-mono text-amber">HTTP/1.1 404 Not Found</p>
      <h1 className="mt-4 text-4xl font-semibold tracking-tight">Nothing here to enumerate.</h1>
      <p className="mt-4 text-dim">The page you asked for doesn&apos;t exist. Fuzzing won&apos;t change that.</p>
      <Link href="/" className="btn btn-primary mt-8 self-start">Back to the home page</Link>
    </main>
  );
}
