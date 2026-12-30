/* ==========================================================================
   Vinayak Vihar Construction & Developer's — Structured Content Data
   Aligned with Vinayak_Vihar_Updated_Colorful_Website_Proposal.pdf
   ========================================================================== */

window.VV_DATA = {
  company: {
    name: "Vinayak Vihar Construction & Developer's",
    shortName: "VINAYAK VIHAR",
    tagline: "WE BUILD THE FUTURE",
    pillars: ["BUILD", "DEVELOP", "SELL", "CONNECT"],
    city: "Bhagalpur, Bihar",
    phoneDisplay: "+91 98000 00000",
    phoneHref: "tel:+919800000000",
    whatsappNumber: "919800000000",
    email: "info@vinayakvihar.in",
    hours: "Mon – Sat: 9:30 AM – 6:30 PM",
    address: "Bhagalpur, Bihar (Final verified office address to be updated)"
  },

  categories: [
    {
      id: "building-construction",
      title: "Building Construction",
      desc: "Residential and commercial buildings, government/commercial works, interior and exterior execution.",
      href: "we-build.html#residential",
      icon: "fa-solid fa-building",
      color: "var(--vv-cat-construction)",
      bg: "var(--vv-cat-construction-bg)"
    },
    {
      id: "construction-material",
      title: "Construction Material",
      desc: "Supply of construction materials and related procurement support for residential and commercial sites.",
      href: "service-details.html?service=materials",
      icon: "fa-solid fa-cubes",
      color: "var(--vv-cat-material)",
      bg: "var(--vv-cat-material-bg)"
    },
    {
      id: "building-planning",
      title: "Building Planning",
      desc: "Building planning, design coordination, quantity estimation, and project planning services.",
      href: "service-details.html?service=planning",
      icon: "fa-solid fa-compass-drafting",
      color: "var(--vv-cat-planning)",
      bg: "var(--vv-cat-planning-bg)"
    },
    {
      id: "land-for-sale",
      title: "Land for Sale",
      desc: "Residential and commercial plots with Plot ID, location, area, dimensions, road access, and availability.",
      href: "land-for-sale.html",
      icon: "fa-solid fa-map-location-dot",
      color: "var(--vv-cat-land)",
      bg: "var(--vv-cat-land-bg)"
    },
    {
      id: "farmland",
      title: "Farmland",
      desc: "Agricultural land listings with acreage, location, road access, water/electricity details, and enquiry.",
      href: "farmland.html",
      icon: "fa-solid fa-seedling",
      color: "var(--vv-cat-farmland)",
      bg: "var(--vv-cat-farmland-bg)"
    },
    {
      id: "farmhouse",
      title: "Farmhouse",
      desc: "Ready farmhouse properties, completed farmhouse projects, and farmhouse development opportunities.",
      href: "farmhouse.html",
      icon: "fa-solid fa-house-chimney-window",
      color: "var(--vv-cat-farmhouse)",
      bg: "var(--vv-cat-farmhouse-bg)"
    }
  ],

  services: {
    residential: {
      slug: "residential",
      title: "Residential Buildings",
      subtitle: "Independent houses, villas, apartments, and custom family residences built with lasting quality.",
      image: "assets/img/service/service-img-1.png",
      scope: [
        "Independent duplexes, villas, and multi-storey residential apartments",
        "Turnkey structural execution from foundation to finishing",
        "RCC framing, brickwork, plumbing, electrical, and waterproofing",
        "Quality material coordination and stage-wise site supervision"
      ],
      process: ["Enquiry", "Site Discussion", "Estimate", "Execution"],
      faqs: [
        { q: "Do you handle both turnkey and labour-plus-material contracts?", a: "Yes, we discuss project scope during the site visit and provide a clear estimate for either turnkey execution or structured milestone delivery." },
        { q: "Can I see completed residential projects?", a: "Yes, visit our Our Work section or request a guided site visit to completed and ongoing residential sites in Bhagalpur." }
      ]
    },
    commercial: {
      slug: "commercial",
      title: "Commercial Buildings",
      subtitle: "Shops, offices, showrooms, commercial complexes, and modern business premises.",
      image: "assets/img/service/service-img-2.png",
      scope: [
        "Retail showrooms, office complexes, and mixed-use commercial buildings",
        "High-durability structural design and utility load planning",
        "Modern glass/ACP facades, parking layouts, and circulation planning",
        "Timely milestone delivery for business readiness"
      ],
      process: ["Enquiry", "Site Discussion", "Estimate", "Execution"],
      faqs: [
        { q: "Do you build multi-floor commercial complexes?", a: "Yes, we execute shops, showrooms, and multi-storey commercial complexes tailored to local bylaws and client requirements." }
      ]
    },
    government: {
      slug: "government",
      title: "Government & Institutional Projects",
      subtitle: "Structured execution capability for institutional, educational, and public-sector civil works.",
      image: "assets/img/service/service-img-3.png",
      scope: [
        "Institutional buildings, community halls, and public-utility structures",
        "Compliance-focused documentation, safety, and quality standards",
        "Boundary walls, approach roads, and campus civil infrastructure",
        "Transparent reporting and schedule adherence"
      ],
      process: ["Enquiry", "Technical Review", "Estimate", "Execution"],
      faqs: [
        { q: "How are institutional credentials verified?", a: "Verified company registration, GST, and trade license details are published on our Registration Details page and shared upon official request." }
      ]
    },
    interior: {
      slug: "interior",
      title: "Interior Work",
      subtitle: "Interior finishing, space planning, flooring, false ceilings, painting, and custom fittings.",
      image: "assets/img/service/service-img-4.png",
      scope: [
        "Functional space planning for homes, offices, and showrooms",
        "Vitrified/marble flooring, wall paneling, and modular woodwork",
        "POP/gypsum false ceilings, lighting coordination, and premium painting",
        "Sanitaryware, kitchen fittings, and hardware installation"
      ],
      process: ["Enquiry", "Space Walkthrough", "Estimate", "Execution"],
      faqs: [
        { q: "Can we book interior work for an already constructed building?", a: "Yes, we take up standalone interior finishing as well as integrated build-and-interior packages." }
      ]
    },
    exterior: {
      slug: "exterior",
      title: "Exterior Work",
      subtitle: "Facade design, elevation treatments, exterior finishing, painting, boundary walls, and site development.",
      image: "assets/img/service/service-img-5.png",
      scope: [
        "Contemporary elevation cladding, stone/tile, and textured coatings",
        "Weather-resistant exterior painting and waterproofing",
        "Compound boundary walls, main gates, and driveway paving",
        "External drainage, landscaping prep, and site lighting"
      ],
      process: ["Enquiry", "Elevation Review", "Estimate", "Execution"],
      faqs: [
        { q: "Do you handle boundary wall and external development independently?", a: "Yes, we undertake compound walls, gates, and external site development for plots, buildings, and farmhouses." }
      ]
    },
    planning: {
      slug: "planning",
      title: "Building Planning & Estimation",
      subtitle: "Planning coordination, layout drawings, quantity estimation, cost planning, and consultation.",
      image: "assets/img/service/service-img-6.png",
      scope: [
        "2D floor plans, site utilization layouts, and elevation coordination",
        "Detailed BOQ (Bill of Quantities) and material estimation",
        "Stage-wise budget planning and cost optimization",
        "Pre-construction technical consultation"
      ],
      process: ["Enquiry", "Requirement Brief", "Estimate", "Plan Delivery"],
      faqs: [
        { q: "Why start with Building Planning & Estimation?", a: "Clear drawings and quantity estimates prevent mid-project surprises, material wastage, and budget overruns." }
      ]
    },
    materials: {
      slug: "materials",
      title: "Construction Material Supply",
      subtitle: "Reliable supply of construction materials and procurement support across Bhagalpur and nearby areas.",
      image: "assets/img/service/service-img-8.png",
      scope: [
        "Cement, TMT steel, sand, aggregates, bricks, and blocks",
        "Bulk and scheduled site-delivery coordination",
        "Material quantity guidance based on project stage",
        "Transparent quotation for residential and commercial sites"
      ],
      process: ["Enquiry", "Quantity Check", "Quotation", "Site Supply"],
      faqs: [
        { q: "How do I request a material quotation?", a: "Share your required material list, approximate quantity, and delivery location via our enquiry form or WhatsApp." }
      ]
    }
  },

  projects: [
    {
      id: "PRJ-01",
      name: "Shanti Residency Duplex",
      category: "Residential",
      status: "Completed",
      location: "Tilkamanjhi, Bhagalpur",
      scope: "G+2 Residential Building & Interior Finishing",
      date: "Completed 2025",
      serviceSlug: "residential",
      image: "assets/img/project/project-1.png",
      highlights: ["3,600 sq. ft. built-up area", "Modern front elevation", "Turnkey interior & exterior execution"]
    },
    {
      id: "PRJ-02",
      name: "Kahalgaon Commercial Plaza",
      category: "Commercial",
      status: "Completed",
      location: "Station Road, Bhagalpur",
      scope: "Retail Showrooms & Office Complex",
      date: "Completed 2025",
      serviceSlug: "commercial",
      image: "assets/img/project/project-2.png",
      highlights: ["12 commercial units", "Glass & ACP facade", "Dedicated customer parking"]
    },
    {
      id: "PRJ-03",
      name: "Sabour Institutional Block",
      category: "Government / Institutional",
      status: "Ongoing",
      location: "Sabour, Bhagalpur",
      scope: "Academic & Administrative Civil Block",
      date: "In Progress (65% Complete)",
      serviceSlug: "government",
      image: "assets/img/project/project-3.png",
      highlights: ["RCC framed institutional structure", "Wide corridor & accessibility ramp", "Scheduled stage-wise QA"]
    },
    {
      id: "PRJ-04",
      name: "Zero Mile Green Villa",
      category: "Residential",
      status: "Ongoing",
      location: "Zero Mile, Bhagalpur",
      scope: "Independent Villa + Boundary & Landscape",
      date: "In Progress (Finishing Stage)",
      serviceSlug: "exterior",
      image: "assets/img/project/project-4.png",
      highlights: ["4 BHK contemporary villa", "Weather-shield exterior texture", "Custom modular interior work"]
    },
    {
      id: "PRJ-05",
      name: "Naugachia Trade Hub",
      category: "Commercial",
      status: "Completed",
      location: "Naugachia, Bhagalpur",
      scope: "Warehouse & Office Premises",
      date: "Completed 2024",
      serviceSlug: "commercial",
      image: "assets/img/project/project-5.png",
      highlights: ["Heavy-duty industrial flooring", "Loading bay access", "Exterior perimeter wall"]
    },
    {
      id: "PRJ-06",
      name: "Barari Community Annex",
      category: "Government / Institutional",
      status: "Completed",
      location: "Barari, Bhagalpur",
      scope: "Public Utility & Hall Construction",
      date: "Completed 2024",
      serviceSlug: "government",
      image: "assets/img/project/project-6.png",
      highlights: ["Multi-purpose hall", "Durable exterior finish", "Complete electrical & plumbing"]
    }
  ],

  plots: [
    {
      id: "VV-RES-101",
      type: "Residential Plots",
      title: "Corner Residential Plot — Zero Mile",
      location: "Zero Mile, Bhagalpur",
      area: "1,500 sq. ft.",
      dimensions: "30 ft × 50 ft",
      roadAccess: "20 ft Concrete Road",
      price: "Price on Request",
      availability: "Available",
      image: "assets/img/project/project-img-1.png"
    },
    {
      id: "VV-RES-102",
      type: "Residential Plots",
      title: "East-Facing Housing Plot — Sabour",
      location: "Sabour Road, Bhagalpur",
      area: "1,800 sq. ft.",
      dimensions: "30 ft × 60 ft",
      roadAccess: "18 ft Paved Road",
      price: "Price on Request",
      availability: "Available",
      image: "assets/img/project/project-img-2.png"
    },
    {
      id: "VV-COM-201",
      type: "Commercial Plots",
      title: "Main Highway Commercial Plot",
      location: "NH-80 Corridor, Bhagalpur",
      area: "3,200 sq. ft.",
      dimensions: "40 ft × 80 ft",
      roadAccess: "40 ft Highway Frontage",
      price: "Price on Request",
      availability: "Reserved",
      image: "assets/img/project/project-img-3.png"
    },
    {
      id: "VV-COM-202",
      type: "Commercial Plots",
      title: "Showroom / Office Plot — Tilkamanjhi",
      location: "Tilkamanjhi Area, Bhagalpur",
      area: "2,400 sq. ft.",
      dimensions: "40 ft × 60 ft",
      roadAccess: "30 ft Main Road",
      price: "Price on Request",
      availability: "Sold",
      image: "assets/img/project/project-img-4.png"
    }
  ],

  farmlands: [
    {
      id: "VV-FRM-301",
      title: "Fertile Agricultural Parcel — Kahalgaon Belt",
      location: "Kahalgaon Surroundings, Bhagalpur",
      area: "2.5 Acres (approx.)",
      access: "16 ft Village Link Road",
      utilities: "Borewell water source nearby; 3-phase line within 150m",
      price: "Price on Request",
      availability: "Available",
      image: "assets/img/project/project-img-5.png"
    },
    {
      id: "VV-FRM-302",
      title: "Road-Touch Farmland — Sultanganj Corridor",
      location: "Sultanganj Outskirts, Bhagalpur",
      area: "1.2 Acres (approx.)",
      access: "20 ft Blacktop Approach Road",
      utilities: "Seasonal canal + groundwater access",
      price: "Price on Request",
      availability: "Available",
      image: "assets/img/project/project-img-6.png"
    }
  ],

  farmhouses: [
    {
      id: "VV-FH-401",
      kind: "Ready Farmhouse for Sale",
      title: "Serenity Weekend Farmhouse",
      location: "Sabour – Nathnagar Green Belt, Bhagalpur",
      landArea: "12,000 sq. ft.",
      builtUpArea: "1,850 sq. ft. (2 BHK + Verandah)",
      amenities: "Gated boundary wall, lawn, borewell, power backup prep, caretaker room",
      price: "Price on Request",
      availability: "Available",
      image: "assets/img/project/project-img-7.png"
    },
    {
      id: "VV-FH-402",
      kind: "Farmhouse Development Land & Service",
      title: "Custom Farmhouse Development Plot",
      location: "Zero Mile Outer Ring, Bhagalpur",
      landArea: "18,000 sq. ft.",
      builtUpArea: "Custom Build Option Available",
      amenities: "20 ft approach road, boundary & gate package, custom cottage planning",
      price: "Price on Request",
      availability: "Available",
      image: "assets/img/project/project-img-8.png"
    }
  ],

  gallery: [
    { id: "G-1", category: "Completed Work", title: "Shanti Residency Exterior", img: "assets/img/project/gallary-img-1.png" },
    { id: "G-2", category: "Construction Photos", title: "RCC Structural Framing", img: "assets/img/project/gallary-img-2.png" },
    { id: "G-3", category: "Site Progress", title: "Sabour Institutional Block", img: "assets/img/project/gallary-img-3.png" },
    { id: "G-4", category: "Completed Work", title: "Modern Interior Living Space", img: "assets/img/project/gallary-img-4.png" },
    { id: "G-5", category: "Material & Property", title: "Commercial Complex Facade", img: "assets/img/project/gallary-img-5.png" },
    { id: "G-6", category: "Site Progress", title: "Zero Mile Villa Elevation", img: "assets/img/project/gallary-img-6.png" },
    { id: "G-7", category: "Material & Property", title: "Farmhouse Lawn & Verandah", img: "assets/img/project/gallary-img-7.png" },
    { id: "G-8", category: "Construction Photos", title: "Foundation & Plinth Execution", img: "assets/img/project/gallary-img-8.png" }
  ]
};
