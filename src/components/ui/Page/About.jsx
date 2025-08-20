import React from "react";
import { FaCheckCircle, FaBullseye, FaLightbulb } from "react-icons/fa";
import { motion } from "framer-motion";

const About = () => {
  return (
    <div className="flex justify-center rounded-lg mt-10 ">
    <div className="bg-gray-50 min-h-screen">
      {/* Welcome Section */}
      <section className="text-center p-8 bg-gradient-to-r rounded-lg from-red-400 to-indigo-600 text-white">
        <motion.h1
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-bold mb-4 "
        >
          Welcome to Zaptro
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="max-w-2xl mx-auto text-lg"
        >
          We are passionate about delivering innovative solutions that empower
          businesses and individuals to achieve their full potential.
        </motion.p>
      </section>

      <div className="p-6 md:p-12 space-y-16 max-w-6xl mx-auto">
        {/* Our Mission */}
        <motion.section
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row items-center gap-8"
        >
          <img
            src="https://swanthanass.org/wp-content/uploads/2022/09/our-mission.jpg"
            alt="Mission"
            className=" shadow-lg w-[200px] h-[150px] rounded-3xl"
          />
          <div>
            <h2 className="text-2xl font-semibold text-red-500 mb-3 flex items-center gap-2">
              <FaBullseye className="text-blue-600" /> Our Mission
            </h2>
            <p className="text-gray-600">
              At Zaptro, our mission is to provide high-quality, affordable, and
              sustainable technology solutions that help our clients thrive in a
              competitive market. We strive to bridge the gap between technology
              and people, making innovation accessible for all.
            </p>
          </div>
        </motion.section>

        {/* Why Choose Zaptro */}
        <motion.section
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-2xl font-semibold text-red-500 mb-3 text-center">
            Why Choose Zaptro?
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              "Expert team with years of industry experience",
              "Customer-first approach and personalized solutions",
              "Cutting-edge technology and innovation",
              "Affordable pricing with transparent process",
              "Reliable support and long-term partnerships",
            ].map((point, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.05 }}
                className="flex items-start gap-3 p-4 bg-white rounded-lg shadow hover:shadow-md"
              >
                <FaCheckCircle className="text-green-500 mt-1" />
                <p className="text-gray-700">{point}</p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Our Vision */}
        <motion.section
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row items-center gap-8"
        >
          <div>
            <h2 className="text-2xl font-semibold text-red-500 mb-3 flex items-center gap-2">
              <FaLightbulb className="text-yellow-500" /> Our Vision
            </h2>
            <p className="text-gray-600">
              Our vision is to be a global leader in delivering innovative
              solutions that transform lives and businesses. We aim to create a
              world where technology works for everyone, fostering growth,
              sustainability, and positive change.
            </p>
          </div>
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQjGN9XwjmAhuZZVSudv-eL4s4KFTFRqnvQUQ&s"
            alt="Vision"
            className="rounded-3xl shadow-lg w-[200px] h-[150px]"
          />
        </motion.section>
      </div>
    </div>
    </div>
  );
};

export default About;
