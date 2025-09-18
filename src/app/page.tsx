export default function HomePage() {
  return (
    <main className="min-h-screen bg-gray-50 text-gray-900">
      {/* Header */}
      <header className="bg-black text-white py-4">
        <nav className="container mx-auto flex justify-between items-center px-6">
          <h1 className="text-2xl font-bold">TrendyWear</h1>
          <div className="space-x-6">
            <a href="#about" className="hover:text-gray-300">About</a>
            <a href="#contact" className="hover:text-gray-300">Contact</a>
          </div>
        </nav>
      </header>

      {/* Hero */}
      <section className="text-center py-16 px-6">
        <h2 className="text-4xl font-bold mb-4">Fresh Fashion for Everyone</h2>
        <p className="text-gray-600 mb-6">
          Discover stylish clothing and accessories at affordable prices.
        </p>
        <img
          src="https://images.unsplash.com/photo-1521334884684-d80222895322"
          alt="Fashion"
          className="mx-auto w-80 rounded shadow"
        />
      </section>

      {/* About */}
      <section id="about" className="bg-white py-16 px-6">
        <div className="container mx-auto text-center">
          <h3 className="text-2xl font-bold mb-4">About Us</h3>
          <p className="text-gray-700 max-w-2xl mx-auto">
            At TrendyWear, we bring you the latest fashion trends with high quality fabrics. 
            Our mission is to make fashion affordable and accessible for everyone.
          </p>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="bg-gray-100 py-16 px-6">
        <div className="container mx-auto text-center">
          <h3 className="text-2xl font-bold mb-4">Contact Us</h3>
          <p className="mb-6 text-gray-700">We’d love to hear from you! Send us a message.</p>
          <form className="max-w-lg mx-auto space-y-4">
            <input type="text" placeholder="Your Name" className="w-full border p-3 rounded" />
            <input type="email" placeholder="Your Email" className="w-full border p-3 rounded" />
            <textarea placeholder="Your Message" className="w-full border p-3 rounded h-32"></textarea>
            <button className="bg-black text-white px-6 py-3 rounded hover:bg-gray-800 transition">
              Send
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white text-center py-6">
        © 2025 TrendyWear. All Rights Reserved.
      </footer>
    </main>
  );
}
