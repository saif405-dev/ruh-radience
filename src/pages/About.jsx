import React from "react";
import { useNavigate } from "react-router-dom";
import Button from "../components/Button";

const About = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-[#050816] text-white overflow-hidden">

      {/* HERO */}
      <section className="relative py-28 px-6">

        <div className="absolute inset-0">
          <div className="absolute w-[450px] h-[450px] bg-cyan-500 blur-[170px] opacity-20 rounded-full -left-20 top-0"></div>
          <div className="absolute w-[450px] h-[450px] bg-purple-600 blur-[170px] opacity-20 rounded-full right-0 bottom-0"></div>
        </div>

        <div className="relative max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">

          {/* LEFT IMAGE */}

          <div className="relative">

            <img
              src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a9?auto=format&fit=crop&w=900&q=80"
              alt="Psychologist"
              className="rounded-[35px] shadow-2xl"
            />

            <div className="absolute -bottom-8 -right-8 bg-cyan-500 text-black px-8 py-6 rounded-3xl font-bold text-2xl shadow-xl">
              10+ Years
              <br />
              Experience
            </div>

          </div>

          {/* RIGHT */}

          <div>

            <span className="px-5 py-2 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500">
              About Ruh & Radiance
            </span>

            <h1 className="text-6xl font-extrabold mt-8 leading-tight">
              Creating
              <span className="text-cyan-400"> Better </span>
              Mental Wellness
            </h1>

            <p className="text-gray-300 mt-8 leading-8 text-lg">
              Ruh & Radiance is dedicated to helping people improve their
              emotional wellbeing through evidence-based therapy, professional
              psychologists and compassionate care.
            </p>

            <p className="text-gray-400 mt-6 leading-8">
              We believe every individual deserves a safe space where they can
              openly express themselves, heal emotional wounds, and grow into
              the best version of themselves.
            </p>

            <div className="grid grid-cols-2 gap-6 mt-10">

              <div className="bg-white/5 border border-white/10 rounded-3xl p-6">
                <h2 className="text-4xl font-bold text-cyan-400">500+</h2>
                <p className="text-gray-300 mt-2">Happy Clients</p>
              </div>

              <div className="bg-white/5 border border-white/10 rounded-3xl p-6">
                <h2 className="text-4xl font-bold text-cyan-400">20+</h2>
                <p className="text-gray-300 mt-2">Expert Therapists</p>
              </div>

            </div>

          </div>

        </div>

      </section>

      {/* MISSION */}

      <section className="py-24 px-6">

        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10">

          <div className="bg-white/5 backdrop-blur-xl rounded-3xl border border-white/10 p-10">

            <div className="text-5xl mb-6">🎯</div>

            <h2 className="text-3xl font-bold">
              Our Mission
            </h2>

            <p className="text-gray-300 mt-6 leading-8">
              To provide affordable, confidential and high-quality mental
              healthcare that empowers individuals to overcome emotional
              challenges and live fulfilling lives.
            </p>

          </div>

          <div className="bg-white/5 backdrop-blur-xl rounded-3xl border border-white/10 p-10">

            <div className="text-5xl mb-6">🌍</div>

            <h2 className="text-3xl font-bold">
              Our Vision
            </h2>

            <p className="text-gray-300 mt-6 leading-8">
              To become the most trusted mental wellness platform by combining
              compassionate professionals with modern technology and innovative
              therapy solutions.
            </p>

          </div>

        </div>


      </section>

      {/* WHY CHOOSE */}

      <section className="py-24 px-6">

        <div className="max-w-7xl mx-auto">

          <h2 className="text-center text-5xl font-bold mb-16">
            Why Choose Us
          </h2>

          <div className="grid md:grid-cols-3 gap-8">

            {[
              "Licensed Therapists",
              "Confidential Sessions",
              "Personalized Treatment",
              "Online Consultation",
              "Affordable Pricing",
              "24/7 Support",
            ].map((item, index) => (

              <div
                key={index}
                className="bg-white/5 border border-white/10 rounded-3xl p-8 hover:bg-cyan-500/10 transition-all duration-500 hover:-translate-y-2"
              >

                <div className="text-5xl mb-5">💙</div>

                <h3 className="text-2xl font-bold">
                  {item}
                </h3>

                <p className="text-gray-400 mt-5">
                  Premium quality psychological support focused on your
                  emotional growth and mental wellbeing.
                </p>

              </div>

            ))}

          </div>

        </div>

      </section>

      {/* CTA */}

      <section className="py-24 text-center px-6">

        <h2 className="text-6xl font-bold">
          Let's Begin Your Healing Journey
        </h2>

        <p className="text-gray-300 mt-6 text-xl">
          Take the first step towards a healthier and happier life.
        </p>

        <div className="mt-10">

          <Button
            text="Book Appointment"
            onClick={() => navigate("/appointment")}
          />

        </div>

      </section>

    </div>
  );
};

export default About;