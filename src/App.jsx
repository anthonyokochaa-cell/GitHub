import React from 'react';
import './App.css';

export default function App() {
  return (
    <div className="bg-[#0b1f17] text-white min-h-screen font-sans">
      <header className="text-center py-10 border-b border-green-500">
        <h1 className="text-5xl font-extrabold text-green-500">Vitalverse Ventures</h1>
        <p className="mt-3 text-xl text-white/80">Healthcare Solutions • Strategic Staffing • Launch Expertise</p>
      </header>

      <section className="max-w-5xl mx-auto px-4 py-10 text-center">
        <p className="text-lg leading-relaxed">
          We operate as one team—combining recruitment and implementation—so you get end‑to‑end healthcare solutions. From placing world‑class surgeons to assembling full support teams, we build strong, scalable operations.
        </p>
        <p className="mt-6 text-lg leading-relaxed">
          Our experience spans FQHCs, medical nonprofits, hospitals, and specialty clinics, as well as dental implementation centers. We help increase revenue, streamline operations, and launch new facilities using proven, practical playbooks.
        </p>
      </section>

      <section className="bg-[#112820] py-12">
        <div className="max-w-5xl mx-auto px-4 grid md:grid-cols-2 gap-8">
          <div>
            <h2 className="text-3xl font-bold text-green-500 mb-4">Who We Serve</h2>
            <ul className="space-y-2 text-white/80 text-lg">
              <li>• FQHCs & community health centers</li>
              <li>• Medical nonprofits (behavioral health, public health, community clinics)</li>
              <li>• Dental practices, DSOs & dental implementation centers</li>
              <li>• Hospitals, surgery centers & specialty clinics</li>
            </ul>
          </div>
          <div>
            <h2 className="text-3xl font-bold text-green-500 mb-4">Roles We Place</h2>
            <ul className="space-y-2 text-white/80 text-lg">
              <li>• Surgeons (OMFS, Ortho, General, more)</li>
              <li>• Physicians, NPs & PAs</li>
              <li>• Dental Assistants & Hygienists</li>
              <li>• Office/Practice Managers & Admin</li>
              <li>• Billing/RevCycle, Front Desk, Coordinators</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-4 py-16" id="contact">
        <h2 className="text-3xl font-bold text-green-500 mb-4">Contact Us</h2>
        <p className="mb-8 text-white/80 text-lg">
          Let’s explore how we can help your organization thrive—from staffing strategies to full‑scale facility launches.
        </p>
        <form action="https://formsubmit.co/tonyokochaa@gmail.com" method="POST" className="grid gap-4 max-w-lg mx-auto">
          <input type="hidden" name="_captcha" value="false" />
          <input type="hidden" name="_template" value="table" />
          <input type="hidden" name="_subject" value="New inquiry from Vitalverse Ventures site" />
          <input type="hidden" name="_next" value="https://calendly.com/vitalverseventures" />
          <input name="name" placeholder="Your name" className="p-3 rounded bg-[#0b1f17] border border-green-500" required />
          <input type="email" name="email" placeholder="Email" className="p-3 rounded bg-[#0b1f17] border border-green-500" required />
          <input name="company" placeholder="Company / Practice" className="p-3 rounded bg-[#0b1f17] border border-green-500" />
          <textarea name="message" rows="4" placeholder="What roles or solutions are you looking for?" className="p-3 rounded bg-[#0b1f17] border border-green-500" required></textarea>
          <button className="bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-6 rounded">Send</button>
        </form>
      </section>
    </div>
  );
}
