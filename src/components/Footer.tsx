import { Phone, MapPin, Clock, Wrench } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-orange-500/5 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div>
            <div className="flex items-center mb-4">
              <div className="bg-gradient-to-br from-amber-500 via-orange-500 to-amber-600 p-2 rounded-xl shadow-lg">
                <Wrench className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-2xl font-black ml-3 bg-gradient-to-r from-amber-400 to-orange-400 bg-clip-text text-transparent">
                Pro Line Auto Motors
              </h3>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed">
              Your trusted partner for professional auto care services. Quality workmanship, competitive prices, and customer satisfaction guaranteed since 2013.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-black mb-4 flex items-center text-amber-400">
              <MapPin className="h-5 w-5 mr-2" />
              Location
            </h3>
            <p className="text-gray-300 text-sm leading-relaxed mb-3">
              7611, 49 Abe Truck Town<br />
              Red Deer, AB T4P 1M3
            </p>
            <a
              href="https://www.google.com/maps/search/?api=1&query=7611+49+Abe+Truck+Town+Red+Deer+AB+T4P+1M3"
              target="_blank"
              rel="noopener noreferrer"
              className="text-amber-400 hover:text-amber-300 transition-colors text-sm font-bold inline-block"
            >
              Get Directions →
            </a>
          </div>

          <div>
            <h3 className="text-lg font-black mb-4 flex items-center text-amber-400">
              <Phone className="h-5 w-5 mr-2" />
              Contact
            </h3>
            <a
              href="tel:403-848-4006"
              className="text-gray-300 hover:text-amber-400 transition-colors text-lg font-bold block mb-4"
            >
              403-848-4006
            </a>
            <div className="flex items-start text-gray-300 text-sm">
              <Clock className="h-5 w-5 mr-2 text-amber-400 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold">Mon - Fri: 9:00 AM - 6:00 PM</p>
                <p className="font-semibold">Sat: 10:00 AM - 4:00 PM</p>
                <p className="font-semibold">Sun: Closed</p>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-amber-500/20 mt-12 pt-8 text-center">
          <p className="text-gray-400 text-sm">
            &copy; {new Date().getFullYear()} Pro Line Auto Motors. All rights reserved. | Premium Automotive Excellence
          </p>
        </div>
      </div>
    </footer>
  );
}
