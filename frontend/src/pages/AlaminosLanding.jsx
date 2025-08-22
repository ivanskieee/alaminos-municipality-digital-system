import { ArrowRight } from "lucide-react";
import Navbar from "./navbar.jsx"; // ✅ import navbar

const services = [
  {
    title: "Business Permit and License (BPLS)",
    desc: "File and pay application for new and renewal of business permits online.",
  },
  {
    title: "Tricycle Franchise",
    desc: "Apply and renew tricycle franchise permits online.",
  },
  {
    title: "Real Property Tax (RPT)",
    desc: "Pay real property taxes conveniently online.",
  },
  {
    title: "Mayor's Permit",
    desc: "Apply for mayor’s permits for businesses and events.",
  },
  {
    title: "Civil Records",
    desc: "Request birth, marriage, and death certificates online.",
  },
  {
    title: "Local Registry",
    desc: "Get certified copies of registry documents online.",
  },
];

const AlaminosLanding = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* ✅ Reusable Navbar */}
      <Navbar />

      <div className="p-6">
        <header className="text-center mb-8">
          <p className="text-gray-600 text-lg font-medium">
            Explore our e-Services
          </p>
        </header>

        <div className="grid gap-4 md:grid-cols-2">
          {services.map((service, idx) => (
            <div
              key={idx}
              className="bg-white rounded-xl shadow-md p-4 flex justify-between items-start hover:shadow-lg transition"
            >
              <div>
                <h2 className="text-lg font-semibold text-green-700">
                  {service.title}
                </h2>
                <p className="text-gray-600 text-sm">{service.desc}</p>
              </div>
              <ArrowRight className="text-green-700 mt-1" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AlaminosLanding;
