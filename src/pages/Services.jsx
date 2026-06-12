import Navbar from "../components/Navbar";

function Services() {
  return (
    <>
      <Navbar />

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">

          <h1 className="text-5xl font-bold text-center mb-12">
            Our GIS Services
          </h1>

          <div className="grid md:grid-cols-3 gap-8">

            <div className="bg-white p-8 rounded-2xl shadow-lg">
              <h3 className="text-2xl font-bold text-green-700">
                Soil Nutrient Mapping
              </h3>
              <p className="mt-4">
                IDW, Kriging and fertility mapping.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg">
              <h3 className="text-2xl font-bold text-green-700">
                Remote Sensing Analysis
              </h3>
              <p className="mt-4">
                NDVI, SAVI, EVI and crop monitoring.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg">
              <h3 className="text-2xl font-bold text-green-700">
                Drone Data Processing
              </h3>
              <p className="mt-4">
                Orthomosaic and vegetation analysis.
              </p>
            </div>

          </div>

        </div>
      </section>
    </>
  );
}

export default Services;