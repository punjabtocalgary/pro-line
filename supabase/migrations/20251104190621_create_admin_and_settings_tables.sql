/*
  # Admin Panel Database Schema
  
  1. New Tables
    - `admin_users`
      - `id` (uuid, primary key)
      - `email` (text, unique)
      - `password_hash` (text)
      - `created_at` (timestamp)
      - `last_login` (timestamp)
    
    - `site_settings`
      - `id` (uuid, primary key)
      - `key` (text, unique) - setting identifier (e.g., 'phone', 'email', 'address')
      - `value` (text) - setting value
      - `category` (text) - grouping (e.g., 'contact', 'business', 'social')
      - `updated_at` (timestamp)
    
    - `gallery_images`
      - `id` (uuid, primary key)
      - `title` (text)
      - `description` (text)
      - `image_url` (text)
      - `category` (text) - service category
      - `display_order` (integer)
      - `is_featured` (boolean)
      - `created_at` (timestamp)
      - `updated_at` (timestamp)
    
    - `email_logs`
      - `id` (uuid, primary key)
      - `to_email` (text)
      - `from_email` (text)
      - `subject` (text)
      - `body` (text)
      - `status` (text) - 'pending', 'sent', 'failed'
      - `error_message` (text)
      - `created_at` (timestamp)
      - `sent_at` (timestamp)
  
  2. Security
    - Enable RLS on all tables
    - Add policies for authenticated admin access
*/

-- Admin Users Table
CREATE TABLE IF NOT EXISTS admin_users (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text UNIQUE NOT NULL,
  password_hash text NOT NULL,
  created_at timestamptz DEFAULT now(),
  last_login timestamptz
);

ALTER TABLE admin_users ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Admin users can read own data"
  ON admin_users
  FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

CREATE POLICY "Admin users can update own data"
  ON admin_users
  FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

-- Site Settings Table
CREATE TABLE IF NOT EXISTS site_settings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  key text UNIQUE NOT NULL,
  value text NOT NULL DEFAULT '',
  category text NOT NULL DEFAULT 'general',
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE site_settings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read site settings"
  ON site_settings
  FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Authenticated users can update site settings"
  ON site_settings
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can insert site settings"
  ON site_settings
  FOR INSERT
  TO authenticated
  WITH CHECK (true);

-- Gallery Images Table
CREATE TABLE IF NOT EXISTS gallery_images (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text DEFAULT '',
  image_url text NOT NULL,
  category text NOT NULL DEFAULT 'general',
  display_order integer DEFAULT 0,
  is_featured boolean DEFAULT false,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE gallery_images ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view gallery images"
  ON gallery_images
  FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Authenticated users can manage gallery images"
  ON gallery_images
  FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Email Logs Table
CREATE TABLE IF NOT EXISTS email_logs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  to_email text NOT NULL,
  from_email text NOT NULL,
  subject text NOT NULL,
  body text NOT NULL,
  status text DEFAULT 'pending',
  error_message text,
  created_at timestamptz DEFAULT now(),
  sent_at timestamptz
);

ALTER TABLE email_logs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Authenticated users can view email logs"
  ON email_logs
  FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can insert email logs"
  ON email_logs
  FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update email logs"
  ON email_logs
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Insert default site settings
INSERT INTO site_settings (key, value, category) VALUES
  ('business_name', 'Pro Line Auto Motors', 'business'),
  ('phone', '403-848-4006', 'contact'),
  ('email', 'info@prolineautomotors.com', 'contact'),
  ('address_line1', '7611, 49 Abe Truck Town', 'contact'),
  ('address_line2', 'Red Deer, AB T4P 1M3', 'contact'),
  ('hours_mon_fri', 'Mon - Fri: 9:00 AM - 6:00 PM', 'business'),
  ('hours_sat', 'Sat: 10:00 AM - 4:00 PM', 'business'),
  ('hours_sun', 'Sun: Closed', 'business'),
  ('logo_url', '', 'branding'),
  ('tagline', 'Premium Automotive Excellence', 'branding'),
  ('smtp_host', '', 'email'),
  ('smtp_port', '587', 'email'),
  ('smtp_user', '', 'email'),
  ('smtp_password', '', 'email'),
  ('admin_email', 'admin@prolineautomotors.com', 'email')
ON CONFLICT (key) DO NOTHING;
