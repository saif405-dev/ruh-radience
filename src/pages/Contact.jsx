import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../components/Button";

const Contact = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    alert("Thank you! Your message has been sent.");

    setFormData({
      name: "",
      email: "",
      subject: "",
      message: "",
    });
  };

  return (
    <div className="bg-[#050816] text-white min-h-screen overflow-hidden">

      {/* Background Blur */}
      <div className="absolute w-[450px] h-[450px] bg-cyan-500 blur-[170px] opacity-20 rounded-full -left-20 top-0"></div>

      <div className="absolute w-[450px] h-[450px] bg-purple-600 blur-[170px] opacity-20 rounded-full right-0 bottom-0"></div>

      <section className="relative py-24 px-6">

        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">

          {/* LEFT */}

          <div>

            <span className="px-5 py-2 rounded-full bg-cyan-500/20 border border-cyan-500 text-cyan-300">
              Contact Ruh & Radiance
            </span>

            <h1 className="text-6xl font-bold mt-8 leading-tight">
              We'd Love
              <br />
              To Hear
              <span className="text-cyan-400"> From You</span>
            </h1>

            <p className="text-gray-300 mt-8 leading-8 text-lg">
              Have questions about therapy, appointments or our services?
              Send us a message and our team will get back to you shortly.
            </p>

            <div className="mt-10 space-y-6">

              <div className="bg-white/5 border border-white/10 rounded-2xl p-5">
                <h3 className="font-bold text-cyan-400">📧 Email</h3>
                <p className="text-gray-300 mt-2">
                  ruhandradiance@gmail.com
                </p>
              </div>

              <div className="bg-white/5 border border-white/10 rounded-2xl p-5">
                <h3 className="font-bold text-cyan-400">📞 Phone</h3>
                <p className="text-gray-300 mt-2">
                  +91 8348381252
                </p>
              </div>

              <div className="bg-white/5 border border-white/10 rounded-2xl p-5">
                <h3 className="font-bold text-cyan-400">📍 Address</h3>
                <p className="text-gray-300 mt-2">
                  Indore, India
                </p>
              </div>

            </div>

          </div>

          {/* RIGHT */}

          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-10">

            <h2 className="text-3xl font-bold mb-8">
              Send Us A Message
            </h2>

            <form onSubmit={handleSubmit} className="space-y-5">

              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full bg-white/10 border border-white/10 rounded-xl p-4 text-white placeholder-gray-400 outline-none focus:border-cyan-400"
              />

              <input
                type="email"
                name="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full bg-white/10 border border-white/10 rounded-xl p-4 text-white placeholder-gray-400 outline-none focus:border-cyan-400"
              />

              <input
                type="text"
                name="subject"
                placeholder="Subject"
                value={formData.subject}
                onChange={handleChange}
                className="w-full bg-white/10 border border-white/10 rounded-xl p-4 text-white placeholder-gray-400 outline-none focus:border-cyan-400"
              />

              <textarea
                rows="5"
                name="message"
                placeholder="Write your message..."
                value={formData.message}
                onChange={handleChange}
                required
                className="w-full bg-white/10 border border-white/10 rounded-xl p-4 text-white placeholder-gray-400 outline-none focus:border-cyan-400"
              ></textarea>

              <Button
                  text="Send Message"
                     type="submit" /> 
                     
            </form>

          </div>

        </div>

      </section>

      {/* CTA */}

      <section className="pb-24 text-center">

        <h2 className="text-5xl font-bold">
          Need Immediate Support?
        </h2>

        <p className="text-gray-400 mt-6 text-lg">
          Book an appointment with our psychologists today.
        </p>

        <div className="mt-10 flex justify-center">

          <Button
            text="Book Appointment"
            onClick={() => navigate("/appointment")}
          />

        </div>

      </section>

    </div>
  );
};

export default Contact;