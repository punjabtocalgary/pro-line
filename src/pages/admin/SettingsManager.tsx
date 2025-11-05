import { useState, useEffect } from 'react';
import { Save, Phone, Mail, MapPin, Clock, Image as ImageIcon, Building } from 'lucide-react';
import { supabase } from '../../lib/supabase';

interface Setting {
  id: string;
  key: string;
  value: string;
  category: string;
}

export default function SettingsManager() {
  const [settings, setSettings] = useState<Setting[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('site_settings')
      .select('*')
      .order('category', { ascending: true });

    if (!error && data) {
      setSettings(data);
    }
    setLoading(false);
  };

  const handleUpdate = (key: string, value: string) => {
    setSettings(settings.map(s => s.key === key ? { ...s, value } : s));
  };

  const handleSave = async () => {
    setSaving(true);
    setSuccess(false);

    for (const setting of settings) {
      await supabase
        .from('site_settings')
        .update({ value: setting.value, updated_at: new Date().toISOString() })
        .eq('key', setting.key);
    }

    setSaving(false);
    setSuccess(true);
    setTimeout(() => setSuccess(false), 3000);
  };

  const getSetting = (key: string) => settings.find(s => s.key === key)?.value || '';

  const getSettingsByCategory = (category: string) =>
    settings.filter(s => s.category === category);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-gray-600">Loading settings...</div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-3xl font-black text-slate-900">Site Settings</h2>
          <p className="text-gray-600 mt-1">Manage your business information</p>
        </div>
        <button
          onClick={handleSave}
          disabled={saving}
          className="flex items-center gap-2 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 disabled:from-gray-400 disabled:to-gray-500 text-white px-6 py-3 rounded-xl font-bold shadow-lg transition-all"
        >
          <Save className="h-5 w-5" />
          {saving ? 'Saving...' : 'Save Changes'}
        </button>
      </div>

      {success && (
        <div className="mb-6 bg-green-500/10 border-2 border-green-500/50 rounded-xl p-4">
          <p className="text-green-600 font-semibold">Settings saved successfully!</p>
        </div>
      )}

      <div className="space-y-6">
        <div className="bg-white rounded-2xl shadow-xl p-6 border-2 border-gray-100">
          <div className="flex items-center gap-3 mb-6">
            <Building className="h-6 w-6 text-amber-600" />
            <h3 className="text-xl font-bold text-slate-900">Business Information</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Business Name</label>
              <input
                type="text"
                value={getSetting('business_name')}
                onChange={(e) => handleUpdate('business_name', e.target.value)}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Tagline</label>
              <input
                type="text"
                value={getSetting('tagline')}
                onChange={(e) => handleUpdate('tagline', e.target.value)}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
              />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-6 border-2 border-gray-100">
          <div className="flex items-center gap-3 mb-6">
            <Phone className="h-6 w-6 text-amber-600" />
            <h3 className="text-xl font-bold text-slate-900">Contact Information</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Phone Number</label>
              <input
                type="tel"
                value={getSetting('phone')}
                onChange={(e) => handleUpdate('phone', e.target.value)}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Email Address</label>
              <input
                type="email"
                value={getSetting('email')}
                onChange={(e) => handleUpdate('email', e.target.value)}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Address Line 1</label>
              <input
                type="text"
                value={getSetting('address_line1')}
                onChange={(e) => handleUpdate('address_line1', e.target.value)}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Address Line 2</label>
              <input
                type="text"
                value={getSetting('address_line2')}
                onChange={(e) => handleUpdate('address_line2', e.target.value)}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
              />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-6 border-2 border-gray-100">
          <div className="flex items-center gap-3 mb-6">
            <Clock className="h-6 w-6 text-amber-600" />
            <h3 className="text-xl font-bold text-slate-900">Business Hours</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Monday - Friday</label>
              <input
                type="text"
                value={getSetting('hours_mon_fri')}
                onChange={(e) => handleUpdate('hours_mon_fri', e.target.value)}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Saturday</label>
              <input
                type="text"
                value={getSetting('hours_sat')}
                onChange={(e) => handleUpdate('hours_sat', e.target.value)}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Sunday</label>
              <input
                type="text"
                value={getSetting('hours_sun')}
                onChange={(e) => handleUpdate('hours_sun', e.target.value)}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
              />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-6 border-2 border-gray-100">
          <div className="flex items-center gap-3 mb-6">
            <ImageIcon className="h-6 w-6 text-amber-600" />
            <h3 className="text-xl font-bold text-slate-900">Branding</h3>
          </div>
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">Logo URL</label>
            <input
              type="url"
              value={getSetting('logo_url')}
              onChange={(e) => handleUpdate('logo_url', e.target.value)}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
              placeholder="https://your-domain.com/logo.png"
            />
            <p className="text-xs text-gray-500 mt-2">Leave empty to use default icon</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-6 border-2 border-gray-100">
          <div className="flex items-center gap-3 mb-6">
            <Mail className="h-6 w-6 text-amber-600" />
            <h3 className="text-xl font-bold text-slate-900">Email Settings (SMTP)</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">SMTP Host</label>
              <input
                type="text"
                value={getSetting('smtp_host')}
                onChange={(e) => handleUpdate('smtp_host', e.target.value)}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
                placeholder="smtp.gmail.com"
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">SMTP Port</label>
              <input
                type="text"
                value={getSetting('smtp_port')}
                onChange={(e) => handleUpdate('smtp_port', e.target.value)}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
                placeholder="587"
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">SMTP Username</label>
              <input
                type="text"
                value={getSetting('smtp_user')}
                onChange={(e) => handleUpdate('smtp_user', e.target.value)}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
                placeholder="your-email@gmail.com"
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">SMTP Password</label>
              <input
                type="password"
                value={getSetting('smtp_password')}
                onChange={(e) => handleUpdate('smtp_password', e.target.value)}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
                placeholder="••••••••••••"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-bold text-gray-700 mb-2">Admin Email (Receives Notifications)</label>
              <input
                type="email"
                value={getSetting('admin_email')}
                onChange={(e) => handleUpdate('admin_email', e.target.value)}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
              />
            </div>
          </div>
          <div className="mt-4 p-4 bg-blue-50 border-2 border-blue-200 rounded-xl">
            <p className="text-sm text-blue-800 font-semibold mb-2">For Gmail Users:</p>
            <ul className="text-xs text-blue-700 space-y-1 list-disc list-inside">
              <li>Use App Password instead of your Gmail password</li>
              <li>Enable 2-Step Verification in your Google Account</li>
              <li>Generate App Password at: myaccount.google.com/apppasswords</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="mt-8 flex justify-end">
        <button
          onClick={handleSave}
          disabled={saving}
          className="flex items-center gap-2 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 disabled:from-gray-400 disabled:to-gray-500 text-white px-8 py-4 rounded-xl font-bold text-lg shadow-lg transition-all"
        >
          <Save className="h-5 w-5" />
          {saving ? 'Saving...' : 'Save All Changes'}
        </button>
      </div>
    </div>
  );
}
