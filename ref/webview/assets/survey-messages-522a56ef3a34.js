import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Din as t, Oin as n } from "./app-shared-122c56612a72.js";
import { n as r, t as i } from "./departments-6e7c5f8fb8a2.js";
var a, o, s, c, l, u, d;
function f() {
  return (f = e(() => {
    (n(),
      r(),
      (a = t({
        internal_medicine: {
          id: `onboarding.health_department.internal_medicine`,
          defaultMessage: `Internal Medicine`,
          description: `Internal Medicine (General Medicine/Hospital Medicine).`,
        },
        family_medicine_primary_care: {
          id: `onboarding.health_department.family_medicine_primary_care`,
          defaultMessage: `Family Medicine / Primary Care`,
          description: `Family Medicine / Primary Care.`,
        },
        emergency_medicine: {
          id: `onboarding.health_department.emergency_medicine`,
          defaultMessage: `Emergency Medicine`,
          description: `Emergency Medicine.`,
        },
        pediatrics: {
          id: `onboarding.health_department.pediatrics`,
          defaultMessage: `Pediatrics`,
          description: `Pediatrics (General Pediatrics).`,
        },
        obstetrics_gynecology: {
          id: `onboarding.health_department.obstetrics_gynecology`,
          defaultMessage: `Obstetrics & Gynecology`,
          description: `Obstetrics & Gynecology (OB/GYN).`,
        },
        general_surgery: {
          id: `onboarding.health_department.general_surgery`,
          defaultMessage: `General Surgery`,
          description: `General Surgery and subspecialties.`,
        },
        orthopedic_surgery: {
          id: `onboarding.health_department.orthopedic_surgery`,
          defaultMessage: `Orthopedic Surgery`,
          description: `Orthopedic Surgery.`,
        },
        cardiology: {
          id: `onboarding.health_department.cardiology`,
          defaultMessage: `Cardiology`,
          description: `Cardiology.`,
        },
        neurology: {
          id: `onboarding.health_department.neurology`,
          defaultMessage: `Neurology`,
          description: `Neurology.`,
        },
        psychiatry_behavioral_health: {
          id: `onboarding.health_department.psychiatry_behavioral_health`,
          defaultMessage: `Psychiatry / Behavioral Health`,
          description: `Psychiatry / Behavioral Health.`,
        },
        oncology_hematology: {
          id: `onboarding.health_department.oncology_hematology`,
          defaultMessage: `Oncology / Hematology`,
          description: `Oncology / Hematology.`,
        },
        anesthesiology: {
          id: `onboarding.health_department.anesthesiology`,
          defaultMessage: `Anesthesiology`,
          description: `Anesthesiology.`,
        },
        radiology_imaging: {
          id: `onboarding.health_department.radiology_imaging`,
          defaultMessage: `Radiology / Imaging`,
          description: `Radiology / Imaging.`,
        },
        pathology_laboratory_medicine: {
          id: `onboarding.health_department.pathology_laboratory_medicine`,
          defaultMessage: `Pathology / Laboratory Medicine`,
          description: `Pathology / Laboratory Medicine.`,
        },
        critical_care: {
          id: `onboarding.health_department.critical_care`,
          defaultMessage: `Critical Care`,
          description: `Critical Care (ICU).`,
        },
        emergency_department: {
          id: `onboarding.health_department.emergency_department`,
          defaultMessage: `Emergency Department`,
          description: `Emergency Department (ED).`,
        },
        intensive_care_unit: {
          id: `onboarding.health_department.intensive_care_unit`,
          defaultMessage: `Intensive Care Unit`,
          description: `Intensive Care Unit (Medical ICU, Surgical ICU, Cardiac ICU).`,
        },
        medical_surgical_unit: {
          id: `onboarding.health_department.medical_surgical_unit`,
          defaultMessage: `Medical/Surgical Unit`,
          description: `Medical/Surgical Unit (Inpatient Ward).`,
        },
        telemetry_step_down: {
          id: `onboarding.health_department.telemetry_step_down`,
          defaultMessage: `Telemetry / Step-Down Unit`,
          description: `Telemetry / Step-Down Unit (Progressive care unit).`,
        },
        operating_room: {
          id: `onboarding.health_department.operating_room`,
          defaultMessage: `Operating Room`,
          description: `Operating Room (Surgery).`,
        },
        post_anesthesia_care_unit: {
          id: `onboarding.health_department.post_anesthesia_care_unit`,
          defaultMessage: `Post-Anesthesia Care Unit`,
          description: `Post-Anesthesia Care Unit (PACU / Recovery).`,
        },
        labor_delivery: {
          id: `onboarding.health_department.labor_delivery`,
          defaultMessage: `Labor & Delivery`,
          description: `Labor & Delivery (L&D).`,
        },
        neonatal_icu: {
          id: `onboarding.health_department.neonatal_icu`,
          defaultMessage: `Neonatal ICU`,
          description: `Neonatal ICU (NICU).`,
        },
        pediatric_unit: {
          id: `onboarding.health_department.pediatric_unit`,
          defaultMessage: `Pediatric Unit`,
          description: `Pediatric Unit (Pediatrics ward or PICU).`,
        },
        oncology_unit: {
          id: `onboarding.health_department.oncology_unit`,
          defaultMessage: `Oncology Unit`,
          description: `Oncology Unit.`,
        },
        psychiatric_unit: {
          id: `onboarding.health_department.psychiatric_unit`,
          defaultMessage: `Psychiatric Unit`,
          description: `Psychiatric Unit (Behavioral Health).`,
        },
        ambulatory_outpatient_clinic: {
          id: `onboarding.health_department.ambulatory_outpatient_clinic`,
          defaultMessage: `Ambulatory / Outpatient Clinic`,
          description: `Ambulatory / Outpatient Clinic.`,
        },
        rehabilitation_unit: {
          id: `onboarding.health_department.rehabilitation_unit`,
          defaultMessage: `Rehabilitation Unit`,
          description: `Rehabilitation Unit.`,
        },
        primary_care_clinic: {
          id: `onboarding.health_department.primary_care_clinic`,
          defaultMessage: `Primary Care Clinic`,
          description: `Primary Care Clinic (Family/Adult Medicine).`,
        },
        hospitalist_service: {
          id: `onboarding.health_department.hospitalist_service`,
          defaultMessage: `Internal Medicine / Hospitalist Service`,
          description: `Internal Medicine / Hospitalist Service.`,
        },
        dermatology: {
          id: `onboarding.health_department.dermatology`,
          defaultMessage: `Dermatology`,
          description: `Dermatology.`,
        },
        inpatient_pharmacy: {
          id: `onboarding.health_department.inpatient_pharmacy`,
          defaultMessage: `Inpatient Pharmacy`,
          description: `Inpatient Pharmacy (Hospital pharmacy department).`,
        },
        outpatient_pharmacy: {
          id: `onboarding.health_department.outpatient_pharmacy`,
          defaultMessage: `Outpatient Pharmacy`,
          description: `Outpatient / Ambulatory Pharmacy.`,
        },
        clinical_pharmacy: {
          id: `onboarding.health_department.clinical_pharmacy`,
          defaultMessage: `Clinical Pharmacy`,
          description: `Clinical Pharmacy (Rounds with medical teams).`,
        },
        emergency_department_pharmacy: {
          id: `onboarding.health_department.emergency_department_pharmacy`,
          defaultMessage: `Emergency Department Pharmacy`,
          description: `Emergency Department Pharmacy.`,
        },
        oncology_pharmacy: {
          id: `onboarding.health_department.oncology_pharmacy`,
          defaultMessage: `Oncology Pharmacy`,
          description: `Oncology Pharmacy (Cancer center).`,
        },
        pediatric_pharmacy: {
          id: `onboarding.health_department.pediatric_pharmacy`,
          defaultMessage: `Pediatric Pharmacy`,
          description: `Pediatric Pharmacy.`,
        },
        critical_care_pharmacy: {
          id: `onboarding.health_department.critical_care_pharmacy`,
          defaultMessage: `Critical Care Pharmacy`,
          description: `Critical Care Pharmacy (ICU).`,
        },
        pharmacy_informatics: {
          id: `onboarding.health_department.pharmacy_informatics`,
          defaultMessage: `Pharmacy Informatics / Medication Safety`,
          description: `Pharmacy Informatics / Medication Safety.`,
        },
        research_pharmacy: {
          id: `onboarding.health_department.research_pharmacy`,
          defaultMessage: `Research Pharmacy`,
          description: `Research Pharmacy (Clinical trials).`,
        },
        compounding_pharmacy: {
          id: `onboarding.health_department.compounding_pharmacy`,
          defaultMessage: `Compounding Pharmacy`,
          description: `Compounding Pharmacy (Sterile compounding unit).`,
        },
        laboratory_pathology: {
          id: `onboarding.health_department.laboratory_pathology`,
          defaultMessage: `Laboratory / Pathology`,
          description: `Laboratory / Pathology (Lab technologists, pathologists).`,
        },
        physical_therapy_rehabilitation: {
          id: `onboarding.health_department.physical_therapy_rehabilitation`,
          defaultMessage: `Physical Therapy / Rehabilitation`,
          description: `Physical Therapy / Rehabilitation.`,
        },
        occupational_therapy: {
          id: `onboarding.health_department.occupational_therapy`,
          defaultMessage: `Occupational Therapy`,
          description: `Occupational Therapy.`,
        },
        speech_therapy: {
          id: `onboarding.health_department.speech_therapy`,
          defaultMessage: `Speech Therapy`,
          description: `Speech Therapy (Speech-Language Pathology).`,
        },
        respiratory_therapy: {
          id: `onboarding.health_department.respiratory_therapy`,
          defaultMessage: `Respiratory Therapy`,
          description: `Respiratory Therapy.`,
        },
        nutrition_services: {
          id: `onboarding.health_department.nutrition_services`,
          defaultMessage: `Dietary / Nutrition Services`,
          description: `Dietary / Nutrition Services (Dietitians).`,
        },
        social_services_case_management: {
          id: `onboarding.health_department.social_services_case_management`,
          defaultMessage: `Social Services / Case Management`,
          description: `Social Services / Case Management.`,
        },
        phlebotomy_unit: {
          id: `onboarding.health_department.phlebotomy_unit`,
          defaultMessage: `Phlebotomy Unit`,
          description: `Phlebotomy Unit.`,
        },
        cardiac_cath_endoscopy: {
          id: `onboarding.health_department.cardiac_cath_endoscopy`,
          defaultMessage: `Cardiac Cath Lab / Endoscopy`,
          description: `Cardiac Catheterization Lab / Endoscopy.`,
        },
        clinical_engineering: {
          id: `onboarding.health_department.clinical_engineering`,
          defaultMessage: `Clinical Engineering`,
          description: `Clinical Engineering (Biomedical technology support).`,
        },
        executive_leadership: {
          id: `onboarding.health_department.executive_leadership`,
          defaultMessage: `Executive Leadership / Administration`,
          description: `Executive leadership or administration roles.`,
        },
        operations_management: {
          id: `onboarding.health_department.operations_management`,
          defaultMessage: `Operations Management`,
          description: `Operations Management.`,
        },
        finance_billing: {
          id: `onboarding.health_department.finance_billing`,
          defaultMessage: `Finance / Billing`,
          description: `Finance / Billing (Revenue cycle).`,
        },
        human_resources: {
          id: `onboarding.health_department.human_resources`,
          defaultMessage: `Human Resources`,
          description: `Human Resources.`,
        },
        quality_patient_safety: {
          id: `onboarding.health_department.quality_patient_safety`,
          defaultMessage: `Quality Improvement / Patient Safety`,
          description: `Quality Improvement / Patient Safety.`,
        },
        compliance_regulatory: {
          id: `onboarding.health_department.compliance_regulatory`,
          defaultMessage: `Compliance / Regulatory Affairs`,
          description: `Compliance / Regulatory Affairs.`,
        },
        health_information_management: {
          id: `onboarding.health_department.health_information_management`,
          defaultMessage: `Health Information Management`,
          description: `Health Information Management (Medical Records).`,
        },
        it_department: {
          id: `onboarding.health_department.it_department`,
          defaultMessage: `IT Department`,
          description: `IT Department (Administrative or operational support).`,
        },
        facilities_support_services: {
          id: `onboarding.health_department.facilities_support_services`,
          defaultMessage: `Facilities / Support Services`,
          description: `Facilities / Support Services.`,
        },
        supply_chain_procurement: {
          id: `onboarding.health_department.supply_chain_procurement`,
          defaultMessage: `Supply Chain / Procurement`,
          description: `Supply Chain / Procurement.`,
        },
        patient_experience: {
          id: `onboarding.health_department.patient_experience`,
          defaultMessage: `Patient Experience / Guest Services`,
          description: `Patient Experience / Guest Services.`,
        },
        clinical_informatics: {
          id: `onboarding.health_department.clinical_informatics`,
          defaultMessage: `Clinical Informatics`,
          description: `Clinical Informatics (EHR/EMR team).`,
        },
        data_analytics: {
          id: `onboarding.health_department.data_analytics`,
          defaultMessage: `Data Analytics / Business Intelligence`,
          description: `Data Analytics / Business Intelligence.`,
        },
        telehealth: {
          id: `onboarding.health_department.telehealth`,
          defaultMessage: `Telehealth / Telemedicine`,
          description: `Telehealth / Telemedicine.`,
        },
        cybersecurity: {
          id: `onboarding.health_department.cybersecurity`,
          defaultMessage: `Cybersecurity / IT Security`,
          description: `Cybersecurity / IT Security.`,
        },
        ehr_support: {
          id: `onboarding.health_department.ehr_support`,
          defaultMessage: `EHR Support`,
          description: `EHR Support (Epic/Cerner team).`,
        },
        integration_team: {
          id: `onboarding.health_department.integration_team`,
          defaultMessage: `Interface & Integration Team`,
          description: `Interface & Integration Team (HL7 integration).`,
        },
        all_clinical_departments_support: {
          id: `onboarding.health_department.all_clinical_departments_support`,
          defaultMessage: `All Clinical Departments Support`,
          description: `IT generalists supporting all clinical departments.`,
        },
        clinical_research: {
          id: `onboarding.health_department.clinical_research`,
          defaultMessage: `Clinical Research`,
          description: `Clinical Research (Clinical trials unit).`,
        },
        translational_research: {
          id: `onboarding.health_department.translational_research`,
          defaultMessage: `Translational Research / Lab Research`,
          description: `Translational Research / Lab Research (Biomedical).`,
        },
        epidemiology_public_health: {
          id: `onboarding.health_department.epidemiology_public_health`,
          defaultMessage: `Epidemiology / Public Health`,
          description: `Epidemiology / Public Health.`,
        },
        academic_department: {
          id: `onboarding.health_department.academic_department`,
          defaultMessage: `Academic Department`,
          description: `Academic Department (Teaching faculty).`,
        },
        data_science_bioinformatics: {
          id: `onboarding.health_department.data_science_bioinformatics`,
          defaultMessage: `Data Science / Bioinformatics`,
          description: `Data Science / Bioinformatics.`,
        },
        pharmaceutical_research: {
          id: `onboarding.health_department.pharmaceutical_research`,
          defaultMessage: `Pharmaceutical Research`,
          description: `Pharmaceutical Research (Drug development trials).`,
        },
        quality_outcomes_research: {
          id: `onboarding.health_department.quality_outcomes_research`,
          defaultMessage: `Quality & Outcomes Research`,
          description: `Quality & Outcomes Research (Healthcare analytics).`,
        },
        medical_education: {
          id: `onboarding.health_department.medical_education`,
          defaultMessage: `Medical Education`,
          description: `Medical Education (Research in education).`,
        },
        research_institute: {
          id: `onboarding.health_department.research_institute`,
          defaultMessage: `Institute or Research Center`,
          description: `Institute or Research Center.`,
        },
        subspecialty_fellowship: {
          id: `onboarding.health_department.subspecialty_fellowship`,
          defaultMessage: `Subspecialty Fellowship`,
          description: `Subspecialty Fellowship (e.g., Cardiology, Oncology).`,
        },
        allergy_immunology: {
          id: `onboarding.health_department.allergy_immunology`,
          defaultMessage: `Allergy & Immunology`,
          description: `Allergy & Immunology specialty.`,
        },
        endocrinology: {
          id: `onboarding.health_department.endocrinology`,
          defaultMessage: `Endocrinology`,
          description: `Endocrinology specialty.`,
        },
        geriatric_medicine: {
          id: `onboarding.health_department.geriatric_medicine`,
          defaultMessage: `Geriatric Medicine`,
          description: `Geriatric Medicine specialty.`,
        },
        gastroenterology: {
          id: `onboarding.health_department.gastroenterology`,
          defaultMessage: `Gastroenterology`,
          description: `Gastroenterology specialty.`,
        },
        hematology: {
          id: `onboarding.health_department.hematology`,
          defaultMessage: `Hematology`,
          description: `Hematology specialty (separate from Oncology).`,
        },
        infectious_disease: {
          id: `onboarding.health_department.infectious_disease`,
          defaultMessage: `Infectious Disease`,
          description: `Infectious Disease specialty.`,
        },
        interventional_radiology: {
          id: `onboarding.health_department.interventional_radiology`,
          defaultMessage: `Interventional Radiology`,
          description: `Interventional Radiology specialty.`,
        },
        oral_maxillofacial_surgery: {
          id: `onboarding.health_department.oral_maxillofacial_surgery`,
          defaultMessage: `Oral & Maxillofacial Surgery`,
          description: `Oral & Maxillofacial Surgery specialty.`,
        },
        medical_genetics_genomics: {
          id: `onboarding.health_department.medical_genetics_genomics`,
          defaultMessage: `Medical Genetics & Genomics`,
          description: `Medical Genetics & Genomics specialty.`,
        },
        nuclear_medicine: {
          id: `onboarding.health_department.nuclear_medicine`,
          defaultMessage: `Nuclear Medicine`,
          description: `Nuclear Medicine specialty.`,
        },
        nephrology: {
          id: `onboarding.health_department.nephrology`,
          defaultMessage: `Nephrology`,
          description: `Nephrology specialty.`,
        },
        neurosurgery: {
          id: `onboarding.health_department.neurosurgery`,
          defaultMessage: `Neurosurgery`,
          description: `Neurosurgery specialty.`,
        },
        occupational_environmental_medicine: {
          id: `onboarding.health_department.occupational_environmental_medicine`,
          defaultMessage: `Occupational & Environmental Medicine`,
          description: `Occupational & Environmental Medicine specialty.`,
        },
        osteopathic_neuromusculoskeletal_medicine: {
          id: `onboarding.health_department.osteopathic_neuromusculoskeletal_medicine`,
          defaultMessage: `Osteopathic Neuromusculoskeletal Medicine`,
          description: `Osteopathic Neuromusculoskeletal Medicine specialty.`,
        },
        ophthalmology: {
          id: `onboarding.health_department.ophthalmology`,
          defaultMessage: `Ophthalmology`,
          description: `Ophthalmology specialty.`,
        },
        otolaryngology: {
          id: `onboarding.health_department.otolaryngology`,
          defaultMessage: `Otolaryngology (ENT)`,
          description: `Otolaryngology / ENT specialty.`,
        },
        physical_medicine_rehabilitation: {
          id: `onboarding.health_department.physical_medicine_rehabilitation`,
          defaultMessage: `Physical Medicine & Rehabilitation`,
          description: `Physical Medicine & Rehabilitation (PM&R).`,
        },
        plastic_surgery: {
          id: `onboarding.health_department.plastic_surgery`,
          defaultMessage: `Plastic Surgery`,
          description: `Plastic Surgery specialty.`,
        },
        pulmonology: {
          id: `onboarding.health_department.pulmonology`,
          defaultMessage: `Pulmonology`,
          description: `Pulmonology / Respiratory Medicine specialty.`,
        },
        preventive_medicine: {
          id: `onboarding.health_department.preventive_medicine`,
          defaultMessage: `Preventive Medicine`,
          description: `Preventive Medicine specialty.`,
        },
        rheumatology: {
          id: `onboarding.health_department.rheumatology`,
          defaultMessage: `Rheumatology`,
          description: `Rheumatology specialty.`,
        },
        radiation_oncology: {
          id: `onboarding.health_department.radiation_oncology`,
          defaultMessage: `Radiation Oncology`,
          description: `Radiation Oncology specialty.`,
        },
        thoracic_surgery: {
          id: `onboarding.health_department.thoracic_surgery`,
          defaultMessage: `Thoracic Surgery`,
          description: `Thoracic Surgery specialty.`,
        },
        urology: {
          id: `onboarding.health_department.urology`,
          defaultMessage: `Urology`,
          description: `Urology specialty.`,
        },
        vascular_surgery: {
          id: `onboarding.health_department.vascular_surgery`,
          defaultMessage: `Vascular Surgery`,
          description: `Vascular Surgery specialty.`,
        },
        bedside_rn: {
          id: `onboarding.health_department.bedside_rn`,
          defaultMessage: `Bedside RN (Med-Surg/ED/Peri-op)`,
          description: `Bedside RN across Med-Surg, ED, perioperative settings.`,
        },
        icu_rn: {
          id: `onboarding.health_department.icu_rn`,
          defaultMessage: `ICU RN`,
          description: `Registered Nurse in ICU settings.`,
        },
        outpatient_clinic_rn: {
          id: `onboarding.health_department.outpatient_clinic_rn`,
          defaultMessage: `Outpatient / Clinic RN`,
          description: `Outpatient / Clinic Registered Nurse.`,
        },
        nurse_manager_charge_nurse: {
          id: `onboarding.health_department.nurse_manager_charge_nurse`,
          defaultMessage: `Nurse Manager / Charge Nurse`,
          description: `Nurse Manager / Charge Nurse leadership role.`,
        },
        clinical_nurse_specialist: {
          id: `onboarding.health_department.clinical_nurse_specialist`,
          defaultMessage: `Clinical Nurse Specialist (CNS / APN)`,
          description: `Clinical Nurse Specialist / Advanced Practice Nurse.`,
        },
        case_management_care_coordination: {
          id: `onboarding.health_department.case_management_care_coordination`,
          defaultMessage: `Case Management / Care Coordination`,
          description: `Case Management / Care Coordination.`,
        },
        physical_therapist: {
          id: `onboarding.health_department.physical_therapist`,
          defaultMessage: `Physical Therapist (PT)`,
          description: `Physical Therapist role.`,
        },
        occupational_therapist: {
          id: `onboarding.health_department.occupational_therapist`,
          defaultMessage: `Occupational Therapist (OT)`,
          description: `Occupational Therapist role.`,
        },
        speech_language_pathologist: {
          id: `onboarding.health_department.speech_language_pathologist`,
          defaultMessage: `Speech-Language Pathologist (SLP)`,
          description: `Speech-Language Pathologist role.`,
        },
        respiratory_therapist_role: {
          id: `onboarding.health_department.respiratory_therapist_role`,
          defaultMessage: `Respiratory Therapist`,
          description: `Respiratory Therapist role.`,
        },
        pharmacist_role: {
          id: `onboarding.health_department.pharmacist_role`,
          defaultMessage: `Pharmacist`,
          description: `Pharmacist (general role).`,
        },
        psychologist: {
          id: `onboarding.health_department.psychologist`,
          defaultMessage: `Psychologist`,
          description: `Psychologist role.`,
        },
        dietitian: {
          id: `onboarding.health_department.dietitian`,
          defaultMessage: `Dietitian`,
          description: `Dietitian role.`,
        },
        social_worker: {
          id: `onboarding.health_department.social_worker`,
          defaultMessage: `Social Worker`,
          description: `Social Worker role.`,
        },
        medical_assistant: {
          id: `onboarding.health_department.medical_assistant`,
          defaultMessage: `Medical Assistant`,
          description: `Medical Assistant role.`,
        },
        imaging_radiology_tech: {
          id: `onboarding.health_department.imaging_radiology_tech`,
          defaultMessage: `Imaging / Radiology Tech`,
          description: `Imaging / Radiology technologist role.`,
        },
        lab_path_tech: {
          id: `onboarding.health_department.lab_path_tech`,
          defaultMessage: `Lab / Path Tech`,
          description: `Laboratory / Pathology technician role.`,
        },
        cardiac_neuro_tech: {
          id: `onboarding.health_department.cardiac_neuro_tech`,
          defaultMessage: `Cardiac / Neuro Tech (EKG/EEG)`,
          description: `Cardiac / Neuro technician role (EKG, EEG).`,
        },
        undergraduate_student: {
          id: `onboarding.health_department.undergraduate_student`,
          defaultMessage: `Undergraduate Student`,
          description: `Undergraduate student (pre-med, pre-nursing, etc.).`,
        },
        medical_student: {
          id: `onboarding.health_department.medical_student`,
          defaultMessage: `Medical Student`,
          description: `Medical student.`,
        },
        np_pa_student: {
          id: `onboarding.health_department.np_pa_student`,
          defaultMessage: `NP / PA Student`,
          description: `Nurse Practitioner / Physician Assistant student.`,
        },
        nursing_student: {
          id: `onboarding.health_department.nursing_student`,
          defaultMessage: `Nursing Student`,
          description: `Nursing student.`,
        },
        allied_health_student: {
          id: `onboarding.health_department.allied_health_student`,
          defaultMessage: `Allied Health Student (PT/OT/SLP)`,
          description: `Allied health student (PT/OT/SLP, etc.).`,
        },
        graduate_student: {
          id: `onboarding.health_department.graduate_student`,
          defaultMessage: `Graduate Student (MPH/MS/PhD)`,
          description: `Graduate student (MPH, MS, PhD, etc.).`,
        },
        unit_manager_department_admin: {
          id: `onboarding.health_department.unit_manager_department_admin`,
          defaultMessage: `Unit Manager / Department Admin`,
          description: `Unit Manager / Department Administration role.`,
        },
        scheduling_front_desk: {
          id: `onboarding.health_department.scheduling_front_desk`,
          defaultMessage: `Scheduling / Front Desk`,
          description: `Scheduling / Front Desk role.`,
        },
        billing_finance_revenue_cycle: {
          id: `onboarding.health_department.billing_finance_revenue_cycle`,
          defaultMessage: `Billing / Finance / Revenue Cycle`,
          description: `Billing / Finance / Revenue Cycle role.`,
        },
        it_informatics: {
          id: `onboarding.health_department.it_informatics`,
          defaultMessage: `IT / Informatics`,
          description: `IT / Informatics role.`,
        },
        hr: {
          id: `onboarding.health_department.hr`,
          defaultMessage: `Human Resources (HR)`,
          description: `Human Resources role.`,
        },
        support_guest_services: {
          id: `onboarding.health_department.support_guest_services`,
          defaultMessage: `Support & Guest Services`,
          description: `Support & Guest Services (Chaplain, Volunteer, Interpreter, etc.).`,
        },
        facilities_safety: {
          id: `onboarding.health_department.facilities_safety`,
          defaultMessage: `Facilities & Safety`,
          description: `Facilities & Safety (Environmental Services, Security, Transport, etc.).`,
        },
        leadership_executive: {
          id: `onboarding.health_department.leadership_executive`,
          defaultMessage: `Leadership / Executive`,
          description: `Leadership / Executive (CMO, CNO, CFO, VP, Chair, Dean, etc.).`,
        },
        other_non_clinical_role: {
          id: `onboarding.health_department.other_non_clinical_role`,
          defaultMessage: `Other Non-clinical Role`,
          description: `Other non-clinical role (not listed).`,
        },
        principal_investigator_pi: {
          id: `onboarding.health_department.principal_investigator_pi`,
          defaultMessage: `Principal Investigator (PI)`,
          description: `Principal Investigator role.`,
        },
        study_coordinator: {
          id: `onboarding.health_department.study_coordinator`,
          defaultMessage: `Study Coordinator`,
          description: `Study Coordinator role.`,
        },
        clinical_research_nurse_crn: {
          id: `onboarding.health_department.clinical_research_nurse_crn`,
          defaultMessage: `Clinical Research Nurse (CRN)`,
          description: `Clinical Research Nurse (CRN) role.`,
        },
        data_manager: {
          id: `onboarding.health_department.data_manager`,
          defaultMessage: `Data Manager`,
          description: `Data Manager role.`,
        },
        regulatory_specialist: {
          id: `onboarding.health_department.regulatory_specialist`,
          defaultMessage: `Regulatory Specialist`,
          description: `Regulatory Specialist role.`,
        },
        biostatistician_data_scientist_analyst: {
          id: `onboarding.health_department.biostatistician_data_scientist_analyst`,
          defaultMessage: `Biostatistician / Data Scientist / Analyst`,
          description: `Biostatistician / Data Scientist / Analyst role.`,
        },
        research_assistant_associate: {
          id: `onboarding.health_department.research_assistant_associate`,
          defaultMessage: `Research Assistant / Associate`,
          description: `Research Assistant / Associate role.`,
        },
        other: {
          id: `onboarding.health_department.other`,
          defaultMessage: `Other`,
          description: `Other department or specialty.`,
        },
      })),
      (o = Object.entries(a).map(([e, t]) => ({ id: e, displayValue: t }))),
      (s = t({
        physician: {
          id: `onboarding.health_role.physician`,
          defaultMessage: `Physician`,
          description: `Healthcare role category: Physician.`,
        },
        np_pa: {
          id: `onboarding.health_role.np_pa`,
          defaultMessage: `NP / PA`,
          description: `Healthcare role category: Nurse Practitioner or Physician Assistant.`,
        },
        registered_nurse: {
          id: `onboarding.health_role.registered_nurse`,
          defaultMessage: `Registered Nurse`,
          description: `Healthcare role category: Registered Nurse.`,
        },
        allied_health_professional: {
          id: `onboarding.health_role.allied_health_professional`,
          defaultMessage: `Allied Health Professional`,
          description: `Healthcare role category: Allied Health Professional.`,
        },
        student: {
          id: `onboarding.health_role.student`,
          defaultMessage: `Student`,
          description: `Healthcare role category: Student / Trainee.`,
        },
        admin_ops_non_clinical: {
          id: `onboarding.health_role.admin_ops_non_clinical`,
          defaultMessage: `Administration / Operations / Non-clinical`,
          description: `Healthcare role category: Administration, operations, or other non-clinical staff.`,
        },
        research: {
          id: `onboarding.health_role.research`,
          defaultMessage: `Research`,
          description: `Healthcare role category: Research roles.`,
        },
        other_clinical: {
          id: `onboarding.health_role.other_clinical`,
          defaultMessage: `Other / Not Sure`,
          description: `Other clinical role not listed.`,
        },
      })),
      (c = [
        { id: `physician`, displayValue: s.physician },
        { id: `np_pa`, displayValue: s.np_pa },
        { id: `registered_nurse`, displayValue: s.registered_nurse },
        {
          id: `allied_health_professional`,
          displayValue: s.allied_health_professional,
        },
        { id: `student`, displayValue: s.student },
        {
          id: `admin_ops_non_clinical`,
          displayValue: s.admin_ops_non_clinical,
        },
        { id: `research`, displayValue: s.research },
        { id: `other_clinical`, displayValue: s.other_clinical },
      ]),
      (l = {
        ...i,
        admin_ops_non_clinical: [
          `unit_manager_department_admin`,
          `scheduling_front_desk`,
          `billing_finance_revenue_cycle`,
          `it_informatics`,
          `quality_patient_safety`,
          `hr`,
          `support_guest_services`,
          `facilities_safety`,
          `leadership_executive`,
          `other_non_clinical_role`,
        ],
        research: [
          `principal_investigator_pi`,
          `study_coordinator`,
          `clinical_research_nurse_crn`,
          `data_manager`,
          `regulatory_specialist`,
          `biostatistician_data_scientist_analyst`,
          `research_assistant_associate`,
        ],
      }),
      (u = t({
        marketing: {
          id: `onboarding.departments.marketing`,
          defaultMessage: `Marketing`,
          description: `Department option for Marketing`,
        },
        analytics: {
          id: `onboarding.departments.analytics`,
          defaultMessage: `Data or Analytics`,
          description: `Department option for Data or Analytics`,
        },
        product: {
          id: `onboarding.departments.product`,
          defaultMessage: `Product Management`,
          description: `Department option for Product Management`,
        },
        comms: {
          id: `onboarding.departments.comms`,
          defaultMessage: `Communications`,
          description: `Department option for Communication`,
        },
        finance: {
          id: `onboarding.departments.finance`,
          defaultMessage: `Finance or Accounting`,
          description: `Department option for Finance or Accounting`,
        },
        customer_experience: {
          id: `onboarding.departments.customer_experience`,
          defaultMessage: `Customer Experience`,
          description: `Department option for Customer Experience`,
        },
        project_management: {
          id: `onboarding.departments.project_management`,
          defaultMessage: `Project or Program Management`,
          description: `Department option for Project or Program Management`,
        },
        engineering: {
          id: `onboarding.departments.engineering`,
          defaultMessage: `Engineering`,
          description: `Department option for Engineering`,
        },
        education_professional: {
          id: `onboarding.departments.education_professional`,
          defaultMessage: `Education Professional`,
          description: `Department option for Education Professional`,
        },
        design: {
          id: `onboarding.departments.design`,
          defaultMessage: `Design`,
          description: `Department option for Design`,
        },
        administrative: {
          id: `onboarding.departments.administrative`,
          defaultMessage: `Administrative Assistant`,
          description: `Department option for Administrative Assistant`,
        },
        partnerships: {
          id: `onboarding.departments.partnerships`,
          defaultMessage: `Partnerships`,
          description: `Department option for Partnerships`,
        },
        it: {
          id: `onboarding.departments.it`,
          defaultMessage: `Information Technology (IT)`,
          description: `Department option for Information Technology (IT)`,
        },
        ops: {
          id: `onboarding.departments.ops`,
          defaultMessage: `Operations`,
          description: `Department option for Operations`,
        },
        human_resources: {
          id: `onboarding.departments.human_resources`,
          defaultMessage: `Human Resources`,
          description: `Department option for Human Resources`,
        },
        research: {
          id: `onboarding.departments.research`,
          defaultMessage: `Research & Development`,
          description: `Department option for Research & Development`,
        },
        sales: {
          id: `onboarding.departments.sales`,
          defaultMessage: `Sales`,
          description: `Department option for Sales`,
        },
        legal: {
          id: `onboarding.departments.legal`,
          defaultMessage: `Legal`,
          description: `Department option for Legal`,
        },
        healthcare: {
          id: `onboarding.departments.healthcare`,
          defaultMessage: `Healthcare Professional`,
          description: `Department option for Healthcare Professional`,
        },
        other: {
          id: `onboarding.departments.other`,
          defaultMessage: `Other`,
          description: `Department option for Other`,
        },
      })),
      (d = [
        { id: `marketing`, displayValue: u.marketing },
        { id: `analytics`, displayValue: u.analytics },
        { id: `product`, displayValue: u.product },
        { id: `comms`, displayValue: u.comms },
        { id: `engineering`, displayValue: u.engineering },
        {
          id: `education_professional`,
          displayValue: u.education_professional,
        },
        { id: `finance`, displayValue: u.finance },
        { id: `customer_experience`, displayValue: u.customer_experience },
        { id: `project_management`, displayValue: u.project_management },
        { id: `design`, displayValue: u.design },
        { id: `administrative`, displayValue: u.administrative },
        { id: `it`, displayValue: u.it },
        { id: `ops`, displayValue: u.ops },
        { id: `human_resources`, displayValue: u.human_resources },
        { id: `research`, displayValue: u.research },
        { id: `sales`, displayValue: u.sales },
        { id: `partnerships`, displayValue: u.partnerships },
        { id: `legal`, displayValue: u.legal },
        { id: `healthcare`, displayValue: u.healthcare },
        { id: `other`, displayValue: u.other },
      ]));
  }))();
}
export { f as a, l as i, o as n, c as r, d as t };
//# sourceMappingURL=survey-messages-522a56ef3a34.js.map
