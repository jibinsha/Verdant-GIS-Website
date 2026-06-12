import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";

function Store() {
  return (
    <>
      <Navbar />

      {/* HERO */}
      <section className="bg-gradient-to-b from-green-800 to-green-700 text-white min-h-screen flex items-center">

        <div className="max-w-7xl mx-auto px-6 text-center">

          <div className="inline-block bg-white/20 backdrop-blur-md px-5 py-2 rounded-full border border-white/20">
            🚀 GIS STORE LAUNCHING SOON
          </div>

          <h1 className="text-4xl md:text-7xl font-bold mt-8">
            Verdant GIS Store
          </h1>

          <p className="mt-6 text-2xl text-green-100 max-w-4xl mx-auto">
            Premium GIS Maps, Agricultural Datasets,
            Remote Sensing Products and Research Resources
            — All in One Place.
          </p>

          <div className="mt-12 grid grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto">

            <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/20">
              <h3 className="text-4xl font-bold">00</h3>
              <p className="text-green-100">Days</p>
            </div>

            <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/20">
              <h3 className="text-4xl font-bold">00</h3>
              <p className="text-green-100">Hours</p>
            </div>

            <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/20">
              <h3 className="text-4xl font-bold">00</h3>
              <p className="text-green-100">Minutes</p>
            </div>

            <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/20">
              <h3 className="text-4xl font-bold">00</h3>
              <p className="text-green-100">Seconds</p>
            </div>

          </div>

          <div className="mt-12 flex justify-center gap-5 flex-wrap">

            <Link to="/request-quote">
              <button className="bg-white text-green-700 px-8 py-4 rounded-xl font-bold text-lg hover:scale-105 transition">
                Request GIS Work
              </button>
            </Link>

            <Link to="/">
              <button className="border border-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-white hover:text-green-700 transition">
                Back Home
              </button>
            </Link>

          </div>

        </div>

      </section>

      {/* WHAT'S COMING */}
      <section className="py-24 bg-white">

        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center mb-16">

            <h2 className="text-5xl font-bold">
              What's Coming?
            </h2>

            <p className="text-gray-600 text-xl mt-4">
              Professional GIS products for researchers,
              consultants and agricultural professionals.
            </p>

          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

            <div className="bg-white border border-gray-100 rounded-3xl p-10 shadow-xl hover:-translate-y-3 hover:shadow-2xl transition">

              <div className="text-6xl mb-6">🗺️</div>

              <h3 className="text-3xl font-bold">
                GIS Maps
              </h3>

              <p className="text-gray-600 mt-4">
                Ready-to-use thematic maps, soil maps,
                watershed maps and project maps.
              </p>

            </div>

            <div className="bg-white border border-gray-100 rounded-3xl p-10 shadow-xl hover:-translate-y-3 hover:shadow-2xl transition">

              <div className="text-6xl mb-6">🌍</div>

              <h3 className="text-3xl font-bold">
                Spatial Datasets
              </h3>

              <p className="text-gray-600 mt-4">
                Agriculture, climate, land use,
                soil and environmental GIS datasets.
              </p>

            </div>

            <div className="bg-white border border-gray-100 rounded-3xl p-10 shadow-xl hover:-translate-y-3 hover:shadow-2xl transition">

              <div className="text-6xl mb-6">🛰️</div>

              <h3 className="text-3xl font-bold">
                Satellite Products
              </h3>

              <p className="text-gray-600 mt-4">
                NDVI, SAVI, EVI,
                crop health and remote sensing outputs.
              </p>

            </div>

          </div>

        </div>

      </section>

      {/* CTA */}
      <section className="py-20 bg-gray-100">

        <div className="max-w-5xl mx-auto px-6">

          <div className="bg-green-700 rounded-3xl text-center text-white p-16 shadow-2xl">

            <h2 className="text-5xl font-bold">
              Need GIS Solutions Today?
            </h2>

            <p className="mt-6 text-xl text-green-100">
              While our GIS Store is under development,
              Verdant GIS provides custom GIS mapping,
              remote sensing analysis and precision
              agriculture services.
            </p>

            <Link to="/request-quote">
              <button className="mt-10 bg-white text-green-700 px-10 py-4 rounded-xl font-bold text-lg hover:scale-105 transition">
                Request a Quote
              </button>
            </Link>

          </div>

        </div>

      </section>
    </>
  );
}

export default Store;