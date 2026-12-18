import type { InsuranceProduct } from '@/types';

export const insuranceProducts: InsuranceProduct[] = [
  {
    id: 'life-insurance',
    slug: 'life-insurance',
    name: 'Life Insurance',
    shortName: 'Life Insurance',
    iconName: 'HeartHandshake',
    shortDescription:
      'Financial protection for your family’s future with term, savings, and endowment life plans.',
    heroTagline:
      'Secure your family’s financial stability and long-term goals with tailored life cover options.',
    overview:
      'Life insurance helps protect your loved ones financially against unforeseen events while supporting long-term milestones such as children’s education, retirement planning, and family income continuity. Krishna Insurance helps you evaluate suitable term, savings, and whole-life options offered by IRDAI-registered life insurers.',
    keyBenefits: [
      'Pure term life protection for high financial cover at structured premiums',
      'Savings, endowment, and child education goal-oriented plans',
      'Optional rider discussions such as critical illness or accidental death benefit',
      'Guidance on choosing appropriate sum assured and policy term',
    ],
    whoShouldConsider: [
      'Earning individuals supporting spouse, children, or dependent parents',
      'Young professionals locking in affordable term cover early',
      'Families planning long-term education or retirement milestones',
      'Business owners looking to safeguard household liabilities',
    ],
    documentationExamples: [
      'Identity and address proof (KYC documents)',
      'Age proof and passport-size photograph',
      'Income documents (salary slips, ITR, or bank statements as required)',
      'Medical underwriting declarations where applicable',
    ],
    faqs: [
      {
        question: 'How much life cover should I consider?',
        answer:
          'Coverage depends on your annual income, household expenses, existing liabilities, and long-term family goals. Our team helps estimate a suitable sum assured during consultation.',
      },
      {
        question: 'Can I add riders to a term life plan?',
        answer:
          'Many insurers offer optional riders such as accidental death or critical illness benefits, subject to policy terms and underwriting.',
      },
    ],
    relatedSlugs: [
      'health-insurance',
      'personal-accident-insurance',
      'home-insurance',
    ],
    seoTitle: 'Life Insurance in Junagadh, Gujarat | Krishna Insurance',
    seoDescription:
      'Explore term life and family protection insurance plans with Krishna Insurance in Junagadh, Gujarat. Get guidance on coverage, riders, and documentation.',
    seoKeywords: [
      'Life insurance Junagadh',
      'Term insurance Gujarat',
      'Family protection plan Krishna Insurance',
    ],
  },
  {
    id: 'health-insurance',
    slug: 'health-insurance',
    name: 'Health Insurance',
    shortName: 'Health Insurance',
    iconName: 'HeartPulse',
    shortDescription:
      'Individual, family floater, and senior citizen medical coverage for hospitalization expenses.',
    heroTagline:
      'Safeguard your savings against rising medical and hospitalization expenses with cashless network access.',
    overview:
      'Health insurance provides essential financial support during planned or emergency medical treatments, covering hospitalization, daycare procedures, and pre/post-hospitalization expenses subject to policy terms. Krishna Insurance assists individuals, families, and senior citizens in comparing waiting periods, room rent rules, and network hospital availability.',
    keyBenefits: [
      'Individual and Family Floater health cover options',
      'Cashless hospitalization network guidance across major hospitals',
      'Top-up, super top-up, and senior citizen medical plan choices',
      'Clear walkthrough of waiting periods, co-pay, and inclusions',
    ],
    whoShouldConsider: [
      'Individuals seeking independent cover beyond employer group policies',
      'Families covering spouse and children under a single floater policy',
      'Senior citizens needing specialized healthcare coverage',
      'Self-employed professionals protecting business capital from medical emergencies',
    ],
    documentationExamples: [
      'Proposer KYC documents (identity and address proof)',
      'Age and date-of-birth details of all insured family members',
      'Disclosure of pre-existing medical history (if any)',
      'Previous policy copy for portability or renewal discussions',
    ],
    faqs: [
      {
        question: 'What is the difference between individual and family floater plans?',
        answer:
          'An individual plan gives each person a dedicated sum insured, while a family floater covers multiple family members under one shared sum insured.',
      },
      {
        question: 'Does Krishna Insurance assist with health insurance claims?',
        answer:
          'Yes, we provide guidance on cashless pre-authorization and reimbursement claim documentation.',
      },
    ],
    relatedSlugs: [
      'life-insurance',
      'personal-accident-insurance',
      'travel-insurance',
    ],
    seoTitle: 'Health Insurance in Junagadh, Gujarat | Krishna Insurance',
    seoDescription:
      'Compare individual, family floater, and senior citizen health insurance plans with Krishna Insurance in Junagadh. Dedicated policy and claim assistance.',
    seoKeywords: [
      'Health insurance Junagadh',
      'Family floater mediclaim Gujarat',
      'Senior citizen health insurance',
    ],
  },
  {
    id: 'four-wheeler-insurance',
    slug: 'four-wheeler-insurance',
    name: 'Four Wheeler Insurance',
    shortName: 'Four Wheeler Insurance',
    iconName: 'CarFront',
    shortDescription:
      'Comprehensive, zero-depreciation, and third-party motor protection for private cars.',
    heroTagline:
      'Drive with peace of mind through comprehensive own-damage, third-party, and add-on car cover.',
    overview:
      'Four wheeler insurance protects your private car against road accidents, theft, fire, natural calamities, and mandatory third-party liabilities. Krishna Insurance helps car owners review Insured Declared Value (IDV), No Claim Bonus (NCB) transfer, and useful add-ons such as zero depreciation and roadside assistance.',
    keyBenefits: [
      'Third-Party Liability and Comprehensive Own-Damage policy options',
      'Add-on options including Zero Depreciation, Engine Protect, and Roadside Assistance',
      'Smooth No Claim Bonus (NCB) verification during renewals',
      'Prompt guidance on cashless garage repairs and claim intimation',
    ],
    whoShouldConsider: [
      'New car buyers evaluating bumper-to-bumper coverage options',
      'Private car owners renewing annual or bundled policies',
      'Owners upgrading from third-party only to comprehensive cover',
    ],
    documentationExamples: [
      'Vehicle Registration Certificate (RC) copy',
      'Previous insurance policy copy (for renewals)',
      'Owner KYC and contact details',
      'Inspection photos if policy has lapsed',
    ],
    faqs: [
      {
        question: 'Can I renew an expired car insurance policy?',
        answer:
          'Yes, expired comprehensive policies usually require a quick vehicle inspection arranged as per the insurer’s guidelines before issuance.',
      },
      {
        question: 'What does Zero Depreciation cover?',
        answer:
          'Subject to policy terms, Zero Depreciation add-on reduces or waives standard depreciation deductions on eligible replaced parts during claims.',
      },
    ],
    relatedSlugs: [
      'two-wheeler-insurance',
      'commercial-vehicle-insurance',
      'personal-accident-insurance',
    ],
    seoTitle: 'Four Wheeler Car Insurance in Junagadh | Krishna Insurance',
    seoDescription:
      'Get new car insurance, renewals, zero-depreciation add-ons, and claim guidance for four wheelers with Krishna Insurance in Junagadh, Gujarat.',
    seoKeywords: [
      'Car insurance Junagadh',
      'Four wheeler insurance renewal',
      'Zero depreciation car insurance',
    ],
  },
  {
    id: 'two-wheeler-insurance',
    slug: 'two-wheeler-insurance',
    name: 'Two Wheeler Insurance',
    shortName: 'Two Wheeler Insurance',
    iconName: 'Bike',
    shortDescription:
      'Quick policy issuance and renewal for scooters, motorcycles, and electric two-wheelers.',
    heroTagline:
      'Affordable and fast protection for daily commutes—covering bikes, scooters, and EV two-wheelers.',
    overview:
      'Two wheeler insurance ensures legal compliance and financial protection for motorcycles, scooters, and electric two-wheelers against accidents, theft, fire, and third-party claims. Krishna Insurance helps riders choose between third-party liability, own-damage, or multi-year comprehensive plans quickly via WhatsApp or office visit.',
    keyBenefits: [
      'Fast renewal for bikes, scooters, and electric two-wheelers',
      'Third-Party, Standalone Own-Damage, and Comprehensive options',
      'Personal Accident (PA) cover for owner-driver as applicable',
      'Quick digital policy copy delivery and NCB preservation',
    ],
    whoShouldConsider: [
      'Daily commuters riding scooters or motorcycles',
      'New two-wheeler buyers seeking add-on cover clarity',
      'Riders with lapsed policies needing quick renewal assistance',
    ],
    documentationExamples: [
      'Registration Certificate (RC) or vehicle registration number',
      'Previous policy details (if renewing)',
      'Owner’s name, mobile number, and KYC details',
    ],
    faqs: [
      {
        question: 'How fast can I renew my bike or scooter insurance?',
        answer:
          'Active policy renewals can typically be completed quickly once RC and previous policy details are verified with the insurer.',
      },
      {
        question: 'Is third-party insurance mandatory for two wheelers?',
        answer:
          'Yes, under the Motor Vehicles Act in India, valid third-party liability insurance is mandatory for vehicles operating on public roads.',
      },
    ],
    relatedSlugs: [
      'four-wheeler-insurance',
      'personal-accident-insurance',
      'commercial-vehicle-insurance',
    ],
    seoTitle: 'Two Wheeler Insurance in Junagadh | Krishna Insurance',
    seoDescription:
      'Quick bike and scooter insurance renewals and comprehensive two-wheeler plans with Krishna Insurance in Junagadh, Gujarat.',
    seoKeywords: [
      'Two wheeler insurance Junagadh',
      'Bike insurance renewal Gujarat',
      'Scooter insurance Krishna Insurance',
    ],
  },
  {
    id: 'commercial-vehicle-insurance',
    slug: 'commercial-vehicle-insurance',
    name: 'Commercial Vehicle Insurance',
    shortName: 'Commercial Vehicle Insurance',
    iconName: 'Truck',
    shortDescription:
      'Tailored protection for goods carriers, passenger cabs, tempos, tractors, and fleet vehicles.',
    heroTagline:
      'Keep your transport and business vehicles compliant and protected against road and cargo-route risks.',
    overview:
      'Commercial vehicle insurance covers goods-carrying trucks, tempos, pick-ups, passenger taxis, buses, tractors, and earthmoving vehicles against accidental damage, theft, fire, and third-party liability. Krishna Insurance helps fleet operators and individual transport owners manage timely renewals, IMT endorsements, and claim coordination.',
    keyBenefits: [
      'Coverage options for goods carriers, passenger vehicles, and misc. commercial vehicles',
      'IMT-23 and commercial add-on guidance where applicable',
      'Permit, fitness, and previous policy renewal tracking assistance',
      'Dedicated commercial claim documentation guidance',
    ],
    whoShouldConsider: [
      'Individual truck, tempo, auto-rickshaw, and cab owners',
      'Logistics, agricultural, and construction fleet operators',
      'Businesses operating company-owned delivery vehicles',
    ],
    documentationExamples: [
      'Vehicle RC, permit, and fitness certificate details',
      'Previous insurance policy copy',
      'Owner or company KYC / GST details',
    ],
    faqs: [
      {
        question: 'Which vehicles are covered under Commercial Vehicle Insurance?',
        answer:
          'Goods carriers, tempos, trucks, taxis, passenger buses, auto-rickshaws, tractors, and commercial construction vehicles can be covered under appropriate commercial vehicle categories.',
      },
      {
        question: 'Can you help manage renewals for multiple fleet vehicles?',
        answer:
          'Yes, our team helps commercial clients track renewal dates and coordinate quotations across their fleet.',
      },
    ],
    relatedSlugs: [
      'four-wheeler-insurance',
      'labour-insurance',
      'shop-business-insurance',
    ],
    seoTitle: 'Commercial Vehicle Insurance in Junagadh | Krishna Insurance',
    seoDescription:
      'Goods carrier, taxi, bus, tractor, and fleet commercial vehicle insurance guidance with Krishna Insurance in Junagadh, Gujarat.',
    seoKeywords: [
      'Commercial vehicle insurance Junagadh',
      'Truck tempo insurance Gujarat',
      'Fleet insurance services',
    ],
  },
  {
    id: 'personal-accident-insurance',
    slug: 'personal-accident-insurance',
    name: 'Personal Accident Insurance',
    shortName: 'Personal Accident Insurance',
    iconName: 'ShieldCheck',
    shortDescription:
      'Financial cushion for accidental death, permanent disability, and temporary total disablement.',
    heroTagline:
      'Protect your household income against unexpected accidental injuries or disability.',
    overview:
      'Personal Accident (PA) Insurance provides dedicated financial compensation in the event of accidental death, permanent total disability, or partial disability—helping replace lost income and manage recovery costs that standard health plans may not cover. Krishna Insurance helps individuals, riders, and employers choose straightforward PA coverage.',
    keyBenefits: [
      '24x7 worldwide accidental protection subject to policy terms',
      'Lump-sum payout support for accidental death and permanent disability',
      'Optional weekly benefit coverage for temporary total disablement',
      'Affordable annual premiums for individuals and working teams',
    ],
    whoShouldConsider: [
      'Frequent highway commuters and field professionals',
      'Self-employed individuals and sole household earners',
      'Employers adding affordable accident protection for staff',
    ],
    documentationExamples: [
      'Proposer KYC documents (identity and address proof)',
      'Occupation and annual income declaration',
      'Nominee details',
    ],
    faqs: [
      {
        question: 'Why do I need Personal Accident cover if I have Health Insurance?',
        answer:
          'Health insurance pays hospital bills, whereas Personal Accident insurance provides lump-sum or weekly income replacement benefits in case of accidental disability or loss of life.',
      },
    ],
    relatedSlugs: [
      'health-insurance',
      'life-insurance',
      'two-wheeler-insurance',
    ],
    seoTitle: 'Personal Accident Insurance in Junagadh | Krishna Insurance',
    seoDescription:
      'Get personal accident insurance coverage for accidental disability and income protection with Krishna Insurance in Junagadh, Gujarat.',
    seoKeywords: [
      'Personal accident insurance Junagadh',
      'Accidental cover policy Gujarat',
    ],
  },
  {
    id: 'home-insurance',
    slug: 'home-insurance',
    name: 'Home Insurance',
    shortName: 'Home Insurance',
    iconName: 'House',
    shortDescription:
      'Comprehensive structure and household contents cover against fire, burglary, and natural calamities.',
    heroTagline:
      'Protect the structure and valuable belongings of your home against unforeseen disasters.',
    overview:
      'Home insurance safeguards your residential building and household contents—such as furniture, electronics, and appliances—against risks including fire, lightning, floods, storms, earthquakes, and burglary, subject to policy terms. Krishna Insurance guides homeowners and tenants on selecting accurate reinstatement values.',
    keyBenefits: [
      'Building structure protection for owned houses, flats, and bungalows',
      'Household contents coverage for both homeowners and tenants',
      'Protection against fire, natural calamities, and burglary risks',
      'Clear guidance on sum insured calculation (reinstatement basis)',
    ],
    whoShouldConsider: [
      'Homeowners wanting to protect residential property value',
      'Home loan borrowers seeking clear standalone home insurance choices',
      'Tenants looking to insure household appliances, furniture, and valuables',
    ],
    documentationExamples: [
      'Owner or tenant KYC documents',
      'Property address and built-up area details',
      'Approximate inventory value for contents cover (if opted)',
    ],
    faqs: [
      {
        question: 'Does home insurance cover only the building or contents too?',
        answer:
          'You can insure the building structure, household contents, or both combined depending on whether you own or rent the home.',
      },
    ],
    relatedSlugs: [
      'fire-insurance',
      'shop-business-insurance',
      'life-insurance',
    ],
    seoTitle: 'Home Insurance in Junagadh, Gujarat | Krishna Insurance',
    seoDescription:
      'Protect your house structure and household belongings with Home Insurance solutions from Krishna Insurance in Junagadh, Gujarat.',
    seoKeywords: [
      'Home insurance Junagadh',
      'House structure and contents insurance Gujarat',
    ],
  },
  {
    id: 'travel-insurance',
    slug: 'travel-insurance',
    name: 'Travel Insurance',
    shortName: 'Travel Insurance',
    iconName: 'Plane',
    shortDescription:
      'Domestic, international, student, and family travel plans covering medical emergencies and trip disruptions.',
    heroTagline:
      'Travel across India or abroad with protection for medical emergencies, baggage delay, and trip disruptions.',
    overview:
      'Travel insurance offers peace of mind during domestic or international journeys by covering emergency overseas medical expenses, passport loss, baggage delay, flight cancellations, and personal liability subject to plan terms. Krishna Insurance helps leisure travelers, business flyers, senior visitors, and students choose compliant policies quickly.',
    keyBenefits: [
      'International single-trip, multi-trip, and Schengen-compliant options',
      'Student overseas travel and senior citizen travel plans',
      'Emergency medical evacuation and hospitalization protection abroad',
      'Coverage guidance for baggage delay, trip cancellation, and passport loss',
    ],
    whoShouldConsider: [
      'International tourists and families applying for visas',
      'Students travelling abroad for higher education',
      'Frequent corporate travelers and senior citizens visiting family overseas',
    ],
    documentationExamples: [
      'Passport details and travel dates',
      'Destination country details',
      'Traveler age and contact information',
    ],
    faqs: [
      {
        question: 'Can I get visa-compliant travel insurance quickly?',
        answer:
          'Yes, once passport, destination, and travel dates are shared, we help you review and arrange visa-compliant policy certificates promptly.',
      },
    ],
    relatedSlugs: [
      'health-insurance',
      'personal-accident-insurance',
      'life-insurance',
    ],
    seoTitle: 'Travel Insurance in Junagadh, Gujarat | Krishna Insurance',
    seoDescription:
      'Explore international, student, family, and senior travel insurance options with Krishna Insurance in Junagadh, Gujarat.',
    seoKeywords: [
      'Travel insurance Junagadh',
      'International travel insurance Gujarat',
      'Student travel insurance',
    ],
  },
  {
    id: 'shop-business-insurance',
    slug: 'shop-business-insurance',
    name: 'Shop & Business Insurance',
    shortName: 'Shop & Business Insurance',
    iconName: 'Store',
    shortDescription:
      'Package protection for retail shops, showrooms, offices, stock, machinery, and money-in-transit.',
    heroTagline:
      'Safeguard your shop, inventory, office equipment, and business continuity under tailored commercial packages.',
    overview:
      'Shop & Business Insurance (Shopkeeper’s & SME Package Policies) protects retail stores, offices, godowns, clinics, and commercial establishments against fire, burglary, electronic equipment breakdown, plate glass damage, and public liability subject to policy terms. Krishna Insurance assists Junagadh and Gujarat business owners in structuring complete shop protection.',
    keyBenefits: [
      'Combined protection for shop premises, stock-in-trade, furniture, and fixtures',
      'Burglary, fire, natural calamity, and money-in-safe/transit add-ons',
      'Electronic equipment and plate glass protection options',
      'Tailored guidance for retail stores, offices, warehouses, and MSMEs',
    ],
    whoShouldConsider: [
      'Retail shopkeepers, showroom owners, and wholesalers',
      'Offices, clinics, pharmacies, and diagnostic centres',
      'Godown operators and small manufacturing units',
    ],
    documentationExamples: [
      'Business / proprietor KYC and GST certificate (if applicable)',
      'Shop or office address and occupancy nature',
      'Estimated stock, furniture, and equipment values',
    ],
    faqs: [
      {
        question: 'Are goods and stock inside my shop covered against theft and fire?',
        answer:
          'Yes, Shop & Business package policies can cover stock-in-trade, furniture, and interiors against specified perils like fire and burglary subject to policy terms.',
      },
    ],
    relatedSlugs: [
      'fire-insurance',
      'labour-insurance',
      'commercial-vehicle-insurance',
    ],
    seoTitle: 'Shop & Business Insurance in Junagadh | Krishna Insurance',
    seoDescription:
      'Protect your shop, showroom, stock, and business operations with Shop & Business Insurance guidance from Krishna Insurance in Junagadh.',
    seoKeywords: [
      'Shop insurance Junagadh',
      'Business package policy Gujarat',
      'Shopkeeper insurance',
    ],
  },
  {
    id: 'labour-insurance',
    slug: 'labour-insurance',
    name: 'Labour Insurance',
    shortName: 'Labour Insurance',
    iconName: 'HardHat',
    shortDescription:
      'Workmen Compensation (WC / Employee Compensation) cover for factory, site, and contract workers.',
    heroTagline:
      'Protect your workforce and manage statutory employer liability across factories, workshops, and construction sites.',
    overview:
      'Labour Insurance—commonly arranged as Workmen / Employees’ Compensation (WC) policies—helps employers meet statutory liabilities arising from workplace accidents, injuries, or occupational hazards involving skilled, semi-skilled, or contractual workers. Krishna Insurance helps contractors, factory owners, and SMEs structure accurate wage-roll coverage.',
    keyBenefits: [
      'Statutory Employees’ Compensation liability protection for employers',
      'Customizable coverage by worker category (skilled, unskilled, site labour)',
      'Optional medical extension add-ons for work-related injuries',
      'Fast policy issuance for project tenders, factory compliance, and site work',
    ],
    whoShouldConsider: [
      'Civil contractors, builders, and infrastructure developers',
      'Manufacturing units, workshops, mills, and warehouses',
      'Businesses hiring contract labour or field technicians',
    ],
    documentationExamples: [
      'Employer / firm KYC and GST / registration details',
      'Number of workers categorized by role and monthly wages',
      'Work site address and nature of business activity',
    ],
    faqs: [
      {
        question: 'Can Labour / WC Insurance be taken for short-term construction projects?',
        answer:
          'Yes, workmen compensation policies can be arranged for annual business operations as well as specific project durations based on contractor requirements.',
      },
    ],
    relatedSlugs: [
      'fire-insurance',
      'shop-business-insurance',
      'personal-accident-insurance',
    ],
    seoTitle: 'Labour & Workmen Compensation Insurance in Junagadh | Krishna Insurance',
    seoDescription:
      'Arrange Workmen Compensation (WC) and Labour Insurance for factories, contractors, and site workers with Krishna Insurance in Junagadh.',
    seoKeywords: [
      'Labour insurance Junagadh',
      'Workmen compensation policy Gujarat',
      'WC policy for contractors',
    ],
  },
  {
    id: 'fire-insurance',
    slug: 'fire-insurance',
    name: 'Fire Insurance',
    shortName: 'Fire Insurance',
    iconName: 'Flame',
    shortDescription:
      'Standard Fire & Special Perils protection for factories, godowns, offices, and commercial assets.',
    heroTagline:
      'Safeguard buildings, plant & machinery, and stock-in-trade against fire, explosion, and natural perils.',
    overview:
      'Fire Insurance (Standard Fire & Special Perils / Bharat Sookshma & Laghu Udyam Suraksha policies) protects commercial buildings, warehouses, industrial machinery, and raw or finished inventory against fire, lightning, explosion, storm, flood, and allied perils. Krishna Insurance helps enterprises align sum insured values with bank or business risk requirements.',
    keyBenefits: [
      'Protection for buildings, plant & machinery, furniture, and inventory',
      'Covers fire, lightning, explosion, storm, flood, and earthquake (as opted)',
      'Suitable for bank-financed commercial stocks and factory assets',
      'Guidance on avoiding under-insurance and accurate asset valuation',
    ],
    whoShouldConsider: [
      'Factories, cold storages, oil/ginning mills, and industrial units',
      'Warehouses, godowns, and wholesale trading establishments',
      'Business loan or CC/OD facility holders requiring asset fire cover',
    ],
    documentationExamples: [
      'Firm KYC, GST details, and complete risk location address',
      'Asset-wise breakup (building, plant & machinery, stock value)',
      'Bank hypothecation clause details (if financed)',
    ],
    faqs: [
      {
        question: 'Does Fire Insurance also cover flood and storm damages?',
        answer:
          'Standard Fire & Special Perils and Udyam Suraksha policies typically include Storm, Tempest, Flood, and Inundation (STFI) perils as per standard policy terms.',
      },
    ],
    relatedSlugs: [
      'shop-business-insurance',
      'home-insurance',
      'labour-insurance',
    ],
    seoTitle: 'Fire Insurance in Junagadh, Gujarat | Krishna Insurance',
    seoDescription:
      'Standard Fire & Special Perils insurance for factories, godowns, shops, and commercial buildings with Krishna Insurance in Junagadh.',
    seoKeywords: [
      'Fire insurance Junagadh',
      'Godown fire policy Gujarat',
      'Factory fire insurance',
    ],
  },
  {
    id: 'other-insurance-solutions',
    slug: 'other-insurance-solutions',
    name: 'Other Insurance Solutions',
    shortName: 'Other Insurance Solutions',
    iconName: 'ShieldPlus',
    shortDescription:
      'Marine transit, group mediclaim, contractor all risk (CAR), cyber, and customized commercial policies.',
    heroTagline:
      'Specialized personal, corporate, and transit protection tailored to unique coverage needs.',
    overview:
      'Beyond standard personal and SME lines, individuals and enterprises often need specialized policies such as Marine Cargo / Transit Insurance, Contractor All Risk (CAR), Erection All Risk (EAR), Group Health / Group PA for employees, Professional Indemnity, or Cyber Protection. Share your unique requirement with Krishna Insurance for tailored facilitation.',
    keyBenefits: [
      'Marine / Transit coverage for domestic and export-import shipments',
      'Contractor All Risk (CAR) & Machinery Breakdown coverage guidance',
      'Group Health and Group Personal Accident policies for corporate teams',
      'Personalized consultation for specialized liability or asset policies',
    ],
    whoShouldConsider: [
      'Exporters, manufacturers, and goods transporters',
      'Infrastructure contractors and project owners',
      'Doctors, CAs, and professionals needing indemnity protection',
      'Employers designing employee benefit insurance packages',
    ],
    documentationExamples: [
      'Applicant / business KYC and activity profile',
      'Specific risk details (shipment, project, machinery, or employee list)',
      'Existing policy schedule if seeking renewal or comparison',
    ],
    faqs: [
      {
        question: 'Can you arrange Marine Transit or Group Health policies?',
        answer:
          'Yes. Share your shipment or employee team details via our consultation form or WhatsApp, and our team will help coordinate suitable specialized options.',
      },
    ],
    relatedSlugs: [
      'shop-business-insurance',
      'fire-insurance',
      'labour-insurance',
    ],
    seoTitle: 'Other Specialized Insurance Solutions | Krishna Insurance Junagadh',
    seoDescription:
      'Explore Marine, Group Mediclaim, Contractor All Risk, Professional Indemnity, and customized insurance solutions with Krishna Insurance in Junagadh.',
    seoKeywords: [
      'Marine insurance Junagadh',
      'Group health insurance Gujarat',
      'CAR policy Krishna Insurance',
    ],
  },
];

export function getInsuranceBySlug(slug: string): InsuranceProduct | undefined {
  return insuranceProducts.find((item) => item.slug === slug);
}
