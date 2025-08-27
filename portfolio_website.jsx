import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Mail, Phone, Instagram, Globe } from "lucide-react";

export default function Portfolio() {
  return (
    <div className="font-sans text-gray-900 bg-gradient-to-b from-[#faf7f5] to-[#f0ece9]">
      {/* Navbar */}
      <nav className="flex justify-between items-center px-8 py-4 shadow-md sticky top-0 bg-white/80 backdrop-blur-md z-50">
        <h1 className="text-2xl font-bold text-[#a47e3b]">Pravar Design</h1>
        <div className="space-x-6 hidden md:flex">
          <a href="#about" className="hover:text-[#a47e3b] transition">About</a>
          <a href="#services" className="hover:text-[#a47e3b] transition">Services</a>
          <a href="#portfolio" className="hover:text-[#a47e3b] transition">Portfolio</a>
          <a href="#contact" className="hover:text-[#a47e3b] transition">Contact</a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center text-center min-h-screen px-6">
        <motion.h2 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="text-4xl md:text-6xl font-extrabold text-[#1f1f1f] tracking-tight">
          Premium Graphic Design Solutions
        </motion.h2>
        <p className="mt-4 text-lg md:text-xl max-w-2xl text-gray-700">
          Elevating brands with timeless design, strategic creativity, and impactful visuals.
        </p>
        <div className="mt-6 space-x-4">
          <Button className="bg-[#a47e3b] text-white px-6 py-3 rounded-2xl shadow-lg hover:bg-[#8a6a32] transition">Hire Me</Button>
          <Button variant="outline" className="border-[#a47e3b] text-[#a47e3b] px-6 py-3 rounded-2xl hover:bg-[#a47e3b] hover:text-white transition">View Portfolio</Button>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-8 max-w-5xl mx-auto text-center">
        <h3 className="text-3xl font-bold mb-6 text-[#1f1f1f]">About Me</h3>
        <p className="text-gray-700 leading-relaxed text-lg">
          Hi, I’m Pravar — a freelance graphic designer specializing in branding, marketing design, and packaging. With a passion for creating unique, premium visuals, I help businesses shine with a luxurious touch.
        </p>
      </section>

      {/* Services */}
      <section id="services" className="py-20 px-8 bg-white">
        <h3 className="text-3xl font-bold text-center mb-12 text-[#1f1f1f]">Services</h3>
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {[
            { title: "Branding & Identity", desc: "Luxury logos, business cards, and complete brand systems." },
            { title: "Marketing Design", desc: "Elegant social media graphics, ad campaigns, and print creatives." },
            { title: "Print Design", desc: "Brochures, posters, menus, and catalogs designed with finesse." },
            { title: "Packaging Design", desc: "Premium packaging for boxes, bags, and product wrappers." },
            { title: "Motion Graphics", desc: "High-quality animated logos and motion visuals." },
            { title: "Custom Projects", desc: "Tailored luxury design solutions for your brand." }
          ].map((service, index) => (
            <Card key={index} className="rounded-2xl shadow-lg hover:shadow-2xl transition border border-gray-200">
              <CardContent className="p-6">
                <h4 className="text-xl font-semibold mb-2 text-[#a47e3b]">{service.title}</h4>
                <p className="text-gray-700">{service.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Portfolio */}
      <section id="portfolio" className="py-20 px-8">
        <h3 className="text-3xl font-bold text-center mb-12 text-[#1f1f1f]">Portfolio</h3>
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {[1, 2, 3, 4, 5, 6].map((item) => (
            <motion.div key={item} whileHover={{ scale: 1.05 }} className="rounded-2xl overflow-hidden shadow-lg border border-gray-200">
              <img src={`https://picsum.photos/500/300?random=${item}`} alt="Project" className="w-full h-64 object-cover" />
            </motion.div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-20 px-8 bg-[#faf7f5]">
        <h3 className="text-3xl font-bold text-center mb-12 text-[#1f1f1f]">Contact Me</h3>
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-gray-700 mb-8 text-lg">Let’s create something extraordinary. Reach out today.</p>
          <div className="flex flex-col md:flex-row justify-center gap-6">
            <a href="mailto:yourmail@example.com" className="flex items-center gap-2 text-[#a47e3b] hover:underline"><Mail /> yourmail@example.com</a>
            <a href="tel:+910000000000" className="flex items-center gap-2 text-[#a47e3b] hover:underline"><Phone /> +91 00000 00000</a>
            <a href="https://instagram.com/yourprofile" className="flex items-center gap-2 text-[#a47e3b] hover:underline"><Instagram /> Instagram</a>
            <a href="https://yourportfolio.com" className="flex items-center gap-2 text-[#a47e3b] hover:underline"><Globe /> Website</a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-6 text-center text-gray-600 border-t bg-white/80">
        © {new Date().getFullYear()} Pravar Design. Crafted with passion.
      </footer>
    </div>
  );
}
