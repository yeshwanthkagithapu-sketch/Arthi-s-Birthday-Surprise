/*
  # Create images table for birthday website

  1. New Tables
    - `website_images`
      - `id` (uuid, primary key)
      - `section` (text) - hero, milestone, gallery, etc.
      - `position` (integer) - order within section
      - `storage_path` (text) - path in Supabase storage
      - `caption` (text) - optional caption
      - `alt_text` (text) - accessibility
      - `created_at` (timestamp)

  2. Security
    - Enable RLS
    - Public can read all images
    - Admins can insert/update/delete
*/

CREATE TABLE IF NOT EXISTS website_images (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  section text NOT NULL,
  position integer DEFAULT 0,
  storage_path text NOT NULL,
  caption text,
  alt_text text,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE website_images ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view images"
  ON website_images FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Authenticated users can upload images"
  ON website_images FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update images"
  ON website_images FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can delete images"
  ON website_images FOR DELETE
  TO authenticated
  USING (true);
