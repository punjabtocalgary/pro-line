/*
  # Create service inquiries table

  1. New Tables
    - `service_inquiries`
      - `id` (uuid, primary key) - Unique identifier for each inquiry
      - `customer_name` (text) - Full name of the customer
      - `email` (text) - Customer email address
      - `phone` (text) - Customer phone number
      - `service_type` (text) - Type of service requested
      - `car_make` (text) - Make of the vehicle
      - `car_model` (text) - Model of the vehicle
      - `car_year` (text) - Year of the vehicle
      - `message` (text) - Additional details or message from customer
      - `created_at` (timestamptz) - Timestamp of inquiry submission

  2. Security
    - Enable RLS on `service_inquiries` table
    - Add policy for inserting inquiries (public access for form submissions)
    - Add policy for reading inquiries (authenticated users only - for admin access)

  3. Important Notes
    - Public can submit inquiries through the form
    - Only authenticated admin users can view inquiries
    - All inquiries are timestamped automatically
*/

CREATE TABLE IF NOT EXISTS service_inquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_name text NOT NULL,
  email text NOT NULL,
  phone text NOT NULL,
  service_type text NOT NULL,
  car_make text NOT NULL,
  car_model text NOT NULL,
  car_year text NOT NULL,
  message text DEFAULT '',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE service_inquiries ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can submit service inquiries"
  ON service_inquiries
  FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Authenticated users can view inquiries"
  ON service_inquiries
  FOR SELECT
  TO authenticated
  USING (true);