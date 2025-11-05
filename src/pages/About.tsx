import { Award, Users, Wrench, Target, CheckCircle2 } from 'lucide-react';

export default function About() {
  return (
    <div className="min-h-screen bg-white">
      <section className="relative bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white py-24 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center">
            <h1 className="text-6xl font-black mb-6">About <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-400">Pro Line</span></h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Your trusted automotive care partner with over a decade of excellence
            </p>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-slate-900 mb-6">
                Excellence in Automotive Care Since 2013
              </h2>
              <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                Pro Line Auto Motors has been serving the Red Deer community for over 10 years,
                providing exceptional automotive services with a commitment to quality, integrity,
                and customer satisfaction.
              </p>
              <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                Our experienced team of certified technicians specializes in everything from
                professional detailing and paint protection to comprehensive denting and painting
                services. We use only the highest quality materials and state-of-the-art equipment
                to ensure your vehicle receives the best care possible.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                Whether you need a simple touch-up or a complete vehicle transformation, we treat
                every car as if it were our own. Your satisfaction is our ultimate goal.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-6">
              <div className="group bg-gradient-to-br from-amber-50 to-orange-50 p-6 rounded-2xl border-2 border-amber-200 hover:border-amber-400 hover:shadow-xl transition-all duration-300">
                <Award className="h-12 w-12 text-amber-600 mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="text-3xl font-bold text-slate-900 mb-2">10+</h3>
                <p className="text-gray-700 font-medium">Years Experience</p>
              </div>
              <div className="group bg-gradient-to-br from-amber-50 to-orange-50 p-6 rounded-2xl border-2 border-amber-200 hover:border-amber-400 hover:shadow-xl transition-all duration-300">
                <Users className="h-12 w-12 text-amber-600 mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="text-3xl font-bold text-slate-900 mb-2">1000+</h3>
                <p className="text-gray-700 font-medium">Happy Customers</p>
              </div>
              <div className="group bg-gradient-to-br from-amber-50 to-orange-50 p-6 rounded-2xl border-2 border-amber-200 hover:border-amber-400 hover:shadow-xl transition-all duration-300">
                <Wrench className="h-12 w-12 text-amber-600 mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="text-3xl font-bold text-slate-900 mb-2">14</h3>
                <p className="text-gray-700 font-medium">Services Offered</p>
              </div>
              <div className="group bg-gradient-to-br from-amber-50 to-orange-50 p-6 rounded-2xl border-2 border-amber-200 hover:border-amber-400 hover:shadow-xl transition-all duration-300">
                <Target className="h-12 w-12 text-amber-600 mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="text-3xl font-bold text-slate-900 mb-2">100%</h3>
                <p className="text-gray-700 font-medium">Quality Focused</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Why Choose Pro Line Auto Motors?</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              We stand out from the competition with our commitment to excellence
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="group bg-white rounded-2xl shadow-xl hover:shadow-2xl p-8 border-2 border-gray-100 hover:border-amber-400/50 transition-all duration-300 transform hover:-translate-y-1">
              <div className="bg-gradient-to-br from-amber-500 via-orange-500 to-amber-600 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <CheckCircle2 className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Experienced Technicians</h3>
              <p className="text-gray-600 leading-relaxed">
                Our team consists of highly trained and certified professionals with years of hands-on experience in automotive care.
              </p>
            </div>

            <div className="group bg-white rounded-2xl shadow-xl hover:shadow-2xl p-8 border-2 border-gray-100 hover:border-amber-400/50 transition-all duration-300 transform hover:-translate-y-1">
              <div className="bg-gradient-to-br from-amber-500 via-orange-500 to-amber-600 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <CheckCircle2 className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Premium Quality Materials</h3>
              <p className="text-gray-600 leading-relaxed">
                We use only the finest materials and products, from ceramic coatings to paint protection films, ensuring lasting results.
              </p>
            </div>

            <div className="group bg-white rounded-2xl shadow-xl hover:shadow-2xl p-8 border-2 border-gray-100 hover:border-amber-400/50 transition-all duration-300 transform hover:-translate-y-1">
              <div className="bg-gradient-to-br from-amber-500 via-orange-500 to-amber-600 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <CheckCircle2 className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">State-of-the-Art Equipment</h3>
              <p className="text-gray-600 leading-relaxed">
                Our facility is equipped with the latest automotive technology and tools to deliver professional-grade results.
              </p>
            </div>

            <div className="group bg-white rounded-2xl shadow-xl hover:shadow-2xl p-8 border-2 border-gray-100 hover:border-amber-400/50 transition-all duration-300 transform hover:-translate-y-1">
              <div className="bg-gradient-to-br from-amber-500 via-orange-500 to-amber-600 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <CheckCircle2 className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Competitive Pricing</h3>
              <p className="text-gray-600 leading-relaxed">
                We offer transparent, fair pricing with no hidden fees. Quality service doesn't have to break the bank.
              </p>
            </div>

            <div className="group bg-white rounded-2xl shadow-xl hover:shadow-2xl p-8 border-2 border-gray-100 hover:border-amber-400/50 transition-all duration-300 transform hover:-translate-y-1">
              <div className="bg-gradient-to-br from-amber-500 via-orange-500 to-amber-600 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <CheckCircle2 className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Customer-Centric Approach</h3>
              <p className="text-gray-600 leading-relaxed">
                Your satisfaction is our priority. We listen to your needs and deliver solutions that exceed expectations.
              </p>
            </div>

            <div className="group bg-white rounded-2xl shadow-xl hover:shadow-2xl p-8 border-2 border-gray-100 hover:border-amber-400/50 transition-all duration-300 transform hover:-translate-y-1">
              <div className="bg-gradient-to-br from-amber-500 via-orange-500 to-amber-600 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <CheckCircle2 className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Comprehensive Services</h3>
              <p className="text-gray-600 leading-relaxed">
                From detailing to full car service, we're your one-stop shop for all automotive needs including parts and vehicle sales.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center">
            <h2 className="text-5xl font-black mb-6">Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-400">Mission</span></h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              To provide exceptional automotive care services that enhance and protect the value of
              your vehicle, while building lasting relationships with our customers through honesty,
              integrity, and outstanding workmanship.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-slate-900 mb-6">Visit Us Today</h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Experience the Pro Line difference. We're conveniently located in Red Deer and ready to serve you.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:403-848-4006"
              className="bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 hover:from-amber-600 hover:via-orange-600 hover:to-amber-700 text-white px-8 py-4 rounded-2xl font-bold text-lg transition-all duration-300 shadow-2xl shadow-amber-500/40 hover:shadow-amber-500/60 hover:scale-105"
            >
              Call: 403-848-4006
            </a>
            <a
              href="https://www.google.com/maps/search/?api=1&query=7611+49+Abe+Truck+Town+Red+Deer+AB+T4P+1M3"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-slate-800/80 hover:bg-slate-700 backdrop-blur-sm border-2 border-amber-500/50 hover:border-amber-400 text-white px-8 py-4 rounded-2xl font-bold text-lg transition-all duration-300 shadow-xl hover:shadow-2xl hover:scale-105"
            >
              Get Directions
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
