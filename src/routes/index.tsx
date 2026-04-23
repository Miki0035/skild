import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({ component: App });

function App() {
  return (
    <main className="p-8">
      <h1 className="text-4xl font-bold">Welcome to TanStack Start</h1>
    </main>
  );
}
