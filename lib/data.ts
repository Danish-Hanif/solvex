export interface NavLink {
  label: string;
  href: string;
}

export interface FeatureItem {
  title: string;
  description: string;
  icon: "shield-check" | "truck" | "rotate-ccw" | "headphones";
  image: string;
  alt: string;
}

export interface ProductItem {
  id: string;
  name: string;
  price: string;
  image: string;
  alt: string;
  brand: string;
}

export interface ShopProduct extends ProductItem {
  colorway: string;
  category: string;
}

export interface FooterLinkGroup {
  title: string;
  links: NavLink[];
}

export const navLinks: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/shop" },
  { label: "New Arrivals", href: "#new-arrivals" },
  { label: "Brands", href: "#brands" },
  
];

export const features: FeatureItem[] = [
  {
    title: "100% Authentic",
    description: "Every pair is verified for authenticity.",
    icon: "shield-check",
    image:
      "https://images.pexels.com/photos/1598508/pexels-photo-1598508.jpeg?auto=compress&cs=tinysrgb&w=1200",
    alt: "White premium sneaker on neutral background",
  },
  {
    title: "Fast Delivery",
    description: "Quick shipping straight to your door.",
    icon: "truck",
    image:
      "https://images.pexels.com/photos/1456706/pexels-photo-1456706.jpeg?auto=compress&cs=tinysrgb&w=1200",
    alt: "Black sneaker in motion",
  },
  {
    title: "Easy Returns",
    description: "Hassle-free returns within 14 days.",
    icon: "rotate-ccw",
    image:
      "https://images.pexels.com/photos/267320/pexels-photo-267320.jpeg?auto=compress&cs=tinysrgb&w=1200",
    alt: "Sneaker displayed in studio lighting",
  },
  {
    title: "Customer Support",
    description: "We’re here to help 24/7.",
    icon: "headphones",
    image:
      "https://images.pexels.com/photos/2529157/pexels-photo-2529157.jpeg?auto=compress&cs=tinysrgb&w=1200",
    alt: "Premium sneaker detail shot",
  },
];

export const products: ProductItem[] = [
  {
    id: "yeezy-350-v2",
    name: "Yeezy Boost 350 V2",
    price: "$320",
    brand: "Adidas",
    image:
      "https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&cs=tinysrgb&w=1200",
    alt: "Black Yeezy Boost 350 V2 sneaker",
  },
  
  {
    id: "nb-9060",
    name: "New Balance 9060",
    price: "$180",
    brand: "New Balance",
    image:
      "https://images.pexels.com/photos/1598505/pexels-photo-1598505.jpeg?auto=compress&cs=tinysrgb&w=1200",
    alt: "Grey New Balance 9060 sneaker",
  },
  {
    id: "dunk-low-retro",
    name: "Nike Dunk Low Retro",
    price: "$220",
    brand: "Nike",
    image:
      "https://images.pexels.com/photos/19090/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=1200",
    alt: "Black and white Nike Dunk Low Retro sneaker",
  },
];

export const shopProducts: ShopProduct[] = [
  {
    id: "nike-air-force-1",
    name: "Nike Air Force 1 Low",
    price: "$165",
    brand: "Nike",
    colorway: "Classic white leather with a clean court-ready finish.",
    category: "Lifestyle",
    image: "/assets/images/nike/nike%20air%20force%201.jpg",
    alt: "Nike Air Force 1 Low sneaker",
  },
  {
    id: "nike-air-max-90",
    name: "Nike Air Max 90",
    price: "$180",
    brand: "Nike",
    colorway: "Neutral layers with visible Air cushioning.",
    category: "Retro Runner",
    image: "/assets/images/nike/nike%20air%20max%2090.jpg",
    alt: "Nike Air Max 90 sneaker",
  },
  {
    id: "nike-blazer-mid",
    name: "Nike Blazer Mid '77",
    price: "$140",
    brand: "Nike",
    colorway: "Vintage hoops styling with a crisp mid-top profile.",
    category: "Classic",
    image: "/assets/images/nike/nike%20blazer%20mid.jpg",
    alt: "Nike Blazer Mid sneaker",
  },
  {
    id: "nike-metcon",
    name: "Nike Metcon 9",
    price: "$155",
    brand: "Nike",
    colorway: "Stable training build made for gym performance.",
    category: "Training",
    image: "/assets/images/nike/nike%20metcon.jpg",
    alt: "Nike Metcon sneaker",
  },
  {
    id: "nike-react-element",
    name: "Nike React Element 55",
    price: "$170",
    brand: "Nike",
    colorway: "Soft cushioning with a lightweight daily feel.",
    category: "Running",
    image: "/assets/images/nike/nike%20react%20element.jpg",
    alt: "Nike React Element sneaker",
  },
  {
    id: "nike-sb-dunk-low",
    name: "Nike SB Dunk Low",
    price: "$190",
    brand: "Nike",
    colorway: "Skate-ready suede and leather with bold street style.",
    category: "Skate",
    image: "/assets/images/nike/nike%20sb%20dunk%20low.jpg",
    alt: "Nike SB Dunk Low sneaker",
  },
  {
    id: "nike-zoomx",
    name: "Nike ZoomX Vaporfly",
    price: "$260",
    brand: "Nike",
    colorway: "Elite marathon energy return with race-day speed.",
    category: "Performance",
    image: "/assets/images/nike/nike%20zoomx.jpg",
    alt: "Nike ZoomX Vaporfly sneaker",
  },
  {
    id: "aj11-concord",
    name: "Air Jordan 11 Concord",
    price: "$220",
    brand: "Jordan",
    colorway: "White/Black patent leather",
    category: "Retro",
    image: "/assets/images/jordan/air-jordan-11-concord.png",
    alt: "Air Jordan 11 Concord",
  },
  {
    id: "aj-black-cement",
    name: "Air Jordan Black Cement",
    price: "$240",
    brand: "Jordan",
    colorway: "Black/Red cement speckle",
    category: "Retro",
    image: "/assets/images/jordan/air-jordan-black-cement.png",
    alt: "Air Jordan Black Cement",
  },
  {
    id: "aj-retro-bred",
    name: "Air Jordan Retro Bred",
    price: "$260",
    brand: "Jordan",
    colorway: "Black/Red classic",
    category: "Retro",
    image: "/assets/images/jordan/air-jordan-retro-bred.png",
    alt: "Air Jordan Retro Bred",
  },
  {
    id: "aj-retro-high",
    name: "Air Jordan Retro High",
    price: "$230",
    brand: "Jordan",
    colorway: "White/Varsity Red",
    category: "Retro",
    image: "/assets/images/jordan/air-jordan-retro-high.png",
    alt: "Air Jordan Retro High",
  },
  {
    id: "adidas-samba-og",
    name: "Adidas Samba OG",
    price: "$120",
    brand: "Adidas",
    colorway: "Core Black / White",
    category: "Classic",
    image:
      "https://images.pexels.com/photos/1598508/pexels-photo-1598508.jpeg?auto=compress&cs=tinysrgb&w=1200",
    alt: "Adidas Samba OG sneaker",
  },
  {
    id: "nb-990-v6",
    name: "New Balance 990v6",
    price: "$250",
    brand: "New Balance",
    colorway: "Grey / Silver",
    category: "Performance",
    image:
      "https://images.pexels.com/photos/19090/pexels-photo-19090.jpeg?auto=compress&cs=tinysrgb&w=1200",
    alt: "New Balance 990v6 sneaker",
  },
  {
    id: "puma-palermo",
    name: "Puma Palermo",
    price: "$110",
    brand: "Puma",
    colorway: "White / Green",
    category: "Terrace",
    image:
      "https://images.pexels.com/photos/1316335/pexels-photo-1316335.jpeg?auto=compress&cs=tinysrgb&w=1200",
    alt: "Puma Palermo sneaker",
  },
  {
    id: "converse-cx-explore",
    name: "Converse CX Explore",
    price: "$130",
    brand: "Converse",
    colorway: "Black / Chalk / Grey",
    category: "Street",
    image:
      "https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=1200&q=80",
    alt: "Converse CX Explore sneaker",
  },
  {
    id: "adidas-ultraboost-1",
    name: "Adidas Ultraboost 1.0",
    price: "$190",
    brand: "Adidas",
    colorway: "Core Black / Cloud White",
    category: "Running",
    image:
      "https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&cs=tinysrgb&w=1200",
    alt: "Adidas Ultraboost 1.0 sneaker",
  },
  {
    id: "adidas-gazelle",
    name: "Adidas Gazelle",
    price: "$100",
    brand: "Adidas",
    colorway: "Navy / White",
    category: "Classic",
    image:
      "https://images.pexels.com/photos/1456706/pexels-photo-1456706.jpeg?auto=compress&cs=tinysrgb&w=1200",
    alt: "Adidas Gazelle sneaker",
  },
  {
    id: "nb-550-white-green",
    name: "New Balance 550",
    price: "$110",
    brand: "New Balance",
    colorway: "White / Pine Green",
    category: "Lifestyle",
    image:
      "https://images.pexels.com/photos/2529157/pexels-photo-2529157.jpeg?auto=compress&cs=tinysrgb&w=1200",
    alt: "New Balance 550 sneaker",
  },
  {
    id: "nb-2002r-protection",
    name: "New Balance 2002R",
    price: "$160",
    brand: "New Balance",
    colorway: "Rain Cloud / Grey",
    category: "Lifestyle",
    image:
      "https://images.pexels.com/photos/1598505/pexels-photo-1598505.jpeg?auto=compress&cs=tinysrgb&w=1200",
    alt: "New Balance 2002R sneaker",
  },
  {
    id: "puma-suede-classic",
    name: "Puma Suede Classic",
    price: "$75",
    brand: "Puma",
    colorway: "Black / White",
    category: "Classic",
    image:
      "https://images.pexels.com/photos/1316335/pexels-photo-1316335.jpeg?auto=compress&cs=tinysrgb&w=1200",
    alt: "Puma Suede Classic",
  },
  {
    id: "puma-rs-x3",
    name: "Puma RS-X3",
    price: "$110",
    brand: "Puma",
    colorway: "Puzzle / White / Blue",
    category: "Chunky",
    image:
      "https://images.pexels.com/photos/1456706/pexels-photo-1456706.jpeg?auto=compress&cs=tinysrgb&w=1200",
    alt: "Puma RS-X3 sneaker",
  },
  {
    id: "converse-chuck-70",
    name: "Converse Chuck 70 High",
    price: "$90",
    brand: "Converse",
    colorway: "Parchment / Egret",
    category: "Classic",
    image:
      "https://images.unsplash.com/photo-1491553895911-0055eca6402d?auto=format&fit=crop&w=1200&q=80",
    alt: "Converse Chuck 70 High",
  },
  {
    id: "converse-run-star-hike",
    name: "Converse Run Star Hike",
    price: "$120",
    brand: "Converse",
    colorway: "Black / White / Gum",
    category: "Platform",
    image:
      "https://images.unsplash.com/photo-1620825937374-87fc7d620c62?auto=format&fit=crop&w=1200&q=80",
    alt: "Converse Run Star Hike",
  }
];

export const brandLogos = [
  {
    label: "Nike",
    image:
      "https://images.pexels.com/photos/19090/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=800",
    alt: "Nike sneaker image",
  },
  {
    label: "Jordan",
    image:
      "/assets/images/jordan/air-jordan-11-concord.png",
    alt: "Jordan sneaker image",
  },
  {
    label: "Adidas",
    image:
      "https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&cs=tinysrgb&w=800",
    alt: "Adidas sneaker image",
  },
  {
    label: "New Balance",
    image:
      "https://images.pexels.com/photos/1598505/pexels-photo-1598505.jpeg?auto=compress&cs=tinysrgb&w=800",
    alt: "New Balance sneaker image",
  },
    // {
    //   label: "Puma",
    //   image:
    //     "https://images.pexels.com/photos/1316335/pexels-photo-1316335.jpeg?auto=compress&cs=tinysrgb&w=800",
    //   alt: "Puma sneaker image",
    // },
  {
    label: "Converse",
    image:
      "https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=800&q=80",
    alt: "Converse sneaker image",
  },
];

export const footerLinkGroups: FooterLinkGroup[] = [
  {
    title: "Shop",
    links: [
      { label: "New Arrivals", href: "#new-arrivals" },
      { label: "Collections", href: "#collections" },
      { label: "Sale", href: "#sale" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "#about" },
      { label: "Shipping", href: "#shipping" },
      { label: "Support", href: "#support" },
    ],
  },
];

export const socialLinks = ["Instagram", "X", "YouTube"];
