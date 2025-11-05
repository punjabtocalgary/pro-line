import { useState } from 'react';
import { Phone, MapPin, Clock, Mail, Send, CheckCircle2 } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { ServiceInquiry } from '../types';
import { services } from '../data/services';

export default function Contact() {
  const [formData, setFormData] = useState<ServiceInquiry>({
    customer_name: '',
    email: '',
    phone: '',
    service_type: '',
    car_make: '',
    car_model: '',
    car_year: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      const { error } = await supabase
        .from('service_inquiries')
        .insert([formData]);

      if (error) throw error;

      setSubmitStatus('success');
      setFormData({
        customer_name: '',
        email: '',
        phone: '',
        service_type: '',
        car_make: '',
        car_model: '',
        car_year: '',
        message: ''
      });
    } catch (error) {
      console.error('Error submitting form:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="min-h-screen bg-white">
      <section className="relative bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white py-24 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center">
            <h1 className="text-6xl font-black mb-6">Contact <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-400">Us</span></h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Get in touch with us for a free quote or to schedule your service
            </p>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-bold text-slate-900 mb-8">Get In Touch</h2>

              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="bg-gradient-to-br from-amber-100 to-orange-100 p-3 rounded-2xl flex-shrink-0 shadow-lg">
                    <Phone className="h-6 w-6 text-amber-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900 mb-1">Phone</h3>
                    <a
                      href="tel:403-848-4006"
                      className="text-gray-600 hover:text-amber-600 transition-colors font-semibold"
                    >
                      403-848-4006
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-gradient-to-br from-blue-100 to-cyan-100 p-3 rounded-lg flex-shrink-0">
                    <MapPin className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900 mb-1">Address</h3>
                    <p className="text-gray-600">
                      7611, 49 Abe Truck Town<br />
                      Red Deer, AB T4P 1M3
                    </p>
                    <a
                      href="https://www.google.com/maps/search/?api=1&query=7611+49+Abe+Truck+Town+Red+Deer+AB+T4P+1M3"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-amber-600 hover:text-amber-700 font-bold mt-2 inline-block"
                    >
                      Get Directions →
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-gradient-to-br from-blue-100 to-cyan-100 p-3 rounded-lg flex-shrink-0">
                    <Clock className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900 mb-1">Business Hours</h3>
                    <div className="text-gray-600 space-y-1">
                      <p>Monday - Friday: 9:00 AM - 6:00 PM</p>
                      <p>Saturday: 10:00 AM - 4:00 PM</p>
                      <p>Sunday: Closed</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-10 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 rounded-2xl p-8 text-white border-2 border-amber-500/30 shadow-2xl shadow-amber-500/20">
                <h3 className="text-2xl font-black mb-4 text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-400">Why Choose Us?</h3>
                <ul className="space-y-3">
                  <li className="flex items-center space-x-3">
                    <CheckCircle2 className="h-5 w-5 text-amber-400 flex-shrink-0" />
                    <span>Over 10 years of experience</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <CheckCircle2 className="h-5 w-5 text-amber-400 flex-shrink-0" />
                    <span>Certified professional technicians</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <CheckCircle2 className="h-5 w-5 text-amber-400 flex-shrink-0" />
                    <span>Quality guaranteed services</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <CheckCircle2 className="h-5 w-5 text-amber-400 flex-shrink-0" />
                    <span>Competitive pricing</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <CheckCircle2 className="h-5 w-5 text-amber-400 flex-shrink-0" />
                    <span>Customer satisfaction focus</span>
                  </li>
                </ul>
              </div>
            </div>

            <div>
              <div className="bg-white rounded-3xl shadow-2xl p-8 border-2 border-gray-100">
                <h2 className="text-4xl font-black text-slate-900 mb-6">Request a <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 to-orange-500">Service</span></h2>

                {submitStatus === 'success' && (
                  <div className="mb-6 bg-green-50 border-2 border-green-300 text-green-800 px-4 py-3 rounded-2xl flex items-center space-x-2 shadow-lg">
                    <CheckCircle2 className="h-5 w-5 flex-shrink-0" />
                    <p>Thank you! We'll contact you shortly.</p>
                  </div>
                )}

                {submitStatus === 'error' && (
                  <div className="mb-6 bg-red-50 border-2 border-red-300 text-red-800 px-4 py-3 rounded-2xl shadow-lg">
                    <p>Something went wrong. Please try again or call us directly.</p>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label htmlFor="customer_name" className="block text-sm font-bold text-slate-900 mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="customer_name"
                      name="customer_name"
                      value={formData.customer_name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all hover:border-amber-300"
                      placeholder="John Doe"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="email" className="block text-sm font-semibold text-slate-900 mb-2">
                        Email *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all hover:border-amber-300"
                        placeholder="john@example.com"
                      />
                    </div>

                    <div>
                      <label htmlFor="phone" className="block text-sm font-semibold text-slate-900 mb-2">
                        Phone *
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all hover:border-amber-300"
                        placeholder="403-XXX-XXXX"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="service_type" className="block text-sm font-semibold text-slate-900 mb-2">
                      Service Required *
                    </label>
                    <select
                      id="service_type"
                      name="service_type"
                      value={formData.service_type}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all hover:border-amber-300"
                    >
                      <option value="">Select a service</option>
                      {services.map((service) => (
                        <option key={service.id} value={service.title}>
                          {service.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                    <div>
                      <label htmlFor="car_make" className="block text-sm font-semibold text-slate-900 mb-2">
                        Car Make *
                      </label>
                      <input
                        type="text"
                        id="car_make"
                        name="car_make"
                        value={formData.car_make}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all hover:border-amber-300"
                        placeholder="Toyota"
                      />
                    </div>

                    <div>
                      <label htmlFor="car_model" className="block text-sm font-semibold text-slate-900 mb-2">
                        Car Model *
                      </label>
                      <input
                        type="text"
                        id="car_model"
                        name="car_model"
                        value={formData.car_model}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all hover:border-amber-300"
                        placeholder="Camry"
                      />
                    </div>

                    <div>
                      <label htmlFor="car_year" className="block text-sm font-semibold text-slate-900 mb-2">
                        Year *
                      </label>
                      <input
                        type="text"
                        id="car_year"
                        name="car_year"
                        value={formData.car_year}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all hover:border-amber-300"
                        placeholder="2020"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-semibold text-slate-900 mb-2">
                      Additional Details
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={4}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all resize-none hover:border-amber-300"
                      placeholder="Tell us more about your service needs..."
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="group w-full relative overflow-hidden bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 hover:from-amber-600 hover:via-orange-600 hover:to-amber-700 disabled:from-gray-400 disabled:to-gray-500 text-white px-8 py-4 rounded-2xl font-bold text-lg transition-all duration-300 shadow-2xl shadow-amber-500/30 hover:shadow-amber-500/50 hover:scale-105 flex items-center justify-center space-x-2"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="animate-spin h-5 w-5 border-2 border-white border-t-transparent rounded-full" />
                        <span>Submitting...</span>
                      </>
                    ) : (
                      <>
                        <span className="relative z-10">Submit Request</span>
                        <Send className="h-5 w-5 relative z-10 group-hover:translate-x-1 transition-transform" />
                        <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
                      </>
                    )}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-xl shadow-lg overflow-hidden">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2415.896157582847!2d-113.8144!3d52.2858!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNTLCsDE3JzA4LjkiTiAxMTPCsDQ4JzUxLjgiVw!5e0!3m2!1sen!2sca!4v1234567890"
              width="100%"
              height="400"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Pro Line Auto Motors Location"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
