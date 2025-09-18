export default function HomePage() {
  return (
    <main className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-black text-white py-4 text-center text-2xl font-bold">
        TrendyWear
      </header>

      {/* Hero */}
      <section className="text-center py-12">
        <h1 className="text-4xl font-bold mb-4">Fresh Fashion for Everyone</h1>
        <p className="text-gray-600 mb-6">
          Discover stylish clothing and accessories at affordable prices.
        </p>
        <img
          src="https://images.unsplash.com/photo-1521334884684-d80222895322"
          alt="Fashion"
          className="mx-auto w-80 rounded shadow"
        />
      </section>
    </main>
  );
}
