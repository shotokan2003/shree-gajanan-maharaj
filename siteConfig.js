// ============================================================
//  EDIT THIS FILE to change contact details, photos and clients.
// ============================================================

export const site = {
  name: "Shree Gajanan Maharaj Travels and Rentals",
  shortName: "Shree Gajanan Maharaj Travels",
  city: "Nashik, Maharashtra",

  // TODO: replace with your real details
  email: "aayush7000gaikwad@gmail.com",
  phone: "+91 8055197000",
};

// Bus photos. To use real photos of your Tata StarBus, copy them into
// public/images (e.g. bus-1.jpg) and update the "src" values below.
export const busPhotos = [
  { src: "/images/bus-1.png", caption: "Early morning employee pickup" },
  { src: "/images/bus-2.png", caption: "Daily corporate routes across Nashik" },
  { src: "/images/bus-3.png", caption: "Night shift transportation" },
];

export const services = [
  {
    icon: "🏢",
    title: "Corporate Employee Transportation",
    text: "Daily transportation services for employees travelling to and from their workplace.",
  },
  {
    icon: "📍",
    title: "Employee Pickup & Drop Services",
    text: "Organised pickup and drop facilities based on designated routes and schedules.",
  },
  {
    icon: "🕒",
    title: "Shift-Based Transportation",
    text: "Transportation arrangements aligned with corporate working shifts.",
  },
  {
    icon: "🚌",
    title: "Corporate Bus & Vehicle Rentals",
    text: "Transportation solutions for businesses requiring dedicated vehicles.",
  },
  {
    icon: "🗺️",
    title: "Route & Trip Management",
    text: "Structured route planning and pickup-point coordination for smooth daily operations.",
  },
];

export const clients = ["Reliance Life Sciences Pvt. Ltd."];

// Stop-wise pricing (per person). Stops are listed in route order.
// To change a price, edit the "price" value (in rupees).
export const pricing = {
  start: "Pathardi Phata",
  end: {
    name: "Reliance Life Sciences Pvt. Ltd.",
    address: "Akrale MIDC, Dindori, Nashik",
  },
  stops: [
    { name: "Pathardi Phata", price: 3200 },
    { name: "Lekha Nagar", price: 3200 },
    { name: "Mumbai Naka", price: 3200 },
    { name: "Dwarka", price: 3000 },
    { name: "Bali Mandir", price: 3000 },
    { name: "Raj Sweets", price: 2600 },
  ],
  // Per-bus pricing range, depending on the number of employees in the bus.
  perBus: { min: 1000, max: 150000 },
};
