"use client";

import React from "react";

const Contact: React.FC = () => {
  return (
    <section className="text-center space-y-4">
      <h2 className="text-3xl font-bold">Contact Us</h2>
      <p className="text-lg text-gray-700">
        You can reach us at: <span className="font-semibold">info@mywebsite.com</span>
      </p>
      <form className="max-w-md mx-auto bg-white shadow-md p-6 rounded-xl space-y-4">
        <input
          type="text"
          placeholder="Your Name"
          className="w-full border p-2 rounded"
        />
        <input
          type="email"
          placeholder="Your Email"
          className="w-full border p-2 rounded"
        />
        <textarea
          placeholder="Your Message"
          className="w-full border p-2 rounded"
        />
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Send Message
        </button>
      </form>
    </section>
  );
};

export default Contact;
