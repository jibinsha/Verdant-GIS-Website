import Navbar from "../components/Navbar";
import heroImage from "../assets/hero-bg.jpg";
import { Link } from "react-router-dom";
function Home() {
  return (
    <>
      <Navbar />

      <section
        style={{
          backgroundImage: `url(${heroImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
        className="h-[85vh] relative"
      >
        <div className="absolute inset-0 bg-black/60"></div>

        <div className="relative z-10 h-full flex flex-col justify-center items-center text-white text-center px-4">
          <h1 className="text-4xl md:text-6xl font-bold max-w-5xl">
            GIS & Remote Sensing Solutions for Agriculture
          </h1>
          
          <p className="mt-6 text-lg md:text-xl">
            Mapping • Spatial Analysis • Precision Agriculture
          </p>

          <div className="mt-8 flex flex-col md:flex-row gap-4">
            <Link to="/request-quote">
            <button className="bg-green-600 px-6 py-3 rounded-lg">
              Get Quote
            </button>
            </Link>
            <button className="border border-white px-6 py-3 rounded-lg">
              Browse GIS Data
            </button>
          </div>
        </div>
      </section>
<section id="services" className="py-20 bg-white">

  <h2 className="text-4xl font-bold text-center mb-12">
    Our GIS Services
  </h2>

  <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8 px-6">

    <div className="p-8 bg-white rounded-2xl shadow-lg hover:shadow-2xl hover:-translate-y-2 transition duration-300">

  <h3 className="text-2xl font-bold text-green-700">
    Soil Nutrient Mapping
  </h3>

  <p className="mt-4 text-gray-600">
    Interpolation maps for soil fertility and nutrient management.
  </p>

</div>

    <div className="p-8 bg-white rounded-2xl shadow-lg hover:shadow-2xl hover:-translate-y-2 transition duration-300">
      <h3 className="text-2xl font-bold text-green-700">
        Remote Sensing Analysis
      </h3>
      <p className="mt-4 text-gray-600">
        NDVI, SAVI, EVI and crop monitoring using satellite imagery.
      </p>
    </div>

    <div className="p-8 bg-white rounded-2xl shadow-lg hover:shadow-2xl hover:-translate-y-2 transition duration-300">
      <h3 className="text-2xl font-bold text-green-700">
        Precision Agriculture
      </h3>
      <p className="mt-4 text-gray-600">
        Spatial analysis and management zone delineation.
      </p>
    </div>

  </div>

</section>
<section className="py-12 bg-green-700 text-white">

  <div className="max-w-6xl mx-auto px-6 text-center">

    <h2 className="text-4xl md:text-5xl font-bold mb-12">
      Why Choose Verdant GIS?
    </h2>

    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">

      <div>
        <h3 className="text-5xl font-bold">100+</h3>
        <p className="mt-2 text-lg">Maps Created</p>
      </div>

      <div>
        <h3 className="text-5xl font-bold">GIS</h3>
        <p className="mt-2 text-lg">Expert Analysis</p>
      </div>

      <div>
        <h3 className="text-5xl font-bold">RS</h3>
        <p className="mt-2 text-lg">Remote Sensing Solutions</p>
      </div>

      <div>
        <h3 className="text-5xl font-bold">24/7</h3>
        <p className="mt-2 text-lg">Support</p>
      </div>

    </div>

  </div>

</section>
<section className="py-16 bg-white">

  <h2 className="text-4xl font-bold text-center mb-12">
    How We Work
  </h2>

  <div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-8 text-center">

    <div>
      <h3 className="text-2xl font-bold text-green-700">1</h3>
      <p className="mt-3">Share Your Requirement</p>
    </div>

    <div>
      <h3 className="text-2xl font-bold text-green-700">2</h3>
      <p className="mt-3">Data Collection & Analysis</p>
    </div>

    <div>
      <h3 className="text-2xl font-bold text-green-700">3</h3>
      <p className="mt-3">GIS Processing</p>
    </div>

    <div>
      <h3 className="text-2xl font-bold text-green-700">4</h3>
      <p className="mt-3">Delivery & Support</p>
    </div>

  </div>

</section>
<section className="py-16 bg-gray-100">

  <h2 className="text-4xl font-bold text-center mb-12">
    Industries We Serve
  </h2>

  <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">

    <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl hover:-translate-y-1 transition duration-300 cursor-pointer">
      Agriculture
    </div>

    <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl hover:-translate-y-1 transition duration-300 cursor-pointer">
      Research & Academia
    </div>

    <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl hover:-translate-y-1 transition duration-300 cursor-pointer">
      Government Projects
    </div>

    <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl hover:-translate-y-1 transition duration-300 cursor-pointer">
      Environmental Studies
    </div>

    <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl hover:-translate-y-1 transition duration-300 cursor-pointer">
      Watershed Management
    </div>

    <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl hover:-translate-y-1 transition duration-300 cursor-pointer">
      Precision Agriculture
    </div>

  </div>

</section>
<section className="py-12 bg-green-800 text-white">

  <div className="max-w-6xl mx-auto text-center">

    <h2 className="text-3xl font-bold">
      Ready to Start Your GIS Project?
    </h2>

    <p className="mt-4">
      Contact Verdant GIS today for custom mapping and spatial analysis solutions.
    </p>
    <Link to="/request-quote">
    <button className="mt-6 bg-white text-green-800 px-8 py-3 rounded-lg font-bold">
      Contact Us
    </button>
    </Link>
  </div>

</section>
    </>
  );
}

export default Home;