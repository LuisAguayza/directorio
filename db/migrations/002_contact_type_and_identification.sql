ALTER TABLE contacts ADD COLUMN contact_type TEXT NOT NULL DEFAULT 'person' CHECK (contact_type IN ('person', 'company'));
ALTER TABLE contacts ADD COLUMN first_name TEXT;
ALTER TABLE contacts ADD COLUMN last_name TEXT;
ALTER TABLE contacts ADD COLUMN business_name TEXT;
ALTER TABLE contacts ADD COLUMN identification_number TEXT;
