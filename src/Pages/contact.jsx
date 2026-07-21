import { useState } from "react";
import NavSection from "../Components/NavSection";

function Contact() {
  const [data, setData] = useState({ name: "", email: "", textarea: "" });
  const [submit, setSubmit] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;
    setData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    
    // التحقق من أن الحقول ليست فارغة (حماية بسيطة)
    if (!data.name || !data.email || !data.textarea) {
      alert("Please fill in all fields!");
      return;
    }

    setSubmit(true);
    console.log("تم التسجيل بنجاح:", data);
    
    // إعادة تعيين الحقول بعد الإرسال الناجح
    setData({ name: "", email: "", textarea: "" });
  }

  return (
    <div className="py-12 bg-gray-50/50">
      <div id="contact" className="container mx-auto px-4 mb-12">
        <NavSection
          title="Contact"
          content="Get in touch with us today. Whether you have a project in mind, a question, or just want to say hello, we'd love to hear from you."
        />
      </div>

      <form
        onSubmit={handleSubmit}
        className="flex flex-col justify-center items-center gap-6 px-4 max-w-2xl mx-auto w-full"
      >
        <input
          type="text"
          name="name"
          value={data.name}
          onChange={handleChange}
          className="border border-gray-200 bg-white rounded-xl py-3.5 px-6 w-full shadow-sm focus:outline-none focus:border-sky-400 transition"
          placeholder="Enter Your Name"
        />
        
        <input
          type="email"
          name="email"
          value={data.email}
          onChange={handleChange}
          className="border border-gray-200 bg-white rounded-xl py-3.5 px-6 w-full shadow-sm focus:outline-none focus:border-sky-400 transition"
          placeholder="Enter Your Email"
        />
        
        <textarea
          name="textarea"
          rows={5}
          value={data.textarea}
          onChange={handleChange}
          className="border border-gray-200 bg-white rounded-xl py-3.5 px-6 w-full shadow-sm focus:outline-none focus:border-sky-400 transition resize-none"
          placeholder="Your Message"
        ></textarea>

        <button
          type="submit"
          className="bg-sky-400 rounded-xl px-12 py-3 hover:bg-sky-500 text-white transition-all duration-200 cursor-pointer font-bold shadow-md shadow-sky-400/20"
        >
          Submit
        </button>

        {submit && (
          <p className="text-emerald-500 font-semibold mt-2 text-center animate-bounce">
            Thank you! Your message has been sent successfully. ✓
          </p>
        )}
      </form>
    </div>
  );
}

export default Contact;