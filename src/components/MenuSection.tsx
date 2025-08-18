import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import sproutClassic from "@/assets/sprout-classic.jpg";
import sproutsFruits from "@/assets/sprouts-fruits.jpg";
import sproutsDryfruits from "@/assets/sprouts-dryfruits.jpg";
import sproutsEgg from "@/assets/sprouts-egg.jpg";

const MenuSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const menuItems = [
    {
      id: "classic",
      title: "Classic Sprouts",
      description: "Fresh sprouted beans with our signature seasoning",
      price: "₹50",
      image: sproutClassic,
      features: ["High Protein", "Low Calorie", "Rich in Fiber"]
    },
    {
      id: "fruits",
      title: "Sprouts with Fruits",
      description: "A delightful mix of sprouts with seasonal fresh fruits",
      price: "₹70",
      image: sproutsFruits,
      features: ["Vitamin Rich", "Natural Sweetness", "Antioxidants"]
    },
    {
      id: "dryfruits",
      title: "Sprouts with Dry Fruits",
      description: "Premium sprouts enhanced with assorted nuts and dry fruits",
      price: "₹70",
      image: sproutsDryfruits,
      features: ["Premium Quality", "Energy Boost", "Healthy Fats"]
    },
    {
      id: "egg",
      title: "Sprouts with Egg",
      description: "Protein-packed combination with perfectly cooked egg",
      price: "₹65",
      image: sproutsEgg,
      features: ["Complete Protein", "Muscle Building", "Filling"]
    }
  ];

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % menuItems.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + menuItems.length) % menuItems.length);
  };

  const getVisibleItems = () => {
    const visible = [];
    for (let i = 0; i < 3; i++) {
      const index = (currentIndex + i) % menuItems.length;
      visible.push(menuItems[index]);
    }
    return visible;
  };

  return (
    <section
      id="menu"
      className="py-20 pattern-dots relative"
    >
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center space-y-6 mb-16 animate-slide-up">
          <h2 className="text-5xl font-playfair font-bold text-foreground">
            Our Premium Menu
          </h2>
          <p className="text-xl text-muted-foreground font-inter max-w-2xl mx-auto">
            Discover our carefully curated selection of nutritious and delicious sprout-based dishes
          </p>
        </div>

        {/* Menu Carousel */}
        <div className="relative">
          {/* Navigation Buttons */}
          <button
            onClick={prevSlide}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-6 z-10 glass-card p-3 hover:shadow-glow transition-all duration-300"
          >
            <ChevronLeft size={24} className="text-primary" />
          </button>
          
          <button
            onClick={nextSlide}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-6 z-10 glass-card p-3 hover:shadow-glow transition-all duration-300"
          >
            <ChevronRight size={24} className="text-primary" />
          </button>

          {/* Menu Items Grid */}
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {getVisibleItems().map((item, index) => (
              <div
                key={`${item.id}-${currentIndex}-${index}`}
                className="premium-card group cursor-pointer"
                style={{
                  animationDelay: `${index * 0.1}s`
                }}
              >
                <div className="relative overflow-hidden rounded-t-lg">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  
                  {/* Price Badge */}
                  <div className="absolute top-4 right-4 glass-card px-4 py-2">
                    <span className="text-lg font-bold text-primary">{item.price}</span>
                  </div>
                </div>

                <div className="p-6 space-y-4">
                  <div>
                    <h3 className="text-2xl font-playfair font-semibold text-foreground mb-2">
                      {item.title}
                    </h3>
                    <p className="text-muted-foreground font-inter">
                      {item.description}
                    </p>
                  </div>

                  {/* Features */}
                  <div className="flex flex-wrap gap-2">
                    {item.features.map((feature) => (
                      <span
                        key={feature}
                        className="px-3 py-1 bg-primary-soft/20 text-primary text-sm font-inter rounded-full"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>

                  {/* Order Button */}
                  <a
                    href={`https://wa.me/917022076781?text=I'd like to order ${item.title}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-accent w-full text-center block opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  >
                    Order Now
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center space-x-3 mt-12">
            {menuItems.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentIndex
                    ? "bg-primary shadow-glow"
                    : "bg-muted hover:bg-primary/50"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default MenuSection;