const About = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Hero Section */}
      <section className="bg-linear-to-r from-blue-600 to-indigo-700 text-white py-16 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            About <span className="text-yellow-300">GameVerse</span>
          </h1>
          <p className="text-lg md:text-xl max-w-2xl mx-auto opacity-90">
            Welcome to GameVerse — your ultimate destination for discovering,
            exploring, and downloading the most exciting games on the planet!
          </p>
        </div>
      </section>

      {/* Company Story Section */}
      <section className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <img
            src="https://images.unsplash.com/photo-1758410473735-c76baff30a79?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1470"
            alt="Our Mission"
            className="rounded-2xl shadow-lg w-full object-cover"
          />
        </div>
        <div>
          <h2 className="text-3xl font-bold text-gray-800 mb-4">
            Our Mission 🎯
          </h2>
          <p className="text-gray-600 mb-4 leading-relaxed">
            At <span className="font-semibold text-blue-600">GameVerse</span>,
            our mission is to connect gamers worldwide with top-rated games —
            from trending action titles to relaxing puzzle adventures. We
            believe gaming is not just entertainment, but a way to explore new
            worlds, challenge your mind, and make friends across the globe.
          </p>
          <p className="text-gray-600 leading-relaxed">
            Founded by passionate developers and gamers, we aim to build a
            platform that’s fast, secure, and filled with great experiences for
            everyone.
          </p>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-white py-16">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-10">
            Why Choose GameVerse? 🚀
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-6 rounded-xl bg-gray-50 shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold mb-2 text-blue-600">
                🎮 Huge Game Library
              </h3>
              <p className="text-gray-600">
                Explore thousands of games across every genre — from classics to
                the newest releases.
              </p>
            </div>
            <div className="p-6 rounded-xl bg-gray-50 shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold mb-2 text-blue-600">
                ⚡ Fast & Secure Downloads
              </h3>
              <p className="text-gray-600">
                Our optimized servers ensure super-fast downloads with safe and
                verified content.
              </p>
            </div>
            <div className="p-6 rounded-xl bg-gray-50 shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold mb-2 text-blue-600">
                🌍 Global Community
              </h3>
              <p className="text-gray-600">
                Join millions of gamers worldwide — share, compete, and explore
                together.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
