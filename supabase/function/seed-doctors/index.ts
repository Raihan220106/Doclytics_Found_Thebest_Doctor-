import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.39.3'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

interface Doctor {
  full_name: string
  email: string
  specialty: string
  years_experience: number
  consultation_fee: number
  hospital_affiliation: string
  bio: string
  license_number: string
}

const doctors: Doctor[] = [
  // General Practice (5)
  { full_name: 'Dr. Sarah Johnson', email: 'sarah.johnson@hospital.com', specialty: 'general_practice', years_experience: 8, consultation_fee: 100, hospital_affiliation: 'General Health Medical Center', bio: 'Experienced in preventive care and chronic disease management with focus on patient wellness.', license_number: 'MD-GP-2016-001' },
  { full_name: 'Dr. Michael Chen', email: 'michael.chen@hospital.com', specialty: 'general_practice', years_experience: 12, consultation_fee: 120, hospital_affiliation: 'City General Hospital', bio: 'Specializing in family medicine with holistic approach to healthcare for all ages.', license_number: 'MD-GP-2012-002' },
  { full_name: 'Dr. Emily Rodriguez', email: 'emily.rodriguez@hospital.com', specialty: 'general_practice', years_experience: 6, consultation_fee: 90, hospital_affiliation: 'Metro Health Clinic', bio: 'Dedicated to comprehensive primary care and health promotion.', license_number: 'MD-GP-2018-003' },
  { full_name: 'Dr. David Kim', email: 'david.kim@hospital.com', specialty: 'general_practice', years_experience: 15, consultation_fee: 150, hospital_affiliation: 'Central Medical Center', bio: 'Expert in internal medicine with emphasis on evidence-based practice.', license_number: 'MD-GP-2009-004' },
  { full_name: 'Dr. Lisa Anderson', email: 'lisa.anderson@hospital.com', specialty: 'general_practice', years_experience: 10, consultation_fee: 110, hospital_affiliation: 'Downtown Health Services', bio: 'Passionate about preventive medicine and patient education.', license_number: 'MD-GP-2014-005' },
  
  // Pediatrics (5)
  { full_name: 'Dr. James Wilson', email: 'james.wilson@hospital.com', specialty: 'pediatrics', years_experience: 9, consultation_fee: 95, hospital_affiliation: "Children's Hospital", bio: 'Specialized in newborn and infant care with gentle approach.', license_number: 'MD-PD-2015-001' },
  { full_name: 'Dr. Maria Garcia', email: 'maria.garcia@hospital.com', specialty: 'pediatrics', years_experience: 14, consultation_fee: 130, hospital_affiliation: 'Pediatric Care Center', bio: 'Expert in childhood development and adolescent medicine.', license_number: 'MD-PD-2010-002' },
  { full_name: 'Dr. Robert Taylor', email: 'robert.taylor@hospital.com', specialty: 'pediatrics', years_experience: 7, consultation_fee: 85, hospital_affiliation: 'Kids Health Clinic', bio: 'Focused on pediatric preventive care and vaccinations.', license_number: 'MD-PD-2017-003' },
  { full_name: 'Dr. Jennifer Lee', email: 'jennifer.lee@hospital.com', specialty: 'pediatrics', years_experience: 11, consultation_fee: 115, hospital_affiliation: 'Family Pediatrics', bio: 'Experienced in treating common childhood illnesses and injuries.', license_number: 'MD-PD-2013-004' },
  { full_name: 'Dr. Christopher Brown', email: 'christopher.brown@hospital.com', specialty: 'pediatrics', years_experience: 5, consultation_fee: 80, hospital_affiliation: 'Child Wellness Center', bio: 'Dedicated to supporting families through all stages of child growth.', license_number: 'MD-PD-2019-005' },
  
  // Cardiology (5)
  { full_name: 'Dr. Amanda Martinez', email: 'amanda.martinez@hospital.com', specialty: 'cardiology', years_experience: 13, consultation_fee: 140, hospital_affiliation: 'Heart & Vascular Institute', bio: 'Board-certified cardiologist specializing in heart disease prevention.', license_number: 'MD-CD-2011-001' },
  { full_name: 'Dr. Daniel White', email: 'daniel.white@hospital.com', specialty: 'cardiology', years_experience: 16, consultation_fee: 160, hospital_affiliation: 'Cardiology Specialists', bio: 'Expert in interventional cardiology and cardiac catheterization.', license_number: 'MD-CD-2008-002' },
  { full_name: 'Dr. Jessica Thompson', email: 'jessica.thompson@hospital.com', specialty: 'cardiology', years_experience: 8, consultation_fee: 105, hospital_affiliation: 'Cardiac Care Center', bio: 'Specialized in heart failure management and arrhythmia treatment.', license_number: 'MD-CD-2016-003' },
  { full_name: 'Dr. Matthew Davis', email: 'matthew.davis@hospital.com', specialty: 'cardiology', years_experience: 10, consultation_fee: 125, hospital_affiliation: 'Advanced Heart Center', bio: 'Focused on cardiovascular risk assessment and prevention.', license_number: 'MD-CD-2014-004' },
  { full_name: 'Dr. Ashley Miller', email: 'ashley.miller@hospital.com', specialty: 'cardiology', years_experience: 12, consultation_fee: 135, hospital_affiliation: 'Cardiovascular Clinic', bio: 'Experienced in advanced cardiac imaging and diagnostics.', license_number: 'MD-CD-2012-005' },
  
  // Dermatology (5)
  { full_name: 'Dr. Kevin Martinez', email: 'kevin.martinez@hospital.com', specialty: 'dermatology', years_experience: 7, consultation_fee: 90, hospital_affiliation: 'Skin Health Institute', bio: 'Expert in medical and cosmetic dermatology treatments.', license_number: 'MD-DM-2017-001' },
  { full_name: 'Dr. Rachel Green', email: 'rachel.green@hospital.com', specialty: 'dermatology', years_experience: 9, consultation_fee: 100, hospital_affiliation: 'Dermatology Associates', bio: 'Specialized in skin cancer detection and treatment.', license_number: 'MD-DM-2015-002' },
  { full_name: 'Dr. Brandon Scott', email: 'brandon.scott@hospital.com', specialty: 'dermatology', years_experience: 11, consultation_fee: 120, hospital_affiliation: 'Advanced Skin Care', bio: 'Focused on acne treatment and anti-aging procedures.', license_number: 'MD-DM-2013-003' },
  { full_name: 'Dr. Nicole Adams', email: 'nicole.adams@hospital.com', specialty: 'dermatology', years_experience: 14, consultation_fee: 145, hospital_affiliation: 'Cosmetic Dermatology Center', bio: 'Experienced in laser therapy and cosmetic procedures.', license_number: 'MD-DM-2010-004' },
  { full_name: 'Dr. Justin Clark', email: 'justin.clark@hospital.com', specialty: 'dermatology', years_experience: 6, consultation_fee: 85, hospital_affiliation: 'Skin Wellness Clinic', bio: 'Dedicated to comprehensive skin health and wellness.', license_number: 'MD-DM-2018-005' },
  
  // Neurology (5)
  { full_name: 'Dr. Samantha Wright', email: 'samantha.wright@hospital.com', specialty: 'neurology', years_experience: 15, consultation_fee: 155, hospital_affiliation: 'Neurology Institute', bio: 'Board-certified neurologist specializing in headache and migraine treatment.', license_number: 'MD-NR-2009-001' },
  { full_name: 'Dr. Eric Turner', email: 'eric.turner@hospital.com', specialty: 'neurology', years_experience: 8, consultation_fee: 95, hospital_affiliation: 'Brain & Spine Center', bio: 'Expert in stroke prevention and management.', license_number: 'MD-NR-2016-002' },
  { full_name: 'Dr. Melissa King', email: 'melissa.king@hospital.com', specialty: 'neurology', years_experience: 12, consultation_fee: 130, hospital_affiliation: 'Neuro Care Specialists', bio: 'Specialized in epilepsy diagnosis and treatment.', license_number: 'MD-NR-2012-003' },
  { full_name: 'Dr. Ryan Phillips', email: 'ryan.phillips@hospital.com', specialty: 'neurology', years_experience: 10, consultation_fee: 115, hospital_affiliation: 'Advanced Neurology', bio: 'Focused on neurodegenerative disease management.', license_number: 'MD-NR-2014-004' },
  { full_name: 'Dr. Lauren Campbell', email: 'lauren.campbell@hospital.com', specialty: 'neurology', years_experience: 13, consultation_fee: 140, hospital_affiliation: 'Neurological Health Center', bio: 'Experienced in comprehensive neurological diagnostics.', license_number: 'MD-NR-2011-005' },
  
  // Orthopedics (5)
  { full_name: 'Dr. Andrew Nelson', email: 'andrew.nelson@hospital.com', specialty: 'orthopedics', years_experience: 9, consultation_fee: 105, hospital_affiliation: 'Orthopedic Surgery Center', bio: 'Specialized in sports injuries and joint replacement surgery.', license_number: 'MD-OR-2015-001' },
  { full_name: 'Dr. Stephanie Carter', email: 'stephanie.carter@hospital.com', specialty: 'orthopedics', years_experience: 11, consultation_fee: 125, hospital_affiliation: 'Sports Medicine Institute', bio: 'Expert in minimally invasive orthopedic procedures.', license_number: 'MD-OR-2013-002' },
  { full_name: 'Dr. Brian Mitchell', email: 'brian.mitchell@hospital.com', specialty: 'orthopedics', years_experience: 7, consultation_fee: 90, hospital_affiliation: 'Bone & Joint Clinic', bio: 'Focused on spine surgery and pain management.', license_number: 'MD-OR-2017-003' },
  { full_name: 'Dr. Rebecca Roberts', email: 'rebecca.roberts@hospital.com', specialty: 'orthopedics', years_experience: 14, consultation_fee: 150, hospital_affiliation: 'Advanced Orthopedics', bio: 'Experienced in arthroscopic surgery and rehabilitation.', license_number: 'MD-OR-2010-004' },
  { full_name: 'Dr. Jonathan Edwards', email: 'jonathan.edwards@hospital.com', specialty: 'orthopedics', years_experience: 16, consultation_fee: 165, hospital_affiliation: 'Musculoskeletal Center', bio: 'Dedicated to restoring mobility and function.', license_number: 'MD-OR-2008-005' },
  
  // Psychiatry (5)
  { full_name: 'Dr. Michelle Collins', email: 'michelle.collins@hospital.com', specialty: 'psychiatry', years_experience: 10, consultation_fee: 110, hospital_affiliation: 'Mental Health Institute', bio: 'Board-certified psychiatrist specializing in anxiety and depression.', license_number: 'MD-PS-2014-001' },
  { full_name: 'Dr. Timothy Murphy', email: 'timothy.murphy@hospital.com', specialty: 'psychiatry', years_experience: 12, consultation_fee: 135, hospital_affiliation: 'Psychiatry Associates', bio: 'Expert in medication management and psychotherapy.', license_number: 'MD-PS-2012-002' },
  { full_name: 'Dr. Kimberly Rivera', email: 'kimberly.rivera@hospital.com', specialty: 'psychiatry', years_experience: 8, consultation_fee: 100, hospital_affiliation: 'Behavioral Health Center', bio: 'Focused on trauma and PTSD treatment.', license_number: 'MD-PS-2016-003' },
  { full_name: 'Dr. Steven Cooper', email: 'steven.cooper@hospital.com', specialty: 'psychiatry', years_experience: 15, consultation_fee: 160, hospital_affiliation: 'Mind Wellness Clinic', bio: 'Experienced in adolescent and adult mental health.', license_number: 'MD-PS-2009-004' },
  { full_name: 'Dr. Angela Reed', email: 'angela.reed@hospital.com', specialty: 'psychiatry', years_experience: 9, consultation_fee: 105, hospital_affiliation: 'Psychiatric Care Center', bio: 'Dedicated to holistic mental wellness and recovery.', license_number: 'MD-PS-2015-005' },
  
  // Gynecology (5)
  { full_name: 'Dr. Patrick Bailey', email: 'patrick.bailey@hospital.com', specialty: 'gynecology', years_experience: 11, consultation_fee: 120, hospital_affiliation: "Women's Health Center", bio: 'Specialized in high-risk pregnancy care and delivery.', license_number: 'MD-GY-2013-001' },
  { full_name: 'Dr. Christina Howard', email: 'christina.howard@hospital.com', specialty: 'gynecology', years_experience: 13, consultation_fee: 145, hospital_affiliation: 'OB/GYN Associates', bio: 'Expert in minimally invasive gynecological surgery.', license_number: 'MD-GY-2011-002' },
  { full_name: 'Dr. Gregory Ward', email: 'gregory.ward@hospital.com', specialty: 'gynecology', years_experience: 7, consultation_fee: 95, hospital_affiliation: 'Maternal Care Clinic', bio: "Focused on women's reproductive health and fertility.", license_number: 'MD-GY-2017-003' },
  { full_name: 'Dr. Heather Torres', email: 'heather.torres@hospital.com', specialty: 'gynecology', years_experience: 10, consultation_fee: 125, hospital_affiliation: "Women's Wellness Institute", bio: 'Experienced in prenatal care and obstetrics.', license_number: 'MD-GY-2014-004' },
  { full_name: 'Dr. Sean Peterson', email: 'sean.peterson@hospital.com', specialty: 'gynecology', years_experience: 12, consultation_fee: 140, hospital_affiliation: 'Reproductive Health Center', bio: "Dedicated to comprehensive women's healthcare.", license_number: 'MD-GY-2012-005' },
  
  // Ophthalmology (5)
  { full_name: 'Dr. Vanessa Gray', email: 'vanessa.gray@hospital.com', specialty: 'ophthalmology', years_experience: 14, consultation_fee: 155, hospital_affiliation: 'Eye Care Institute', bio: 'Board-certified ophthalmologist specializing in cataract surgery.', license_number: 'MD-OP-2010-001' },
  { full_name: 'Dr. Keith Ramirez', email: 'keith.ramirez@hospital.com', specialty: 'ophthalmology', years_experience: 9, consultation_fee: 110, hospital_affiliation: 'Vision Health Center', bio: 'Expert in LASIK and refractive surgery.', license_number: 'MD-OP-2015-002' },
  { full_name: 'Dr. Diana James', email: 'diana.james@hospital.com', specialty: 'ophthalmology', years_experience: 11, consultation_fee: 130, hospital_affiliation: 'Ophthalmology Associates', bio: 'Focused on retinal diseases and diabetic eye care.', license_number: 'MD-OP-2013-003' },
  { full_name: 'Dr. Marcus Watson', email: 'marcus.watson@hospital.com', specialty: 'ophthalmology', years_experience: 8, consultation_fee: 100, hospital_affiliation: 'Advanced Eye Clinic', bio: 'Experienced in glaucoma treatment and management.', license_number: 'MD-OP-2016-004' },
  { full_name: 'Dr. Tiffany Brooks', email: 'tiffany.brooks@hospital.com', specialty: 'ophthalmology', years_experience: 13, consultation_fee: 145, hospital_affiliation: 'Optical Health Center', bio: 'Dedicated to preserving and restoring vision.', license_number: 'MD-OP-2011-005' },
  
  // ENT (5)
  { full_name: 'Dr. Aaron Kelly', email: 'aaron.kelly@hospital.com', specialty: 'ent', years_experience: 10, consultation_fee: 115, hospital_affiliation: 'ENT Specialists', bio: 'Specialized in sinus surgery and allergy treatment.', license_number: 'MD-ENT-2014-001' },
  { full_name: 'Dr. Crystal Sanders', email: 'crystal.sanders@hospital.com', specialty: 'ent', years_experience: 12, consultation_fee: 140, hospital_affiliation: 'Head & Neck Institute', bio: 'Expert in hearing loss and cochlear implants.', license_number: 'MD-ENT-2012-002' },
  { full_name: 'Dr. Gary Price', email: 'gary.price@hospital.com', specialty: 'ent', years_experience: 15, consultation_fee: 165, hospital_affiliation: 'Sinus & Allergy Center', bio: 'Focused on voice and swallowing disorders.', license_number: 'MD-ENT-2009-003' },
  { full_name: 'Dr. Denise Bennett', email: 'denise.bennett@hospital.com', specialty: 'ent', years_experience: 9, consultation_fee: 105, hospital_affiliation: 'Ear Nose Throat Clinic', bio: 'Experienced in head and neck cancer treatment.', license_number: 'MD-ENT-2015-004' },
  { full_name: 'Dr. Albert Wood', email: 'albert.wood@hospital.com', specialty: 'ent', years_experience: 11, consultation_fee: 130, hospital_affiliation: 'Otolaryngology Associates', bio: 'Dedicated to comprehensive ear, nose, and throat care.', license_number: 'MD-ENT-2013-005' },
]

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders })
  }

  try {
    const supabaseClient = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '',
      {
        auth: {
          autoRefreshToken: false,
          persistSession: false
        }
      }
    )

    console.log('Starting to seed doctors...')

    for (const doctor of doctors) {
      console.log(`Processing doctor: ${doctor.full_name}`)

      // Create auth user
      const { data: authData, error: authError } = await supabaseClient.auth.admin.createUser({
        email: doctor.email,
        password: 'Doctor123!',
        email_confirm: true,
        user_metadata: {
          full_name: doctor.full_name
        }
      })

      if (authError) {
        console.error(`Error creating auth user for ${doctor.full_name}:`, authError)
        continue
      }

      console.log(`Created auth user for ${doctor.full_name}`)

      // Update profile
      const { error: profileError } = await supabaseClient
        .from('profiles')
        .update({ full_name: doctor.full_name })
        .eq('id', authData.user.id)

      if (profileError) {
        console.error(`Error updating profile for ${doctor.full_name}:`, profileError)
      }

      // Add doctor role
      const { error: roleError } = await supabaseClient
        .from('user_roles')
        .insert({ user_id: authData.user.id, role: 'doctor' })

      if (roleError) {
        console.error(`Error adding doctor role for ${doctor.full_name}:`, roleError)
      }

      // Create doctor record
      const { error: doctorError } = await supabaseClient
        .from('doctors')
        .insert({
          user_id: authData.user.id,
          specialty: doctor.specialty,
          years_experience: doctor.years_experience,
          consultation_fee: doctor.consultation_fee,
          is_verified: true,
          bio: doctor.bio,
          license_number: doctor.license_number,
          hospital_affiliation: doctor.hospital_affiliation
        })

      if (doctorError) {
        console.error(`Error creating doctor record for ${doctor.full_name}:`, doctorError)
      } else {
        console.log(`✓ Successfully created doctor: ${doctor.full_name}`)
      }
    }

    return new Response(
      JSON.stringify({ message: 'Doctors seeded successfully', count: doctors.length }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )

  } catch (error) {
    console.error('Error seeding doctors:', error)
    return new Response(
      JSON.stringify({ error: error instanceof Error ? error.message : 'Unknown error' }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 500 }
    )
  }
})
