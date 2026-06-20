const workshopInfo = [
  { label: "Age Group", value: "8–14 Years" },
  { label: "Duration", value: "4 Weeks" },
  { label: "Mode", value: "Online" },
  { label: "Fee", value: "₹2,999" },
  { label: "Start Date", value: "15 July 2026" },
];

const WorkshopDetails = () => {
  return (
    <section id="workshop-details" className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        {/* Section Heading */}
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Workshop Details
          </h2>
          <p className="text-gray-600 mt-3 max-w-2xl mx-auto">
            Everything you need to know about the AI & Robotics Summer Workshop
            before enrolling.
          </p>
        </div>

        {/* Details Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {workshopInfo.map((item, index) => (
            <div
              key={index}
             className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm hover:shadow-lg hover:-translate-y-1 transition duration-300"
            >
              <p className="text-sm font-medium text-gray-500 mb-2">
                {item.label}
              </p>
              <h3 className="text-xl font-semibold text-gray-900">
                {item.value}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WorkshopDetails;