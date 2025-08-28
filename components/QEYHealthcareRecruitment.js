import { useState } from "react";
import { motion } from "framer-motion";

export default function QEYHealthcareRecruitment() {
  const [activePage, setActivePage] = useState("home");

  const pages = {
    home: (
      <div>
        {/* Hero Section */}
        <section className="bg-blue-900 text-white text-center py-24">
          <h1 className="text-5xl font-bold mb-4">QEY Healthcare Recruitment</h1>
          <p className="text-lg mb-6">Connecting Northern Ireland care providers with compassionate staff</p>
          <div className="flex justify-center gap-4">
            <button onClick={() => setActivePage("clients")} className="rounded-2xl shadow-lg bg-teal-500 hover:bg-teal-400 text-white px-6 py-3">Recruit with QEY</button>
            <button onClick={() => setActivePage("candidates")} className="rounded-2xl shadow-lg border border-white text-white hover:bg-white hover:text-blue-900 px-6 py-3">Find a Role</button>
          </div>
        </section>

        {/* Trust Banner */}
        <section className="bg-gray-100 py-6 text-center text-gray-600 font-medium">
          Trusted by care homes & domiciliary providers across Northern Ireland
        </section>

        {/* About Preview */}
        <section className="py-16 px-6 grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          <div>
            <h2 className="text-3xl font-bold text-blue-900 mb-4">About Us</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              At QEY Healthcare Recruitment, our mission is to enhance care standards across Northern Ireland by connecting providers with reliable staff.
            </p>
            <button onClick={() => setActivePage("about")} className="text-teal-600 hover:underline">Learn more →</button>
          </div>
          <img src="https://via.placeholder.com/500x300" alt="About QEY" className="rounded-2xl shadow-md" />
        </section>
      </div>
    ),
    about: (
      <section className="py-16 px-6 max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold text-blue-900 mb-6">About Us</h2>
        <p className="text-gray-700 mb-4">
          We specialise in recruiting for care homes and domiciliary care services, ensuring quality placements for both clients and candidates. With a dedicated team based in Northern Ireland, we understand the local healthcare landscape.
        </p>
        <p className="text-gray-700">
          Our team is committed to supporting both employers and job seekers through the recruitment journey, ensuring the right fit for every role.
        </p>
      </section>
    ),
    clients: (
      <section className="py-16 px-6 max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold text-blue-900 mb-6">Recruitment for Clients</h2>
        <p className="text-gray-700 mb-4">Submit your vacancy and let us connect you with top healthcare talent.</p>
        <form className="space-y-4 bg-gray-50 p-6 rounded-2xl shadow">
          <input type="text" placeholder="Company Name" className="w-full p-3 border rounded" />
          <input type="text" placeholder="Contact Person" className="w-full p-3 border rounded" />
          <input type="email" placeholder="Email" className="w-full p-3 border rounded" />
          <textarea placeholder="Vacancy Details" className="w-full p-3 border rounded"></textarea>
          <button type="submit" className="w-full bg-teal-500 hover:bg-teal-400 text-white px-4 py-3 rounded-2xl">Submit Vacancy</button>
        </form>
      </section>
    ),
    candidates: (
      <section className="py-16 px-6 max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold text-blue-900 mb-6">Job Opportunities</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="border p-6 rounded-2xl shadow bg-white">
            <h3 className="font-bold text-lg">Carer – Full-time, Belfast</h3>
            <p className="text-gray-600 mb-3">Competitive pay, flexible hours.</p>
            <button className="text-teal-600 hover:underline">Apply →</button>
          </div>
          <div className="border p-6 rounded-2xl shadow bg-white">
            <h3 className="font-bold text-lg">Domiciliary Care Assistant – Part-time, Derry</h3>
            <p className="text-gray-600 mb-3">Supportive placements, training provided.</p>
            <button className="text-teal-600 hover:underline">Apply →</button>
          </div>
          <div className="border p-6 rounded-2xl shadow bg-white">
            <h3 className="font-bold text-lg">Senior Support Worker – Ards & North Down</h3>
            <p className="text-gray-600 mb-3">Leadership opportunities with growth potential.</p>
            <button className="text-teal-600 hover:underline">Apply →</button>
          </div>
        </div>
      </section>
    ),
    contact: (
      <section className="py-16 px-6 max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold text-blue-900 mb-6">Contact Us</h2>
        <form className="space-y-4 bg-gray-50 p-6 rounded-2xl shadow">
          <input type="text" placeholder="Full Name" className="w-full p-3 border rounded" />
          <input type="email" placeholder="Email" className="w-full p-3 border rounded" />
          <textarea placeholder="Message" className="w-full p-3 border rounded"></textarea>
          <button type="submit" className="w-full bg-teal-500 hover:bg-teal-400 text-white px-4 py-3 rounded-2xl">Send Message</button>
        </form>
      </section>
    ),
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Header */}
      <header className="bg-white shadow-md fixed w-full top-0 z-50">
        <nav className="max-w-6xl mx-auto flex justify-between items-center p-4">
          <div className="text-xl font-bold text-blue-900">QEY Healthcare</div>
          <div className="flex gap-6">
            {Object.keys(pages).map((page) => (
              <button key={page} onClick={() => setActivePage(page)} className={\`capitalize \${activePage === page ? "text-teal-600 font-semibold" : "text-gray-600 hover:text-blue-900"}\`}>
                {page}
              </button>
            ))}
          </div>
        </nav>
      </header>

      {/* Main Content */}
      <main className="flex-grow pt-20">{pages[activePage]}</main>

      {/* Footer */}
      <footer className="bg-blue-900 text-white py-8 mt-12">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-6 px-6">
          <div>
            <h4 className="font-bold mb-2">QEY Healthcare Recruitment</h4>
            <p>Supporting Northern Ireland care providers and candidates.</p>
          </div>
          <div>
            <h4 className="font-bold mb-2">Quick Links</h4>
            <ul className="space-y-1">
              <li><button onClick={() => setActivePage("about")} className="hover:underline">About</button></li>
              <li><button onClick={() => setActivePage("clients")} className="hover:underline">Clients</button></li>
              <li><button onClick={() => setActivePage("candidates")} className="hover:underline">Candidates</button></li>
              <li><button onClick={() => setActivePage("contact")} className="hover:underline">Contact</button></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-2">Contact Info</h4>
            <p>Email: info@qeyhealthcare.com</p>
            <p>Phone: +44 28 1234 5678</p>
          </div>
        </div>
      </footer>
    </div>
  );
}