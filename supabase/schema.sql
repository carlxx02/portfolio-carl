-- ============================================================
-- PORTFOLIO DATABASE SCHEMA — Carl Ito M.
-- Run this in your Supabase SQL Editor
-- ============================================================

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================================
-- PROJECTS TABLE
-- ============================================================
CREATE TABLE IF NOT EXISTS projects (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  category TEXT NOT NULL,
  description TEXT,
  input_problem TEXT,
  process_steps JSONB DEFAULT '[]',
  output_result TEXT,
  tags JSONB DEFAULT '[]',
  metrics JSONB DEFAULT '{}',
  color TEXT DEFAULT 'cyan' CHECK (color IN ('cyan', 'green', 'amber')),
  featured BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- SKILLS TABLE
-- ============================================================
CREATE TABLE IF NOT EXISTS skills (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  category TEXT NOT NULL CHECK (category IN ('language', 'bi_tool', 'database', 'automation', 'cloud', 'web', 'data_stack', 'other')),
  proficiency INTEGER NOT NULL CHECK (proficiency BETWEEN 0 AND 100),
  years_experience NUMERIC(3,1) DEFAULT 0,
  icon TEXT,
  color TEXT DEFAULT '#00D4FF',
  sort_order INTEGER DEFAULT 0
);

-- ============================================================
-- EXPERIENCE TABLE
-- ============================================================
CREATE TABLE IF NOT EXISTS experience (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  role TEXT NOT NULL,
  company TEXT NOT NULL,
  company_url TEXT,
  period_start DATE NOT NULL,
  period_end DATE,
  is_current BOOLEAN DEFAULT FALSE,
  location TEXT,
  employment_type TEXT DEFAULT 'full-time' CHECK (employment_type IN ('full-time', 'part-time', 'freelance', 'contract')),
  highlights JSONB DEFAULT '[]',
  tools JSONB DEFAULT '[]',
  key_metric TEXT,
  color TEXT DEFAULT '#00D4FF',
  sort_order INTEGER DEFAULT 0
);

-- ============================================================
-- MESSAGES TABLE
-- ============================================================
CREATE TABLE IF NOT EXISTS messages (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  service TEXT NOT NULL,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  message TEXT NOT NULL,
  status TEXT DEFAULT 'new' CHECK (status IN ('new', 'read', 'replied', 'archived')),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  replied_at TIMESTAMPTZ
);

-- ============================================================
-- ANALYTICS TABLE
-- ============================================================
CREATE TABLE IF NOT EXISTS analytics (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  event TEXT NOT NULL,
  data JSONB DEFAULT '{}',
  session_id TEXT,
  user_agent TEXT,
  ip_hash TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- ROW LEVEL SECURITY
-- ============================================================
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
CREATE POLICY "projects_public_read" ON projects FOR SELECT USING (true);
CREATE POLICY "projects_service_write" ON projects FOR ALL USING (auth.role() = 'service_role');

ALTER TABLE skills ENABLE ROW LEVEL SECURITY;
CREATE POLICY "skills_public_read" ON skills FOR SELECT USING (true);
CREATE POLICY "skills_service_write" ON skills FOR ALL USING (auth.role() = 'service_role');

ALTER TABLE experience ENABLE ROW LEVEL SECURITY;
CREATE POLICY "experience_public_read" ON experience FOR SELECT USING (true);
CREATE POLICY "experience_service_write" ON experience FOR ALL USING (auth.role() = 'service_role');

ALTER TABLE messages ENABLE ROW LEVEL SECURITY;
CREATE POLICY "messages_insert" ON messages FOR INSERT WITH CHECK (true);
CREATE POLICY "messages_service_all" ON messages FOR ALL USING (auth.role() = 'service_role');

ALTER TABLE analytics ENABLE ROW LEVEL SECURITY;
CREATE POLICY "analytics_insert" ON analytics FOR INSERT WITH CHECK (true);
CREATE POLICY "analytics_service_read" ON analytics FOR SELECT USING (auth.role() = 'service_role');

-- ============================================================
-- INDEXES
-- ============================================================
CREATE INDEX IF NOT EXISTS idx_projects_featured ON projects(featured);
CREATE INDEX IF NOT EXISTS idx_messages_status ON messages(status);
CREATE INDEX IF NOT EXISTS idx_messages_created ON messages(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_analytics_event ON analytics(event);
CREATE INDEX IF NOT EXISTS idx_analytics_created ON analytics(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_experience_sort ON experience(sort_order);

-- ============================================================
-- AUTO-UPDATE TRIGGER
-- ============================================================
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_projects_updated_at
  BEFORE UPDATE ON projects
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- ============================================================
-- SEED DATA — Carl Ito M.
-- ============================================================

INSERT INTO projects (title, category, description, tags, color, featured, metrics) VALUES
(
  'Financial Workflow Automation',
  'Finance & Accounting',
  'Automated financial data workflows using KNIME, SAP Ariba, SAP HANA S/4, Excel, and Google Sheets. Improved end-to-end reporting efficiency by over 80%, enabling faster monthly close cycles.',
  '["KNIME", "SAP Ariba", "SAP HANA S/4", "Google Sheets", "Excel"]',
  'cyan',
  TRUE,
  '{"efficiency_gain": "80%+", "manual_steps": "~0", "close_cycle": "Faster"}'
),
(
  'Looker Studio Finance Dashboard',
  'BI & Dashboards',
  'Real-time Looker Studio dashboard tracking invoice status, payment aging, and SLA compliance for finance and operations teams.',
  '["Looker Studio", "SQL", "Finance", "SLA Monitoring"]',
  'green',
  TRUE,
  '{"visibility": "Live", "adhoc_reduction": "60%", "sla_tracking": "100%"}'
),
(
  'Power BI KPI Monitoring Dashboard',
  'Business Intelligence',
  'Power BI dashboard built with Google Apps Script connectors for real-time KPI monitoring, giving leadership instant visibility into operational performance.',
  '["Power BI", "Google Apps Script", "KPI", "DAX"]',
  'amber',
  TRUE,
  '{"report_delay": "0 min", "data_freshness": "Live", "self_serve": "enabled"}'
),
(
  'SharePoint Ticket & QA/QC System',
  'Operations Automation',
  'Built a company-wide SharePoint-based Support Ticket System and QA/QC Tracker from scratch, replacing 100% of manual Excel workflows with an automated, trackable platform.',
  '["SharePoint", "Automation", "QA/QC", "Workflow"]',
  'cyan',
  TRUE,
  '{"excel_workflows_replaced": "100%", "accountability": "full", "audit_trail": "enabled"}'
);

INSERT INTO skills (name, category, proficiency, years_experience, color, sort_order) VALUES
('Power BI',           'bi_tool',    90, 2.5, '#00D4FF', 1),
('Looker Studio',      'bi_tool',    88, 2.0, '#00FF87', 2),
('SQL',                'language',   88, 3.0, '#00D4FF', 3),
('Google Apps Script', 'automation', 87, 2.0, '#00FF87', 4),
('KNIME',              'data_stack', 85, 1.5, '#FFB800', 5),
('Excel (Advanced)',   'other',      92, 3.0, '#00D4FF', 6),
('Python',             'language',   75, 1.5, '#00FF87', 7),
('SharePoint',         'automation', 83, 1.5, '#FFB800', 8),
('SAP Ariba',          'other',      80, 1.0, '#00D4FF', 9),
('PostgreSQL',         'database',   80, 1.5, '#00FF87', 10);

INSERT INTO experience (role, company, period_start, is_current, location, employment_type, highlights, tools, key_metric, color, sort_order) VALUES
(
  'Data Analyst — Innovation Product Group',
  'Asti Business Services Inc.',
  '2026-02-01',
  TRUE,
  'Remote · Pampanga, PH',
  'full-time',
  '["Built Google Apps Script-powered web apps and automation tools", "Developed Power BI dashboards for real-time KPI monitoring", "Optimized data processing pipelines across multiple source systems", "Coordinated data integrations for client-facing deliverables"]',
  '["Power BI", "Google Apps Script", "ETL Pipelines", "Data Integration"]',
  '↑ Real-time KPI visibility',
  '#00D4FF',
  1
),
(
  'Accounting Assistant (Analyst)',
  'Asti Business Services Inc.',
  '2025-02-01',
  FALSE,
  'Remote · Pampanga, PH',
  'full-time',
  '["Automated financial workflows using KNIME, SAP Ariba, SAP HANA S/4, Excel, and Google Sheets", "Built Looker Studio dashboards tracking invoice status, payment aging, and SLA compliance", "Improved end-to-end reporting efficiency by over 80%"]',
  '["KNIME", "SAP Ariba", "SAP HANA S/4", "Looker Studio", "Google Sheets"]',
  '↑ 80% reporting efficiency',
  '#00FF87',
  2
),
(
  'Data Analyst — Business Intelligence',
  'Asti Business Services Inc.',
  '2024-10-01',
  FALSE,
  'Remote · Pampanga, PH',
  'full-time',
  '["Extracted, cleaned, and modeled data using Snowflake SQL, KNIME, and Python", "Developed self-service Looker dashboards reducing ad-hoc data requests", "Analyzed customer acquisition, churn, and campaign data for strategic planning"]',
  '["Snowflake SQL", "KNIME", "Python", "Looker"]',
  '↓ Ad-hoc requests via self-serve',
  '#FFB800',
  3
),
(
  'Technical Support Specialist',
  'NTA Energy Solutions Corporation',
  '2024-02-01',
  FALSE,
  'On-site · Philippines',
  'full-time',
  '["Root-cause analysis on SCADA system incidents using Wireshark and protocol analysis (DNP3, Modbus, IEC-61850)", "Built SharePoint-based Support Ticket System and QA/QC Tracker replacing all manual Excel workflows"]',
  '["SCADA", "Wireshark", "PostgreSQL", "SharePoint"]',
  '100% Excel workflow replacement',
  '#00D4FF',
  4
),
(
  'Cadet Engineer',
  'Ibiden Philippines',
  '2023-07-01',
  FALSE,
  'On-site · Philippines',
  'full-time',
  '["Migrated data systems from Windows Server to Red Hat Linux with zero data loss", "Deployed Zabbix (SNMP) real-time monitoring for proactive infrastructure detection"]',
  '["Red Hat Linux", "Windows Server", "Zabbix", "SNMP"]',
  'Zero data loss migration',
  '#00FF87',
  5
);
