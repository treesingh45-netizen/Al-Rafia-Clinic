import { CheckCircle2 } from "lucide-react";
import { Link } from "react-router-dom";

export default function Services() {
  const medicalServices = [
    { title: "General Consultation", desc: "Comprehensive health checkups, diagnosis, and treatment plans for common illnesses." },
    { title: "Basic Treatments", desc: "Management of flu, fever, infections, and minor injuries." },
    { title: "Chronic Disease Management", desc: "Ongoing care and monitoring for diabetes, hypertension, and other conditions." },
    { title: "Preventive Care", desc: "Routine health screenings, vaccinations, and lifestyle counseling." }
  ];

  const dentalServices = [
    { title: "Teeth Cleaning & Scaling", desc: "Professional plaque and tartar removal for healthy gums and fresh breath." },
    { title: "Dental Fillings", desc: "Painless, tooth-colored restorations for cavities and minor tooth damage." },
    { title: "Teeth Whitening", desc: "Safe and effective cosmetic treatments to brighten your smile." },
    { title: "Routine Checkups", desc: "Early detection of oral health issues to prevent complex procedures later." },
    { title: "Root Canal Treatment", desc: "Expert care for infected or deeply decayed teeth to relieve pain." },
    { title: "Tooth Extractions", desc: "Safe removal of problematic teeth with minimal discomfort." }
  ];

  return (
    <div className="bg-white pb-20">
      <div 
        className="relative py-16 md:py-24 bg-cover bg-center"
        style={{ backgroundImage: 'url("https://images.pexels.com/photos/7108404/pexels-photo-7108404.jpeg?auto=compress&cs=tinysrgb&w=1920&q=80")' }}
      >
        <div className="absolute inset-0 bg-medical-blue-light/90 backdrop-blur-[2px]"></div>
        <div className="max-w-7xl mx-auto px-4 text-center relative z-10">
          <h1 className="text-4xl md:text-5xl font-bold text-medical-blue mb-4">Our Services</h1>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto font-medium">
            Comprehensive health solutions tailored for you and your family.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 mt-16">
        
        {/* Medical Section */}
        <div className="mb-24">
          <div className="flex flex-col md:flex-row gap-12 items-start">
            <div className="md:w-1/3 sticky top-24">
              <h2 className="text-4xl font-bold text-medical-blue mb-4">Medical<br/>Services</h2>
              <div className="w-16 h-1 bg-medical-green mb-6"></div>
              <p className="text-text-secondary mb-8">
                Providing reliable primary care and general medical services. We focus on accurate diagnosis and effective treatments to get you back to your best.
              </p>
              <img src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Medical Services" className="rounded-2xl shadow-lg w-full h-48 object-cover hidden md:block" />
            </div>
            
            <div className="md:w-2/3 grid sm:grid-cols-2 gap-6">
              {medicalServices.map((service, i) => (
                <div key={i} className="bg-slate-50 p-6 rounded-2xl hover:bg-white hover:shadow-lg transition-all border border-transparent hover:border-gray-100">
                  <CheckCircle2 className="w-8 h-8 text-medical-green mb-4" />
                  <h3 className="text-xl font-bold text-medical-blue mb-2">{service.title}</h3>
                  <p className="text-gray-600 text-sm">{service.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Dental Section */}
        <div>
          <div className="flex flex-col md:flex-row gap-12 items-start">
            <div className="md:w-1/3 sticky top-24">
              <h2 className="text-4xl font-bold text-medical-blue mb-4">Dental<br/>Services</h2>
              <div className="w-16 h-1 bg-medical-blue mb-6"></div>
              <p className="text-text-secondary mb-8">
                State-of-the-art dental care for patients of all ages. From preserving your natural teeth to enhancing your smile's aesthetics.
              </p>
              <img src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Dental Services" className="rounded-2xl shadow-lg w-full h-48 object-cover hidden md:block" />
            </div>
            
            <div className="md:w-2/3 grid sm:grid-cols-2 gap-6">
              {dentalServices.map((service, i) => (
                <div key={i} className="bg-medical-blue-light/30 p-6 rounded-2xl hover:bg-white hover:shadow-lg transition-all border border-transparent hover:border-blue-100">
                  <CheckCircle2 className="w-8 h-8 text-medical-blue mb-4" />
                  <h3 className="text-xl font-bold text-medical-blue mb-2">{service.title}</h3>
                  <p className="text-gray-600 text-sm">{service.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>

      <div className="max-w-4xl mx-auto px-4 mt-24 text-center bg-medical-blue text-white py-16 rounded-[2rem]">
        <h3 className="text-2xl font-bold mb-4">Not sure what treatment you need?</h3>
        <p className="mb-8 text-blue-100">Book a general consultation and let Dr. Rizwan evaluate your condition.</p>
        <Link to="/appointment" className="bg-medical-green px-8 py-3.5 rounded-full font-bold hover:bg-emerald-500 transition-colors inline-block">
          Book Consultation
        </Link>
      </div>

    </div>
  );
}
