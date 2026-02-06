import fuji from "./assets/fuji.jpg"
import tower from "./assets/eiffel.jpg"
import canyon from "./assets/canyono.jpg"
import wall from "./assets/greatwall.webp"
import machu from "./assets/Machu-Picchu.webp"
import opera from "./assets/opera.webp"
import santorini from "./assets/santorini.avif"
import taj from "./assets/taj.webp"
console.log(fuji);
export default [
  {
    id: 1,
    img: {
      src: fuji,
      alt: "Mount Fuji"
    },
    title: "Mount Fuji",
    country: "Japan",
    maplink: "https://maps.google.com/?q=Mount+Fuji",
    dates: "12 Jan, 2024 - 24 Jan, 2024",
    text: "Mount Fuji is Japan’s tallest mountain and a sacred symbol of the country. The snow-capped peak offers breathtaking views and is a popular destination for hikers and photographers."
  },
  {
    id: 2,
    img: {
      src: tower,
      alt: "Eiffel Tower"
    },
    title: "Eiffel Tower",
    country: "France",
    maplink: "https://maps.google.com/?q=Eiffel+Tower",
    dates: "05 Mar, 2024 - 12 Mar, 2024",
    text: "The Eiffel Tower is an iconic landmark of Paris. Built in 1889, it represents romance, history, and architectural brilliance."
  },
  {
    id: 3,
    img: {
      src: canyon,
      alt: "Grand Canyon"
    },
    title: "Grand Canyon",
    country: "USA",
    maplink: "https://maps.google.com/?q=Grand+Canyon",
    dates: "18 Apr, 2024 - 25 Apr, 2024",
    text: "The Grand Canyon is a massive natural wonder carved by the Colorado River. Its vast size and layered red rocks leave visitors in awe."
  },
  {
    id: 4,
    img: {
      src: taj,
      alt: "Taj Mahal"
    },
    title: "Taj Mahal",
    country: "India",
    maplink: "https://maps.google.com/?q=Taj+Mahal",
    dates: "10 May, 2024 - 15 May, 2024",
    text: "The Taj Mahal is a white marble mausoleum built by Emperor Shah Jahan. It is a symbol of eternal love and one of the Seven Wonders of the World."
  },
  {
    id: 5,
    img: {
      src: santorini,
      alt: "Santorini"
    },
    title: "Santorini",
    country: "Greece",
    maplink: "https://maps.google.com/?q=Santorini",
    dates: "01 Jun, 2024 - 08 Jun, 2024",
    text: "Santorini is famous for its white-washed houses, blue domes, and stunning sunsets overlooking the Aegean Sea."
  },
  {
    id: 6,
    img: {
      src: wall,
      alt: "Great Wall of China"
    },
    title: "Great Wall",
    country: "China",
    maplink: "https://maps.google.com/?q=Great+Wall+of+China",
    dates: "20 Jul, 2024 - 30 Jul, 2024",
    text: "The Great Wall of China stretches thousands of kilometers and reflects ancient Chinese engineering and history."
  },
  {
    id: 7,
    img: {
      src: machu,
      alt: "Machu Picchu"
    },
    title: "Machu Picchu",
    country: "Peru",
    maplink: "https://maps.google.com/?q=Machu+Picchu",
    dates: "15 Aug, 2024 - 22 Aug, 2024",
    text: "Machu Picchu is an ancient Incan city located high in the Andes Mountains, known for its mysterious history and scenic beauty."
  },
  {
    id: 8,
    img: {
      src: opera,
      alt: "Sydney Opera House"
    },
    title: "Sydney Opera House",
    country: "Australia",
    maplink: "https://maps.google.com/?q=Sydney+Opera+House",
    dates: "05 Sep, 2024 - 12 Sep, 2024",
    text: "The Sydney Opera House is a world-famous performing arts center known for its unique sail-like architecture."
  }
];
