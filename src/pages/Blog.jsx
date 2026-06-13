import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";

function Blog() {
  return (
    <>
      <Navbar />

      {/* Hero */}
      <section className="bg-green-700 text-white py-24">

        <div className="max-w-6xl mx-auto px-6 text-center">

          <div className="text-6xl mb-4">📝</div>

          <h1 className="text-5xl md:text-7xl font-bold">
            Verdant GIS Blog
          </h1>

          <p className="mt-6 text-xl text-green-100 max-w-3xl mx-auto">
            Insights, tutorials, GIS workflows, remote sensing applications,
            precision agriculture techniques and research updates.
          </p>

        </div>

      </section>

      {/* Coming Soon */}
      <section className="py-24 bg-gray-100">

        <div className="max-w-6xl mx-auto px-6">

          <div className="bg-white rounded-3xl shadow-xl p-12 text-center">

            <div className="text-7xl mb-6">🚀</div>

            <h2 className="text-5xl font-bold">
              Blog Launching Soon
            </h2>

            <p className="mt-6 text-gray-600 text-xl max-w-3xl mx-auto">
              We are preparing valuable GIS, Remote Sensing and Precision
              Agriculture content for students, researchers and professionals.
            </p>

          </div>

        </div>

      </section>

      {/* Upcoming Topics */}
      <section className="py-24 bg-white">

        <div className="max-w-7xl mx-auto px-6">

          <h2 className="text-5xl font-bold text-center mb-16">
            Upcoming Articles
          </h2>

          <div className="grid md:grid-cols-3 gap-8">

            <div className="bg-gray-50 p-8 rounded-2xl shadow-lg">
              <div className="text-5xl mb-4">🛰️</div>
              <h3 className="text-2xl font-bold">
                Sentinel-2 Image Processing
              </h3>
              <p className="mt-4 text-gray-600">
                Step-by-step guide to processing Sentinel-2 imagery for
                agricultural applications.
              </p>
            </div>

            <div className="bg-gray-50 p-8 rounded-2xl shadow-lg">
              <div className="text-5xl mb-4">🌱</div>
              <h3 className="text-2xl font-bold">
                NDVI for Crop Monitoring
              </h3>
              <p className="mt-4 text-gray-600">
                Learn how NDVI can help assess crop health and productivity.
              </p>
            </div>

            <div className="bg-gray-50 p-8 rounded-2xl shadow-lg">
              <div className="text-5xl mb-4">🗺️</div>
              <h3 className="text-2xl font-bold">
                QGIS for Agriculture Research
              </h3>
              <p className="mt-4 text-gray-600">
                Practical GIS workflows for thesis work and agricultural studies.
              </p>
            </div>

          </div>

        </div>

      </section>

      {/* Newsletter */}
      <section className="py-20 bg-green-700 text-white">

        <div className="max-w-4xl mx-auto text-center px-6">

          <h2 className="text-4xl font-bold">
            Stay Updated
          </h2>

          <p className="mt-4 text-lg text-green-100">
            Follow Verdant GIS for upcoming articles, GIS tutorials and
            remote sensing insights.
          </p>

          <Link to="/request-quote">
            <button className="mt-8 bg-white text-green-700 px-8 py-4 rounded-xl font-bold">
              Contact Us
            </button>
          </Link>

        </div>

      </section>
    </>
  );
}

export default Blog;