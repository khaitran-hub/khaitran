export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-gray-900 text-white px-6 space-y-12">
      {/* Hero Section */}
      <div className="text-center">
        <img
          src="/profile.jpg"
          alt="Ảnh đại diện"
          className="w-32 h-32 rounded-full border-4 border-teal-400 shadow-lg mb-6 mx-auto"
        />
        <h1 className="text-5xl font-bold mb-4">Hello, My Name Is Khai</h1>
        <p className="text-xl text-gray-300">
        </p>
      </div>

      {/* About Section */}
      <section className="bg-gray-800 p-8 rounded-lg shadow-lg max-w-2xl text-center">
        <h2 className="text-3xl font-semibold mb-4 text-teal-400">About Me</h2>
        <p className="text-gray-300 mb-4">
          I am a high school student who loves playing video games and listening to music
        </p>
        <h3 className="text-2xl font-semibold mb-2">Video Games That I Played</h3>
        <ul className="text-gray-300 space-y-1">
          <li>⚡ EA Sports FC</li>
          <li>⚡ Valorant</li>
          <li>⚡ League Of Legends</li>
          <li>⚡ Counter-Strike 2</li>
        </ul>
      </section>

      {/* Interests Section */}
      <section className="bg-gray-800 p-8 rounded-lg shadow-lg max-w-2xl text-center">
        <h2 className="text-3xl font-semibold mb-4 text-teal-400">Sở thích</h2>
        <p className="text-gray-300 mb-6">
          Besides playing games, I also have many other hobbies to balance my life:
        </p>
        <div className="grid grid-cols-2 gap-6 text-gray-300">
          <div className="bg-gray-700 p-4 rounded-lg shadow">🎵 Music</div>
          <div className="bg-gray-700 p-4 rounded-lg shadow">📚 Reading</div>
          <div className="bg-gray-700 p-4 rounded-lg shadow">🎮 Video games</div>
          <div className="bg-gray-700 p-4 rounded-lg shadow">✈️ Travelling</div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="bg-gray-800 p-8 rounded-lg shadow-lg max-w-2xl text-center">
        <h2 className="text-3xl font-semibold mb-4 text-teal-400">Liên hệ</h2>
        <p className="text-gray-300 mb-6">
          Contact:
        </p>
        <div className="flex justify-center gap-6">
          <a
            href="https://github.com/khaitran-hub"
            target="_blank"
            className="bg-gray-700 px-4 py-2 rounded-lg shadow hover:bg-teal-500 hover:text-black transition"
          >
            GitHub
          </a>
          <a
            href="https://linkedin.com/in/your-username"
            target="_blank"
            className="bg-gray-700 px-4 py-2 rounded-lg shadow hover:bg-teal-500 hover:text-black transition"
          >
            LinkedIn
          </a>
          <a
            href="mailto:khaitranquang614@gmail.com"
            className="bg-gray-700 px-4 py-2 rounded-lg shadow hover:bg-teal-500 hover:text-black transition"
          >
            Email khaitranquang614@gmail.com
          </a>
        </div>
      </section>
    </main>
  );
}
