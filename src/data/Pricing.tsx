type PricingPlan = {
  title: string;
  price: number;
  features: string[];
};

export const PricingPlans: PricingPlan[] = [
  {
    title: "Standard",
    price: 10,
    features: ["50GB Disk Space", "50 Email Accounts", "Maintenance", "15 Subdomains"],
  },
  {
    title: "Premium",
    price: 20,
    features: ["10% on all product", "50 Email Accounts", "Maintenance", "15 Subdomains"],
  },
  {
    title: "Business",
    price: 50,
    features: ["Upload 50 product", "50 Email Accounts", "Maintenance", "15 Subdomains"],
  },
  {
    title: "Author pack",
    price: 75,
    features: ["Upload 50 product", "50 Email Accounts", "Maintenance", "15 Subdomains"],
  },
];

export const PricingData: PricingPlan[] = [
  {
    title: "Standard",
    price: 15,
    features: ["No setup costs", "Hotline Support for 24/7", "Priority Support", "Key Components"],
  },
  {
    title: "Business",
    price: 25,
    features: ["40+ Demos", "Customer Supports", "Email Supports", "Basic Analytics"],
  },
  {
    title: "Premium",
    price: 35,
    features: ["Priority Email Supports", "Customizable Dashboards", "Advanced Analytics", "All Basic Features"],
  },
  {
    title: "Extra",
    price: 45,
    features: [
      "Customized Onboarding and Training",
      "Hotline Support for 24/7",
      "Access to all templates",
      "Priority email support",
    ],
  },
];
