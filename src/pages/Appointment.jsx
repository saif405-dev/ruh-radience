import React, { useState } from "react";

function Appointment() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    time: "",
    message: "",
  });

  const [success, setSuccess] = useState("");

  // Handle Input Change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Submit Form
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.date) {
      alert("Please fill all required fields!");
      return;
    }

    try {
      const response = await fetch(
        "http://localhost:5000/api/appointment",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      const result = await response.json();

      if (result.success) {
        setSuccess(result.message);

        setFormData({
          name: "",
          email: "",
          phone: "",
          date: "",
          time: "",
          message: "",
        });
      } else {
        alert(result.message || "Failed to book appointment");
      }
    } catch (error) {
      console.error(error);
      alert("Cannot connect to backend!");
    }
  };

  return (
    <section className="min-h-screen bg-gradient-to-r from-indigo-900 via-purple-900 to-black flex justify-center items-center px-5 py-16">
      <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl shadow-2xl w-full max-w-3xl p-10">

        <h1 className="text-4xl font-bold text-center text-white mb-3">
          Book Appointment
        </h1>

        <p className="text-center text-gray-300 mb-8">
          Fill the form below and we will contact you soon.
        </p>

        {success && (
          <div className="bg-green-500 text-white text-center rounded-lg py-3 mb-6">
            {success}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">

          <div className="grid md:grid-cols-2 gap-5">

            <div>
              <label className="text-white block mb-2">
                Full Name *
              </label>

              <input
                type="text"
                name="name"
                placeholder="Enter your name"
                value={formData.name}
                onChange={handleChange}
                className="w-full rounded-xl bg-white/20 border border-white/20 p-3 text-white placeholder-gray-300 outline-none focus:ring-2 focus:ring-pink-500"
              />
            </div>

            <div>
              <label className="text-white block mb-2">
                Email *
              </label>

              <input
                type="email"
                name="email"
                placeholder="example@gmail.com"
                value={formData.email}
                onChange={handleChange}
                className="w-full rounded-xl bg-white/20 border border-white/20 p-3 text-white placeholder-gray-300 outline-none focus:ring-2 focus:ring-pink-500"
              />
            </div>

          </div>

          <div className="grid md:grid-cols-2 gap-5">

            <div>
              <label className="text-white block mb-2">
                Phone
              </label>

              <input
                type="text"
                name="phone"
                placeholder="9876543210"
                value={formData.phone}
                onChange={handleChange}
                className="w-full rounded-xl bg-white/20 border border-white/20 p-3 text-white placeholder-gray-300 outline-none focus:ring-2 focus:ring-pink-500"
              />
            </div>

            <div>
              <label className="text-white block mb-2">
                Date *
              </label>

              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                className="w-full rounded-xl bg-white/20 border border-white/20 p-3 text-white outline-none focus:ring-2 focus:ring-pink-500"
              />
            </div>

          </div>

          <div>
            <label className="text-white block mb-2">
              Time
            </label>

            <input
              type="time"
              name="time"
              value={formData.time}
              onChange={handleChange}
              className="w-full rounded-xl bg-white/20 border border-white/20 p-3 text-white outline-none focus:ring-2 focus:ring-pink-500"
            />
          </div>

          <div>
            <label className="text-white block mb-2">
              Message
            </label>

            <textarea
              rows="5"
              name="message"
              placeholder="Write your message..."
              value={formData.message}
              onChange={handleChange}
              className="w-full rounded-xl bg-white/20 border border-white/20 p-3 text-white placeholder-gray-300 outline-none focus:ring-2 focus:ring-pink-500"
            ></textarea>
          </div>

          <button
            type="submit"
            className="w-full bg-pink-600 hover:bg-pink-700 transition duration-300 py-4 rounded-xl text-white font-bold text-lg"
          >
            Book Appointment
          </button>

        </form>

      </div>
    </section>
  );
}

export default Appointment;