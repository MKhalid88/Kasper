import NavSection from "../Components/NavSection";
import { FaFolder } from "react-icons/fa";
import { GiCoffeeCup } from "react-icons/gi";
import { IoIosMail } from "react-icons/io";
import { GiTrophyCup } from "react-icons/gi";

import SkillsImage1 from "../assets/skills-01.jpg";
import SkillsImage2 from "../assets/skills-02.jpg";
import StatesImage from "../assets/stats.png";

const aboutData = [
  { id: 1, icon: FaFolder, title: "256", content: "Completed Projects" },
  { id: 2, icon: GiCoffeeCup, title: "1.236", content: "Coffee Drinks" },
  { id: 3, icon: IoIosMail, title: "1,743", content: "Mail Sent" },
  { id: 4, icon: GiTrophyCup, title: "17", content: "Awards Received" },
];

const cardData = [
  {
    id: 1,
    image: SkillsImage1,
    content:
      "Kasper team completely transformed our digital presence. Their artistic vision combined with top-tier development exceeded our expectations.",
    name: "John Doe, CEO of Alpha Tech",
  },
  {
    id: 2,
    image: SkillsImage2,
    content:
      "The attention to detail and creative execution they brought to our branding project was outstanding. Absolute masters of their craft.",
    name: "Sarah, Creative Director",
  },
];

const skillsData = [
  { id: 1, title: "Adobe Creative Suite", progress: "85%" },
  { id: 2, title: "HTML5 & CSS3 Architecture", progress: "90%" },
  { id: 3, title: "JavaScript & Modern Frameworks", progress: "75%" },
  { id: 4, title: "Python & Backend Solutions", progress: "65%" },
];
function About() {
  return (
    <>
      <div id="about" className="container mx-auto px-4 py-12">
        <NavSection
          title="About"
          content="A curated showcase of our finest work, where creativity meets strategy to deliver stunning visual masterpieces."
        />
      </div>

      <div className="container mx-auto px-4 pb-20 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Testimonials Section */}
          <div className="flex flex-col gap-8 w-full">
            <header className="text-center">
              <h2 className="text-2xl font-bold uppercase tracking-wide text-gray-800">
                Testimonials
              </h2>
              <p className="text-gray-500 text-base max-w-xl my-4 leading-relaxed mx-auto lg:mx-0">
                Hear what our amazing clients say about their journey and
                experiences working with our creative agency.
              </p>
            </header>

            <div className="space-y-6 w-full">
              {cardData.map((item) => (
                <div
                  className="bg-white border border-gray-100 rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-shadow duration-300 w-full"
                  key={item.id}
                >
                  <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
                    <img
                      src={item.image}
                      alt="personal.jpg"
                      className="w-16 h-16 rounded-full object-cover border-2 border-sky-400 shrink-0"
                    />
                    <p className="text-sm text-gray-600 italic text-center sm:text-left flex-1">
                      "{item.content}"
                    </p>
                  </div>
                  <p className="text-end text-xs font-bold mt-3 text-sky-400">
                    — {item.name}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Skills Section */}
          <div className="flex flex-col gap-8 w-full">
            <header className="text-center">
              <h2 className="text-2xl font-bold uppercase tracking-wide text-gray-800">
                Skills
              </h2>
              <p className="text-gray-500 text-base max-w-xl my-4 leading-relaxed mx-auto lg:mx-0">
                We continuously hone our expertise across cutting-edge creative
                technologies to deliver ultimate pixel perfection.
              </p>
            </header>

            <div className="flex flex-col justify-start gap-6 w-full">
              {skillsData.map((item) => (
                <div className="flex flex-col w-full" key={item.id}>
                  <h3 className="text-sm font-semibold text-gray-700 mb-1.5">
                    {item.title}
                  </h3>
                  <div className="w-full bg-gray-100 h-4 rounded-full overflow-hidden border border-gray-200/50">
                    <div
                      className="bg-sky-400 h-full rounded-full transition-all duration-1000 ease-out"
                      style={{ width: item.progress }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <section className="relative min-h-[600px] max-w-full overflow-hidden">
        <div className="absolute inset-0 bg-black/70 z-10"></div>

        <div className="absolute inset-0">
          <img
            src={StatesImage}
            alt="Kasper Art Landing"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 text-center bg-sky-500/50 p-8 w-[90%] text-white rounded-lg">
          <div className="grid md:grid-cols-4 gap-8 justify-center items-center">
            {aboutData.map((item) => {
              const IconComponent = item.icon;

              return (
                <div
                  key={item.id}
                  className="flex justify-center items-center flex-col gap-2 text-white"
                >
                  <IconComponent
                    size={30}
                    className="bg-black w-12 h-12 p-2 border-2 border-transparent rounded-full"
                  />
                  <h3 className="text-xl font-bold">{item.title}</h3>
                  <p className="text-md leading-relaxed">{item.content}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}

export default About;
