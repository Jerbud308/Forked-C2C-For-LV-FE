-- Add new columns to c2c_consultants table (conceptually "clients")
ALTER TABLE c2c_consultants ADD COLUMN IF NOT EXISTS priority_phase text DEFAULT 'document_prep';
ALTER TABLE c2c_consultants ADD COLUMN IF NOT EXISTS target_bid_date date;
ALTER TABLE c2c_consultants ADD COLUMN IF NOT EXISTS primary_contact text;
ALTER TABLE c2c_consultants ADD COLUMN IF NOT EXISTS secondary_contact text;

-- Add new columns to c2c_documents table
ALTER TABLE c2c_documents ADD COLUMN IF NOT EXISTS priority text DEFAULT 'medium';
ALTER TABLE c2c_documents ADD COLUMN IF NOT EXISTS urgency text DEFAULT 'medium_term';
ALTER TABLE c2c_documents ADD COLUMN IF NOT EXISTS timeframe text;
ALTER TABLE c2c_documents ADD COLUMN IF NOT EXISTS blocks_first_bid boolean DEFAULT false;
ALTER TABLE c2c_documents ADD COLUMN IF NOT EXISTS description text;
ALTER TABLE c2c_documents ADD COLUMN IF NOT EXISTS client_notes text;
ALTER TABLE c2c_documents ADD COLUMN IF NOT EXISTS internal_notes text;

-- Seed C2C Restoration as the client
INSERT INTO c2c_consultants (
  name, 
  email, 
  company_name, 
  industry, 
  status, 
  priority_phase,
  target_bid_date,
  primary_contact,
  secondary_contact,
  notes
) VALUES (
  'C2C Restoration LLC',
  'contact@c2crestoration.com',
  'C2C Restoration LLC',
  'Government Contracting - Construction/Restoration',
  'active',
  'document_prep',
  CURRENT_DATE + INTERVAL '45 days',
  'Phil Wright',
  'Blake Harkcom',
  'SDVOSB certified restoration contractor preparing for federal contracting. Focus: roofing, asbestos abatement, mold remediation, demolition.'
)
ON CONFLICT DO NOTHING;

-- Create function to auto-initialize all required documents for a client
CREATE OR REPLACE FUNCTION initialize_client_documents(p_consultant_id uuid)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_doc jsonb;
  v_documents jsonb := '[
    {"key": "capability_statement", "name": "Capability Statement", "category": "critical", "priority": "critical", "urgency": "immediate", "timeframe": "Week 1", "blocks_first_bid": true, "description": "One-page professional marketing document required for every bid and contracting officer outreach"},
    {"key": "sam_gov_registration", "name": "SAM.gov Registration Confirmation", "category": "critical", "priority": "critical", "urgency": "immediate", "timeframe": "Week 1", "blocks_first_bid": true, "description": "Federal registration confirmation - required to bid on federal contracts"},
    {"key": "duns_number", "name": "DUNS Number Documentation", "category": "critical", "priority": "critical", "urgency": "immediate", "timeframe": "Week 1", "blocks_first_bid": true, "description": "Unique business identifier required for government contracting"},
    {"key": "insurance_certificates", "name": "Current Insurance Certificates", "category": "critical", "priority": "critical", "urgency": "immediate", "timeframe": "Week 1", "blocks_first_bid": true, "description": "General liability, workers comp, and auto insurance - required for all bids"},
    {"key": "business_licenses", "name": "Business Licenses & Permits", "category": "critical", "priority": "critical", "urgency": "immediate", "timeframe": "Week 1", "blocks_first_bid": true, "description": "All current state and local business licenses"},
    
    {"key": "company_overview", "name": "Company History & Overview (Written)", "category": "company_info", "priority": "high", "urgency": "short_term", "timeframe": "Week 2", "blocks_first_bid": false, "description": "Professional narrative about company history, mission, and capabilities"},
    {"key": "ownership_structure", "name": "Ownership Structure Documentation", "category": "company_info", "priority": "high", "urgency": "short_term", "timeframe": "Week 2", "blocks_first_bid": false, "description": "Legal documentation of business ownership and structure"},
    {"key": "sdvosb_certification", "name": "SDVOSB Certification & DD-214", "category": "company_info", "priority": "high", "urgency": "short_term", "timeframe": "Week 2", "blocks_first_bid": false, "description": "Service-Disabled Veteran-Owned Small Business certification and Blake''s DD-214"},
    {"key": "vbe_certification", "name": "VBE Certification Documents", "category": "company_info", "priority": "high", "urgency": "short_term", "timeframe": "Week 2", "blocks_first_bid": false, "description": "Veteran Business Enterprise certification documentation"},
    {"key": "financial_statements", "name": "Financial Statements (Balance Sheet & P&L)", "category": "company_info", "priority": "high", "urgency": "short_term", "timeframe": "Week 2-3", "blocks_first_bid": false, "description": "Current financial statements - may be required for larger contracts"},
    {"key": "bonding_capacity", "name": "Bonding Capacity Letter", "category": "company_info", "priority": "high", "urgency": "short_term", "timeframe": "Week 3", "blocks_first_bid": false, "description": "Letter from surety company showing bonding capacity"},
    {"key": "safety_program", "name": "Safety Program Documentation", "category": "company_info", "priority": "high", "urgency": "short_term", "timeframe": "Week 2-3", "blocks_first_bid": false, "description": "Written safety procedures and OSHA compliance program"},
    {"key": "quality_control_sops", "name": "Quality Control Procedures (SOPs)", "category": "company_info", "priority": "high", "urgency": "short_term", "timeframe": "Week 3", "blocks_first_bid": false, "description": "Standard Operating Procedures for quality control and project management"},
    {"key": "drug_testing_policy", "name": "Drug Testing Policy", "category": "company_info", "priority": "medium", "urgency": "medium_term", "timeframe": "Month 1", "blocks_first_bid": false, "description": "Written drug-free workplace policy"},
    {"key": "osha_compliance", "name": "OSHA Compliance Records", "category": "company_info", "priority": "medium", "urgency": "medium_term", "timeframe": "Month 1", "blocks_first_bid": false, "description": "OSHA 300 logs and safety compliance documentation"},
    {"key": "environmental_compliance", "name": "Environmental Compliance Procedures", "category": "company_info", "priority": "medium", "urgency": "medium_term", "timeframe": "Month 1", "blocks_first_bid": false, "description": "Environmental protection and hazardous material handling procedures"},
    
    {"key": "roofing_project_1", "name": "Past Project: Commercial Roofing #1", "category": "past_performance", "priority": "high", "urgency": "short_term", "timeframe": "Week 3", "blocks_first_bid": false, "description": "Case study: Project details, client, scope, results, photos for commercial roofing work"},
    {"key": "roofing_project_2", "name": "Past Project: Commercial Roofing #2", "category": "past_performance", "priority": "high", "urgency": "short_term", "timeframe": "Week 3", "blocks_first_bid": false, "description": "Case study: Second commercial roofing project example"},
    {"key": "asbestos_project_1", "name": "Past Project: Asbestos Abatement #1", "category": "past_performance", "priority": "high", "urgency": "short_term", "timeframe": "Week 3-4", "blocks_first_bid": false, "description": "Case study: Asbestos abatement project with results and compliance documentation"},
    {"key": "asbestos_project_2", "name": "Past Project: Asbestos Abatement #2", "category": "past_performance", "priority": "high", "urgency": "medium_term", "timeframe": "Week 4", "blocks_first_bid": false, "description": "Case study: Second asbestos abatement example"},
    {"key": "mold_project", "name": "Past Project: Mold Remediation", "category": "past_performance", "priority": "high", "urgency": "medium_term", "timeframe": "Week 4", "blocks_first_bid": false, "description": "Case study: Mold remediation project details and results"},
    {"key": "demolition_project", "name": "Past Project: Demolition", "category": "past_performance", "priority": "medium", "urgency": "medium_term", "timeframe": "Month 1", "blocks_first_bid": false, "description": "Case study: Demolition project example"},
    {"key": "emergency_restoration", "name": "Past Project: Emergency Restoration", "category": "past_performance", "priority": "medium", "urgency": "medium_term", "timeframe": "Month 1", "blocks_first_bid": false, "description": "Case study: Emergency response and restoration work"},
    {"key": "client_testimonials", "name": "Client Testimonials & References", "category": "past_performance", "priority": "high", "urgency": "short_term", "timeframe": "Week 3", "blocks_first_bid": false, "description": "Compiled client testimonials and reference contact information"},
    
    {"key": "blake_resume", "name": "Blake Harkcom Resume & DD-214", "category": "personnel", "priority": "high", "urgency": "short_term", "timeframe": "Week 2", "blocks_first_bid": false, "description": "Professional resume and military discharge documentation"},
    {"key": "phil_resume", "name": "Phil Wright Resume", "category": "personnel", "priority": "high", "urgency": "short_term", "timeframe": "Week 2", "blocks_first_bid": false, "description": "Professional resume and qualifications"},
    {"key": "pm_resumes", "name": "Project Manager Resumes", "category": "personnel", "priority": "high", "urgency": "short_term", "timeframe": "Week 3", "blocks_first_bid": false, "description": "Resumes for all project managers with certifications"},
    {"key": "superintendent_resumes", "name": "Superintendent Resumes & Certifications", "category": "personnel", "priority": "medium", "urgency": "medium_term", "timeframe": "Week 3-4", "blocks_first_bid": false, "description": "Resumes and trade certifications for superintendents"},
    {"key": "org_chart", "name": "Organizational Chart", "category": "personnel", "priority": "medium", "urgency": "medium_term", "timeframe": "Week 3", "blocks_first_bid": false, "description": "Visual organization chart showing company structure"},
    {"key": "training_records", "name": "Training Records", "category": "personnel", "priority": "medium", "urgency": "medium_term", "timeframe": "Month 1", "blocks_first_bid": false, "description": "Employee training and certification records"},
    {"key": "professional_licenses", "name": "Professional Certifications & Licenses", "category": "personnel", "priority": "high", "urgency": "short_term", "timeframe": "Week 2-3", "blocks_first_bid": false, "description": "All trade licenses, certifications, and professional credentials"},
    
    {"key": "tpo_roofing_specs", "name": "TPO Roofing System Specs", "category": "technical", "priority": "medium", "urgency": "medium_term", "timeframe": "Month 1", "blocks_first_bid": false, "description": "Manufacturer product data sheets for TPO roofing systems"},
    {"key": "epdm_roofing_specs", "name": "EPDM Roofing System Specs", "category": "technical", "priority": "medium", "urgency": "medium_term", "timeframe": "Month 1", "blocks_first_bid": false, "description": "Manufacturer product data sheets for EPDM roofing"},
    {"key": "pvc_roofing_specs", "name": "PVC Roofing System Specs", "category": "technical", "priority": "medium", "urgency": "medium_term", "timeframe": "Month 1", "blocks_first_bid": false, "description": "Manufacturer product data sheets for PVC roofing"},
    {"key": "adhesives_sealants", "name": "Adhesives & Sealants Specifications", "category": "technical", "priority": "low", "urgency": "ongoing", "timeframe": "Month 2", "blocks_first_bid": false, "description": "Technical specifications for roofing adhesives and sealants"},
    {"key": "fastener_specs", "name": "Fastener Specifications", "category": "technical", "priority": "low", "urgency": "ongoing", "timeframe": "Month 2", "blocks_first_bid": false, "description": "Fastener specifications and installation requirements"},
    {"key": "insulation_products", "name": "Insulation Product Data", "category": "technical", "priority": "medium", "urgency": "medium_term", "timeframe": "Month 1", "blocks_first_bid": false, "description": "Insulation product specifications and R-values"},
    {"key": "flashing_materials", "name": "Flashing Materials Specs", "category": "technical", "priority": "low", "urgency": "ongoing", "timeframe": "Month 2", "blocks_first_bid": false, "description": "Flashing material specifications"},
    {"key": "asbestos_containment", "name": "Asbestos Containment Systems", "category": "technical", "priority": "medium", "urgency": "medium_term", "timeframe": "Month 1", "blocks_first_bid": false, "description": "Containment system specifications and procedures"},
    {"key": "disposal_procedures", "name": "Hazardous Material Disposal Procedures", "category": "technical", "priority": "medium", "urgency": "medium_term", "timeframe": "Month 1", "blocks_first_bid": false, "description": "EPA-compliant disposal procedures and documentation"},
    {"key": "testing_protocols", "name": "Testing Protocols & Standards", "category": "technical", "priority": "medium", "urgency": "medium_term", "timeframe": "Month 1", "blocks_first_bid": false, "description": "Testing protocols for asbestos, mold, and air quality"},
    {"key": "safety_equipment_specs", "name": "Safety Equipment Specifications", "category": "technical", "priority": "medium", "urgency": "medium_term", "timeframe": "Month 1", "blocks_first_bid": false, "description": "PPE and safety equipment specifications"},
    {"key": "warranty_docs", "name": "Warranty Information & Documentation", "category": "technical", "priority": "low", "urgency": "ongoing", "timeframe": "Month 2", "blocks_first_bid": false, "description": "Manufacturer warranty information and templates"},
    
    {"key": "company_overview_brief", "name": "Company Overview (Brief - 1 page)", "category": "templates", "priority": "high", "urgency": "short_term", "timeframe": "Week 2", "blocks_first_bid": false, "description": "One-page company overview for simple bids"},
    {"key": "company_overview_medium", "name": "Company Overview (Medium - 2-3 pages)", "category": "templates", "priority": "high", "urgency": "short_term", "timeframe": "Week 2", "blocks_first_bid": false, "description": "Detailed company overview for standard proposals"},
    {"key": "company_overview_detailed", "name": "Company Overview (Detailed - 5+ pages)", "category": "templates", "priority": "medium", "urgency": "medium_term", "timeframe": "Week 3", "blocks_first_bid": false, "description": "Comprehensive company overview for major bids"},
    {"key": "safety_program_template", "name": "Safety Program Description Template", "category": "templates", "priority": "high", "urgency": "short_term", "timeframe": "Week 2-3", "blocks_first_bid": false, "description": "Reusable safety program description for proposals"},
    {"key": "qc_approach_template", "name": "Quality Control Approach Template", "category": "templates", "priority": "medium", "urgency": "medium_term", "timeframe": "Week 3", "blocks_first_bid": false, "description": "Quality control methodology template"},
    {"key": "pm_methodology_template", "name": "Project Management Methodology Template", "category": "templates", "priority": "medium", "urgency": "medium_term", "timeframe": "Week 3-4", "blocks_first_bid": false, "description": "Project management approach and methodology"},
    {"key": "subcontractor_mgmt_template", "name": "Subcontractor Management Procedures", "category": "templates", "priority": "medium", "urgency": "medium_term", "timeframe": "Month 1", "blocks_first_bid": false, "description": "Subcontractor oversight and management procedures"},
    {"key": "warranty_template", "name": "Warranty Offerings Template", "category": "templates", "priority": "medium", "urgency": "medium_term", "timeframe": "Month 1", "blocks_first_bid": false, "description": "Standard warranty terms and offerings"},
    {"key": "emergency_response_template", "name": "Emergency Response Capabilities", "category": "templates", "priority": "low", "urgency": "ongoing", "timeframe": "Month 2", "blocks_first_bid": false, "description": "Emergency response procedures and capabilities"},
    {"key": "roofing_tech_approach", "name": "Roofing Project Technical Approach", "category": "templates", "priority": "high", "urgency": "short_term", "timeframe": "Week 3", "blocks_first_bid": false, "description": "Technical approach template for roofing projects"},
    {"key": "asbestos_tech_approach", "name": "Asbestos Abatement Technical Approach", "category": "templates", "priority": "medium", "urgency": "medium_term", "timeframe": "Week 4", "blocks_first_bid": false, "description": "Technical approach for asbestos projects"},
    {"key": "mold_tech_approach", "name": "Mold Remediation Technical Approach", "category": "templates", "priority": "medium", "urgency": "medium_term", "timeframe": "Month 1", "blocks_first_bid": false, "description": "Technical approach for mold remediation"},
    {"key": "demo_tech_approach", "name": "Demolition Technical Approach", "category": "templates", "priority": "low", "urgency": "ongoing", "timeframe": "Month 1", "blocks_first_bid": false, "description": "Technical approach for demolition projects"},
    {"key": "site_protection_template", "name": "Site Protection Procedures", "category": "templates", "priority": "medium", "urgency": "medium_term", "timeframe": "Week 4", "blocks_first_bid": false, "description": "Site protection and safety procedures"},
    {"key": "cleanup_procedures_template", "name": "Cleanup Procedures Template", "category": "templates", "priority": "low", "urgency": "ongoing", "timeframe": "Month 1", "blocks_first_bid": false, "description": "Post-project cleanup procedures"},
    
    {"key": "labor_rates", "name": "Labor Rates by Position", "category": "pricing", "priority": "high", "urgency": "short_term", "timeframe": "Week 3", "blocks_first_bid": false, "description": "Current labor rates for all positions/trades"},
    {"key": "equipment_rates", "name": "Equipment Rental Rates", "category": "pricing", "priority": "medium", "urgency": "medium_term", "timeframe": "Week 3-4", "blocks_first_bid": false, "description": "Equipment rental rate sheet"},
    {"key": "material_costs", "name": "Material Cost Database", "category": "pricing", "priority": "high", "urgency": "short_term", "timeframe": "Week 3", "blocks_first_bid": false, "description": "Current material pricing from wholesalers"},
    {"key": "subcontractor_rates", "name": "Subcontractor Rate Sheets", "category": "pricing", "priority": "medium", "urgency": "medium_term", "timeframe": "Week 4", "blocks_first_bid": false, "description": "Rate sheets organized by trade"},
    {"key": "overhead_profit", "name": "Overhead & Profit Calculations", "category": "pricing", "priority": "high", "urgency": "short_term", "timeframe": "Week 2-3", "blocks_first_bid": false, "description": "Standard overhead and profit markup calculations"},
    {"key": "bonding_costs", "name": "Bonding Cost Structures", "category": "pricing", "priority": "medium", "urgency": "medium_term", "timeframe": "Week 4", "blocks_first_bid": false, "description": "Bonding cost percentages by contract value"},
    {"key": "insurance_costs", "name": "Insurance Cost Factors", "category": "pricing", "priority": "medium", "urgency": "medium_term", "timeframe": "Month 1", "blocks_first_bid": false, "description": "Insurance cost factors for pricing"},
    {"key": "mobilization_costs", "name": "Mobilization Cost Estimates", "category": "pricing", "priority": "medium", "urgency": "medium_term", "timeframe": "Week 4", "blocks_first_bid": false, "description": "Mobilization costs by distance/project size"},
    
    {"key": "sf_330", "name": "SF-330 (Architect-Engineer Qualifications)", "category": "forms", "priority": "low", "urgency": "as_needed", "timeframe": "As Needed", "blocks_first_bid": false, "description": "Standard Form 330 for A-E qualifications"},
    {"key": "sf_1449", "name": "SF-1449 (Solicitation/Contract/Order)", "category": "forms", "priority": "low", "urgency": "as_needed", "timeframe": "As Needed", "blocks_first_bid": false, "description": "Standard Form 1449"},
    {"key": "sf_1442", "name": "SF-1442 (Solicitation, Offer and Award)", "category": "forms", "priority": "low", "urgency": "as_needed", "timeframe": "As Needed", "blocks_first_bid": false, "description": "Standard Form 1442"},
    {"key": "wage_determinations", "name": "Wage Determination Acknowledgments", "category": "forms", "priority": "medium", "urgency": "as_needed", "timeframe": "Per Bid", "blocks_first_bid": false, "description": "Davis-Bacon wage determination forms"},
    {"key": "buy_american", "name": "Buy American Act Certifications", "category": "forms", "priority": "low", "urgency": "as_needed", "timeframe": "As Needed", "blocks_first_bid": false, "description": "Buy American Act compliance certifications"},
    {"key": "representations_certs", "name": "Representations & Certifications", "category": "forms", "priority": "medium", "urgency": "short_term", "timeframe": "Week 2", "blocks_first_bid": false, "description": "Standard representations and certifications package"},
    {"key": "non_collusion", "name": "Non-Collusion Affidavit Template", "category": "forms", "priority": "low", "urgency": "as_needed", "timeframe": "Per Bid", "blocks_first_bid": false, "description": "Non-collusion affidavit template"},
    {"key": "debarment_cert", "name": "Debarment Certification", "category": "forms", "priority": "low", "urgency": "as_needed", "timeframe": "Per Bid", "blocks_first_bid": false, "description": "Debarment and suspension certification"},
    {"key": "drug_free_cert", "name": "Drug-Free Workplace Certification", "category": "forms", "priority": "low", "urgency": "as_needed", "timeframe": "Per Bid", "blocks_first_bid": false, "description": "Drug-free workplace certification"},
    {"key": "eeo_statement", "name": "Equal Opportunity Employer Statement", "category": "forms", "priority": "low", "urgency": "as_needed", "timeframe": "Per Bid", "blocks_first_bid": false, "description": "EEO compliance statement"},
    {"key": "conflict_disclosure", "name": "Conflict of Interest Disclosure", "category": "forms", "priority": "low", "urgency": "as_needed", "timeframe": "Per Bid", "blocks_first_bid": false, "description": "Conflict of interest disclosure form"},
    
    {"key": "intro_email", "name": "CO Introduction Email Template", "category": "outreach", "priority": "high", "urgency": "short_term", "timeframe": "Week 2", "blocks_first_bid": false, "description": "First contact email template for contracting officers"},
    {"key": "followup_email", "name": "CO Follow-up Email Template", "category": "outreach", "priority": "high", "urgency": "short_term", "timeframe": "Week 2", "blocks_first_bid": false, "description": "Follow-up email after initial contact"},
    {"key": "bid_question_email", "name": "Bid Question Email Template", "category": "outreach", "priority": "medium", "urgency": "medium_term", "timeframe": "Week 3", "blocks_first_bid": false, "description": "Template for asking questions about opportunities"},
    {"key": "post_submission_email", "name": "Post-Submission Follow-up Email", "category": "outreach", "priority": "medium", "urgency": "medium_term", "timeframe": "Month 1", "blocks_first_bid": false, "description": "Follow-up email after bid submission"},
    {"key": "thank_you_email", "name": "Thank You After Meeting Email", "category": "outreach", "priority": "medium", "urgency": "medium_term", "timeframe": "Week 3", "blocks_first_bid": false, "description": "Thank you email template after CO meetings"},
    {"key": "quarterly_touchpoint", "name": "Quarterly Staying in Touch Email", "category": "outreach", "priority": "low", "urgency": "ongoing", "timeframe": "Ongoing", "blocks_first_bid": false, "description": "Quarterly relationship maintenance email"},
    {"key": "presentation_deck", "name": "PowerPoint Company Overview (10-15 slides)", "category": "outreach", "priority": "medium", "urgency": "medium_term", "timeframe": "Week 4", "blocks_first_bid": false, "description": "Professional presentation deck for CO meetings"},
    {"key": "leave_behind_packet", "name": "Leave-Behind Folder/Packet Design", "category": "outreach", "priority": "medium", "urgency": "medium_term", "timeframe": "Month 1", "blocks_first_bid": false, "description": "Printed materials to leave with contracting officers"},
    {"key": "portfolio_bound", "name": "Portfolio of Past Projects (Bound)", "category": "outreach", "priority": "low", "urgency": "ongoing", "timeframe": "Month 2", "blocks_first_bid": false, "description": "Professional bound portfolio for presentations"},
    
    {"key": "bid_decision_matrix", "name": "Bid Decision Matrix & Scoring System", "category": "process", "priority": "high", "urgency": "immediate", "timeframe": "Week 1", "blocks_first_bid": false, "description": "Scoring system to evaluate bid opportunities (go/no-go decisions)"},
    {"key": "federal_bid_checklist", "name": "Federal Bid Response Checklist", "category": "process", "priority": "high", "urgency": "short_term", "timeframe": "Week 2", "blocks_first_bid": false, "description": "Step-by-step checklist for federal bid submissions"},
    {"key": "state_bid_checklist", "name": "State Bid Response Checklist", "category": "process", "priority": "medium", "urgency": "medium_term", "timeframe": "Week 3", "blocks_first_bid": false, "description": "State-level bid submission checklist"},
    {"key": "county_bid_checklist", "name": "County Bid Response Checklist", "category": "process", "priority": "medium", "urgency": "medium_term", "timeframe": "Week 4", "blocks_first_bid": false, "description": "County-level bid submission checklist"},
    {"key": "subcontractor_prequalification", "name": "Subcontractor Pre-Qualification Form", "category": "process", "priority": "medium", "urgency": "medium_term", "timeframe": "Week 3", "blocks_first_bid": false, "description": "Form to pre-qualify subcontractors"},
    {"key": "subcontractor_info_form", "name": "Subcontractor Information Form", "category": "process", "priority": "medium", "urgency": "medium_term", "timeframe": "Week 3", "blocks_first_bid": false, "description": "Standard information collection form for subs"},
    {"key": "subcontractor_database", "name": "Subcontractor Database Structure", "category": "process", "priority": "medium", "urgency": "medium_term", "timeframe": "Month 1", "blocks_first_bid": false, "description": "Organized database structure for managing subcontractors by trade and location"}
  ]'::jsonb;
BEGIN
  FOR i IN 0..jsonb_array_length(v_documents) - 1 LOOP
    v_doc := v_documents->i;
    
    INSERT INTO c2c_documents (
      consultant_id,
      document_key,
      document_name,
      category,
      priority,
      urgency,
      timeframe,
      blocks_first_bid,
      description,
      status
    ) VALUES (
      p_consultant_id,
      v_doc->>'key',
      v_doc->>'name',
      v_doc->>'category',
      v_doc->>'priority',
      v_doc->>'urgency',
      v_doc->>'timeframe',
      (v_doc->>'blocks_first_bid')::boolean,
      v_doc->>'description',
      'not_started'
    )
    ON CONFLICT (consultant_id, document_key) DO NOTHING;
  END LOOP;
END;
$$;

-- Initialize documents for C2C Restoration
DO $$
DECLARE
  v_client_id uuid;
BEGIN
  SELECT id INTO v_client_id 
  FROM c2c_consultants 
  WHERE company_name = 'C2C Restoration LLC' 
  LIMIT 1;
  
  IF v_client_id IS NOT NULL THEN
    PERFORM initialize_client_documents(v_client_id);
  END IF;
END $$;