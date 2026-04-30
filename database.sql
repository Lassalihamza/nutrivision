-- NutriVision Supabase Schema

-- Meals Table
CREATE TABLE meals (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  image_url TEXT,
  analysis JSONB NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Row Level Security (RLS)
ALTER TABLE meals ENABLE ROW LEVEL SECURITY;

-- Policies
CREATE POLICY "Users can only see their own meals" 
  ON meals FOR SELECT 
  USING (auth.uid() = user_id);

CREATE POLICY "Users can only insert their own meals" 
  ON meals FOR INSERT 
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete their own meals" 
  ON meals FOR DELETE 
  USING (auth.uid() = user_id);

-- Notify schema reload
NOTIFY pgrst, 'reload schema';
