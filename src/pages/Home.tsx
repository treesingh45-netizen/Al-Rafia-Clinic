import { ArrowRight, Phone, Calendar, HeartPulse, Sparkles, ShieldCheck, Stethoscope } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative pt-16 pb-24 md:pt-24 md:pb-32 overflow-hidden">
        {/* Background Image with Overlay */}
        <div 
          className="absolute inset-0 z-0 bg-cover bg-center"
          style={{ backgroundImage: 'url("https://images.pexels.com/photos/7108404/pexels-photo-7108404.jpeg?auto=compress&cs=tinysrgb&w=1920&q=80")' }}
        >
          <div className="absolute inset-0 bg-medical-blue-light/90 backdrop-blur-[2px]"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-12 items-center relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-medical-blue/10 text-medical-blue rounded-full text-sm font-semibold">
              <ShieldCheck className="w-4 h-4" /> Leading Clinic in P.E.C.H.S, Karachi
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-medical-blue">
              Trusted Medical & <br /> <span className="text-medical-green">Dental Care</span> in Karachi
            </h1>
            <p className="text-lg text-text-secondary md:pr-12">
              Experience compassionate healthcare and expert dental services under one roof with Dr. M Rizwan. Your health and smile are our top priorities.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <Link 
                to="/appointment" 
                className="bg-medical-green text-white px-6 py-3.5 rounded-full font-semibold flex items-center gap-2 hover:bg-emerald-500 transition-colors shadow-md hover:shadow-lg"
              >
                <Calendar className="w-5 h-5" /> Book Appointment
              </Link>
              <a 
                href="tel:03002197719" 
                className="bg-white border text-medical-blue px-6 py-3.5 rounded-full font-semibold flex items-center gap-2 hover:bg-gray-50 transition-colors shadow-sm"
              >
                <Phone className="w-5 h-5" /> Call Now
              </a>
            </div>
          </motion.div>
          
          <motion.div 
             initial={{ opacity: 0, scale: 0.9 }}
             animate={{ opacity: 1, scale: 1 }}
             transition={{ duration: 0.5, delay: 0.2 }}
             className="relative"
          >
             <div className="absolute inset-0 bg-gradient-to-tr from-medical-blue to-medical-green opacity-10 rounded-[3rem] transform rotate-3 scale-105"></div>
             <img 
               src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
               alt="Medical professional with patient" 
               className="rounded-[3rem] object-cover h-[500px] w-full shadow-2xl relative z-10"
             />
             <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-2xl shadow-xl flex items-center gap-4 z-20 animate-bounce cursor-default" style={{animationDuration: '3s'}}>
                <div className="w-12 h-12 bg-medical-green/20 rounded-full flex items-center justify-center text-medical-green">
                  <HeartPulse className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-900">Expert Care</p>
                  <p className="text-xs text-gray-500">For Your Family</p>
                </div>
             </div>
          </motion.div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-medical-blue mb-4">Our Core Services</h2>
            <p className="text-text-secondary">Comprehensive healthcare solutions tailored to your needs, from routine checkups to specialized dental procedures.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-medical-blue-light p-8 rounded-3xl group hover:shadow-xl transition-all">
              <div className="w-16 h-16 bg-medical-blue text-white rounded-2xl flex items-center justify-center mb-6 transform group-hover:scale-110 transition-transform">
                <Stethoscope className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-medical-blue mb-4">Medical Services</h3>
              <p className="text-text-secondary mb-6 leading-relaxed">
                General consultations and basic treatments to keep you and your family healthy. We focus on preventive care and accurate diagnosis.
              </p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center gap-2 text-sm font-medium text-gray-700">
                  <div className="w-1.5 h-1.5 rounded-full bg-medical-green"></div> General Consultation
                </li>
                <li className="flex items-center gap-2 text-sm font-medium text-gray-700">
                  <div className="w-1.5 h-1.5 rounded-full bg-medical-green"></div> Preventive Care
                </li>
                <li className="flex items-center gap-2 text-sm font-medium text-gray-700">
                  <div className="w-1.5 h-1.5 rounded-full bg-medical-green"></div> Basic Treatments
                </li>
              </ul>
              <Link to="/services" className="inline-flex items-center gap-2 text-medical-blue font-semibold hover:text-medical-green transition-colors">
                Explore Medical <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="bg-medical-green-light p-8 rounded-3xl group hover:shadow-xl transition-all">
              <div className="w-16 h-16 bg-medical-green text-white rounded-2xl flex items-center justify-center mb-6 transform group-hover:scale-110 transition-transform">
                <Sparkles className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-medical-blue mb-4">Dental Services</h3>
              <p className="text-text-secondary mb-6 leading-relaxed">
                Advanced dental care for a brighter, healthier smile. From routine cleanings to cosmetic whitening and fillings.
              </p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center gap-2 text-sm font-medium text-gray-700">
                  <div className="w-1.5 h-1.5 rounded-full bg-medical-blue"></div> Teeth Cleaning & Scaling
                </li>
                <li className="flex items-center gap-2 text-sm font-medium text-gray-700">
                  <div className="w-1.5 h-1.5 rounded-full bg-medical-blue"></div> Painless Fillings
                </li>
                <li className="flex items-center gap-2 text-sm font-medium text-gray-700">
                  <div className="w-1.5 h-1.5 rounded-full bg-medical-blue"></div> Teeth Whitening
                </li>
              </ul>
              <Link to="/services" className="inline-flex items-center gap-2 text-medical-blue font-semibold hover:text-medical-green transition-colors">
                Explore Dental <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Doctor Highlight */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1">
             <img 
               src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
               alt="Dr. M Rizwan" 
               className="rounded-3xl shadow-lg object-cover h-[500px] w-full"
               referrerPolicy="no-referrer"
             />
          </div>
          <div className="order-1 md:order-2 space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold text-medical-blue">Meet Dr. M Rizwan</h2>
            <h3 className="text-xl text-medical-green font-medium">Head Physician & Dental Surgeon</h3>
            <p className="text-text-secondary leading-relaxed">
              With years of dedicated experience, Dr. Rizwan leads Al Rafia Clinic with a commitment to providing the highest standard of medical and dental care. 
              His approach combines modern clinical expertise with deep compassion for every patient.
            </p>
            <p className="text-text-secondary leading-relaxed">
              "Our mission is to create a comfortable, hygienic, and trusting environment where your health concerns are addressed with precision and care."
            </p>
            
            <div className="pt-4 grid grid-cols-2 gap-6">
               <div>
                 <h4 className="font-bold text-3xl text-medical-blue mb-1">10+</h4>
                 <p className="text-sm text-gray-500 font-medium">Years Experience</p>
               </div>
               <div>
                 <h4 className="font-bold text-3xl text-medical-blue mb-1">1000+</h4>
                 <p className="text-sm text-gray-500 font-medium">Happy Patients</p>
               </div>
            </div>

            <div className="pt-4">
              <Link to="/about" className="text-medical-blue font-semibold hover:text-medical-green inline-flex items-center gap-2 transition-colors border-b-2 border-transparent hover:border-medical-green pb-1">
                Read Full Profile <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-medical-blue text-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Patient Testimonials</h2>
            <p className="text-blue-200">What our community says about our care.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { name: "Ahmed K.", text: "Dr. Rizwan is highly professional. The clinic is extremely clean and the staff made my dental procedure totally painless." },
              { name: "Sara M.", text: "Best clinic in PECHS area. They actually listen to your problems. Highly recommend for general checkups and family medicine." },
              { name: "Zainab R.", text: "Got my teeth whitening done here. Amazing results and very reasonable charges. The hygiene standards are top-notch." }
            ].map((testimonial, i) => (
              <div key={i} className="bg-white/10 rounded-2xl p-6 backdrop-blur-sm border border-white/10">
                <div className="flex text-yellow-400 mb-4">
                  {[...Array(5)].map((_, j) => (
                    <svg key={j} className="w-5 h-5 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
                  ))}
                </div>
                <p className="text-blue-50 mb-6 italic">"{testimonial.text}"</p>
                <div className="font-semibold text-medical-green-light">- {testimonial.name}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="absolute inset-0 bg-medical-green/5"></div>
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <h2 className="text-3xl md:text-5xl font-bold text-medical-blue mb-6">Ready to prioritize your health?</h2>
          <p className="text-lg text-text-secondary mb-10">Book your appointment today and experience quality medical and dental care at Al Rafia Clinic.</p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link 
              to="/appointment" 
              className="bg-medical-blue text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-blue-900 transition-colors shadow-lg"
            >
              Book an Appointment
            </Link>
            <a 
              href="https://wa.me/923002197719" 
              target="_blank" rel="noopener noreferrer"
              className="bg-[#25D366] text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-green-600 transition-colors shadow-lg flex items-center justify-center gap-2"
            >
              Message on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
