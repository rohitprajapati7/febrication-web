export const TESTIMONIALS = [
  {
    id: 1,
    name: 'Ar. Priya Thakkar',
    role: 'Principal Architect',
    company: 'Studio PT Architects, Ahmedabad',
    avatar: 'https://i.pravatar.cc/100?img=5',
    rating: 5,
    text: 'Laxmi Iron Works has been my go-to fabricator for over 8 years. Their understanding of design intent is exceptional — they don\'t just fabricate, they refine. The spiral staircase they built for our client\'s villa in Vastrapur was a showstopper.',
  },
  {
    id: 2,
    name: 'Rajesh Patel',
    role: 'Director',
    company: 'Patel Builders & Developers',
    avatar: 'https://i.pravatar.cc/100?img=11',
    rating: 5,
    text: 'We\'ve commissioned over 20 projects with Laxmi Iron Works — from compound gates to full structural sheds. Consistent quality, fair pricing, and they always deliver on time. A name you can trust in Ahmedabad.',
  },
  {
    id: 3,
    name: 'Ar. Mehul Shah',
    role: 'Design Partner',
    company: 'Forma Architecture, Ahmedabad',
    avatar: 'https://i.pravatar.cc/100?img=33',
    rating: 5,
    text: 'I referred them to three of my architect colleagues and all three became permanent clients. The quality of their SS railings and the finish of their metalwork is at par with what you would expect from a premium European fabricator.',
  },
  {
    id: 4,
    name: 'Sunita Kadia',
    role: 'Interior Designer',
    company: 'Kadia Interiors, Ahmedabad',
    avatar: 'https://i.pravatar.cc/100?img=9',
    rating: 5,
    text: 'The laser-cut decorative jaali panels for my client\'s bungalow were absolutely stunning. Laxmi Iron Works converted my rough sketch into a precision-cut masterpiece. Clients were thrilled. I won\'t go anywhere else.',
  },
  {
    id: 5,
    name: 'Vivek Gajjar',
    role: 'Site Manager',
    company: 'Gujarat Infra Projects',
    avatar: 'https://i.pravatar.cc/100?img=22',
    rating: 5,
    text: 'Their factory shed for our Sanand project was completed a week ahead of schedule. Structural erection was smooth, safety was maintained, and the quality of fabrication passed our third-party audit without a single observation.',
  },
];

export const TEAM = [
  { name: 'Mr. Ramnik Patel', role: 'Managing Director', avatar: 'https://i.pravatar.cc/300?img=68', experience: '35+ years', specialization: 'Fabrication & Business Leadership' },
  { name: 'Mr. Chirag Patel', role: 'Head of Operations', avatar: 'https://i.pravatar.cc/300?img=60', experience: '18 years', specialization: 'Production & Project Management' },
  { name: 'Mr. Kiran Solanki', role: 'Senior Fabrication Expert', avatar: 'https://i.pravatar.cc/300?img=15', experience: '22 years', specialization: 'Structural & Ornamental Fabrication' },
  { name: 'Ms. Nita Joshi', role: 'Quality & Client Relations', avatar: 'https://i.pravatar.cc/300?img=48', experience: '10 years', specialization: 'Quality Control & Client Management' },
];

export const MACHINERY = [
  {
    id: 1,
    name: 'CNC Plasma Cutting Machine',
    brand: 'Hypertherm',
    image: 'https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=800&q=80',
    specs: { 'Cutting Thickness': 'Up to 80mm', 'Table Size': '3000 × 8000mm', 'Precision': '±0.15mm', 'Material': 'MS, SS, Aluminium' },
    description: 'Precision plasma cutting for complex profile shapes in MS and SS plates up to 80mm thickness.',
  },
  {
    id: 2,
    name: 'TIG Welding Station',
    brand: 'Lincoln Electric',
    image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80',
    specs: { 'Process': 'TIG/GTAW', 'Current Range': '5–400A', 'Material': 'SS, MS, Aluminium', 'Gas': 'Argon / Argon-Helium' },
    description: 'Dedicated TIG welding for stainless steel railings, spiral staircases, and decorative work requiring impeccable finish quality.',
  },
  {
    id: 3,
    name: 'Hydraulic Press Brake',
    brand: 'AMADA',
    image: 'https://images.unsplash.com/photo-1581244277943-fe4a9c777189?w=800&q=80',
    specs: { 'Bending Force': '100 Tonnes', 'Bending Length': '3200mm', 'Precision': '±0.1°', 'Control': 'Numeric CNC' },
    description: 'High-accuracy CNC press brake for bending sheets and profiles used in gates, grills, and structural components.',
  },
  {
    id: 4,
    name: 'Pipe & Tube Bending Machine',
    brand: 'Haeusler',
    image: 'https://images.unsplash.com/photo-1567789884554-0b844b597180?w=800&q=80',
    specs: { 'Pipe OD': '12.7–165mm', 'Wall Thickness': 'Up to 12mm', 'Bend Radius': 'Custom', 'Material': 'MS, SS, Aluminium' },
    description: 'CNC pipe and tube bender for helical staircase columns, railing curves, and decorative metalwork profiles.',
  },
  {
    id: 5,
    name: 'MIG Welding Stations',
    brand: 'ESAB',
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&q=80',
    specs: { 'Current Range': '60–500A', 'Wire Dia': '0.8–1.6mm', 'Process': 'MIG/MAG', 'Stations': '10 nos.' },
    description: '10 production-grade MIG welding stations for high-volume structural, gate, and grill fabrication.',
  },
  {
    id: 6,
    name: 'Surface Grinding & Polishing',
    brand: 'Metabo / Makita',
    image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=81',
    specs: { 'Grit Range': '#60 to #400', 'Finish': 'No. 4 / No. 8 Mirror', 'Material': 'SS 304/316', 'Equipment': '25+ portable units' },
    description: 'Surface grinding and mirror-polishing equipment for achieving impeccable finishes on stainless steel work.',
  },
];

export const CERTIFICATIONS = [
  { id: 1, name: 'ISO 9001:2015', body: 'Quality Council of India', scope: 'Quality Management System for Fabrication', year: 2015, file: '/certs/iso9001.pdf' },
  { id: 2, name: 'MSME Registered', body: 'Govt. of India, MSME Dept.', scope: 'Manufacturing Enterprise Registration', year: 2005, file: '/certs/msme.pdf' },
  { id: 3, name: 'BIS Certified', body: 'Bureau of Indian Standards', scope: 'Steel Products Certification', year: 2018, file: '/certs/bis.pdf' },
  { id: 4, name: 'GST Compliant', body: 'CBIC, Govt. of India', scope: 'Goods & Services Tax Registration', year: 2017, file: '/certs/gst.pdf' },
];

export const CAREERS = [
  { id: 1, title: 'Fabrication Supervisor', department: 'Production', location: 'Ahmedabad', type: 'Full-time', experience: '5–10 years', skills: ['MIG Welding', 'Structural Fabrication', 'Team Management', 'AutoCAD Reading'], posted: '2024-12-01' },
  { id: 2, title: 'TIG Welder — SS Specialist', department: 'Production', location: 'Ahmedabad', type: 'Full-time', experience: '3–7 years', skills: ['TIG Welding', 'SS 304/316', 'Pipe Welding', 'Fine Finish Work'], posted: '2024-12-08' },
  { id: 3, title: 'Site Installation Engineer', department: 'Projects', location: 'Ahmedabad & Gujarat', type: 'Full-time', experience: '2–5 years', skills: ['Steel Installation', 'Level & Plumb Alignment', 'Safety', 'Client Coordination'], posted: '2024-12-10' },
  { id: 4, title: 'CNC Plasma Operator', department: 'Production', location: 'Ahmedabad', type: 'Full-time', experience: '2–4 years', skills: ['CNC Operation', 'Plasma Cutting', 'DXF Files', 'MS & SS Cutting'], posted: '2024-11-28' },
  { id: 5, title: 'Sales & Estimation Executive', department: 'Sales', location: 'Ahmedabad', type: 'Full-time', experience: '2–5 years', skills: ['B2B Sales', 'Estimation', 'Client Interaction', 'Excel'], posted: '2024-12-05' },
];

export const INDUSTRIES = [
  { slug: 'residential', name: 'Residential & Villas', icon: '🏠', image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80', overview: 'Premium gates, ornamental grills, spiral staircases, balcony railings, and decorative metalwork for luxury bungalows and villas.', services: ['Gates & Grills', 'Railings & Balustrades', 'Spiral Staircases', 'Decorative Metalwork'], caseStudies: ['Bopal Villa Entry Gate', 'Thaltej Decorative Jaali', 'Prahlad Nagar Railings'] },
  { slug: 'commercial', name: 'Commercial & Offices', icon: '🏢', image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80', overview: 'Modern SS railings, glass balustrades, access control gates, and structural mezzanines for commercial buildings and offices.', services: ['Railings & Balustrades', 'Gates & Grills', 'Structural Fabrication'], caseStudies: ['SG Highway Office Staircase', 'CG Road Commercial Gates'] },
  { slug: 'hospitality', name: 'Hotels & Hospitality', icon: '🏨', image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80', overview: 'Feature spiral staircases, ornamental gates, custom metalwork, and SS railings for premium hotels, resorts, and restaurants.', services: ['Spiral Staircases', 'Decorative Metalwork', 'Railings & Balustrades'], caseStudies: ['Boutique Hotel Spiral Stair', 'Resort Entry Gates'] },
  { slug: 'industrial', name: 'Industrial & Factories', icon: '🏭', image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80', overview: 'Factory sheds, industrial gates, MS platforms, mezzanine floors, and heavy structural fabrication for manufacturing facilities.', services: ['Structural Fabrication', 'Gates & Grills'], caseStudies: ['Sanand Factory Shed', 'Vatva GIDC Industrial Gates'] },
  { slug: 'real-estate', name: 'Real Estate & Townships', icon: '🏗️', image: 'https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=800&q=80', overview: 'Compound boundary grills, society gates, parking structures, and common area metalwork for residential townships and complexes.', services: ['Gates & Grills', 'Structural Fabrication'], caseStudies: ['Vastral Society Compound Grills', 'South Bopal Township Gates'] },
  { slug: 'retail', name: 'Retail & Showrooms', icon: '🛍️', image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&q=80', overview: 'Statement spiral staircases, feature metalwork, display structures, and premium railings for retail showrooms and luxury stores.', services: ['Spiral Staircases', 'Decorative Metalwork', 'Railings & Balustrades'], caseStudies: ['SG Highway Furniture Showroom Stair'] },
];
