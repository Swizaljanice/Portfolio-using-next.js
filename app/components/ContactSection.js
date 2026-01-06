"use client";

import { useState } from "react";
import emailjs from "emailjs-com";
import { FaEnvelope, FaGithub, FaLinkedin } from "react-icons/fa";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    email: "",
    name: "",
    message: "",
  });

  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .send(
        "service_lb7zx6d",
        "template_fepiq5d",
        {
          from_name: formData.name,
          from_email: formData.email,
          message: formData.message,
        },
        "v95jMuqkfN1hX8uf1"
      )
      .then(
        () => {
          setStatus("Message sent successfully ");
          setFormData({ email: "", name: "", message: "" });
        },
        () => {
          setStatus("Something went wrong Please try again.");
        }
      );
  };

  return (
    <section
      id="contact"
      className="relative min-h-screen px-10 py-28 text-center overflow-hidden"
    >
     
      <h2 className="text-5xl font-semibold text-pinkDark mb-4 animate-slideUp">
        Hey there!
      </h2>

      <p className="max-w-2xl mx-auto text-lg mb-12 animate-slideUp delay-100">
        Collab? Code? Coffee? Compliments? Whatever you're here for, my inbox is
        open. Drop me a message and I'll get back to you soon!
      </p>

   
      <div className="flex justify-center gap-10 mb-14 animate-slideUp delay-200">
        <div className="flex items-center gap-2">
          <FaEnvelope className="text-pinkButton" />
          swizaljanice100@gmail.com
        </div>
        <div className="flex items-center gap-2">
          <FaGithub className="text-pinkButton" />
          Swizaljanice
        </div>
        <div className="flex items-center gap-2">
          <FaLinkedin className="text-pinkButton" />
          Swizal Dsouza
        </div>
      </div>

     
      <div className="max-w-3xl mx-auto bg-pinkLight/90 backdrop-blur-md rounded-2xl p-10 shadow-2xl">
        <form onSubmit={sendEmail} className="space-y-6">
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter Your Email"
            required
            className="w-full
  px-5 py-4
  rounded-lg
  bg-white/80
  text-pinkDark
  placeholder:text-pinkDark/60
  outline-none
  backdrop-blur-md
  border border-pinkButton/30
  focus:border-pinkButton
  focus:ring-2 focus:ring-pinkButton/40
  transition"
          />

          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter Your Name"
            required
            className="w-full
  px-5 py-4
  rounded-lg
  bg-white/80
  text-pinkDark
  placeholder:text-pinkDark/60
  outline-none
  backdrop-blur-md
  border border-pinkButton/30
  focus:border-pinkButton
  focus:ring-2 focus:ring-pinkButton/40
  transition"
          />

          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            rows="5"
            placeholder="What's up?"
            required
            className="w-full
  px-5 py-4
  rounded-lg
  bg-white/80
  text-pinkDark
  placeholder:text-pinkDark/60
  outline-none
  backdrop-blur-md
  border border-pinkButton/30
  focus:border-pinkButton
  focus:ring-2 focus:ring-pinkButton/40
  transition"
          />

          <button
            type="submit"
            className="w-full py-3 rounded-full bg-pinkButton text-white font-medium hover:scale-105 transition"
          >
            Send
          </button>

          {status && (
            <p className="mt-4 text-pinkButton font-medium">
              {status}
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
