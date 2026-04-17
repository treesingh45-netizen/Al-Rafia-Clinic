import React, { useState } from "react";
import { MessageCircle, CalendarCheck, MapPin, Clock } from "lucide-react";

export default function Appointment() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    service: "",
    date: "",
    time: "",
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would send data to a backend.
    // Here we just simulate success.
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 5000);
    setFormData({ name: "", phone: "", service: "", date: "", time: "" });
  };

  return (
    <div className="bg-slate-50 py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-5 gap-12">
        <div className="lg:col-span-2 space-y-8">
          <div>
            <h1 className="text-4xl font-bold text-medical-blue mb-4">Book Your Visit</h1>
            <p className="text-text-secondary text-lg">
              Schedule an appointment online or contact us directly via WhatsApp for quicker response.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm space-y-6 border border-gray-100">
            <h3 className="font-bold text-xl text-medical-blue">Fast Booking</h3>
            <p className="text-sm text-gray-600">Want to book immediately? Message us on WhatsApp with your preferred time.</p>
            <a 
              href="https://wa.me/923002197719" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-full bg-[#25D366] text-white px-6 py-4 rounded-xl font-bold flex items-center justify-center gap-3 hover:bg-green-600 transition-colors shadow-sm"
            >
              <MessageCircle className="w-6 h-6" /> WhatsApp Us Now
            </a>
          </div>

          <div className="bg-medical-blue text-white p-6 rounded-2xl shadow-sm space-y-6">
            <h3 className="font-bold text-xl">Clinic Info</h3>
            <div className="space-y-4">
               <div className="flex gap-4">
                 <Clock className="w-6 h-6 text-medical-green shrink-0" />
                 <div>
                   <p className="font-semibold text-white">Working Hours</p>
                   <p className="text-blue-100 text-sm mt-1">Monday – Saturday: 10 AM to 10 PM</p>
                   <p className="text-blue-100 text-sm">Sunday: Closed</p>
                 </div>
               </div>
               <div className="flex gap-4 border-t border-blue-800 pt-4">
                 <MapPin className="w-6 h-6 text-medical-green shrink-0" />
                 <div>
                   <p className="font-semibold text-white">Location</p>
                   <p className="text-blue-100 text-sm mt-1">739 C, Tariq Rd, Block 2 P.E.C.H.S.</p>
                   <p className="text-blue-100 text-sm">Karachi, 75400, Pakistan</p>
                 </div>
               </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-3">
          <div className="bg-white p-8 md:p-10 rounded-3xl shadow-xl border border-gray-100">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 bg-medical-blue-light text-medical-blue rounded-xl flex items-center justify-center">
                <CalendarCheck className="w-6 h-6" />
              </div>
              <h2 className="text-2xl font-bold text-medical-blue">Online Appointment Form</h2>
            </div>
            
            {isSubmitted ? (
               <div className="bg-medical-green-light border border-medical-green text-emerald-800 px-6 py-8 rounded-xl text-center">
                  <div className="w-16 h-16 bg-medical-green text-white rounded-full flex items-center justify-center mx-auto mb-4">
                    <CalendarCheck className="w-8 h-8" />
                  </div>
                  <h3 className="font-bold text-2xl mb-2">Request Received!</h3>
                  <p>Thank you. Our reception will contact you shortly on your provided phone number to confirm your appointment time.</p>
               </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-gray-700">Full Name</label>
                    <input 
                      type="text" 
                      required
                      placeholder="e.g. Ahmed Ali"
                      className="w-full bg-slate-50 border border-gray-200 focus:border-medical-blue focus:ring-1 focus:ring-medical-blue rounded-xl px-4 py-3 outline-none transition-all"
                      value={formData.name}
                      onChange={e => setFormData({...formData, name: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-gray-700">Phone Number</label>
                    <input 
                      type="tel" 
                      required
                      placeholder="e.g. 0300 1234567"
                      className="w-full bg-slate-50 border border-gray-200 focus:border-medical-blue focus:ring-1 focus:ring-medical-blue rounded-xl px-4 py-3 outline-none transition-all"
                      value={formData.phone}
                      onChange={e => setFormData({...formData, phone: e.target.value})}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-700">Select Service</label>
                  <select 
                    required
                    className="w-full bg-slate-50 border border-gray-200 focus:border-medical-blue focus:ring-1 focus:ring-medical-blue rounded-xl px-4 py-3 outline-none transition-all appearance-none"
                    value={formData.service}
                    onChange={e => setFormData({...formData, service: e.target.value})}
                  >
                    <option value="" disabled>--- Select a service ---</option>
                    <optgroup label="Medical">
                      <option value="general-consultation">General Consultation</option>
                      <option value="basic-treatment">Basic Treatment</option>
                    </optgroup>
                    <optgroup label="Dental">
                      <option value="dental-checkup">Dental Checkup</option>
                      <option value="teeth-cleaning">Teeth Cleaning</option>
                      <option value="teeth-whitening">Teeth Whitening</option>
                      <option value="fillings">Fillings / Restorations</option>
                    </optgroup>
                  </select>
                </div>

                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-gray-700">Preferred Date</label>
                    <input 
                      type="date" 
                      required
                      className="w-full bg-slate-50 border border-gray-200 focus:border-medical-blue focus:ring-1 focus:ring-medical-blue rounded-xl px-4 py-3 outline-none transition-all"
                      value={formData.date}
                      onChange={e => setFormData({...formData, date: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-gray-700">Preferred Time</label>
                    <select 
                      required
                      className="w-full bg-slate-50 border border-gray-200 focus:border-medical-blue focus:ring-1 focus:ring-medical-blue rounded-xl px-4 py-3 outline-none transition-all appearance-none"
                      value={formData.time}
                      onChange={e => setFormData({...formData, time: e.target.value})}
                    >
                       <option value="" disabled>--- Select time slot ---</option>
                       <option value="morning">Morning (10:00 AM - 1:00 PM)</option>
                       <option value="afternoon">Afternoon (1:00 PM - 5:00 PM)</option>
                       <option value="evening">Evening (5:00 PM - 10:00 PM)</option>
                    </select>
                  </div>
                </div>

                <button type="submit" className="w-full bg-medical-blue text-white py-4 rounded-xl font-bold text-lg hover:bg-blue-900 transition-colors shadow-md mt-4">
                  Request Appointment
                </button>
                <p className="text-xs text-center text-gray-500 mt-2">
                  Please wait for our call/message to confirm your exact appointment time.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
