import { useState, useEffect } from 'react';
import { Mail, Phone, Calendar, Trash2, Eye, Search } from 'lucide-react';
import { supabase } from '../../lib/supabase';

interface Inquiry {
  id: string;
  customer_name: string;
  email: string;
  phone: string;
  service_type: string;
  car_make: string;
  car_model: string;
  car_year: string;
  message: string;
  created_at: string;
}

export default function InquiriesManager() {
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedInquiry, setSelectedInquiry] = useState<Inquiry | null>(null);

  useEffect(() => {
    fetchInquiries();
  }, []);

  const fetchInquiries = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('service_inquiries')
      .select('*')
      .order('created_at', { ascending: false });

    if (!error && data) {
      setInquiries(data);
    }
    setLoading(false);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this inquiry?')) return;

    const { error } = await supabase
      .from('service_inquiries')
      .delete()
      .eq('id', id);

    if (!error) {
      fetchInquiries();
      setSelectedInquiry(null);
    }
  };

  const filteredInquiries = inquiries.filter(
    (inquiry) =>
      inquiry.customer_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      inquiry.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      inquiry.service_type.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-gray-600">Loading inquiries...</div>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-8">
        <h2 className="text-3xl font-black text-slate-900">Service Inquiries</h2>
        <p className="text-gray-600 mt-1">View and manage customer inquiries</p>
      </div>

      <div className="mb-6">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by name, email, or service..."
            className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
          />
        </div>
      </div>

      {filteredInquiries.length === 0 ? (
        <div className="bg-white rounded-2xl p-12 text-center border-2 border-dashed border-gray-300">
          <Mail className="h-16 w-16 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-600 font-semibold">No inquiries yet</p>
          <p className="text-gray-500 text-sm mt-1">Customer inquiries will appear here</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="space-y-4">
            {filteredInquiries.map((inquiry) => (
              <div
                key={inquiry.id}
                onClick={() => setSelectedInquiry(inquiry)}
                className={`bg-white rounded-2xl p-6 border-2 cursor-pointer transition-all ${
                  selectedInquiry?.id === inquiry.id
                    ? 'border-amber-500 shadow-lg'
                    : 'border-gray-100 hover:border-amber-400/50 hover:shadow-md'
                }`}
              >
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h3 className="font-bold text-lg text-slate-900">{inquiry.customer_name}</h3>
                    <p className="text-sm text-gray-600">{inquiry.email}</p>
                  </div>
                  <span className="text-xs font-semibold text-amber-600 bg-amber-50 px-3 py-1 rounded-full">
                    {inquiry.service_type}
                  </span>
                </div>

                <div className="flex items-center gap-4 text-sm text-gray-600">
                  <div className="flex items-center gap-1">
                    <Phone className="h-4 w-4" />
                    {inquiry.phone}
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    {new Date(inquiry.created_at).toLocaleDateString()}
                  </div>
                </div>

                {inquiry.car_make && (
                  <div className="mt-3 text-sm text-gray-700">
                    <span className="font-semibold">Vehicle:</span> {inquiry.car_year} {inquiry.car_make} {inquiry.car_model}
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="lg:sticky lg:top-24 h-fit">
            {selectedInquiry ? (
              <div className="bg-white rounded-2xl shadow-xl p-6 border-2 border-amber-500/20">
                <div className="flex justify-between items-start mb-6">
                  <h3 className="text-2xl font-bold text-slate-900">Inquiry Details</h3>
                  <button
                    onClick={() => handleDelete(selectedInquiry.id)}
                    className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    title="Delete inquiry"
                  >
                    <Trash2 className="h-5 w-5" />
                  </button>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-bold text-gray-700">Customer Name</label>
                    <p className="text-gray-900 mt-1">{selectedInquiry.customer_name}</p>
                  </div>

                  <div>
                    <label className="text-sm font-bold text-gray-700">Email</label>
                    <p className="text-gray-900 mt-1">
                      <a
                        href={`mailto:${selectedInquiry.email}`}
                        className="text-amber-600 hover:text-amber-700"
                      >
                        {selectedInquiry.email}
                      </a>
                    </p>
                  </div>

                  <div>
                    <label className="text-sm font-bold text-gray-700">Phone</label>
                    <p className="text-gray-900 mt-1">
                      <a
                        href={`tel:${selectedInquiry.phone}`}
                        className="text-amber-600 hover:text-amber-700"
                      >
                        {selectedInquiry.phone}
                      </a>
                    </p>
                  </div>

                  <div>
                    <label className="text-sm font-bold text-gray-700">Service Type</label>
                    <p className="text-gray-900 mt-1">{selectedInquiry.service_type}</p>
                  </div>

                  {selectedInquiry.car_make && (
                    <>
                      <div>
                        <label className="text-sm font-bold text-gray-700">Vehicle</label>
                        <p className="text-gray-900 mt-1">
                          {selectedInquiry.car_year} {selectedInquiry.car_make} {selectedInquiry.car_model}
                        </p>
                      </div>
                    </>
                  )}

                  <div>
                    <label className="text-sm font-bold text-gray-700">Message</label>
                    <p className="text-gray-900 mt-1 whitespace-pre-wrap bg-gray-50 p-4 rounded-lg">
                      {selectedInquiry.message}
                    </p>
                  </div>

                  <div>
                    <label className="text-sm font-bold text-gray-700">Received</label>
                    <p className="text-gray-900 mt-1">
                      {new Date(selectedInquiry.created_at).toLocaleString()}
                    </p>
                  </div>
                </div>

                <div className="mt-6 pt-6 border-t border-gray-200 flex gap-3">
                  <a
                    href={`mailto:${selectedInquiry.email}`}
                    className="flex-1 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white px-4 py-3 rounded-xl font-bold text-center transition-all"
                  >
                    Reply via Email
                  </a>
                  <a
                    href={`tel:${selectedInquiry.phone}`}
                    className="flex-1 bg-slate-700 hover:bg-slate-800 text-white px-4 py-3 rounded-xl font-bold text-center transition-all"
                  >
                    Call Customer
                  </a>
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-2xl p-12 text-center border-2 border-dashed border-gray-300">
                <Eye className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600 font-semibold">Select an inquiry</p>
                <p className="text-gray-500 text-sm mt-1">Click on an inquiry to view details</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
