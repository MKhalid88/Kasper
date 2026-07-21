import NavSection from "../Components/NavSection";

import ShuffleImage1 from "../assets/shuffle-01.jpg";
import ShuffleImage2 from "../assets/shuffle-02.jpg";
import ShuffleImage3 from "../assets/shuffle-03.jpg";
import ShuffleImage4 from "../assets/shuffle-04.jpg";
import ShuffleImage5 from "../assets/shuffle-05.jpg";
import ShuffleImage6 from "../assets/shuffle-06.jpg";
import ShuffleImage7 from "../assets/shuffle-07.jpg";
import ShuffleImage8 from "../assets/shuffle-08.jpg";

const navLinks = [
  { id: 1, title: "All" },
  { id: 2, title: "App" },
  { id: 3, title: "Photo" },
  { id: 4, title: "Web" },
  { id: 5, title: "Print" },
];

const imageCard = [
  {
    id: 1,
    img: ShuffleImage1,
    title: "Minimalist Branding",
    content:
      "A clean and modern corporate visual identity crafted for a contemporary art gallery.",
  },
  {
    id: 2,
    img: ShuffleImage2,
    title: "Zenith Mobile App",
    content:
      "User interface and experience design for a next-generation lifestyle and wellness application.",
  },
  {
    id: 3,
    img: ShuffleImage3,
    title: "Urban Photography",
    content:
      "A breathtaking series of street and architectural photography capturing city souls.",
  },
  {
    id: 4,
    img: ShuffleImage4,
    title: "E-Commerce Platform",
    content:
      "A sleek, responsive, and highly interactive web design built for a premium fashion brand.",
  },
  {
    id: 5,
    img: ShuffleImage5,
    title: "Creative Print Poster",
    content:
      "Bold typography and abstract illustrations combined for an international design festival.",
  },
  {
    id: 6,
    img: ShuffleImage6,
    title: "Abstract Digital Art",
    content:
      "Exploring the boundaries of colors and fluid dynamics through modern digital illustration.",
  },
  {
    id: 7,
    img: ShuffleImage7,
    title: "Crypto Dashboard UX",
    content:
      "Simplifying complex financial data into a clean, intuitive, and user-friendly web interface.",
  },
  {
    id: 8,
    img: ShuffleImage8,
    title: "Premium Product Packaging",
    content:
      "Eco-friendly and luxury packaging design that elevates the unboxing experience.",
  },
];

function Portfolio() {
  return (
    <>
      <div id="portfolio" className="container mx-auto px-4 py-12">
        <NavSection
          title="Portfolio"
          content="A curated showcase of our finest work, where creativity meets strategy to deliver stunning visual masterpieces."
        />

        <ul className="flex flex-wrap justify-center items-center gap-8">
          {navLinks.map((link) => (
            <li key={link.id}>
              <a
                href="#"
                className="hover:bg-sky-400 hover:text-white rounded-full px-4 py-2"
              >
                {link.title}
              </a>
            </li>
          ))}
        </ul>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 py-12">
          {imageCard.map((item) => (
            <div
              className="border-2 rounded-4xl border-gray-200 overflow-hidden"
              key={item.id}
            >
              <img
                src={item.img}
                alt=""
                className="w-full h-48 object-cover hover:scale-105 transition duration-300 ease-in-out"
              />
              <div className="px-6 py-4">
                <h1 className="text-xl my-2 text-sky-500">{item.title}</h1>
                <p className="text-gray-400">{item.content}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-center items-center">
          <button className="bg-sky-400 hover:bg-sky-500 cursor-pointer border-2 border-transparent rounded-4xl px-6 py-2 text-lg text-white font-bold">
            More
          </button>
        </div>
      </div>
    </>
  );
}

export default Portfolio;
