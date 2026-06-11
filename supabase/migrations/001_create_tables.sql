-- Create churches table
CREATE TABLE IF NOT EXISTS churches (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  location TEXT NOT NULL,
  pastor TEXT NOT NULL,
  contact TEXT NOT NULL,
  status TEXT DEFAULT 'Active' CHECK (status IN ('Active', 'Inactive')),
  "group" TEXT NOT NULL,
  soul_target INTEGER DEFAULT 0,
  souls_won INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Create pastors table
CREATE TABLE IF NOT EXISTS pastors (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  title TEXT NOT NULL,
  contact TEXT NOT NULL,
  church_id UUID REFERENCES churches(id) ON DELETE SET NULL,
  status TEXT DEFAULT 'Active' CHECK (status IN ('Active', 'Inactive')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Create finances table
CREATE TABLE IF NOT EXISTS finances (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  category TEXT NOT NULL,
  amount DECIMAL(10, 2) NOT NULL,
  date DATE NOT NULL,
  status TEXT DEFAULT 'Verified' CHECK (status IN ('Verified', 'Under Review', 'Needs Clarification')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Create report_submissions table
CREATE TABLE IF NOT EXISTS report_submissions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  report_type TEXT NOT NULL,
  submission_date DATE NOT NULL,
  period TEXT NOT NULL,
  attendance INTEGER DEFAULT 0,
  new_souls INTEGER DEFAULT 0,
  first_timers INTEGER DEFAULT 0,
  testimonies TEXT,
  status TEXT DEFAULT 'Pending' CHECK (status IN ('Approved', 'Pending', 'Overdue')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Create soul_winning_records table
CREATE TABLE IF NOT EXISTS soul_winning_records (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  church_name TEXT NOT NULL,
  souls_won INTEGER DEFAULT 0,
  outreach_type TEXT NOT NULL,
  date DATE NOT NULL,
  status TEXT DEFAULT 'Pending' CHECK (status IN ('Verified', 'Pending')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Create activity_logs table
CREATE TABLE IF NOT EXISTS activity_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  description TEXT,
  time TEXT NOT NULL,
  type TEXT NOT NULL CHECK (type IN ('achievement', 'alert', 'update', 'success')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_churches_status ON churches(status);
CREATE INDEX IF NOT EXISTS idx_churches_group ON churches("group");
CREATE INDEX IF NOT EXISTS idx_pastors_status ON pastors(status);
CREATE INDEX IF NOT EXISTS idx_pastors_church_id ON pastors(church_id);
CREATE INDEX IF NOT EXISTS idx_finances_status ON finances(status);
CREATE INDEX IF NOT EXISTS idx_finances_date ON finances(date);
CREATE INDEX IF NOT EXISTS idx_submissions_status ON report_submissions(status);
CREATE INDEX IF NOT EXISTS idx_submissions_date ON report_submissions(submission_date);
CREATE INDEX IF NOT EXISTS idx_soul_winning_status ON soul_winning_records(status);
CREATE INDEX IF NOT EXISTS idx_soul_winning_date ON soul_winning_records(date);
CREATE INDEX IF NOT EXISTS idx_logs_type ON activity_logs(type);
