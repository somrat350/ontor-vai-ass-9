import React from "react";

const Newsletter = () => {
  return (
    <section className="mt-10 bg-linear-to-b from-slate-900 via-slate-800 to-slate-900 text-white py-16 px-5 md:px-10 rounded-xl">
      <div className="max-w-4xl mx-auto text-center">
        {/* Heading */}
        <h2 className="text-3xl md:text-4xl font-extrabold mb-4">
          📰 Stay Updated With <span className="text-blue-500">GameZone</span>
        </h2>
        <p className="text-gray-400 mb-8 text-sm md:text-base">
          Join our newsletter to get exclusive game deals, new releases, and
          special discounts delivered right to your inbox.
        </p>

        {/* Form */}
        <form
          onSubmit={(e) => e.preventDefault()}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <input
            type="email"
            required
            placeholder="Enter your email address"
            className="w-full sm:w-2/3 px-4 py-3 rounded-xl bg-slate-700 text-gray-200 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-300"
          />
          <button
            type="submit"
            className="w-full sm:w-auto px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 font-semibold transition-transform transform hover:scale-105"
          >
            Subscribe
          </button>
        </form>

        {/* Bottom Info */}
        <p className="text-gray-500 text-xs mt-6">
          🔒 We respect your privacy. Unsubscribe anytime.
        </p>
      </div>
    </section>
  );
};

export default Newsletter;
