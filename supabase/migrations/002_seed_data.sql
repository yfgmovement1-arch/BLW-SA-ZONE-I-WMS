-- Insert churches data
INSERT INTO churches (name, location, pastor, contact, status, "group", soul_target, souls_won)
VALUES
  ('Malawi University of Science and Technology (BLW MUST)', 'Ndata Estate, Thyolo', 'Pastor Chisomo Phiri', '+265 888 123 456', 'Active', 'Southern Region Group', 300, 250),
  ('Malawi University of Business and Applied Sciences (BLW MUBAS)', 'Chichiri, Blantyre', 'Pastor Emmanuel Banda', '+265 999 234 567', 'Active', 'Southern Region Group', 150, 120),
  ('Kamuzu University of Health Sciences (BLW KUHeS)', 'Mahatma Gandhi Road, Blantyre', 'Pastor Mount Chimzimu', '+265 888 345 678', 'Active', 'Southern Region Group', 200, 185),
  ('University of Malawi (BLW UNIMA)', 'Chirunga Campus, Zomba', 'Pastor Hope Kawonga', '+265 999 456 789', 'Active', 'Eastern Region Group', 500, 410),
  ('Lilongwe University of Agriculture and Natural Resources (BLW LUANAR)', 'Bunda Campus, Lilongwe', 'Pastor Grace Kamwendo', '+265 888 567 890', 'Active', 'Central Region Group', 250, 130);

-- Get the church IDs for reference (using CTE for insertion)
-- Insert pastors data
INSERT INTO pastors (name, title, contact, church_id, status)
SELECT 
  'Chisomo Phiri', 'Campus Chaplain', '+265 888 123 456', 
  (SELECT id FROM churches WHERE name = 'Malawi University of Science and Technology (BLW MUST)'),
  'Active'
UNION ALL
SELECT 
  'Emmanuel Banda', 'Head Pastor', '+265 999 234 567', 
  (SELECT id FROM churches WHERE name = 'Malawi University of Business and Applied Sciences (BLW MUBAS)'),
  'Active'
UNION ALL
SELECT 
  'Mount Chimzimu', 'Assistant Pastor', '+265 888 345 678', 
  (SELECT id FROM churches WHERE name = 'Kamuzu University of Health Sciences (BLW KUHeS)'),
  'Active'
UNION ALL
SELECT 
  'Hope Kawonga', 'Senior Pastor', '+265 999 456 789', 
  (SELECT id FROM churches WHERE name = 'University of Malawi (BLW UNIMA)'),
  'Active'
UNION ALL
SELECT 
  'Grace Kamwendo', 'Women Ministry Leader', '+265 888 567 890', 
  (SELECT id FROM churches WHERE name = 'Lilongwe University of Agriculture and Natural Resources (BLW LUANAR)'),
  'Active'
UNION ALL
SELECT 
  'Timothy Banda', 'Regional Coordinator', '+265 999 345 678', 
  NULL,
  'Active'
UNION ALL
SELECT 
  'Priscilla Mambeka', 'Finance Officer', '+265 888 234 567', 
  NULL,
  'Active';

-- Insert finances data
INSERT INTO finances (category, amount, date, status)
VALUES
  ('Tithe', 12450.00, '2023-10-24', 'Verified'),
  ('Partnership Giving', 5000.00, '2023-10-22', 'Under Review'),
  ('First Fruit Offering', 8200.00, '2023-10-18', 'Needs Clarification'),
  ('General Offering', 17200.00, '2023-10-15', 'Verified');

-- Insert report submissions data
INSERT INTO report_submissions (report_type, submission_date, period, attendance, new_souls, first_timers, testimonies, status)
VALUES
  ('September Monthly Progress', '2023-10-02', 'Sep 2023', 450, 34, 15, 'Glory to God, many received salvation during our outreach.', 'Approved'),
  ('Financial Remittance Week 3', '2023-10-25', 'W3 Oct 2023', 510, 22, 12, 'Zonal seed met and surpassed.', 'Pending'),
  ('Outreach Statistics - Lagos Sub', '2023-10-15', 'Oct 2023', 320, 55, 45, 'Zonal coordinator led the soul winning effort.', 'Approved'),
  ('FS Graduation Report Batch A', '2023-10-10', 'Batch 2023-A', 0, 0, 0, 'Report needs update with details of graduates.', 'Overdue');

-- Insert soul winning records
INSERT INTO soul_winning_records (church_name, souls_won, outreach_type, date, status)
VALUES
  ('BLW MUST (Thyolo)', 42, 'Thyolo District Hospital Outreach', '2024-05-24', 'Verified'),
  ('BLW MUBAS (Blantyre)', 18, 'Door-to-Door (Chichiri Sector)', '2024-05-23', 'Pending'),
  ('BLW UNIMA (Zomba)', 55, 'Chirunga Campus Crusade', '2024-05-22', 'Verified'),
  ('BLW LUANAR (Lilongwe)', 12, 'Bunda Community Clinic Outreach', '2024-05-22', 'Pending');

-- Insert activity logs
INSERT INTO activity_logs (title, description, time, type)
VALUES
  ('BLW MUST Submitted', 'Weekly Church Report - Week 3', '12 mins ago', 'success'),
  ('12 New Souls Won', 'Reported by BLW MUBAS Group', '45 mins ago', 'achievement'),
  ('Finance Review Needed', 'BLW LUANAR Budget Request', '2 hours ago', 'alert'),
  ('Outreach Notes Updated', 'By Admin for Zomba Campus Mission', '4 hours ago', 'update'),
  ('System Backup Success', 'Malawi Zonal Cloud Registry sync completed', 'Yesterday', 'success');
