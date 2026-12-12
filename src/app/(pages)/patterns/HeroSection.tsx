"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Check, Ruler, Shield, Palette } from "lucide-react";

const patterns = [
  {
    id: 1,
    src: "/images/Behaton.jpg",
    alt: "Classic interlocking paving pattern on a driveway",
    name: "Classic Interlock",
    description: "Timeless rectangular blocks for traditional elegance",
    features: ["Durable interlock design", "Perfect for driveways", "Easy maintenance"],
    bestFor: "Driveways & Patios",
    difficulty: "Standard",
    thickness: "60mm"
  },
  {
    id: 2,
    src: "/images/Hexagon Honeycomb.jpeg",
    alt: "Hexagonal paving blocks in a residential compound",
    name: "Hexagonal Honeycomb",
    description: "Modern geometric design for contemporary landscapes",
    features: ["Water-permeable joints", "Visual depth", "Slip-resistant"],
    bestFor: "Pool Decks & Gardens",
    difficulty: "Medium",
    thickness: "Ask about thickness"
  },
  {
    id: 3,
    src: "/images/Colorado shape.jpg",
    alt: "Cobblestone style paving for walkways",
    name: "Colorado Cobblestone",
    description: "Rustic charm with irregular stone appearance",
    features: ["Old-world aesthetic", "Heavy-duty construction", "Weather-resistant"],
    bestFor: "Pathways & Courtyards",
    difficulty: "Advanced",
    thickness: "Ask about thickness"
  },
  {
    id: 4,
    src: "/images/3D zig-zag.jpeg",
    alt: "Mixed color paving blocks for premium outdoor spaces",
    name: "3D Zig-Zag",
    description: "Dynamic pattern creating optical depth and movement",
    features: ["Modern 3D effect", "High visual impact", "Premium finish"],
    bestFor: "Commercial Spaces",
    difficulty: "Expert",
    thickness: "Ask about thickness"
  },
];

// Define difficulty levels mapping
const difficultyLevels: { [key: string]: number } = {
  "Standard": 2,
  "Medium": 3,
  "Advanced": 4,
  "Expert": 5
};

export default function PatternsGallery() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(
      () => setCurrentIndex((prev) => (prev + 1) % patterns.length),
      5000
    );
    return () => clearInterval(interval);
  }, []);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % patterns.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + patterns.length) % patterns.length);
  };

  const selectPattern = (index: number) => {
    setCurrentIndex(index);
  };

  const currentPattern = patterns[currentIndex];

  return (
    <section
      id="patterns-gallery"
      className="relative w-full min-h-screen flex items-center bg-gradient-to-br from-[#f3ece1] to-[#ffffff] text-charcoal overflow-hidden py-12 lg:py-0"
    >
      {/* Abstract pattern background */}
      <div className="absolute inset-0 pointer-events-none opacity-5">
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            className="absolute border border-charcoal"
            style={{
              top: `${(i * 37) % 100}%`,
              left: `${(i * 61) % 100}%`,
              width: `${60 + ((i * 43) % 120)}px`,
              height: "2px",
              transform: `rotate(${(i * 71) % 360}deg)`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="text-center mb-12 lg:mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#fbefe9] border border-[#f6dccf] mb-6">
            <div className="w-2 h-2 rounded-full bg-rust" />
            <span className="text-sm font-semibold text-[#8f3a21] uppercase tracking-wider">
              Featured patterns
            </span>
          </div>
          
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            <span className="block text-charcoal">Masterful Paving</span>
            <span className="block text-rust mt-2">Patterns & Designs</span>
          </h1>
          
          <p className="text-lg text-[#4f5356] max-w-3xl mx-auto leading-relaxed">
            Compare interlocking and decorative paving patterns for driveways,
            parking areas, compounds and walkways, then ask which thickness and
            layout suit your site.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12 items-center">
          {/* Pattern Details Panel - Left */}
          <div className="lg:col-span-1 order-2 lg:order-1">
            <div className="sticky top-8 bg-white/80 backdrop-blur-sm rounded-2xl border border-sand p-6 lg:p-8 shadow-lg">
              <div className="mb-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-rust to-rust flex items-center justify-center">
                    <Palette className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h2 className="font-display text-2xl font-bold text-charcoal">
                      {currentPattern.name}
                    </h2>
                    <p className="text-sm text-slate">
                      Featured {currentPattern.id} of {patterns.length} · full catalogue below
                    </p>
                  </div>
                </div>
                
                <p className="text-[#3d4246] text-lg leading-relaxed mb-6">
                  {currentPattern.description}
                </p>
              </div>

              {/* Pattern Specifications */}
              <div className="space-y-6">
                <div>
                  <h3 className="font-display font-semibold text-charcoal mb-3 flex items-center gap-2">
                    <Check className="w-4 h-4 text-rust" />
                    Key Features
                  </h3>
                  <ul className="space-y-2">
                    {currentPattern.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <div className="w-2 h-2 rounded-full bg-rust mt-2 flex-shrink-0" />
                        <span className="text-[#3d4246]">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-[#fbefe9] rounded-xl p-4 border border-[#f6dccf]">
                    <div className="flex items-center gap-2 mb-2">
                      <Ruler className="w-4 h-4 text-rust" />
                      <span className="text-sm font-medium text-[#3d4246]">Thickness</span>
                    </div>
                    <p className="text-2xl font-bold text-charcoal">{currentPattern.thickness}</p>
                  </div>
                  
                  <div className="bg-[#fbefe9] rounded-xl p-4 border border-[#f6dccf]">
                    <div className="flex items-center gap-2 mb-2">
                      <Shield className="w-4 h-4 text-rust" />
                      <span className="text-sm font-medium text-[#3d4246]">Best For</span>
                    </div>
                    <p className="text-lg font-semibold text-charcoal">{currentPattern.bestFor}</p>
                  </div>
                </div>

                {/* Pattern Selection */}
                <div>
                  <h3 className="font-display font-semibold text-charcoal mb-4">Select Pattern</h3>
                  <div className="flex flex-wrap gap-3">
                    {patterns.map((pattern, idx) => (
                      <button
                        key={pattern.id}
                        onClick={() => selectPattern(idx)}
                        className={`px-4 py-2 rounded-lg border transition-all ${
                          currentIndex === idx
                            ? "bg-rust text-white border-rust"
                            : "bg-white text-[#3d4246] border-[#d3c8b6] hover:border-rust hover:bg-[#fbefe9]"
                        }`}
                      >
                        {pattern.name.split(" ")[0]}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Main Pattern Display - Center */}
          <div className="lg:col-span-2 order-1 lg:order-2">
            <div className="relative overflow-hidden rounded-3xl shadow-2xl bg-white border border-sand">
              {/* Navigation Buttons */}
              <button
                onClick={prevSlide}
                className="absolute left-6 top-1/2 -translate-y-1/2 z-20 w-14 h-14 rounded-full bg-white/90 backdrop-blur-sm border border-[#d3c8b6] flex items-center justify-center hover:bg-rust hover:text-white hover:border-rust transition-all duration-300 shadow-xl"
                aria-label="Previous pattern"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              
              <button
                onClick={nextSlide}
                className="absolute right-6 top-1/2 -translate-y-1/2 z-20 w-14 h-14 rounded-full bg-white/90 backdrop-blur-sm border border-[#d3c8b6] flex items-center justify-center hover:bg-rust hover:text-white hover:border-rust transition-all duration-300 shadow-xl"
                aria-label="Next pattern"
              >
                <ChevronRight className="w-6 h-6" />
              </button>

              {/* Pattern Image */}
              <div className="relative h-[500px] md:h-[600px] lg:h-[700px] overflow-hidden">
                <Image
                  src={currentPattern.src}
                  alt={currentPattern.alt}
                  fill
                  className="object-cover transition-transform duration-700"
                  priority
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 75vw"
                />
                
                {/* Pattern Overlay Info */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-charcoal/90 via-charcoal/40 to-transparent p-8">
                  <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                    <div>
                      <div className="inline-flex items-center gap-2 bg-rust/20 backdrop-blur-sm rounded-full px-4 py-2 mb-3">
                        <div className="w-2 h-2 rounded-full bg-rust" />
                        <span className="text-sm font-medium text-[#f6dccf]">
                          Premium Pattern
                        </span>
                      </div>
                      <h3 className="font-display text-3xl md:text-4xl font-bold text-white mb-2">
                        {currentPattern.name}
                      </h3>
                      <p className="text-sand text-lg">
                        {currentPattern.description}
                      </p>
                    </div>
                    
                    <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                      <p className="text-sm text-[#d3c8b6] mb-1">Installation Level</p>
                      <div className="flex items-center gap-2">
                        <div className="flex">
                          {[...Array(5)].map((_, i) => {
                            const difficultyValue = difficultyLevels[currentPattern.difficulty] || 0;
                            return (
                              <div
                                key={i}
                                className={`w-3 h-3 mx-0.5 rounded-full ${
                                  i < difficultyValue
                                    ? "bg-rust"
                                    : "bg-[#4f5356]"
                                }`}
                              />
                            );
                          })}
                        </div>
                        <span className="font-semibold text-white">{currentPattern.difficulty}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Pattern Progress */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                {patterns.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => selectPattern(idx)}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      currentIndex === idx
                        ? "w-8 bg-rust"
                        : "w-4 bg-grey/50 hover:bg-grey"
                    }`}
                    aria-label={`View ${patterns[idx].name} pattern`}
                  />
                ))}
              </div>
            </div>

            {/* Pattern Benefits */}
            <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                {
                  title: "Thickness by application",
                  desc: "Ask whether 60mm or 80mm suits your traffic",
                  color: "from-rust/10 to-rust/10"
                },
                {
                  title: "Customizable Colors",
                  desc: "Mix & match combinations",
                  color: "from-charcoal/10 to-[#2c3134]/10"
                },
                {
                  title: "Expert Installation",
                  desc: "Professional pattern laying",
                  color: "from-rust/10 to-rust/10"
                }
              ].map((benefit, idx) => (
                <div
                  key={idx}
                  className={`bg-gradient-to-br ${benefit.color} rounded-2xl p-5 border border-sand backdrop-blur-sm`}
                >
                  <h4 className="font-bold text-charcoal text-lg mb-2">{benefit.title}</h4>
                  <p className="text-[#4f5356] text-sm">{benefit.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-12 lg:mt-16 text-center">
          <div className="inline-flex flex-col sm:flex-row items-center gap-4 bg-gradient-to-r from-[#fbefe9] to-white p-6 rounded-2xl border border-[#f6dccf]">
            <div className="text-left">
              <h3 className="font-display text-xl font-bold text-charcoal mb-2">
                Ready to Transform Your Space?
              </h3>
              <p className="text-[#4f5356] max-w-2xl">
                Each pattern is available in multiple colors and can be customized 
                to match your architectural style. 
              </p>
            </div>
           
          </div>
        </div>
      </div>
    </section>
  );
}
 
