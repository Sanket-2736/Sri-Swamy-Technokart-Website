import React from "react";
import { Mail, Phone, MapPin } from "lucide-react"; // icons from lucide-react

function ContactForm() {
  return (
    <div className="w-full px-6 py-12 space-y-10 bg-white">
      {/* Contact Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* Left Section - Contact Info */}
        <div className="space-y-6">
          <h2 className="text-3xl font-bold border-b pb-2">Get in Touch</h2>
          <p className="font-semibold">Sarah International</p>
          <p className="text-gray-700 leading-relaxed">
            PL6 A-10/16, Shivkripa Apartment, Sector – 1, Khanda Colony, Panvel,
            Navi Mumbai, Maharashtra 410206
          </p>

          <div className="h-0.5 w-12 bg-green-600 my-4"></div>

          <div className="space-y-3 text-gray-700">
            <p className="flex items-center gap-3">
              <Mail className="w-5 h-5 text-green-600" /> deepika@sstexim.com
            </p>
            <p className="flex items-center gap-3">
              <i
                className="fa fa-whatsapp w-5 h-5 text-green-600"
                aria-hidden="true"
              ></i>
              <a
                href="https://api.whatsapp.com/send?phone=123"
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp
              </a>
            </p>
            <p className="flex items-center gap-3">
              <Phone className="w-5 h-5 text-green-600" /> +91 8087495484
            </p>
            <p className="flex items-center gap-3">
              <MapPin className="w-5 h-5 text-green-600" /> Mumbai, Maharashtra,
              INDIA
            </p>
          </div>
        </div>

        {/* Right Section - Form */}
        <form className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Name *</label>
              <input
                type="text"
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-green-600 focus:outline-none"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">
                Contact Number *
              </label>
              <input
                type="text"
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-green-600 focus:outline-none"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Email *</label>
              <input
                type="email"
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-green-600 focus:outline-none"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">
                Company Name *
              </label>
              <input
                type="text"
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-green-600 focus:outline-none"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Message *</label>
            <textarea
              rows="5"
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-green-600 focus:outline-none"
              required
            ></textarea>
          </div>

          <button
            type="submit"
            className="px-6 py-2 bg-green-600 text-white font-medium rounded-lg shadow hover:bg-green-700 transition"
          >
            Send
          </button>
        </form>
      </div>

      {/* Google Map Embed */}
      <div className="w-full h-96">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3772.234742949938!2d73.1041496!3d19.0056184!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7e87a1f7b7a09%3A0x5e0b6c7e0f9a5146!2sPL6%20A-10%2F16%2C%20Shivkripa%20Apartment%2C%20Sector%20%E2%80%93%201%2C%20Khanda%20Colony%2C%20Panvel%2C%20Navi%20Mumbai%2C%20Maharashtra%20410206!5e0!3m2!1sen!2sin!4v1692890245783!5m2!1sen!2sin"
          width="100%"
          height="100%"
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="rounded-xl shadow-lg"
        ></iframe>
      </div>
    </div>
  );
}

export default ContactForm;
