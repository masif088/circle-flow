export const DashboardData = [
  {
    title: "Dashboard",
    links: ["Analytics", "Logistics", "Projects", "E-commerce", "CRM", "POS"],
  },
  {
    title: "User Management",
    links: ["Roles & Permission", "User Cards", "Two Factor Authentication", "User List", "Add User", "User Profile"],
  },
  {
    title: "Settings",
    links: ["Manage API", "Themes", "Site Info", "Email Settings", "Password Policies"],
  },
  {
    title: "Reports",
    links: ["Product Report", "Sales Report", "Sales Return", "Customer Order"],
  },
  {
    title: "Error Pages",
    links: ["403 Error", "404 Error", "500 Error"],
  },
  {
    title: "Blog",
    links: ["Add Blog", "Blog Details"],
  },
  {
    title: "Authentication",
    links: ["Unlock User", "Forgot Password", "Reset Password", "Maintenance"],
  },
  {
    title: "Support",
    links: ["FAQs", "Pricing", "Support Ticket"],
  },
];

interface SubMenu {
  title: string;
  children?: SubMenu[];
}

export const NestedMenu: SubMenu[] = [
  {
    title: "Ecommerce",
    children: [
      {
        title: "Products",
        children: [
          { title: "Add Product" },
          { title: "Products Grid" },
          { title: "Products List" },
          { title: "Product Details" },
        ],
      },
      { title: "Cart" },
      { title: "Wishlist" },
    ],
  },
  {
    title: "Reports",
    children: [{ title: "Products" }, { title: "Sales" }, { title: "Sales Return" }, { title: "Customer Order" }],
  },
  {
    title: "Projects",
    children: [{ title: "Project Details" }, { title: "Project List" }, { title: "Create New" }],
  },
  {
    title: "Other Pages",
    children: [{ title: "Starter Kit" }, { title: "Authentication" }, { title: "Manage API" }],
  },
];
