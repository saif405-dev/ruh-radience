import React from "react";
import { useNavigate } from "react-router-dom";
import Button from "../components/Button";

const Services = () => {
  const navigate = useNavigate();

  const services = [
    {
      icon: "🧠",
      title: "Individual Therapy",
      desc: "Personalized one-on-one therapy sessions to help overcome anxiety, depression, and emotional challenges.",
    },
    {
      icon: "🌿",
      title: "Stress Management",
      desc: "Learn practical techniques to reduce stress and improve emotional balance.",
    },
    {
      icon: "❤️",
      title: "Relationship Counseling",
      desc: "Improve communication and build stronger relationships with expert guidance.",
    },
    {
      icon: "👨‍👩‍👧",
      title: "Family Therapy",
      desc: "Professional counseling to improve family communication and resolve conflicts.",
    },
    {
      icon: "💼",
      title: "Career Counseling",
      desc: "Professional guidance for career planning, workplace stress, and confidence building.",
    },
    {
      icon: "🧘",
      title: "Mindfulness Coaching",
      desc: "Practice meditation and mindfulness techniques to improve mental wellbeing.",
    },
  ];

  return (
    <div className="bg-[#050816] text-white min-h-screen">

      {/* Hero */}
      <section className="py-24 text-center px-6">

        <h1 className="text-5xl md:text-6xl font-bold">
          Our <span className="text-cyan-400">Services</span>
        </h1>

        <p className="text-gray-400 mt-6 max-w-3xl mx-auto">
          We provide professional mental health services to help you live a
          happier, healthier and stress-free life.
        </p>

      </section>

      {/* Service Cards */}

      <section className="pb-24 px-6">

        <div className="max-w-7xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {services.map((service, index) => (

            <div
              key={index}
              className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 hover:bg-cyan-500/10 hover:-translate-y-3 transition-all duration-500"
            >

              <div className="text-6xl">
                {service.icon}
              </div>

              <h2 className="text-2xl font-bold mt-6">
                {service.title}
              </h2>

              <p className="text-gray-400 mt-4 leading-7">
                {service.desc}
              </p>

              {/* Learn More Button */}
              <button
                onClick={() => navigate("/appointment")}
                className="mt-8 bg-cyan-500 hover:bg-cyan-600 text-white px-5 py-3 rounded-xl transition duration-300 w-full"
              >
                Learn More
              </button>

            </div>

          ))}

        </div>

      </section>

      {/* Statistics */}

      <section className="py-20 bg-white/5">

        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 px-6">

          <div className="text-center">
            <h2 className="text-5xl font-bold text-cyan-400">500+</h2>
            <p className="mt-3 text-gray-300">Happy Clients</p>
          </div>

          <div className="text-center">
            <h2 className="text-5xl font-bold text-cyan-400">20+</h2>
            <p className="mt-3 text-gray-300">Expert Therapists</p>
          </div>

          <div className="text-center">
            <h2 className="text-5xl font-bold text-cyan-400">98%</h2>
            <p className="mt-3 text-gray-300">Success Rate</p>
          </div>

          <div className="text-center">
            <h2 className="text-5xl font-bold text-cyan-400">24/7</h2>
            <p className="mt-3 text-gray-300">Support</p>
          </div>

        </div>

      </section>

      {/* CTA */}

      <section className="py-24 text-center px-6">

        <h2 className="text-5xl md:text-6xl font-bold">
          Ready to Start Your Healing Journey?
        </h2>

        <p className="text-gray-400 mt-6">
          Schedule your first therapy session with our professionals today.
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

export default Services;