import React, { useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import {
    FaUser,
    FaEnvelope,
    FaPhoneAlt,
    FaCalendarAlt,
    FaClock,
    FaPaperPlane,
    FaRegCommentDots,
} from "react-icons/fa";

function Appointment() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        date: "",
        time: "",
        message: "",
    });

    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData((prev) => ({
            ...prev,
            [e.target.name]: e.target.value,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (
            !formData.name ||
            !formData.email ||
            !formData.phone ||
            !formData.date
        ) {
            toast.error("Please fill all required fields");
            return;
        }

        try {
            setLoading(true);

            const { data } = await axios.post(
                "http://localhost:5000/api/appointment",
                formData
            );
            if (data.success) {
                toast.success("Appointment Booked Successfully ❤️");

                setFormData({
                    name: "",
                    email: "",
                    phone: "",
                    date: "",
                    time: "",
                    message: ""
                })
            } else {
                toast.error(data.message || "Something went wrong");
            }
        } catch (error) {
            console.error(error);
            toast.error(
                error.response?.data?.message ||
                error.message ||
                "Backend Connection Failed");
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <ToastContainer
                position="top-right"
                autoClose={3000}
                theme="dark"
            />

            <motion.section
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8 }}
                className="relative min-h-screen overflow-hidden bg-gradient-to-br from-slate-950 via-indigo-950 to-black flex items-center justify-center px-6 py-20"
            >
                {/* Background Glow */}
                <div className="absolute top-0 left-0 w-72 h-72 bg-cyan-500/20 rounded-full blur-3xl"></div>

                <div className="absolute bottom-0 right-0 w-80 h-80 bg-fuchsia-600/20 rounded-full blur-3xl"></div>

                <div className="absolute inset-0 opacity-20">
                    <div className="absolute top-20 left-20 w-2 h-2 rounded-full bg-cyan-400 animate-ping"></div>

                    <div className="absolute top-40 right-40 w-3 h-3 rounded-full bg-pink-400 animate-pulse"></div>

                    <div className="absolute bottom-32 left-1/3 w-2 h-2 rounded-full bg-blue-400 animate-bounce"></div>
                </div>

                <div className="relative w-full max-w-7xl grid lg:grid-cols-2 gap-12 items-center">
                    {/* LEFT SIDE */}
                    <motion.div
                        initial={{ x: -60, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ duration: 0.8 }}
                    >
                        <p className="uppercase tracking-[5px] text-cyan-400 font-semibold">
                            Appointment
                        </p>

                        <h1 className="text-5xl lg:text-6xl font-extrabold text-white mt-5 leading-tight">
                            Start Your
                            <br />
                            Wellness
                            <span className="text-cyan-400"> Journey.</span>
                        </h1>

                        <p className="mt-8 text-gray-400 text-lg leading-8 max-w-lg">
                            Book a private consultation with our professional therapist.
                            Every conversation is confidential and focused on your wellbeing.
                        </p>

                        <div className="mt-12 space-y-5">

                            <div className="flex items-center gap-5 bg-white/5 border border-white/10 rounded-2xl p-5">
                                <div className="w-14 h-14 rounded-full bg-cyan-500/20 flex items-center justify-center">
                                    <FaCalendarAlt className="text-cyan-400 text-xl" />
                                </div>

                                <div>
                                    <h3 className="text-white font-semibold">
                                        Flexible Scheduling
                                    </h3>

                                    <p className="text-gray-400">
                                        Morning • Evening • Weekend
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-center gap-5 bg-white/5 border border-white/10 rounded-2xl p-5">
                                <div className="w-14 h-14 rounded-full bg-pink-500/20 flex items-center justify-center">
                                    <FaPhoneAlt className="text-pink-400 text-xl" />
                                </div>

                                <div>
                                    <h3 className="text-white font-semibold">
                                        100% Private Session
                                    </h3>

                                    <p className="text-gray-400">
                                        Your privacy always comes first.
                                    </p>
                                </div>
                            </div>

                        </div>
                    </motion.div>

                    {/* RIGHT SIDE */}
                    <motion.div
                        initial={{ x: 60, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ duration: 0.8 }}
                        className="bg-white/10 backdrop-blur-2xl border border-white/10 rounded-3xl shadow-2xl p-8 lg:p-10 hover:scale-[1.02] hover:border-cyan-400/40 transition-all duration-500"
                    >
                        <h2 className="text-3xl font-bold text-white mb-2">
                            Book Your Appointment
                        </h2>

                        <p className="text-gray-400 mb-8">
                            Take the first step toward better mental wellness. Fill in your
                            details and we'll contact you shortly.
                        </p>

                        <form onSubmit={handleSubmit} className="space-y-6">
                            {/* Name & Email */}
                            <div className="grid md:grid-cols-2 gap-5">

                                <div className="relative">
                                    <FaUser className="absolute left-4 top-1/2 -translate-y-1/2 text-cyan-400" />
                                    <input
                                        type="text"
                                        name="name"
                                        required
                                        placeholder="Full Name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        className="w-full bg-white/5 border border-white/10 rounded-xl py-4 pl-12 pr-4 text-white placeholder-gray-400 focus:border-cyan-400 focus:outline-none"
                                    />
                                </div>

                                <div className="relative">
                                    <FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-cyan-400" />
                                    <input
                                        type="email"
                                        name="email"
                                        required
                                        placeholder="Email Address"
                                        value={formData.email}
                                        onChange={handleChange}
                                        className="w-full bg-white/5 border border-white/10 rounded-xl py-4 pl-12 pr-4 text-white placeholder-gray-400 focus:border-cyan-400 focus:outline-none"
                                    />
                                </div>

                            </div>

                            {/* Phone & Date */}
                            <div className="grid md:grid-cols-2 gap-5">

                                <div className="relative">
                                    <FaPhoneAlt className="absolute left-4 top-1/2 -translate-y-1/2 text-cyan-400" />
                                    <input
                                        type="tel"
                                        name="phone"
                                        required
                                        pattern="[0-9]{10}"
                                        maxLength={10}
                                        placeholder="Phone Number"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        className="w-full bg-white/5 border border-white/10 rounded-xl py-4 pl-12 pr-4 text-white focus:border-cyan-400 focus:outline-none"
                                    />
                                </div>

                                <div className="relative">
                                    <FaCalendarAlt className="absolute left-4 top-1/2 -translate-y-1/2 text-cyan-400" />
                                    <input
                                        type="date"
                                        name="date"
                                        required
                                        min={new Date().toISOString().split("T")[0]}
                                        value={formData.date}
                                        onChange={handleChange}
                                        className="w-full bg-white/5 border border-white/10 rounded-xl py-4 pl-12 pr-4 text-white focus:border-cyan-400 focus:outline-none"
                                    />
                                </div>

                            </div>

                            {/* Time */}
                            <div className="relative">
                                <FaClock className="absolute left-4 top-5 text-cyan-400" />

                                <input
                                    type="time"
                                    name="time"
                                    value={formData.time}
                                    onChange={handleChange}
                                    className="w-full bg-white/5 border border-white/10 rounded-xl py-4 pl-12 pr-4 text-white focus:border-cyan-400 focus:outline-none"
                                />
                            </div>

                            {/* Message */}
                            <div className="relative">
                                <FaRegCommentDots className="absolute left-4 top-5 text-cyan-400" />

                                <textarea
                                    rows="5"
                                    name="message"
                                    placeholder="Write your message..."
                                    value={formData.message}
                                    onChange={handleChange}
                                    className="w-full bg-white/5 border border-white/10 rounded-xl py-4 pl-12 pr-4 text-white placeholder-gray-400 focus:border-cyan-400 focus:outline-none resize-none"
                                />
                            </div>

                            {/* Button */}
                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full py-4 rounded-xl bg-gradient-to-r from-cyan-500 via-sky-500 to-indigo-600 text-white font-bold text-lg hover:scale-[1.02] transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-3"
                            >
                                <FaPaperPlane />
                                {loading ? "Booking Appointment..." : "Book Appointment"}
                            </button>

                            {/* Stats */}
                            <div className="mt-8 grid grid-cols-3 gap-4">

                                <div className="bg-white/5 border border-white/10 rounded-2xl p-4 text-center">
                                    <h3 className="text-3xl font-bold text-cyan-400">24/7</h3>
                                    <p className="text-gray-400 text-sm mt-2">Support</p>
                                </div>

                                <div className="bg-white/5 border border-white/10 rounded-2xl p-4 text-center">
                                    <h3 className="text-3xl font-bold text-pink-400">100%</h3>
                                    <p className="text-gray-400 text-sm mt-2">Private</p>
                                </div>

                                <div className="bg-white/5 border border-white/10 rounded-2xl p-4 text-center">
                                    <h3 className="text-3xl font-bold text-emerald-400">500+</h3>
                                    <p className="text-gray-400 text-sm mt-2">Sessions</p>
                                </div>

                            </div>

                        </form>
                    </motion.div>
                </div>
            </motion.section >
        </>
    );
}

export default Appointment;