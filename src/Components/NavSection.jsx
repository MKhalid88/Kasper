export default function NavSection({ title, content }) {
  return (
    <section className="container mx-auto flex flex-col justify-center items-center py-12">
      <h1 className="text-2xl md:text-4xl font-bold tracking-wide uppercase mb-8">
        {title}
      </h1>

      <div className="relative flex justify-center items-center w-24 mb-8">
        <div className="border-b-2 border-sky-500 w-full"></div>
        <div className="absolute bg-white border-2 border-sky-500 rounded-full w-4 h-4 z-10"></div>
      </div>

      <p className="text-gray-600 text-center max-w-xl">{content}</p>
    </section>
  );
}
