import { FaFacebookF, FaTwitter, FaHome, FaLinkedinIn } from "react-icons/fa";
import { FiSend } from "react-icons/fi"; // أيقونة السهم للـ Copyright أو اللوجو

function Footer() {
  // جلب السنة الحالية تلقائياً
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-zinc-900 text-white py-14 mt-12 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(56,189,248,0.05),transparent_60%)]"></div>

      <div className="container mx-auto px-4 relative z-10 flex flex-col justify-center items-center gap-6 text-center">
          <img src="/src/assets/logo.png" alt="" />

        <p className="text-gray-400 text-sm max-w-sm tracking-wide uppercase">
          We Are Social
        </p>

        <div className="w-16 h-[2px] bg-white/20"></div>

        <ul className="flex items-center gap-6 my-2">
          <li>
            <a
              href="#"
              className="text-gray-400 hover:text-sky-400 hover:-translate-y-1 block p-2 transition-all duration-300"
              aria-label="Facebook"
            >
              <FaFacebookF size={18} />
            </a>
          </li>
          <li>
            <a
              href="#"
              className="text-gray-400 hover:text-sky-400 hover:-translate-y-1 block p-2 transition-all duration-300"
              aria-label="Twitter"
            >
              <FaTwitter size={18} />
            </a>
          </li>
          <li>
            <a
              href="#"
              className="text-gray-400 hover:text-sky-400 hover:-translate-y-1 block p-2 transition-all duration-300"
              aria-label="Website"
            >
              <FaHome size={18} />
            </a>
          </li>
          <li>
            <a
              href="#"
              className="text-gray-400 hover:text-sky-400 hover:-translate-y-1 block p-2 transition-all duration-300"
              aria-label="LinkedIn"
            >
              <FaLinkedinIn size={18} />
            </a>
          </li>
        </ul>

        {/* نص حقوق الملكية (Copyright) */}
        <p className="text-xs md:text-sm text-gray-500 font-medium tracking-wide mt-4">
          &copy; {currentYear}{" "}
          <span className="text-sky-400 font-bold">Kasper</span> All Rights
          Reserved. Designed with ❤️ by You.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
