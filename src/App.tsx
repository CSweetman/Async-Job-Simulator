import Home from "./pages/Home"

export default function App() {
  return (
    <main className="mx-auto min-h-screen max-w-5xl space-y-8 p-6">
      <h1 className="text-3xl font-bold tracking-tight">
        Job <span className="text-orange-400">Factory</span>
      </h1>

      <section className="space-y-4">
        <Home />
      </section>
    </main>
  )
}
