import { useState, useEffect } from 'react';
import { ArrowRight, Star, Shield, Clock, Users, Zap, Trophy, Quote, ChevronLeft, ChevronRight, CheckCircle, Sparkles } from 'lucide-react';
import * as Icons from 'lucide-react';
import { services } from '../data/services';

interface HomeProps {
  onNavigate: (page: string) => void;
}

export default function Home({ onNavigate }: HomeProps) {
  const featuredServices = services.slice(0, 6);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const slides = [
    {
      title: "Premium Auto Detailing",
      subtitle: "Restore Your Vehicle's Showroom Shine",
      image: "https://images.pexels.com/photos/3806288/pexels-photo-3806288.jpeg?auto=compress&cs=tinysrgb&w=1920",
      description: "Professional detailing services for ultimate protection"
    },
    {
      title: "Expert Paint Protection",
      subtitle: "Ceramic & Graphene Coating Specialists",
      image: "https://images.pexels.com/photos/13065690/pexels-photo-13065690.jpeg?auto=compress&cs=tinysrgb&w=1920",
      description: "Advanced coating technology for lasting protection"
    },
    {
      title: "Denting & Painting",
      subtitle: "Professional Collision Repair Services",
      image: "https://images.pexels.com/photos/3807386/pexels-photo-3807386.jpeg?auto=compress&cs=tinysrgb&w=1920",
      description: "Expert body work and precision paint matching"
    }
  ];

  const testimonials = [
    {
      name: "Michael Roberts",
      text: "Best auto service in Red Deer! They restored my car to perfect condition. Highly professional team.",
      rating: 5,
      service: "Ceramic Coating"
    },
    {
      name: "Sarah Johnson",
      text: "Amazing work on paint protection film. My car looks brand new and the service was exceptional!",
      rating: 5,
      service: "Paint Protection"
    },
    {
      name: "David Chen",
      text: "Professional denting and painting service. They exceeded my expectations in every way.",
      rating: 5,
      service: "Denting & Painting"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setIsAnimating(true);
      setTimeout(() => {
        setCurrentSlide((prev) => (prev + 1) % slides.length);
        setIsAnimating(false);
      }, 500);
    }, 5000);

    return () => clearInterval(timer);
  }, [slides.length]);

  const nextSlide = () => {
    if (!isAnimating) {
      setIsAnimating(true);
      setTimeout(() => {
        setCurrentSlide((prev) => (prev + 1) % slides.length);
        setIsAnimating(false);
      }, 500);
    }
  };

  const prevSlide = () => {
    if (!isAnimating) {
      setIsAnimating(true);
      setTimeout(() => {
        setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
        setIsAnimating(false);
      }, 500);
    }
  };

  return (
    <div className="min-h-screen">
      <section className="relative h-screen overflow-hidden">
        <div className="absolute inset-0">
          {slides.map((slide, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-all duration-1000 ${
                index === currentSlide
                  ? 'opacity-100 scale-100'
                  : 'opacity-0 scale-110'
              }`}
            >
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: `url(${slide.image})` }}
              />
              <div className="absolute inset-0 bg-gradient-to-r from-slate-950/95 via-slate-900/90 to-slate-950/70" />
            </div>
          ))}
        </div>

        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgyNTEsIDE5MSwgMzYsIDAuMDUpIiBzdHJva2Utd2lkdGg9IjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-20" />

        <div className="relative h-full flex items-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <div className={`transition-all duration-700 ${isAnimating ? 'opacity-0 translate-y-4' : 'opacity-100 translate-y-0'}`}>
              <div className="inline-block mb-6 px-6 py-2 bg-gradient-to-r from-amber-500/20 to-orange-500/20 border border-amber-500/30 rounded-full backdrop-blur-sm animate-pulse">
                <p className="text-amber-400 font-semibold text-sm tracking-wide flex items-center gap-2">
                  <Trophy className="h-4 w-4" />
                  10+ YEARS OF AUTOMOTIVE EXCELLENCE
                </p>
              </div>

              <h1 className="text-6xl md:text-8xl font-black mb-6 leading-tight text-white">
                {slides[currentSlide].title}
              </h1>

              <p className="text-3xl md:text-4xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-orange-400 to-amber-500">
                {slides[currentSlide].subtitle}
              </p>

              <p className="text-xl md:text-2xl text-gray-300 mb-10 max-w-2xl">
                {slides[currentSlide].description}
              </p>

              <div className="flex flex-col sm:flex-row gap-6">
                <button
                  onClick={() => onNavigate('services')}
                  className="group relative overflow-hidden bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 hover:from-amber-600 hover:via-orange-600 hover:to-amber-700 text-white px-10 py-5 rounded-2xl font-bold text-lg transition-all duration-300 shadow-2xl shadow-amber-500/40 hover:shadow-amber-500/60 hover:scale-105 flex items-center justify-center space-x-3"
                >
                  <span className="relative z-10">Explore Services</span>
                  <ArrowRight className="h-6 w-6 relative z-10 group-hover:translate-x-2 transition-transform duration-300" />
                  <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
                </button>

                <a
                  href="tel:403-848-4006"
                  className="group bg-slate-800/80 hover:bg-slate-700 backdrop-blur-sm border-2 border-amber-500/50 hover:border-amber-400 text-white px-10 py-5 rounded-2xl font-bold text-lg transition-all duration-300 shadow-xl hover:shadow-2xl hover:scale-105 flex items-center justify-center space-x-3"
                >
                  <Zap className="h-6 w-6 text-amber-400 group-hover:animate-pulse" />
                  <span>403-848-4006</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 bg-slate-900/50 hover:bg-amber-500/80 backdrop-blur-md border border-amber-500/30 text-white p-4 rounded-full transition-all duration-300 hover:scale-110 z-20 group"
        >
          <ChevronLeft className="h-6 w-6 group-hover:scale-110 transition-transform" />
        </button>

        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 bg-slate-900/50 hover:bg-amber-500/80 backdrop-blur-md border border-amber-500/30 text-white p-4 rounded-full transition-all duration-300 hover:scale-110 z-20 group"
        >
          <ChevronRight className="h-6 w-6 group-hover:scale-110 transition-transform" />
        </button>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3 z-20">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => {
                setIsAnimating(true);
                setTimeout(() => {
                  setCurrentSlide(index);
                  setIsAnimating(false);
                }, 500);
              }}
              className={`transition-all duration-300 rounded-full ${
                index === currentSlide
                  ? 'bg-amber-500 w-12 h-3'
                  : 'bg-white/30 hover:bg-white/50 w-3 h-3'
              }`}
            />
          ))}
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent z-10" />
      </section>

      <section className="py-20 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { icon: Star, number: "10+", label: "Years Experience", color: "from-amber-400 to-orange-500" },
              { icon: Shield, number: "1000+", label: "Happy Clients", color: "from-orange-400 to-amber-500" },
              { icon: Clock, number: "14", label: "Premium Services", color: "from-amber-500 to-orange-400" },
              { icon: Users, number: "100%", label: "Satisfaction Rate", color: "from-orange-500 to-amber-600" }
            ].map((stat, index) => (
              <div
                key={index}
                className="group text-center transform hover:scale-105 transition-all duration-300"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="relative inline-block mb-6">
                  <div className={`absolute inset-0 bg-gradient-to-br ${stat.color} rounded-2xl blur opacity-40 group-hover:opacity-60 transition-opacity`} />
                  <div className="relative bg-gradient-to-br from-amber-100 to-orange-100 w-20 h-20 rounded-2xl flex items-center justify-center shadow-xl">
                    <stat.icon className="h-10 w-10 text-amber-600 group-hover:scale-110 transition-transform" />
                  </div>
                </div>
                <h3 className="font-black text-4xl mb-2 text-transparent bg-clip-text bg-gradient-to-r from-amber-500 to-orange-500">
                  {stat.number}
                </h3>
                <p className="text-gray-600 font-semibold">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-gradient-to-br from-slate-50 via-amber-50/30 to-slate-50 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgyNTEsIDE5MSwgMzYsIDAuMSkiIHN0cm9rZS13aWR0aD0iMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPjwvc3ZnPg==')] opacity-50" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 mb-4 px-6 py-2 bg-gradient-to-r from-amber-500/20 to-orange-500/20 border border-amber-500/30 rounded-full">
              <Sparkles className="h-4 w-4 text-amber-600" />
              <p className="text-amber-600 font-bold text-sm tracking-wider">PREMIUM SERVICES</p>
            </div>
            <h2 className="text-5xl md:text-6xl font-black text-slate-900 mb-6">
              Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 to-orange-500">Services</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Comprehensive automotive solutions crafted with precision and care
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredServices.map((service, index) => {
              const IconComponent = Icons[service.icon as keyof typeof Icons] as React.ComponentType<{ className?: string }>;

              return (
                <div
                  key={service.id}
                  className="group relative bg-white rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 p-8 border-2 border-gray-100 hover:border-amber-400/50 transform hover:-translate-y-2"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-amber-400/10 to-orange-500/10 rounded-bl-full -z-0" />

                  <div className="relative mb-6">
                    <div className="absolute inset-0 bg-gradient-to-br from-amber-400 to-orange-500 rounded-2xl blur opacity-30 group-hover:opacity-50 transition-opacity" />
                    <div className="relative bg-gradient-to-br from-amber-500 via-orange-500 to-amber-600 w-16 h-16 rounded-2xl flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform duration-300">
                      <IconComponent className="h-8 w-8 text-white" />
                    </div>
                  </div>

                  <h3 className="text-2xl font-black text-slate-900 mb-4 group-hover:text-amber-600 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed mb-4">{service.description}</p>

                  <div className="flex items-center text-amber-600 font-bold group-hover:gap-3 gap-2 transition-all">
                    <span>Learn More</span>
                    <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              );
            })}
          </div>

          <div className="text-center mt-16">
            <button
              onClick={() => onNavigate('services')}
              className="group relative overflow-hidden bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 hover:from-amber-600 hover:via-orange-600 hover:to-amber-700 text-white px-10 py-5 rounded-2xl font-bold text-lg transition-all duration-300 shadow-xl shadow-amber-500/30 hover:shadow-2xl hover:shadow-amber-500/50 hover:scale-105 inline-flex items-center space-x-3"
            >
              <span className="relative z-10">View All 14 Services</span>
              <ArrowRight className="h-6 w-6 relative z-10 group-hover:translate-x-2 transition-transform" />
              <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
            </button>
          </div>
        </div>
      </section>

      <section className="py-24 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-black mb-6">
              What Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-400">Clients Say</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Real experiences from satisfied customers
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="group bg-slate-800/50 backdrop-blur-sm border-2 border-amber-500/20 hover:border-amber-500/50 rounded-3xl p-8 transition-all duration-300 hover:transform hover:-translate-y-2 hover:shadow-2xl hover:shadow-amber-500/20"
              >
                <Quote className="h-12 w-12 text-amber-500 mb-4 opacity-50" />

                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-amber-400 text-amber-400" />
                  ))}
                </div>

                <p className="text-gray-300 leading-relaxed mb-6 text-lg">
                  "{testimonial.text}"
                </p>

                <div className="border-t border-amber-500/20 pt-4">
                  <p className="font-bold text-white text-lg">{testimonial.name}</p>
                  <p className="text-amber-400 text-sm font-semibold">{testimonial.service}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-black text-slate-900 mb-6">
              Why Choose <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 to-orange-500">Pro Line?</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: "Certified Experts", description: "Highly trained professionals with years of experience" },
              { title: "Premium Quality", description: "Only the finest materials and products used" },
              { title: "Fast Service", description: "Quick turnaround without compromising quality" },
              { title: "Fair Pricing", description: "Transparent, competitive rates with no hidden fees" }
            ].map((item, index) => (
              <div key={index} className="text-center group">
                <div className="relative inline-block mb-6">
                  <div className="absolute inset-0 bg-gradient-to-br from-amber-400 to-orange-500 rounded-full blur opacity-30 group-hover:opacity-50 transition-opacity" />
                  <div className="relative bg-gradient-to-br from-amber-500 to-orange-500 w-16 h-16 rounded-full flex items-center justify-center shadow-xl mx-auto group-hover:scale-110 transition-transform">
                    <CheckCircle className="h-8 w-8 text-white" />
                  </div>
                </div>
                <h3 className="text-2xl font-black text-slate-900 mb-3">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-5xl md:text-6xl font-black mb-6">
            Ready to Experience
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-400">
              Premium Care?
            </span>
          </h2>
          <p className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto leading-relaxed">
            Contact us today for a free consultation and discover why we're Red Deer's trusted choice
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <button
              onClick={() => onNavigate('contact')}
              className="group relative overflow-hidden bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 hover:from-amber-600 hover:via-orange-600 hover:to-amber-700 text-white px-10 py-5 rounded-2xl font-bold text-lg transition-all duration-300 shadow-2xl shadow-amber-500/40 hover:shadow-amber-500/60 hover:scale-105 flex items-center justify-center space-x-3"
            >
              <span className="relative z-10">Request Service</span>
              <ArrowRight className="h-6 w-6 relative z-10 group-hover:translate-x-2 transition-transform" />
              <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
            </button>

            <a
              href="tel:403-848-4006"
              className="group bg-slate-800/80 hover:bg-slate-700 backdrop-blur-sm border-2 border-amber-500/50 hover:border-amber-400 text-white px-10 py-5 rounded-2xl font-bold text-lg transition-all duration-300 shadow-xl hover:shadow-2xl hover:scale-105 flex items-center justify-center space-x-3"
            >
              <Zap className="h-6 w-6 text-amber-400 group-hover:animate-pulse" />
              <span>403-848-4006</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
