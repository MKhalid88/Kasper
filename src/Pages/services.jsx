import NavSection from "../Components/NavSection";
import { FaCamera, FaPaintRoller } from "react-icons/fa";
import { IoSettings } from "react-icons/io5";
import { FaTabletScreenButton } from "react-icons/fa6";
import { FaCode } from "react-icons/fa6";
import { GrPaint } from "react-icons/gr";
import { CgScreen } from "react-icons/cg";
import { BsBrowserChrome } from "react-icons/bs";

import designFeaturesImg from "../assets/design-features.jpg";
import mobileImg from "../assets/mobile.png";

const servicesData = [
  {
    id: 1,
    icon: FaCamera,
    title: "Photography & Media",
    content:
      "Capturing high-quality visuals and moments that tell your story. From creative concepts to professional editing, we make art through the lens.",
  },
  {
    id: 2,
    icon: IoSettings,
    title: "Web Development",
    content:
      "Building fast, responsive, and robust digital solutions. We turn complex designs into clean, functional code tailored to your business needs.",
  },
  {
    id: 3,
    icon: FaTabletScreenButton,
    title: "UI/UX Responsive Design",
    content:
      "Crafting intuitive and gorgeous user interfaces. We ensure your digital products look stunning and feel seamless across all devices and screen sizes.",
  },
  {
    id: 4,
    icon: FaPaintRoller,
    title: "Graphic & Branding Design",
    content:
      "Branding that stands out. We craft unique visual identities, logos, and digital art assets that reflect the true soul and essence of your company.",
  },
];

const designData = [
  { id: 1, title: "Responsive Design", icon: CgScreen },
  { id: 2, title: "Modern And Clean Design", icon: GrPaint },
  { id: 3, title: "Clean Code", icon: FaCode },
  { id: 4, title: "Browser Friendly", icon: BsBrowserChrome },
];

function Services() {
  return (
    <>
      {/* Top Services */}
      <div id="services" className="container mx-auto px-4 py-12">
        <NavSection
          title="Services"
          content="Discover our range of professional creative services tailored to elevate your brand."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 my-12 items-start">
          {servicesData.map((item) => {
            const IconComponent = item.icon;

            return (
              <div
                className="p-6 bg-white/5 rounded-xl hover:bg-white/10 transition-all duration-300 shadow-sm"
                key={item.id}
              >
                <header className="flex items-center gap-4 mb-3">
                  <IconComponent size={40} />
                  <h3 className="text-xl font-bold text-sky-500">
                    {item.title}
                  </h3>
                </header>
                <p className="text-gray-400 pl-14 text-md leading-relaxed">
                  {item.content}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom Services */}
      <section className="relative min-h-screen w-full overflow-hidden">
        <div className="absolute inset-0 bg-black/70 z-10"></div>

        <div className="absolute inset-0">
          <img
            src={designFeaturesImg}
            alt="Kasper Art Landing"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute inset-0 hidden lg:block">
          <img
            src={mobileImg}
            alt="Kasper Art Landing"
            className="absolute bottom-0 left-0 translate-x-1/2 translate-y-1/6 z-20"
          />
        </div>

        <div className="absolute top-1/2 right-0 -translate-y-1/2 z-20 bg-sky-500/30 p-6 w-full md:p-12 w-[90%] max-w-3xl text-white rounded-lg">
          <h1 className="text-2xl md:text-3xl font-semibold">
            Our Design Comes With...
          </h1>
          {designData.map((item) => {
            const DesignIcon = item.icon;
            return (
              <div key={item.id} className="flex items-center p-4 gap-4">
                <DesignIcon size={24} />
                <p className="text-md md:text-lg">{item.title}</p>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}

export default Services;
