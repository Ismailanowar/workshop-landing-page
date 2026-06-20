const Hero = () => {
  return (
    <section className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-20">
      <div className="max-w-6xl mx-auto px-4 text-center">
        <p className="inline-block bg-white/20 px-4 py-2 rounded-full text-sm mb-4">
          Summer 2026 • Online Workshop
        </p>

        <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
          AI & Robotics Summer Workshop
        </h1>

        <p className="text-lg md:text-xl max-w-3xl mx-auto mb-8 text-blue-100">
          A fun and interactive 4-week online workshop where kids learn the
          basics of Artificial Intelligence and Robotics through hands-on
          projects, guided activities, and live sessions.
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <a
  href="#registration"
  className="bg-white text-blue-700 font-semibold px-6 py-3 rounded-lg hover:bg-blue-50 transition"
>
  Enroll Now
</a>

   <a
  href="#workshop-details"
  className="border border-white px-6 py-3 rounded-lg hover:bg-white hover:text-blue-700 transition"
>
  View Details
</a>
        </div>
      </div>
    </section>
  );
};

export default Hero;