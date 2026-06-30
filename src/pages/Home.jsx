import React from "react";
import { useNavigate } from "react-router-dom";
import Button from "../components/Button";

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-[#050816] text-white overflow-hidden">

      {/* ================= HERO ================= */}
      <section className="relative min-h-screen flex items-center justify-center px-6">

        {/* Background */}
        <div className="absolute inset-0">
          <div className="absolute w-96 h-96 bg-cyan-500 blur-[170px] opacity-20 rounded-full -top-24 -left-20 animate-pulse"></div>

          <div className="absolute w-[500px] h-[500px] bg-purple-600 blur-[180px] opacity-20 rounded-full bottom-0 right-0 animate-pulse"></div>

          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(221, 203, 190, 0.81),transparent_70%)]"></div>
        </div>

        <div className="relative z-10 max-w-7xl grid lg:grid-cols-2 gap-20 items-center">

          {/* LEFT */}
          <div>

            <span className="px-5 py-2 rounded-full bg-cyan-500/20 border border-cyan-500 text-cyan-300">
              Mental Wellness Platform
            </span>

            <h1 className="text-6xl md:text-7xl font-extrabold mt-8 leading-tight">
              Heal Your
              <br />

              <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
                Mind.
              </span>

              <br />

              Transform
              <br />
              Your Life.
            </h1>

            <p className="text-gray-300 mt-8 text-lg leading-8 max-w-xl">
              Professional psychologists helping you reduce anxiety,
              depression, stress and improve your emotional wellbeing through
              modern therapy sessions.
            </p>

            <div className="flex gap-5 mt-10 flex-wrap">

              <Button
                text="Book Appointment"
                onClick={() => navigate("/appointment")}
              />

              <button
                onClick={() => navigate("/appointment")}
                className="border border-white/20 px-8 py-3 rounded-xl hover:bg-white/10 transition"
              >
                Learn More
              </button>
            </div>

          </div>

          {/* RIGHT */}
          <div className="relative">

            <div className="backdrop-blur-3xl bg-white/10 border border-white/20 rounded-[35px] p-10 shadow-[0_0_80px_rgba(0,255,255,.15)]">

              <h2 className="text-3xl font-bold mb-8">
                Your Wellness Journey
              </h2>

              <div className="space-y-6">

                <div className="bg-white/10 p-5 rounded-2xl">
                  🧠 Anxiety Therapy
                </div>

                <div className="bg-white/10 p-5 rounded-2xl">
                  💙 Depression Counseling
                </div>

                <div className="bg-white/10 p-5 rounded-2xl">
                  🌿 Stress Management
                </div>

                <div className="bg-white/10 p-5 rounded-2xl">
                  ❤️ Relationship Guidance
                </div>

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* ================= STATS ================= */}

      <section className="py-24">

        <div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-8 px-6">

          {[
            ["500+", "Patients"],
            ["20+", "Experts"],
            ["98%", "Success Rate"],
            ["24/7", "Support"],
          ].map((item, index) => (
            <div
              key={index}
              className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-10 text-center hover:scale-105 transition"
            >
              <h2 className="text-5xl font-bold text-cyan-400">
                {item[0]}
              </h2>

              <p className="mt-3 text-gray-300">
                {item[1]}
              </p>
            </div>
          ))}

        </div>

      </section>

      {/* ================= SERVICES ================= */}

      <section className="py-28 px-6">

        <div className="max-w-7xl mx-auto">

          <h2 className="text-center text-5xl font-bold mb-16">
            Why Choose Ruh & Radiance
          </h2>

          <div className="grid md:grid-cols-3 gap-10">

            {[
              "Licensed Psychologists",
              "Online & Offline Therapy",
              "Confidential Sessions",
              "Affordable Pricing",
              "Personalized Care",
              "24x7 Support",
            ].map((service, index) => (
              <div
                key={index}
                className="bg-white/5 border border-white/10 rounded-3xl p-10 hover:bg-cyan-500/10 transition duration-500"
              >
                <div className="text-5xl mb-5">💙</div>

                <h3 className="text-2xl font-bold">
                  {service}
                </h3>

                <p className="text-gray-400 mt-5">
                  Experience premium psychological care with compassionate
                  professionals.
                </p>

              </div>
            ))}

          </div>

        </div>

      </section>

      {/* ================= TESTIMONIAL ================= */}

      <section className="py-24 bg-white/5">

        <div className="max-w-6xl mx-auto px-6 text-center">

          <h2 className="text-5xl font-bold mb-16">
            What Our Clients Say
          </h2>

          <div className="grid md:grid-cols-3 gap-8">

            {[
              "This platform changed my life.",
              "Amazing therapist and beautiful experience.",
              "Highly recommended for mental wellness.",
            ].map((text, index) => (
              <div
                key={index}
                className="bg-white/10 rounded-3xl p-8 border border-white/10"
              >
                <p className="text-gray-300 italic">
                  "{text}"
                </p>

                <h4 className="mt-6 font-bold">
                  ★★★★★
                </h4>

              </div>
            ))}

          </div>

        </div>

      </section>

      {/* ================= CTA ================= */}

      <section className="py-28 text-center px-6">

        <h2 className="text-6xl font-bold">
          Start Healing Today
        </h2>

        <p className="mt-8 text-xl text-gray-300">
          Book your first session with our experts.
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

export default Home;