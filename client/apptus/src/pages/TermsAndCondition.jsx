import React from "react";
import { FaShieldAlt, FaLock, FaLink, FaTools } from "react-icons/fa";

const TermsAndCondition = () => {
  return (
    <div className="w-full">

      {/* ===================== 1. HERO SECTION ===================== */}
      <section className="bg-linear-to-r from-slate-900 to-slate-800 text-white py-24">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Terms and Conditions
            </h1>
            <p className="text-gray-200 mb-6">
              Welcome to Zectagon Technologies. These Terms and Conditions govern your use of our website (www.zectagon.com) and services, ensuring clarity on rights, obligations, and liabilities. By accessing or using our website and services, you agree to abide by these terms.
            </p>
            <button className="px-6 py-3 bg-fuchsia-800 text-white rounded-lg hover:bg-fuchsia-900 transition">
              Contact Zectagon
            </button>
          </div>

          {/* Right Image */}
          <div className="rounded-xl overflow-hidden shadow-lg">
            <img
              src="https://via.placeholder.com/700x500"
              alt="Terms and Conditions"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* ===================== 2. DEFINITIONS & SERVICES ===================== */}
      <section className="py-24 bg-[#f7f8fa]">
        <div className="max-w-7xl mx-auto px-6 space-y-12">

          {/* Definitions */}
          <div>
            <h2 className="text-3xl font-bold text-slate-900 mb-4">
              Definitions
            </h2>
            <ul className="list-disc pl-5 text-gray-700 space-y-2">
              <li><strong>Company, We, Us, Our:</strong> Zectagon Technologies</li>
              <li><strong>User, You, Client:</strong> Any individual or entity using our website or services</li>
              <li><strong>Services:</strong> IT solutions, web development, mobile apps, digital marketing, etc.</li>
              <li><strong>Website:</strong> www.zectagon.com</li>
            </ul>
          </div>

          {/* Use of Services */}
          <div>
            <h2 className="text-3xl font-bold text-slate-900 mb-4">
              Use of Services
            </h2>

            <h3 className="font-semibold text-lg text-slate-900 mt-4">Eligibility</h3>
            <ul className="list-disc pl-5 text-gray-700 space-y-1">
              <li>You must be at least 18 years old to use our services.</li>
              <li>You have the legal capacity to enter into a binding contract.</li>
            </ul>

            <h3 className="font-semibold text-lg text-slate-900 mt-4">Permitted Use</h3>
            <ul className="list-disc pl-5 text-gray-700 space-y-1">
              <li>Use services only for lawful purposes.</li>
              <li>Do not misuse, copy, or distribute our services unlawfully.</li>
            </ul>

            <h3 className="font-semibold text-lg text-slate-900 mt-4">Prohibited Conduct</h3>
            <ul className="list-disc pl-5 text-gray-700 space-y-1">
              <li>Reverse-engineering, hacking, or unauthorized access.</li>
              <li>Distribute malware, spam, or conduct fraud.</li>
              <li>Violate IP rights or privacy rights of Zectagon or third parties.</li>
            </ul>
          </div>

          {/* Intellectual Property */}
          <div>
            <h2 className="text-3xl font-bold text-slate-900 mb-4">
              Intellectual Property Rights
            </h2>
            <ul className="list-disc pl-5 text-gray-700 space-y-1">
              <li>All content, trademarks, designs, and materials are owned by Zectagon Technologies.</li>
              <li>Unauthorized reproduction or distribution is prohibited.</li>
            </ul>
          </div>

          {/* Service Terms */}
          <div>
            <h2 className="text-3xl font-bold text-slate-900 mb-4">
              Service Terms
            </h2>
            <h3 className="font-semibold text-lg text-slate-900 mt-4">Project Agreements</h3>
            <ul className="list-disc pl-5 text-gray-700 space-y-1">
              <li>Custom development and IT services are governed by individual agreements.</li>
              <li>Changes may result in additional charges or revised timelines.</li>
            </ul>

            <h3 className="font-semibold text-lg text-slate-900 mt-4">Payment & Billing</h3>
            <ul className="list-disc pl-5 text-gray-700 space-y-1">
              <li>Payment terms are outlined in service agreements.</li>
              <li>Late payments may incur interest or service suspension.</li>
            </ul>

            <h3 className="font-semibold text-lg text-slate-900 mt-4">Refund Policy</h3>
            <ul className="list-disc pl-5 text-gray-700 space-y-1">
              <li>Payments for services rendered are non-refundable.</li>
              <li>Prepaid refunds considered case by case.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* ===================== 3. BEST FEATURES / HIGHLIGHTS ===================== */}
      <section className="py-28 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center text-slate-900 mb-12">
            Best Features of Terms and Conditions
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white shadow-lg rounded-2xl p-6 text-center hover:shadow-2xl transition">
              <FaShieldAlt className="text-fuchsia-700 text-4xl mx-auto mb-4" />
              <h3 className="font-semibold text-lg mb-2">Limitation of Liability</h3>
              <p className="text-gray-600 text-sm">
                Zectagon Technologies is not liable for indirect, incidental, or consequential damages from using our services.
              </p>
            </div>

            <div className="bg-white shadow-lg rounded-2xl p-6 text-center hover:shadow-2xl transition">
              <FaLock className="text-fuchsia-700 text-4xl mx-auto mb-4" />
              <h3 className="font-semibold text-lg mb-2">Privacy Policy</h3>
              <p className="text-gray-600 text-sm">
                Our Privacy Policy governs the collection, use, and protection of personal data.
              </p>
            </div>

            <div className="bg-white shadow-lg rounded-2xl p-6 text-center hover:shadow-2xl transition">
              <FaLink className="text-fuchsia-700 text-4xl mx-auto mb-4" />
              <h3 className="font-semibold text-lg mb-2">Third-Party Links</h3>
              <p className="text-gray-600 text-sm">
                We are not responsible for third-party site content or security.
              </p>
            </div>

            <div className="bg-white shadow-lg rounded-2xl p-6 text-center hover:shadow-2xl transition">
              <FaTools className="text-fuchsia-700 text-4xl mx-auto mb-4" />
              <h3 className="font-semibold text-lg mb-2">Modifications</h3>
              <p className="text-gray-600 text-sm">
                Terms may be updated anytime. Continued use indicates acceptance of revisions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ===================== 4. CAREER CTA ===================== */}
      <section className="bg-fuchsia-800 text-white py-24">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Grow Your Career?
          </h2>
          <h3 className="text-xl font-semibold mb-4">
            Work With Us
          </h3>
          <p className="text-gray-200 mb-10">
            Look no further. Zectagon is where your journey begins! Join the No.1 software company in India and unlock endless opportunities to make an impact.
          </p>
          <button className="px-8 py-4 bg-white text-fuchsia-800 font-semibold rounded-lg hover:bg-gray-100 transition">
            Apply Job Now
          </button>
        </div>
      </section>

    </div>
  );
};

export default TermsAndCondition;
