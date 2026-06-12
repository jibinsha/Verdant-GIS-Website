import QuoteForm from "../components/QuoteForm";

import {
  Mail,
  Phone,
  MapPin,
  CheckCircle,
  Clock,
} from "lucide-react";

function RequestQuote() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-green-700 text-white py-12">
        <div className="max-w-6xl mx-auto text-center px-6">
          <h1 className="text-5xl md:text-4xl md:text-6xl font-bold">
            Request a GIS Quote
          </h1>

          <p className="mt-4 text-lg md:text-xl text-green-100">
            Custom GIS, Remote Sensing & Precision Agriculture Solutions
          </p>
        </div>
      </section>

      {/* Main Section */}
      <section className="py-20 bg-gray-100">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-3 gap-10 px-6 items-stretch">

          {/* Left Contact Card */}
          <div className="bg-white p-8 rounded-3xl shadow-xl">

            <h2 className="text-4xl font-bold text-green-700 mb-8">
              Contact Us
            </h2>

            {/* Response Time */}
            <div className="bg-green-50 border border-green-100 rounded-2xl p-4 mb-8 flex items-center gap-3">
              <Clock size={20} className="text-green-700" />
              <span className="text-green-700 font-medium">
                Response within 24 Hours
              </span>
            </div>

            <div className="space-y-8">

              {/* Email */}
              <div className="flex gap-4">
                <div className="bg-green-100 p-3 rounded-xl h-fit">
                  <Mail size={22} className="text-green-700" />
                </div>

                <div>
                  <h4 className="font-semibold text-lg">Email</h4>

                  <a
                    href="mailto:verdantelevate@gmail.com"
                    className="text-gray-600 hover:text-green-700"
                  >
                    verdantelevate@gmail.com
                  </a>
                </div>
              </div>

              {/* Phone */}
              <div className="flex gap-4">
                <div className="bg-green-100 p-3 rounded-xl h-fit">
                  <Phone size={22} className="text-green-700" />
                </div>

                <div>
                  <h4 className="font-semibold text-lg">Phone</h4>

                  <a
                    href="tel:+917306695292"
                    className="text-gray-600 hover:text-green-700"
                  >
                    +91 73066 95292
                  </a>
                </div>
              </div>

              {/* Location */}
              <div className="flex gap-4">
                <div className="bg-green-100 p-3 rounded-xl h-fit">
                  <MapPin size={22} className="text-green-700" />
                </div>

                <div>
                  <h4 className="font-semibold text-lg">Location</h4>

                  <p className="text-gray-600">
                    Kerala, India
                  </p>
                </div>
              </div>

            </div>

            <div className="border-t my-10"></div>

            {/* Why Choose */}
            <h3 className="text-2xl font-bold mb-6">
              Why Choose Verdant GIS?
            </h3>

            <div className="space-y-4">

              <div className="flex items-center gap-3">
                <CheckCircle
                  size={20}
                  className="text-green-600"
                />
                <span>Soil Nutrient Mapping</span>
              </div>

              <div className="flex items-center gap-3">
                <CheckCircle
                  size={20}
                  className="text-green-600"
                />
                <span>Remote Sensing Analysis</span>
              </div>

              <div className="flex items-center gap-3">
                <CheckCircle
                  size={20}
                  className="text-green-600"
                />
                <span>NDVI & Satellite Mapping</span>
              </div>

              <div className="flex items-center gap-3">
                <CheckCircle
                  size={20}
                  className="text-green-600"
                />
                <span>Precision Agriculture</span>
              </div>

              <div className="flex items-center gap-3">
                <CheckCircle
                  size={20}
                  className="text-green-600"
                />
                <span>Research & Thesis Maps</span>
              </div>

              <div className="flex items-center gap-3">
                <CheckCircle
                  size={20}
                  className="text-green-600"
                />
                <span>Custom GIS Solutions</span>
              </div>

            </div>

          </div>

          {/* Right Form */}
          <div className="lg:col-span-2">
            <QuoteForm />
          </div>

        </div>
      </section>
    </>
  );
}

export default RequestQuote;