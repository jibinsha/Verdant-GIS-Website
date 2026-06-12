import { useState } from "react";
import emailjs from "@emailjs/browser";
import { FaCheckCircle } from "react-icons/fa";

function QuoteForm() {
  const [success, setSuccess] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    budget: "",
    description: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await emailjs.send(
        "service_6hbmgps",
        "template_z4c1b1o",
        formData,
        "O314exJoSrICapswI"
      );

      setSuccess(true);

      setFormData({
        name: "",
        email: "",
        phone: "",
        service: "",
        budget: "",
        description: "",
      });

      setTimeout(() => {
        setSuccess(false);
      }, 5000);

    } catch (error) {
      console.log(error);

      alert(
        "Status: " +
          error.status +
          "\nMessage: " +
          error.text
      );
    }
  };

  return (
    <div className="bg-white p-8 rounded-3xl shadow-xl h-full flex flex-col">

      {success && (
        <div className="mb-6 bg-green-50 border border-green-200 rounded-2xl p-5 flex items-center gap-4 shadow-sm">
          <FaCheckCircle className="text-green-600 text-4xl" />

          <div>
            <h3 className="font-bold text-green-700 text-lg">
              Request Submitted Successfully
            </h3>

            <p className="text-gray-600">
              Thank you for contacting Verdant GIS. We will review your
              requirements and get back to you shortly.
            </p>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          name="name"
          placeholder="Full Name"
          value={formData.name}
          onChange={handleChange}
          required
          className="w-full border-2 border-gray-200 p-3 md:p-4 rounded-xl mb-5 focus:outline-none focus:border-green-700 focus:ring-4 focus:ring-green-100 transition"
        />

        <input
          type="email"
          name="email"
          placeholder="Email Address"
          value={formData.email}
          onChange={handleChange}
          required
          className="w-full border-2 border-gray-200 p-4 rounded-xl mb-5 focus:outline-none focus:border-green-700 focus:ring-4 focus:ring-green-100 transition"
        />

        <input
          type="text"
          name="phone"
          placeholder="Phone Number / WhatsApp"
          value={formData.phone}
          onChange={handleChange}
          required
          className="w-full border-2 border-gray-200 p-4 rounded-xl mb-5 focus:outline-none focus:border-green-700 focus:ring-4 focus:ring-green-100 transition"
        />

        <select
          name="service"
          value={formData.service}
          onChange={handleChange}
          required
          className="w-full border-2 border-gray-200 p-4 rounded-xl mb-5 focus:outline-none focus:border-green-700 focus:ring-4 focus:ring-green-100 transition"
        >
          <option value="">Choose a Service</option>
          <option>GIS Services</option>
          <option>Remote Sensing Analysis</option>
          <option>Precision Agriculture</option>
          <option>Research & Thesis Mapping</option>
          <option>Custom GIS Project</option>
        </select>

        <input
          type="text"
          name="budget"
          placeholder="Estimated Budget (Optional)"
          value={formData.budget}
          onChange={handleChange}
          className="w-full border-2 border-gray-200 p-4 rounded-xl mb-5 focus:outline-none focus:border-green-700 focus:ring-4 focus:ring-green-100 transition"
        />

        <textarea
          name="description"
          rows="6"
          placeholder="Describe your project requirements..."
          value={formData.description}
          onChange={handleChange}
          required
          className="w-full border-2 border-gray-200 p-4 rounded-xl mb-5 focus:outline-none focus:border-green-700 focus:ring-4 focus:ring-green-100 transition"
        />

        <button
          type="submit"
          className="w-full bg-green-700 hover:bg-green-800 text-white py-4 rounded-xl font-bold text-lg transition duration-300"
        >
          Submit Request
        </button>

      </form>
    </div>
  );
}

export default QuoteForm;