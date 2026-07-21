import NavSection from "../Components/NavSection";

const pricingData = [
  {
    id: 1,
    title: "Basic",
    price: "19",
    features: [
      "Graphic Design Assets",
      "5 Social Media Posts",
      "Basic Logo Design",
      "2 Revision Rounds",
      "Email Support Only",
    ],
  },
  {
    id: 2,
    title: "Premium",
    price: "29",
    features: [
      "Full Visual Identity",
      "15 Social Media Posts",
      "Custom UI/UX Design",
      "Unlimited Revisions",
      "24/7 Priority Support",
    ],
  },
  {
    id: 3,
    title: "Pro",
    price: "39",
    features: [
      "Everything in Premium",
      "Responsive Web Development",
      "SEO Optimization",
      "1 Month Free Maintenance",
      "Dedicated Project Manager",
    ],
  },
  {
    id: 4,
    title: "Platinum",
    price: "49",
    features: [
      "Complete Brand Ecosystem",
      "Full-Scale Digital Art Assets",
      "Custom Web & Mobile Apps",
      "Lifetime Security Updates",
      "VIP Direct Slack Access",
    ],
  },
];

function Pricing() {
  return (
    <>
      <div id="pricing" className="container mx-auto px-4 py-12">
        <NavSection
          title="Pricing"
          content="Simple, transparent, and flexible pricing plans tailored to suit your business scale and creative needs."
        />
      </div>

      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 justify-center items-stretch">
          {pricingData.map((item) => (
            <div
              key={item.id}
              className="flex flex-col justify-center items-center border-2 border-sky-300 rounded-4xl p-8 gap-6 shadow-2xl"
            >
              <h1 className="text-2xl uppercase">{item.title}</h1>
              <div className="flex items-start justify-center text-gray-900">
                <span className="text-xl font-semibold mt-1 mr-1 text-sky-500">
                  $
                </span>
                <span className="text-5xl font-black ">{item.price}</span>
                <span className="text-sm text-gray-400 self-end ml-1">/Mo</span>
              </div>
              {item.features.map((plan, index) => (
                <div
                  key={index}
                  className="space-y-2 flex flex-col items-center justify-center"
                >
                  <p className="py-1">{plan}</p>
                  {index < item.features.length - 1 && (
                    <div className="w-[60%] h-[1px] bg-sky-300 mx-auto"></div>
                  )}
                </div>
              ))}
              <button className="border-2 border-sky-400 rounded-2xl px-4 py-2 hover:bg-sky-400 hover:text-white transition-all duration-200 cursor-pointer">
                Buy Now
              </button>
            </div>
          ))}
        </div>
      </div>

      <section className="relative w-full py-16 bg-zinc-900 text-white overflow-hidden my-12">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(56,189,248,0.1),transparent_70%)]"></div>

        <div className="container mx-auto px-4 relative z-10 flex flex-col md:flex-row justify-between items-center gap-6 max-w-6xl text-center md:text-left">
          <h2 className="text-xl md:text-2xl font-medium tracking-wide max-w-2xl leading-relaxed">
            Let's turn your vision into a digital masterpiece. Are you ready to
            start your journey with us?
          </h2>

          <a
            href="#contact"
            className="border-2 border-sky-400 text-sky-400 font-bold px-8 py-3 rounded-xl hover:bg-sky-400 hover:text-white transition-all duration-300 shrink-0 shadow-lg shadow-sky-400/5 whitespace-nowrap"
          >
            Get A Quote
          </a>
        </div>
      </section>
    </>
  );
}

export default Pricing;
