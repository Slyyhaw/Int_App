/*
  # Create properties table for real estate app

  1. New Tables
    - `properties`
      - `id` (uuid, primary key)
      - `title` (text)
      - `description` (text)
      - `price` (numeric)
      - `property_type` (text)
      - `listing_type` (text)
      - `bedrooms` (integer)
      - `bathrooms` (integer)
      - `square_feet` (integer)
      - `address` (text)
      - `city` (text)
      - `state` (text)
      - `zip_code` (text)
      - `latitude` (numeric)
      - `longitude` (numeric)
      - `images` (text array)
      - `amenities` (text array)
      - `agent_id` (text)
      - `featured` (boolean)
      - `status` (text)
      - `created_at` (timestamp)
      - `updated_at` (timestamp)

  2. Security
    - Enable RLS on `properties` table
    - Add policies for public read access
    - Add policies for authenticated users to manage their listings
*/

CREATE TABLE IF NOT EXISTS properties (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text DEFAULT '',
  price numeric NOT NULL DEFAULT 0,
  property_type text NOT NULL CHECK (property_type IN ('house', 'apartment', 'condo', 'townhouse')),
  listing_type text NOT NULL CHECK (listing_type IN ('sale', 'rent')),
  bedrooms integer DEFAULT 0,
  bathrooms integer DEFAULT 0,
  square_feet integer DEFAULT 0,
  address text DEFAULT '',
  city text DEFAULT '',
  state text DEFAULT '',
  zip_code text DEFAULT '',
  latitude numeric DEFAULT 0,
  longitude numeric DEFAULT 0,
  images text[] DEFAULT '{}',
  amenities text[] DEFAULT '{}',
  agent_id text DEFAULT '',
  featured boolean DEFAULT false,
  status text DEFAULT 'active' CHECK (status IN ('active', 'pending', 'sold', 'rented')),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE properties ENABLE ROW LEVEL SECURITY;

-- Allow public read access to active properties
CREATE POLICY "Public can read active properties"
  ON properties
  FOR SELECT
  TO public
  USING (status = 'active');

-- Allow authenticated users to insert properties
CREATE POLICY "Authenticated users can insert properties"
  ON properties
  FOR INSERT
  TO authenticated
  WITH CHECK (true);

-- Allow users to update their own properties
CREATE POLICY "Users can update their own properties"
  ON properties
  FOR UPDATE
  TO authenticated
  USING (agent_id = auth.uid()::text);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_properties_listing_type ON properties(listing_type);
CREATE INDEX IF NOT EXISTS idx_properties_property_type ON properties(property_type);
CREATE INDEX IF NOT EXISTS idx_properties_city ON properties(city);
CREATE INDEX IF NOT EXISTS idx_properties_price ON properties(price);
CREATE INDEX IF NOT EXISTS idx_properties_featured ON properties(featured);
CREATE INDEX IF NOT EXISTS idx_properties_status ON properties(status);
CREATE INDEX IF NOT EXISTS idx_properties_location ON properties(latitude, longitude);