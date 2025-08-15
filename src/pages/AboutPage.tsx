import React from 'react';
import { Heart, Award, Users, Globe } from 'lucide-react';

const AboutPage: React.FC = () => {
  return (
    <div className="min-h-screen pt-24 bg-cream-50">
      <div className="container mx-auto px-6">
        {/* Hero Section */}
        <section className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold text-neutral-800 mb-6">About LUXE</h1>
          <p className="text-xl text-neutral-600 max-w-3xl mx-auto leading-relaxed">
            Where luxury meets accessibility. We believe that exceptional fashion should be available to everyone who appreciates quality, craftsmanship, and timeless design.
          </p>
        </section>

        {/* Story Section */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          <div>
            <h2 className="text-3xl font-bold text-neutral-800 mb-6">Our Story</h2>
            <div className="space-y-4 text-neutral-600">
              <p>
                Founded in 2020 by a team of fashion enthusiasts and industry veterans, LUXE was born from a simple yet powerful vision: to democratize luxury fashion without compromising on quality or ethical practices.
              </p>
              <p>
                We noticed a gap in the market where consumers had to choose between affordable fast fashion and expensive luxury brands. Our mission became clear - create a bridge that offers premium quality at accessible prices.
              </p>
              <p>
                Today, LUXE serves thousands of customers worldwide, each piece in our collection carefully curated and crafted to meet the highest standards of quality, comfort, and style.
              </p>
            </div>
          </div>
          <div className="relative">
            <img
              src="https://images.pexels.com/photos/1043474/pexels-photo-1043474.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="Fashion atelier"
              className="w-full h-96 object-cover rounded-2xl shadow-lg"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent rounded-2xl" />
          </div>
        </section>

        {/* Values Section */}
        <section className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-neutral-800 mb-4">Our Values</h2>
            <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
              Every decision we make is guided by these core principles that define who we are
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white rounded-2xl p-8 text-center shadow-sm hover:shadow-lg transition-shadow duration-300">
              <div className="w-16 h-16 bg-maroon-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Heart size={32} className="text-maroon-600" />
              </div>
              <h3 className="text-xl font-bold text-neutral-800 mb-4">Passion</h3>
              <p className="text-neutral-600">
                Fashion is our love language. Every piece is selected with genuine enthusiasm and deep appreciation for design.
              </p>
            </div>
            
            <div className="bg-white rounded-2xl p-8 text-center shadow-sm hover:shadow-lg transition-shadow duration-300">
              <div className="w-16 h-16 bg-maroon-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Award size={32} className="text-maroon-600" />
              </div>
              <h3 className="text-xl font-bold text-neutral-800 mb-4">Quality</h3>
              <p className="text-neutral-600">
                We never compromise on materials or craftsmanship. Each item undergoes rigorous quality control.
              </p>
            </div>
            
            <div className="bg-white rounded-2xl p-8 text-center shadow-sm hover:shadow-lg transition-shadow duration-300">
              <div className="w-16 h-16 bg-maroon-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Users size={32} className="text-maroon-600" />
              </div>
              <h3 className="text-xl font-bold text-neutral-800 mb-4">Community</h3>
              <p className="text-neutral-600">
                Our customers are family. We build lasting relationships based on trust, respect, and shared values.
              </p>
            </div>
            
            <div className="bg-white rounded-2xl p-8 text-center shadow-sm hover:shadow-lg transition-shadow duration-300">
              <div className="w-16 h-16 bg-maroon-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Globe size={32} className="text-maroon-600" />
              </div>
              <h3 className="text-xl font-bold text-neutral-800 mb-4">Sustainability</h3>
              <p className="text-neutral-600">
                We're committed to ethical practices and environmental responsibility in every aspect of our business.
              </p>
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-neutral-800 mb-4">Meet Our Team</h2>
            <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
              The passionate individuals who make LUXE possible
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: "Sarah Chen",
                role: "Creative Director",
                image: "https://images.pexels.com/photos/1043473/pexels-photo-1043473.jpeg?auto=compress&cs=tinysrgb&w=400"
              },
              {
                name: "Marcus Rodriguez",
                role: "Head of Design",
                image: "https://images.pexels.com/photos/1043474/pexels-photo-1043474.jpeg?auto=compress&cs=tinysrgb&w=400"
              },
              {
                name: "Emma Thompson",
                role: "Sustainability Officer",
                image: "https://images.pexels.com/photos/1036622/pexels-photo-1036622.jpeg?auto=compress&cs=tinysrgb&w=400"
              }
            ].map((member, index) => (
              <div key={index} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-300">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-64 object-cover"
                />
                <div className="p-6">
                  <h3 className="text-xl font-bold text-neutral-800 mb-2">{member.name}</h3>
                  <p className="text-maroon-600 font-medium">{member.role}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-white rounded-2xl p-12 text-center shadow-sm">
          <h2 className="text-3xl font-bold text-neutral-800 mb-4">Join the LUXE Family</h2>
          <p className="text-lg text-neutral-600 mb-8 max-w-2xl mx-auto">
            Be part of our journey as we continue to redefine luxury fashion for the modern world
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-maroon-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-maroon-700 transition-all duration-200 transform hover:scale-105">
              Shop Collection
            </button>
            <button className="border border-maroon-600 text-maroon-600 px-8 py-3 rounded-full font-semibold hover:bg-maroon-50 transition-all duration-200">
              Contact Us
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};

export default AboutPage;