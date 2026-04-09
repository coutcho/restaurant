"use client";

import {
  MapPin,
  Phone,
  Clock,
  Star,
  ChefHat,
  Award,
  Menu,
  X,
} from "lucide-react";
import { useState } from "react";

export default function HomePage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#FAFAF5]">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-[#8B1A1A] text-white z-50 shadow-lg">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <ChefHat size={28} />
            <h1 className="text-2xl font-bold font-playfair-display">
              Tasquinha Dom Ferreira
            </h1>
          </div>
          <div className="hidden md:flex space-x-8 text-sm font-medium">
            <a href="#home" className="hover:text-[#D4A574] transition-colors">
              Home
            </a>
            <a href="#about" className="hover:text-[#D4A574] transition-colors">
              About
            </a>
            <a href="#menu" className="hover:text-[#D4A574] transition-colors">
              Menu
            </a>
            <a
              href="#gallery"
              className="hover:text-[#D4A574] transition-colors"
            >
              Gallery
            </a>
            <a
              href="#contact"
              className="hover:text-[#D4A574] transition-colors"
            >
              Contact
            </a>
          </div>
          <div className="flex items-center space-x-4">
            <a
              href="tel:+351253123456"
              className="hidden sm:block bg-[#D4A574] text-[#1A1A1A] px-6 py-2 rounded-md font-semibold hover:bg-[#C49564] transition-all"
            >
              Reserve
            </a>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#8B1A1A] border-t border-[#A52A2A]">
            <div className="px-6 py-4 space-y-4">
              <a
                href="#home"
                className="block hover:text-[#D4A574] transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                Home
              </a>
              <a
                href="#about"
                className="block hover:text-[#D4A574] transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                About
              </a>
              <a
                href="#menu"
                className="block hover:text-[#D4A574] transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                Menu
              </a>
              <a
                href="#gallery"
                className="block hover:text-[#D4A574] transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                Gallery
              </a>
              <a
                href="#contact"
                className="block hover:text-[#D4A574] transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                Contact
              </a>
              <a
                href="tel:+351253123456"
                className="block bg-[#D4A574] text-[#1A1A1A] px-6 py-3 rounded-md font-semibold text-center hover:bg-[#C49564] transition-all"
              >
                Make Reservation
              </a>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section
        id="home"
        className="relative h-screen flex items-center justify-center text-white pt-20"
      >
        <img
          src="https://raw.createusercontent.com/7db23b0b-daf9-4226-b381-8fd71dacf2e8/"
          alt="Tasquinha Dom Ferreira Restaurant"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#2A1A1A] to-[#8B1A1A] opacity-75"></div>
        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          <div className="mb-6 flex items-center justify-center space-x-2">
            <Star fill="#D4A574" color="#D4A574" size={20} />
            <Star fill="#D4A574" color="#D4A574" size={20} />
            <Star fill="#D4A574" color="#D4A574" size={20} />
            <Star fill="#D4A574" color="#D4A574" size={20} />
            <span className="text-[#D4A574] font-semibold ml-2">
              4.6 (1,226 reviews)
            </span>
          </div>
          <h2 className="text-6xl md:text-7xl font-bold font-serif mb-6 leading-tight">
            A Taste of
            <br />
            Authentic Braga
          </h2>
          <p className="text-xl md:text-2xl mb-8 text-gray-200 font-light max-w-2xl mx-auto">
            Where tradition meets warmth in every dish. Experience genuine
            Portuguese home-cooked cuisine in our cozy, historic tavern.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#menu"
              className="bg-[#8B1A1A] px-8 py-4 rounded-lg font-semibold text-lg hover:bg-[#A52A2A] transition-all shadow-lg"
            >
              View Menu
            </a>
            <a
              href="#contact"
              className="bg-white text-[#8B1A1A] px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-all shadow-lg"
            >
              Make Reservation
            </a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-block bg-[#8B1A1A] text-white px-4 py-1 rounded-full text-sm font-semibold mb-6">
                EST. TRADITIONAL BRAGA
              </div>
              <h3 className="text-5xl font-bold font-serif text-[#1A1A1A] mb-6">
                Our Story
              </h3>
              <p className="text-lg text-[#4A4A4A] mb-6 leading-relaxed">
                Step into Tasquinha Dom Ferreira and discover the heart of
                Portuguese culinary tradition. Our cozy, historic tavern offers
                a genuine home-cooked experience, where every dish tells a story
                and every guest feels like family.
              </p>
              <p className="text-lg text-[#4A4A4A] mb-8 leading-relaxed">
                Located in the charming streets of Braga, we've been serving
                authentic Portuguese cuisine with passion and pride. Our
                intimate setting, with its rustic stone walls and warm
                atmosphere, transports you to a simpler time where food was made
                with love and shared with joy.
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div className="border-l-4 border-[#8B1A1A] pl-4">
                  <div className="text-3xl font-bold text-[#8B1A1A] mb-1">
                    4.6★
                  </div>
                  <div className="text-sm text-[#6A6A6A]">Google Rating</div>
                </div>
                <div className="border-l-4 border-[#8B1A1A] pl-4">
                  <div className="text-3xl font-bold text-[#8B1A1A] mb-1">
                    1,226
                  </div>
                  <div className="text-sm text-[#6A6A6A]">Happy Customers</div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-[4/5] bg-[#E5E5E0] rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="https://raw.createusercontent.com/f07e4dd2-3e2b-4949-8c5b-03fc5fd9aed3/"
                  alt="Cozy restaurant interior"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-[#8B1A1A] text-white p-6 rounded-xl shadow-xl">
                <div className="text-sm font-semibold mb-1">SPECIALTY</div>
                <div className="text-xl font-bold">Traditional Portuguese</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Menu Section - Chalkboard Style */}
      <section id="menu" className="py-24 bg-[#2A2A2A] text-white relative">
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        ></div>
        <div className="max-w-6xl mx-auto px-6 relative z-10">
          <div className="text-center mb-16">
            <h3 className="text-5xl font-bold font-playfair-display mb-4">
              Our Menu
            </h3>
            <p className="text-xl text-gray-300">
              Fresh, seasonal, and authentically Portuguese
            </p>
          </div>

          {/* Signature Dishes */}
          <div className="mb-16">
            <div className="border-b-2 border-[#D4A574] pb-2 mb-8">
              <h4 className="text-3xl font-bold font-serif text-[#D4A574]">
                Pratos Principais
              </h4>
              <p className="text-sm text-gray-400 mt-1">Main Courses</p>
            </div>
            <div className="grid md:grid-cols-2 gap-8">
              <MenuItem
                name="Arroz de Pato"
                description="Traditional duck rice, slow-cooked to perfection with chorizo and aromatic herbs. A timeless Portuguese classic."
                price="€16"
                badge="SIGNATURE"
              />
              <MenuItem
                name="Vitela Estufada"
                description="Tender braised veal in rich wine sauce, served with seasonal vegetables and roasted potatoes."
                price="€18"
                badge="CHEF'S CHOICE"
              />
              <MenuItem
                name="Bacalhau à Braga"
                description="Premium codfish prepared in the traditional Braga style, with olive oil, garlic, and fresh herbs."
                price="€17"
                badge="LOCAL FAVORITE"
              />
              <MenuItem
                name="Cozido à Portuguesa"
                description="Hearty Portuguese stew with meats, sausages, and vegetables. A celebration of traditional flavors."
                price="€15"
              />
            </div>
          </div>

          {/* Desserts */}
          <div className="mb-16">
            <div className="border-b-2 border-[#D4A574] pb-2 mb-8">
              <h4 className="text-3xl font-bold font-serif text-[#D4A574]">
                Sobremesas
              </h4>
              <p className="text-sm text-gray-400 mt-1">Desserts</p>
            </div>
            <div className="grid md:grid-cols-2 gap-8">
              <MenuItem
                name="Pudim Flan"
                description="Silky smooth caramel custard, the perfect ending to your meal."
                price="€5"
                badge="HOMEMADE"
              />
              <MenuItem
                name="Leite Creme"
                description="Portuguese crème brûlée with a caramelized sugar crust."
                price="€5"
              />
            </div>
          </div>

          {/* Beverages */}
          <div>
            <div className="border-b-2 border-[#D4A574] pb-2 mb-8">
              <h4 className="text-3xl font-bold font-serif text-[#D4A574]">
                Bebidas
              </h4>
              <p className="text-sm text-gray-400 mt-1">Beverages</p>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-xl font-semibold mb-2">Vinho da Casa</div>
                <div className="text-[#D4A574]">€12 / bottle</div>
              </div>
              <div className="text-center">
                <div className="text-xl font-semibold mb-2">Cerveja</div>
                <div className="text-[#D4A574]">€3 / glass</div>
              </div>
              <div className="text-center">
                <div className="text-xl font-semibold mb-2">Café</div>
                <div className="text-[#D4A574]">€1.50</div>
              </div>
            </div>
          </div>

          <div className="text-center mt-12 text-gray-400 text-sm">
            * Menu items may vary based on seasonal availability
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h3 className="text-5xl font-bold font-serif text-[#1A1A1A] mb-4">
              Gallery
            </h3>
            <p className="text-xl text-[#4A4A4A]">
              A glimpse into our culinary journey
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {[1, 2, 3, 4, 5, 6].map((item) => (
              <div
                key={item}
                className="aspect-square bg-[#E5E5E0] rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-shadow"
              >
                <div className="w-full h-full flex items-center justify-center text-[#8B1A1A]">
                  <ChefHat size={60} strokeWidth={1.5} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-[#FAFAF5]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h3 className="text-5xl font-bold font-serif text-[#1A1A1A] mb-4">
              What Our Guests Say
            </h3>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <Testimonial
              text="Authentic Portuguese food at its finest! The duck rice is absolutely incredible. The atmosphere makes you feel like you're dining in a medieval tavern."
              author="Maria S."
              rating={5}
            />
            <Testimonial
              text="Impeccable service and delicious food. The portions are generous and everything tastes homemade. A true gem in Braga!"
              author="João P."
              rating={5}
            />
            <Testimonial
              text="Cozy, intimate setting with the most welcoming staff. The codfish was perfectly prepared. Highly recommend for an authentic experience!"
              author="Ana R."
              rating={5}
            />
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-[#8B1A1A] text-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16">
            <div>
              <h3 className="text-5xl font-bold font-serif mb-8">Visit Us</h3>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <MapPin className="mt-1 flex-shrink-0" size={24} />
                  <div>
                    <div className="font-semibold text-lg mb-1">Address</div>
                    <div className="text-gray-200">
                      R. de São Vicente 35
                      <br />
                      4710-312 Braga, Portugal
                    </div>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <Phone className="mt-1 flex-shrink-0" size={24} />
                  <div>
                    <div className="font-semibold text-lg mb-1">Phone</div>
                    <a
                      href="tel:+351253123456"
                      className="text-gray-200 hover:text-[#D4A574]"
                    >
                      +351 253 123 456
                    </a>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <Clock className="mt-1 flex-shrink-0" size={24} />
                  <div>
                    <div className="font-semibold text-lg mb-1">Hours</div>
                    <div className="text-gray-200">
                      Tuesday - Saturday: 12:00 - 15:00, 19:00 - 22:00
                      <br />
                      Sunday: 12:00 - 15:00
                      <br />
                      Monday: Closed
                    </div>
                  </div>
                </div>
              </div>
              <div className="mt-8">
                <a
                  href="tel:+351253123456"
                  className="inline-block bg-[#D4A574] text-[#1A1A1A] px-8 py-4 rounded-lg font-semibold text-lg hover:bg-[#C49564] transition-all shadow-lg"
                >
                  Make a Reservation
                </a>
              </div>
            </div>
            <div className="bg-[#E5E5E0] rounded-2xl overflow-hidden shadow-2xl h-[500px]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2992.5!2d-8.4261!3d41.5518!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDHCsDMzJzA2LjUiTiA4wrAyNSczNC4wIlc!5e0!3m2!1sen!2spt!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                title="Tasquinha Dom Ferreira Location"
              ></iframe>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#1A1A1A] text-white py-12">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <ChefHat size={24} />
            <h4 className="text-2xl font-bold font-serif">
              Tasquinha Dom Ferreira
            </h4>
          </div>
          <p className="text-gray-400 mb-6">
            Authentic Portuguese Cuisine in the Heart of Braga
          </p>
          <div className="text-sm text-gray-500">
            © 2024 Tasquinha Dom Ferreira. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}

function MenuItem({ name, description, price, badge }) {
  return (
    <div className="border-b border-gray-700 pb-6">
      <div className="flex justify-between items-start mb-2">
        <div className="flex-1">
          <div className="flex items-center space-x-3 mb-2">
            <h5 className="text-2xl font-bold">{name}</h5>
            {badge && (
              <span className="bg-[#D4A574] text-[#1A1A1A] px-2 py-1 rounded text-xs font-semibold">
                {badge}
              </span>
            )}
          </div>
          <p className="text-gray-400 leading-relaxed">{description}</p>
        </div>
        <div className="text-2xl font-bold text-[#D4A574] ml-4">{price}</div>
      </div>
    </div>
  );
}

function Testimonial({ text, author, rating }) {
  return (
    <div className="bg-white p-8 rounded-xl shadow-lg">
      <div className="flex mb-4">
        {[...Array(rating)].map((_, i) => (
          <Star key={i} fill="#D4A574" color="#D4A574" size={20} />
        ))}
      </div>
      <p className="text-[#4A4A4A] mb-6 leading-relaxed italic">"{text}"</p>
      <div className="font-semibold text-[#1A1A1A]">— {author}</div>
    </div>
  );
}
