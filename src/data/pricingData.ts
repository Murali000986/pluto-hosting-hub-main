export interface Plan {
  name: string;
  price: number;
  approx: string;
  popular?: boolean;
  specs: { label: string; value: string; icon: string }[];
}

export interface PricingCategory {
  id: string;
  label: string;
  heading: string;
  location: string;
  panel: string;
  accentColor: string;
  plans: Plan[];
}

export const pricingCategories: PricingCategory[] = [
  {
    id: "minecraft",
    label: "Minecraft",
    heading: "Minecraft Hosting India",
    location: "Mumbai / Singapore",
    panel: "Premium Game Panel",
    accentColor: "cyan",
    plans: [
      { name: "Copper Plan", price: 95, approx: "$1", specs: [
        { label: "CPU", value: "EPYC/XEON – 100%", icon: "cpu" },
        { label: "RAM", value: "2 GB DDR5", icon: "zap" },
        { label: "Storage", value: "12 GB NVMe", icon: "database" },
        { label: "Extras", value: "1 Port & 1 Backup", icon: "shield" },
      ]},
      { name: "Iron Plan", price: 285, approx: "$3", specs: [
        { label: "CPU", value: "EPYC/XEON – 180%", icon: "cpu" },
        { label: "RAM", value: "4 GB DDR5", icon: "zap" },
        { label: "Storage", value: "25 GB NVMe", icon: "database" },
        { label: "Extras", value: "2 Ports & 2 Backups", icon: "shield" },
      ]},
      { name: "Gold Plan", price: 475, approx: "$5", popular: true, specs: [
        { label: "CPU", value: "EPYC/XEON – 250%", icon: "cpu" },
        { label: "RAM", value: "6 GB DDR5", icon: "zap" },
        { label: "Storage", value: "36 GB NVMe", icon: "database" },
        { label: "Extras", value: "3 Ports & 3 Backups", icon: "shield" },
      ]},
      { name: "Diamond Plan", price: 665, approx: "$7", specs: [
        { label: "CPU", value: "EPYC/XEON – 300%", icon: "cpu" },
        { label: "RAM", value: "8 GB DDR5", icon: "zap" },
        { label: "Storage", value: "48 GB NVMe", icon: "database" },
        { label: "Extras", value: "4 Ports & 4 Backups", icon: "shield" },
      ]},
      { name: "Netherite Plan", price: 950, approx: "$10", specs: [
        { label: "CPU", value: "EPYC/XEON – 400%", icon: "cpu" },
        { label: "RAM", value: "12 GB DDR5", icon: "zap" },
        { label: "Storage", value: "48 GB NVMe", icon: "database" },
        { label: "Extras", value: "5 Ports & 5 Backups", icon: "shield" },
      ]},
    ],
  },
  {
    id: "samp",
    label: "SA-MP",
    heading: "SA-MP Hosting India",
    location: "Mumbai / Singapore / Europe",
    panel: "Pterodactyl Panel",
    accentColor: "blue",
    plans: [
      { name: "SA-MP Plan 1", price: 59, approx: "$0.63", specs: [
        { label: "Slots", value: "50 Player Slots", icon: "users" },
        { label: "CPU", value: "EPYC/XEON – 25%", icon: "cpu" },
        { label: "RAM", value: "300 MB DDR5", icon: "zap" },
        { label: "Storage", value: "1 GB NVMe", icon: "database" },
      ]},
      { name: "SA-MP Plan 2", price: 99, approx: "$1.05", specs: [
        { label: "Slots", value: "80 Player Slots", icon: "users" },
        { label: "CPU", value: "EPYC/XEON – 50%", icon: "cpu" },
        { label: "RAM", value: "512 MB DDR5", icon: "zap" },
        { label: "Storage", value: "2 GB NVMe", icon: "database" },
      ]},
      { name: "SA-MP Plan 3", price: 159, approx: "$1.67", popular: true, specs: [
        { label: "Slots", value: "100 Player Slots", icon: "users" },
        { label: "CPU", value: "EPYC/XEON – 75%", icon: "cpu" },
        { label: "RAM", value: "800 MB DDR5", icon: "zap" },
        { label: "Storage", value: "3 GB NVMe", icon: "database" },
      ]},
      { name: "SA-MP Plan 4", price: 249, approx: "$2.62", specs: [
        { label: "Slots", value: "150 Player Slots", icon: "users" },
        { label: "CPU", value: "EPYC/XEON – 100%", icon: "cpu" },
        { label: "RAM", value: "1 GB DDR5", icon: "zap" },
        { label: "Storage", value: "4 GB NVMe", icon: "database" },
      ]},
      { name: "SA-MP Plan 5", price: 399, approx: "$4.2", specs: [
        { label: "Slots", value: "200 Player Slots", icon: "users" },
        { label: "CPU", value: "EPYC/XEON – 150%", icon: "cpu" },
        { label: "RAM", value: "1.5 GB DDR5", icon: "zap" },
        { label: "Storage", value: "5 GB NVMe", icon: "database" },
      ]},
    ],
  },
  {
    id: "palworld",
    label: "Palworld",
    heading: "Palworld Hosting India",
    location: "Mumbai / Singapore",
    panel: "Premium Game Panel",
    accentColor: "green",
    plans: [
      { name: "Pal Explorer", price: 950, approx: "$11.4", popular: true, specs: [
        { label: "CPU", value: "Epic Performance", icon: "cpu" },
        { label: "RAM", value: "16 GB DDR5", icon: "zap" },
        { label: "Storage", value: "50 GB NVMe", icon: "database" },
        { label: "Extras", value: "1 Port & 5 Backups", icon: "shield" },
      ]},
    ],
  },
  {
    id: "rust",
    label: "Rust",
    heading: "Rust Hosting India",
    location: "Mumbai / Singapore",
    panel: "Premium Game Panel",
    accentColor: "orange",
    plans: [
      { name: "Rust Basic", price: 450, approx: "$5.4", specs: [
        { label: "CPU", value: "EPYC/XEON – 2 Cores", icon: "cpu" },
        { label: "RAM", value: "4 GB DDR5", icon: "zap" },
        { label: "Storage", value: "40 GB NVMe", icon: "database" },
        { label: "Extras", value: "1 Port & 1 Backup", icon: "shield" },
      ]},
      { name: "Rust Pro", price: 850, approx: "$10.2", popular: true, specs: [
        { label: "CPU", value: "EPYC/XEON – 4 Cores", icon: "cpu" },
        { label: "RAM", value: "8 GB DDR5", icon: "zap" },
        { label: "Storage", value: "80 GB NVMe", icon: "database" },
        { label: "Extras", value: "2 Ports & 3 Backups", icon: "shield" },
      ]},
    ],
  },
  {
    id: "ark",
    label: "ARK",
    heading: "ARK Hosting India",
    location: "Mumbai / Singapore",
    panel: "Premium Game Panel",
    accentColor: "purple",
    plans: [
      { name: "ARK Starter", price: 800, approx: "$9.6", popular: true, specs: [
        { label: "CPU", value: "Standard", icon: "cpu" },
        { label: "RAM", value: "8 GB", icon: "zap" },
        { label: "Storage", value: "50 GB", icon: "database" },
        { label: "Extras", value: "1 Port & 1 Backup", icon: "shield" },
      ]},
    ],
  },
  {
    id: "terraria",
    label: "Terraria",
    heading: "Terraria Hosting India",
    location: "Mumbai / Singapore",
    panel: "Premium Game Panel",
    accentColor: "green",
    plans: [
      { name: "Terraria Small", price: 150, approx: "$1.8", popular: true, specs: [
        { label: "CPU", value: "Standard", icon: "cpu" },
        { label: "RAM", value: "2 GB", icon: "zap" },
        { label: "Storage", value: "10 GB", icon: "database" },
        { label: "Extras", value: "1 Port & 1 Backup", icon: "shield" },
      ]},
    ],
  },
  {
    id: "valheim",
    label: "Valheim",
    heading: "Valheim Hosting India",
    location: "Mumbai / Singapore",
    panel: "Premium Game Panel",
    accentColor: "cyan",
    plans: [
      { name: "Valheim Basic", price: 500, approx: "$6", popular: true, specs: [
        { label: "CPU", value: "Standard", icon: "cpu" },
        { label: "RAM", value: "6 GB", icon: "zap" },
        { label: "Storage", value: "30 GB", icon: "database" },
        { label: "Extras", value: "1 Port & 1 Backup", icon: "shield" },
      ]},
    ],
  },
  {
    id: "vps",
    label: "VPS Hosting",
    heading: "VPS Hosting India",
    location: "Mumbai, India",
    panel: "KVM / LXC Virtualization",
    accentColor: "purple",
    plans: [
      { name: "EPYC Plan 1", price: 599, approx: "$6.3", specs: [
        { label: "CPU", value: "2 vCores (5.1GHz)", icon: "cpu" },
        { label: "RAM", value: "4GB DDR5 ECC", icon: "zap" },
        { label: "Storage", value: "20GB Gen4 NVMe", icon: "database" },
        { label: "Extras", value: "1 Port & 1 Backup", icon: "shield" },
      ]},
      { name: "EPYC Plan 2", price: 899, approx: "$9.46", specs: [
        { label: "CPU", value: "3 vCores (5.1GHz)", icon: "cpu" },
        { label: "RAM", value: "8GB DDR5 ECC", icon: "zap" },
        { label: "Storage", value: "60GB Gen4 NVMe", icon: "database" },
        { label: "Extras", value: "1 Port & 2 Backups", icon: "shield" },
      ]},
      { name: "EPYC Plan 3", price: 1699, approx: "$17.88", specs: [
        { label: "CPU", value: "4 vCores (5.1GHz)", icon: "cpu" },
        { label: "RAM", value: "16GB DDR5 ECC", icon: "zap" },
        { label: "Storage", value: "80GB Gen4 NVMe", icon: "database" },
        { label: "Extras", value: "1 Port & 3 Backups", icon: "shield" },
      ]},
      { name: "EPYC Plan 4", price: 2499, approx: "$26.3", popular: true, specs: [
        { label: "CPU", value: "5 vCores (5.1GHz)", icon: "cpu" },
        { label: "RAM", value: "24GB DDR5 ECC", icon: "zap" },
        { label: "Storage", value: "100GB Gen4 NVMe", icon: "database" },
        { label: "Extras", value: "1 Port & 5 Backups", icon: "shield" },
      ]},
      { name: "EPYC Plan 5", price: 2999, approx: "$31.57", specs: [
        { label: "CPU", value: "6 vCores (5.1GHz)", icon: "cpu" },
        { label: "RAM", value: "32GB DDR5 ECC", icon: "zap" },
        { label: "Storage", value: "120GB Gen4 NVMe", icon: "database" },
        { label: "Extras", value: "1 Port & 5 Backups", icon: "shield" },
      ]},
    ],
  },
  {
    id: "web",
    label: "Web Hosting",
    heading: "Web Hosting India",
    location: "Mumbai / Singapore",
    panel: "Premium Game Panel",
    accentColor: "green",
    plans: [
      { name: "Web Starter", price: 99, approx: "$1.2", popular: true, specs: [
        { label: "CPU", value: "Shared", icon: "cpu" },
        { label: "RAM", value: "1 GB", icon: "zap" },
        { label: "Storage", value: "5 GB NVMe", icon: "database" },
        { label: "Extras", value: "1 Port & 1 Backup", icon: "shield" },
      ]},
    ],
  },
  {
    id: "bot",
    label: "Bot Hosting",
    heading: "Bot Hosting India",
    location: "Mumbai, India",
    panel: "Full FTP & Auto Backup",
    accentColor: "blue",
    plans: [
      { name: "Bot Plan 1", price: 30, approx: "$0.35", specs: [
        { label: "CPU", value: "EPYC – 25% vCore", icon: "cpu" },
        { label: "RAM", value: "400 MB DDR5 ECC", icon: "zap" },
        { label: "Storage", value: "1 GB NVMe Gen4", icon: "database" },
        { label: "Extras", value: "1 Port & 1 Backup", icon: "shield" },
      ]},
      { name: "Bot Plan 2", price: 70, approx: "$0.83", specs: [
        { label: "CPU", value: "EPYC – 50% vCore", icon: "cpu" },
        { label: "RAM", value: "1 GB DDR5 ECC", icon: "zap" },
        { label: "Storage", value: "2 GB NVMe Gen4", icon: "database" },
        { label: "Extras", value: "1 Port & 1 Backup", icon: "shield" },
      ]},
      { name: "Bot Plan 3", price: 120, approx: "$1.42", popular: true, specs: [
        { label: "CPU", value: "EPYC – 75% vCore", icon: "cpu" },
        { label: "RAM", value: "1.5 GB DDR5 ECC", icon: "zap" },
        { label: "Storage", value: "3 GB NVMe Gen4", icon: "database" },
        { label: "Extras", value: "1 Port & 1 Backup", icon: "shield" },
      ]},
      { name: "Bot Plan 4", price: 160, approx: "$1.9", specs: [
        { label: "CPU", value: "EPYC – 100% vCore", icon: "cpu" },
        { label: "RAM", value: "2 GB DDR5 ECC", icon: "zap" },
        { label: "Storage", value: "5 GB NVMe Gen4", icon: "database" },
        { label: "Extras", value: "1 Port & 1 Backup", icon: "shield" },
      ]},
    ],
  },
  {
    id: "reseller",
    label: "Reseller",
    heading: "Reseller Hosting India",
    location: "Mumbai / Singapore",
    panel: "Premium Game Panel",
    accentColor: "cyan",
    plans: [
      { name: "Reseller 1", price: 1500, approx: "$18", popular: true, specs: [
        { label: "CPU", value: "Wholesale", icon: "cpu" },
        { label: "RAM", value: "32 GB Pool", icon: "zap" },
        { label: "Storage", value: "200 GB NVMe", icon: "database" },
        { label: "Extras", value: "10 Ports & 50 Backups", icon: "shield" },
      ]},
    ],
  },
];

export const addons = [
  { name: "Priority Support", desc: "24/7 Call & Tickets", price: "₹39/mo" },
  { name: "Script Installation", desc: "One-time setup", price: "₹149" },
  { name: "Dedicated IP", desc: "Fixed static IP", price: "₹250/mo" },
  { name: "Custom Subdomain", desc: "Free with Yearly plans", price: "₹29/mo" },
  { name: "Extra Backups", desc: "Per Backup", price: "₹10/mo" },
  { name: "Extra RAM", desc: "+1 GB", price: "₹89/mo" },
  { name: "Extra Storage", desc: "+10 GB NVMe SSD", price: "₹49/mo" },
  { name: "Extra CPU", desc: "+1 vCore", price: "₹79/mo" },
];
