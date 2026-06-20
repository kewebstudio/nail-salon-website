/* IMAGES */

import gel from "../assets/images/nails-gel.jpg";
import acrylic from "../assets/images/arcylic.jpg";
import extension from "../assets/images/nail-extension.jpg";
import bridal from "../assets/images/bridal-1.jpg";

const servicesData = [
  {
    id: 1,

    title: "Gel Nails",

    price: "₹1,499",

    image: gel,

    description:
      "Elegant glossy gel nail treatments with premium finish.",

    category: "Gel Nails",

    duration: "1 Hour",

    rating: 5,
  },

  {
    id: 2,

    title: "Acrylic Nails",

    price: "₹2,199",

    image: acrylic,

    description:
      "Luxury acrylic nail extensions with long-lasting beauty.",

    category: "Acrylic Nails",

    duration: "1.5 Hours",

    rating: 5,
  },

  {
    id: 3,

    title: "Nail Extensions",

    price: "₹2,499",

    image: extension,

    description:
      "Modern stylish nail extensions for a glamorous look.",

    category: "Extensions",

    duration: "2 Hours",

    rating: 5,
  },

  {
    id: 4,

    title: "Bridal Nails",

    price: "₹4,999",

    image: bridal,

    description:
      "Premium bridal nail art designed for your special day.",

    category: "Bridal",

    duration: "3 Hours",

    rating: 5,
  },
];

export default servicesData;