const outcomes = [
  "Understand the basics of Artificial Intelligence and how it works",
  "Learn simple robotics concepts through beginner-friendly activities",
  "Build mini AI and automation projects with guided support",
  "Explore problem-solving and logical thinking through hands-on tasks",
  "Gain confidence in using technology creatively and responsibly",
  "Work on fun real-world challenges in a collaborative learning environment",
];

const LearningOutcomes = () => {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4">
        {/* Heading */}
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Learning Outcomes
          </h2>
          <p className="text-gray-600 mt-3 max-w-2xl mx-auto">
            By the end of this workshop, students will have a strong foundation
            in AI and Robotics along with practical project experience.
          </p>
        </div>

        {/* Outcomes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {outcomes.map((item, index) => (
            <div
              key={index}
             className="flex items-start gap-4 bg-white border border-gray-200 rounded-2xl p-5 shadow-sm hover:shadow-lg hover:-translate-y-1 transition duration-300"
            >
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-bold">
                ✓
              </div>

              <p className="text-gray-700 text-base leading-7">{item}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LearningOutcomes;