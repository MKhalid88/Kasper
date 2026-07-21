import HeroImage from "../assets/landing.jpg";

function Hero() {
  return (
    <section className="relative min-h-screen w-full overflow-hidden">
      <div className="absolute inset-0 bg-black/70 z-10"></div>

      <div className="absolute inset-0">
        <img
          src={HeroImage}
          alt="Kasper Art Landing"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 text-center bg-sky-500/50 p-6 md:p-8 w-[90%] max-w-3xl text-white rounded-lg">
        <h1 className="text-4xl md:text-5xl font-bold my-3">Hello World!</h1>
        <h2 className="text-xl md:text-2xl my-3">We Are Kasper We Make Art.</h2>
        <p className="text-sm md:text-base my-3 leading-relaxed max-w-xl mx-auto opacity-90">
          We don’t just build designs; we craft visual experiences that tell
          your story. From abstract concepts to breathtaking realities, we blend
          passion with precision to turn every digital pixel into a masterpiece
        </p>
      </div>
    </section>
  );
}

export default Hero;
