import { MapPin, Phone, MessageCircle, Clock, Facebook, Instagram } from "lucide-react";

export default function Contact() {
  return (
    <div className="bg-white">
      {/* Page Header */}
      <div className="bg-medical-blue-light py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-medical-blue mb-4">Contact Us</h1>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            We are here to help. Reach out to us for appointments, inquiries, or emergencies.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-16 md:py-24">
        <div className="grid md:grid-cols-2 gap-16 item-start">
          
          {/* Contact Details */}
          <div className="space-y-12">
             <div>
               <h2 className="text-3xl font-bold text-medical-blue mb-8">Get In Touch</h2>
               <div className="space-y-6">
                 
                 <div className="flex gap-4 items-start p-4 rounded-2xl bg-slate-50 border border-gray-100 hover:shadow-md transition-shadow">
                   <div className="w-12 h-12 bg-medical-blue text-white rounded-full flex flex-shrink-0 items-center justify-center">
                     <Phone className="w-5 h-5" />
                   </div>
                   <div>
                     <h3 className="font-semibold text-lg text-gray-900">Call Us</h3>
                     <p className="text-gray-500 text-sm mb-2">Speak directly with our reception</p>
                     <a href="tel:03002197719" className="text-xl font-bold text-medical-blue hover:text-medical-green">0300 2197719</a>
                   </div>
                 </div>

                 <div className="flex gap-4 items-start p-4 rounded-2xl bg-medical-green-light/50 border border-emerald-100 hover:shadow-md transition-shadow cursor-pointer" onClick={() => window.open("https://wa.me/923002197719", "_blank")}>
                   <div className="w-12 h-12 bg-[#25D366] text-white rounded-full flex flex-shrink-0 items-center justify-center">
                     <MessageCircle className="w-5 h-5" />
                   </div>
                   <div>
                     <h3 className="font-semibold text-lg text-gray-900">WhatsApp</h3>
                     <p className="text-gray-500 text-sm mb-2">Message us for quick booking</p>
                     <span className="font-bold text-[#25D366]">0300 2197719</span>
                   </div>
                 </div>

                 <div className="flex gap-4 items-start p-4 rounded-2xl bg-slate-50 border border-gray-100 hover:shadow-md transition-shadow">
                   <div className="w-12 h-12 bg-gray-200 text-gray-700 rounded-full flex flex-shrink-0 items-center justify-center">
                     <Clock className="w-5 h-5" />
                   </div>
                   <div className="w-full">
                     <h3 className="font-semibold text-lg text-gray-900 mb-2">Working Hours</h3>
                     <div className="space-y-2">
                       <div className="flex justify-between text-sm border-b border-gray-200 pb-2">
                         <span className="text-gray-600">Mon - Thu</span>
                         <span className="font-semibold text-medical-blue">10 AM - 10 PM</span>
                       </div>
                       <div className="flex justify-between text-sm border-b border-gray-200 pb-2">
                         <span className="text-gray-600">Friday</span>
                         <span className="font-semibold text-medical-blue">10 AM - 10 PM</span>
                       </div>
                       <div className="flex justify-between text-sm border-b border-gray-200 pb-2">
                         <span className="text-gray-600">Saturday</span>
                         <span className="font-semibold text-medical-blue">10 AM - 10 PM</span>
                       </div>
                       <div className="flex justify-between text-sm pt-1">
                         <span className="text-gray-600">Sunday</span>
                         <span className="font-bold text-red-500">Closed</span>
                       </div>
                     </div>
                   </div>
                 </div>

                 <div className="flex gap-4 items-start p-4 rounded-2xl bg-slate-50 border border-gray-100 hover:shadow-md transition-shadow">
                   <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex flex-shrink-0 items-center justify-center">
                     <Facebook className="w-5 h-5" />
                   </div>
                   <div className="w-full flex items-center h-12">
                     <h3 className="font-semibold text-lg text-gray-900 w-full flex justify-between items-center">
                        Follow Us
                        <div className="flex gap-4">
                           <a href="#" className="text-blue-600 hover:text-blue-800"><Facebook /></a>
                           <a href="#" className="text-pink-600 hover:text-pink-800"><Instagram /></a>
                        </div>
                     </h3>
                   </div>
                 </div>

               </div>
             </div>
          </div>

          {/* Map Location */}
          <div className="h-full min-h-[400px] flex flex-col">
            <h2 className="text-3xl font-bold text-medical-blue mb-8">Visit Clinic</h2>
            <div className="flex-grow rounded-3xl overflow-hidden shadow-lg border-4 border-white object-cover bg-gray-200 relative">
              {/* Note: In a real environment, integrate proper Google Maps embed with API key.
                  Here we use a generic embed for Karachi/Tariq Rd to simulate the map integration visually. */}
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14479.791530948523!2d67.0543!3d24.8657!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3eb33e9d892019ab%3A0xe67db05de8bbfe!2sTariq%20Rd%2C%20P.E.C.H.S.%20Block%202%20PECHS%2C%20Karachi%2C%20Karachi%20City%2C%20Sindh%2C%20Pakistan!5e0!3m2!1sen!2s!4v1700000000000!5m2!1sen!2s" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0"
              ></iframe>
            </div>
            <div className="mt-6 gap-4 items-center bg-medical-blue-light p-6 rounded-2xl md:flex hidden">
                <img 
                  src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT7JciG_1q2ARSmT2O80CsqKzf_jqFcY_yeRA&s" 
                  alt="Al Rafia Logo" 
                  className="h-10 object-contain shrink-0"
                  referrerPolicy="no-referrer"
                />
                <div className="border-l border-medical-blue/20 pl-4">
                  <p className="text-gray-700 text-sm font-medium">739 C, Tariq Rd, Block 2 P.E.C.H.S.,</p>
                  <p className="text-gray-700 text-sm font-medium">Karachi, 75400, Pakistan</p>
                </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
