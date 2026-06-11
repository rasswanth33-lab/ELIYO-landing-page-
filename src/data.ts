import { Feature, ProblemItem, ShowcaseScreen, Testimonial, PricingPlan } from "./types";

export const PROBLEMS: ProblemItem[] = [
  {
    id: "excel-chaos",
    problem: "Manual spreadsheets cause frequent stock errors and inventory count mismatches.",
    solution: "Live tracking connects every item straight to its billing invoice.",
    metric: "Saves 16 hours every week"
  },
  {
    id: "gstr-hassle",
    problem: "Calculating complex GST taxes manually for manufacturing takes hours of work.",
    solution: "1-click automated GST billing with state tax and HSN code lookup.",
    metric: "99.8% Tax Accuracy"
  },
  {
    id: "unpredicted-shortage",
    problem: "Unexpected component shortages freeze production and delay customer shipping.",
    solution: "Smart low-stock threshold triggers that notify you 14 days early.",
    metric: "Zero critical stockouts"
  },
  {
    id: "lost-margins",
    problem: "Fluctuating raw material costs make it hard to track exact profit margins.",
    solution: "Real-time cost calculations shown directly on each compiled invoice.",
    metric: "14.2% margin increase"
  }
];

export const FEATURES: Feature[] = [
  {
    id: "inv-management",
    title: "Live Inventory Ledger",
    description: "Track raw materials and finished goods instantly. Assign warehouse bins and configure low stock alert limits.",
    badge: "Inventory"
  },
  {
    id: "gst-billing",
    title: "GST Invoicing",
    description: "Generate compliant bills in one click. Instant HSN code matching, state taxes, and discounts.",
    badge: "Billing"
  },
  {
    id: "customer-control",
    title: "Client Log & Ledgers",
    description: "Maintain deep profiles for buyers, custom payment agreements, credit lines, and historical prices.",
    badge: "Clients"
  },
  {
    id: "analytics-reports",
    title: "Margin Overviews",
    description: "View real-time visual charts tracking factory profit, inventory depletion speeds, and tax stats.",
    badge: "Analytics"
  },
  {
    id: "stock-tracking",
    title: "Lot Traceability",
    description: "Scan barcodes and log scrap ratios. Check the history of any item from supplier to buyer.",
    badge: "Lot Tracking"
  },
  {
    id: "smart-notifications",
    title: "Instant Alerts",
    description: "Get immediate alerts when stocks fall below safety lines or bills are heading near overdue times.",
    badge: "Alerts"
  }
];

export const SHOWCASE_SCREENS: ShowcaseScreen[] = [
  {
    id: "billing",
    title: "GST Billing Engine",
    subtitle: "Invoices Built In Seconds",
    description: "Make compliant bills instantly. Real-time HSN lookup, automatic state calculations, and customer profiles designed for manufacturers."
  },
  {
    id: "inventory",
    title: "Stock Control",
    subtitle: "Total Inventory Visibility",
    description: "Monitor supplies across all plants in real time. Automate safety levels and log scrap ratios cleanly."
  },
  {
    id: "reports",
    title: "Smart Analytics",
    subtitle: "Visualize Custom Production Margins",
    description: "View a clear summary of your factory efficiency. Calculate actual profit margins and export tax logs easily."
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "test-1",
    name: "Rajesh Malhotra",
    role: "Managing Director",
    company: "Malhotra Metal Works",
    location: "Gurugram Hub",
    content: "Moving our inventory from spreadsheets to Eliyo saved us many hours of work. The GST invoicing and stock sync worked from day one.",
    rating: 5
  },
  {
    id: "test-2",
    name: "Ananya Deshmukh",
    role: "Proprietor",
    company: "Deshmukh Agro Foods",
    location: "Pune Industrial Estate",
    content: "Stock shortages used to freeze our shipping. With Eliyo's intelligent safety stock triggers, we have experienced zero delay.",
    rating: 5
  },
  {
    id: "test-3",
    name: "Vikramjit Singh",
    role: "VP of Logistics",
    company: "Apex Precision Castings",
    location: "Ludhiana Cluster",
    content: "The dynamic invoice generator and ledger options are incredible. We handle bulk client deals and warehouse logs effortlessly.",
    rating: 5
  }
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: "starter",
    name: "Starter Factory",
    priceMonthly: 39,
    priceAnnually: 29,
    description: "Best for small workshops and local teams scaling their operations.",
    features: [
      "Up to 2 Warehouses",
      "Standard GST Billing",
      "1,500 Invoices / Month",
      "Low Stock Notifications",
      "Customer Ledger Profiles"
    ],
    ctaText: "Start Trial"
  },
  {
    id: "business",
    name: "Production Pro",
    priceMonthly: 89,
    priceAnnually: 69,
    description: "Perfect for active teams needing multi-bin tracking and real-time margin rates.",
    features: [
      "Unlimited Warehouses",
      "Advanced GST Invoicing",
      "Unlimited Invoices & Receipts",
      "14-Day Predict Stock Warnings",
      "Multi-User Role Permissions",
      "Profit Margin Analytics"
    ],
    ctaText: "Get Started",
    popular: true
  },
  {
    id: "enterprise",
    name: "Industrial Core",
    priceMonthly: 249,
    priceAnnually: 199,
    description: "Custom ERP integrations and dedicated instances for complex multi-plant setups.",
    features: [
      "All Pro Features",
      "Custom ERP Sync Options",
      "Dedicated Secure Database",
      "24/7 Priority Factory Support",
      "White-Labeled Invoices & Portal"
    ],
    ctaText: "Request Quote"
  }
];
