import * as Icons from 'lucide-react';
import { services } from '../data/services';
import { ArrowRight } from 'lucide-react';

interface ServicesProps {
  onNavigate: (page: string) => void;
}

export default function Services({ onNavigate }: ServicesProps) {
  return (
    <div className="min-h-screen bg-white">
      <section className="relative bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white py-24 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center">
            <h1 className="text-6xl font-black mb-6">Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-400">Services</span></h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Comprehensive automotive solutions tailored to meet all your vehicle care needs
            </p>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => {
              const IconComponent = Icons[service.icon as keyof typeof Icons] as React.ComponentType<{ className?: string }>;

              return (
                <div
                  key={service.id}
                  className="group relative bg-white rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 p-8 border-2 border-gray-100 hover:border-amber-400/50 transform hover:-translate-y-2"
                >
                  <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-amber-400/10 to-orange-500/10 rounded-bl-full -z-0"></div>
                  <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-amber-400 to-orange-500 rounded-2xl blur opacity-30 group-hover:opacity-50 transition-opacity"></div>
                  <div className="relative bg-gradient-to-br from-amber-500 via-orange-500 to-amber-600 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <IconComponent className="h-8 w-8 text-white" />
                  </div>
                  </div>
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="text-2xl font-black text-slate-900 group-hover:text-amber-600 transition-colors">{service.title}</h3>
                    <span className="bg-amber-100 text-amber-700 text-xs font-semibold px-3 py-1 rounded-full">
                      {String(service.id).padStart(2, '0')}
                    </span>
                  </div>
                  <p className="text-gray-600 leading-relaxed">{service.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-24 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl"></div>
        </div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-5xl font-black mb-6">Ready to <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-400">Book?</span></h2>
          <p className="text-xl text-gray-300 mb-8">
            Get in touch with us today for a free consultation and quote
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => onNavigate('contact')}
              className="group relative overflow-hidden bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 hover:from-amber-600 hover:via-orange-600 hover:to-amber-700 text-white px-10 py-5 rounded-2xl font-bold text-lg transition-all duration-300 shadow-2xl shadow-amber-500/40 hover:shadow-amber-500/60 hover:scale-105 inline-flex items-center justify-center space-x-3"
            >
              <span className="relative z-10">Request Service</span>
              <ArrowRight className="h-6 w-6 relative z-10 group-hover:translate-x-2 transition-transform" />
              <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
            </button>
            <a
              href="tel:403-848-4006"
              className="bg-slate-800/80 hover:bg-slate-700 backdrop-blur-sm border-2 border-amber-500/50 hover:border-amber-400 text-white px-10 py-5 rounded-2xl font-bold text-lg transition-all duration-300 shadow-xl hover:shadow-2xl hover:scale-105"
            >
              Call: 403-848-4006
            </a>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Why Our Services Stand Out</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Quality, expertise, and customer satisfaction in every service
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="group bg-white rounded-2xl shadow-xl hover:shadow-2xl p-8 text-center border-2 border-gray-100 hover:border-amber-400/50 transition-all duration-300 transform hover:-translate-y-1">
              <div className="relative inline-block mb-6">
                <div className="absolute inset-0 bg-gradient-to-br from-amber-400 to-orange-500 rounded-2xl blur opacity-40 group-hover:opacity-60 transition-opacity"></div>
                <div className="relative bg-gradient-to-br from-amber-100 to-orange-100 w-20 h-20 rounded-2xl flex items-center justify-center shadow-xl">
                  <Icons.Award className="h-10 w-10 text-amber-600" />
                </div>
              </div>
              <h3 className="text-2xl font-black text-slate-900 mb-3">Certified Experts</h3>
              <p className="text-gray-600 leading-relaxed">
                Our technicians are highly trained and certified professionals with extensive experience in automotive care.
              </p>
            </div>

            <div className="group bg-white rounded-2xl shadow-xl hover:shadow-2xl p-8 text-center border-2 border-gray-100 hover:border-amber-400/50 transition-all duration-300 transform hover:-translate-y-1">
              <div className="relative inline-block mb-6">
                <div className="absolute inset-0 bg-gradient-to-br from-amber-400 to-orange-500 rounded-2xl blur opacity-40 group-hover:opacity-60 transition-opacity"></div>
                <div className="relative bg-gradient-to-br from-amber-100 to-orange-100 w-20 h-20 rounded-2xl flex items-center justify-center shadow-xl">
                  <Icons.ShieldCheck className="h-10 w-10 text-amber-600" />
                </div>
              </div>
              <h3 className="text-2xl font-black text-slate-900 mb-3">Quality Guaranteed</h3>
              <p className="text-gray-600 leading-relaxed">
                We stand behind our work with quality guarantees and use only premium materials and products.
              </p>
            </div>

            <div className="group bg-white rounded-2xl shadow-xl hover:shadow-2xl p-8 text-center border-2 border-gray-100 hover:border-amber-400/50 transition-all duration-300 transform hover:-translate-y-1">
              <div className="relative inline-block mb-6">
                <div className="absolute inset-0 bg-gradient-to-br from-amber-400 to-orange-500 rounded-2xl blur opacity-40 group-hover:opacity-60 transition-opacity"></div>
                <div className="relative bg-gradient-to-br from-amber-100 to-orange-100 w-20 h-20 rounded-2xl flex items-center justify-center shadow-xl">
                  <Icons.DollarSign className="h-10 w-10 text-amber-600" />
                </div>
              </div>
              <h3 className="text-2xl font-black text-slate-900 mb-3">Fair Pricing</h3>
              <p className="text-gray-600 leading-relaxed">
                Transparent pricing with no hidden fees. Get the best value for your investment in vehicle care.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
