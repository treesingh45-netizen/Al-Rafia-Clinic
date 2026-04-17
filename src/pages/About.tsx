import { Award, Heart, Shield, Users } from "lucide-react";
import { Link } from "react-router-dom";

export default function About() {
  return (
    <div className="bg-white">
      {/* Page Header */}
      <div 
        className="relative py-16 md:py-24 bg-cover bg-center"
        style={{ backgroundImage: 'url("https://images.pexels.com/photos/7108404/pexels-photo-7108404.jpeg?auto=compress&cs=tinysrgb&w=1920&q=80")' }}
      >
        <div className="absolute inset-0 bg-medical-blue-light/90 backdrop-blur-[2px]"></div>
        <div className="max-w-7xl mx-auto px-4 text-center relative z-10">
          <h1 className="text-4xl md:text-5xl font-bold text-medical-blue mb-4">About Al Rafia Clinic</h1>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto font-medium">
            Dedicated to providing exceptional medical and dental care to the community of Karachi.
          </p>
        </div>
      </div>

      {/* Clinic Intro */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl font-bold text-medical-blue mb-6">Our Mission</h2>
            <p className="text-text-secondary mb-6 leading-relaxed">
              At Al Rafia Clinic, our mission is to deliver comprehensive, patient-centered healthcare in a safe, comfortable, and modern environment. Located in the heart of P.E.C.H.S, Karachi, we act as your trusted partners in maintaining both your general wellness and oral health.
            </p>
            <p className="text-text-secondary leading-relaxed">
              We understand that visiting a clinic can be stressful. That's why we've designed our operations to prioritize hygiene, clear communication, and personalized treatment plans that focus on long-term health rather than just short-term fixes.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <img src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" className="rounded-2xl shadow-md w-full h-48 object-cover" alt="Clinic Interior" />
            <img src="https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" className="rounded-2xl shadow-md w-full h-48 object-cover mt-8" alt="Dental Equipment" />
          </div>
        </div>
      </section>

      {/* Trust Factors */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-medical-blue mb-4">Why Choose Us?</h2>
          </div>
          <div className="grid md:grid-cols-4 gap-8">
            <div className="bg-white p-6 rounded-2xl shadow-sm text-center">
              <div className="w-12 h-12 bg-medical-green-light text-medical-green rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-lg mb-2 text-medical-blue">Strict Hygiene</h3>
              <p className="text-sm text-gray-500">Uncompromised sterilization and cleanliness standards.</p>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-sm text-center">
              <div className="w-12 h-12 bg-medical-blue-light text-medical-blue rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-lg mb-2 text-medical-blue">Compassionate Care</h3>
              <p className="text-sm text-gray-500">We treat patients like family, with respect and empathy.</p>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-sm text-center">
              <div className="w-12 h-12 bg-blue-50 text-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-lg mb-2 text-medical-blue">Expert Doctor</h3>
              <p className="text-sm text-gray-500">Highly qualified and experienced medical professional.</p>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-sm text-center">
              <div className="w-12 h-12 bg-emerald-50 text-emerald-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-lg mb-2 text-medical-blue">Patient Centric</h3>
              <p className="text-sm text-gray-500">Treatments tailored to your specific needs and timeline.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Doctor Profile Again */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 bg-white rounded-[2rem] shadow-xl overflow-hidden border border-gray-100">
          <div className="md:flex">
            <div className="md:w-2/5 shrink-0">
              <img 
                src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                alt="Dr. M Rizwan" 
                className="h-full w-full object-cover aspect-[4/5] md:aspect-auto"
              />
            </div>
            <div className="p-8 md:p-12 md:w-3/5 flex flex-col justify-center">
              <h2 className="text-3xl font-bold text-medical-blue mb-2">Dr. M Rizwan</h2>
              <p className="text-medical-green font-medium mb-6 uppercase tracking-wider text-sm">Lead Medical & Dental Practitioner</p>
              
              <div className="space-y-4 text-text-secondary leading-relaxed mb-8">
                <p>
                  As the founder and lead practitioner at Al Rafia Clinic, Dr. Rizwan brings a wealth of knowledge and a gentle touch to patient care. 
                </p>
                <p>
                  He strongly believes in educating patients about their health conditions, empowering them to make informed decisions. His dual expertise in general medicine and dentistry allows for a holistic approach to patient health.
                </p>
              </div>

              <Link 
                to="/appointment" 
                className="bg-medical-blue text-white w-full sm:w-auto text-center px-6 py-3 rounded-xl font-medium hover:bg-blue-900 transition-colors"
              >
                Consult with Dr. Rizwan
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
