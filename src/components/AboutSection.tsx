import { Leaf, Heart, Star, Users } from "lucide-react";

const AboutSection = () => {
  const values = [
    {
      icon: <Leaf className="text-primary" size={32} />,
      title: "100% Natural",
      description: "Fresh sprouts grown with care using only natural processes"
    },
    {
      icon: <Heart className="text-accent" size={32} />,
      title: "Health First",
      description: "Every dish is designed to nourish your body and boost wellness"
    },
    {
      icon: <Star className="text-primary" size={32} />,
      title: "Premium Quality",
      description: "We source only the finest ingredients for exceptional taste"
    },
    {
      icon: <Users className="text-accent" size={32} />,
      title: "Community Love",
      description: "Proudly serving the Mysuru community with passion and care"
    }
  ];

  return (
    <section
      id="about"
      className="py-20 pattern-organic relative"
    >
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div className="space-y-8 animate-slide-up">
            <div className="space-y-6">
              <h2 className="text-5xl font-playfair font-bold text-foreground">
                Our Mission
              </h2>
              <div className="w-20 h-1 bg-gradient-primary rounded-full"></div>
            </div>

            <div className="space-y-6">
              <div>
                <h3 className="text-2xl font-playfair font-semibold text-primary mb-3">
                  Our Story
                </h3>
                <p className="text-lg text-muted-foreground font-inter leading-relaxed">
                  Super Sprouts was born from a passion for healthy living and the belief that 
                  nutritious food should never compromise on taste. Located in the heart of 
                  Mysuru, we specialize in creating exceptional sprout-based dishes that 
                  delight the senses while nourishing the body.
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-playfair font-semibold text-primary mb-3">
                  Our Vision
                </h3>
                <p className="text-lg text-muted-foreground font-inter leading-relaxed">
                  We envision a world where healthy eating is accessible, enjoyable, and 
                  sustainable. Through our unique combinations of sprouts with fruits, 
                  dry fruits, and proteins, we're redefining what nutritious food can be - 
                  fresh, flavorful, and satisfying.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="text-center p-4 glass-card">
                <div className="text-3xl font-playfair font-bold text-primary">500+</div>
                <div className="text-sm text-muted-foreground font-inter">Happy Customers</div>
              </div>
              <div className="text-center p-4 glass-card">
                <div className="text-3xl font-playfair font-bold text-primary">100%</div>
                <div className="text-sm text-muted-foreground font-inter">Fresh Ingredients</div>
              </div>
            </div>
          </div>

          {/* Values Grid */}
          <div className="grid grid-cols-2 gap-6">
            {values.map((value, index) => (
              <div
                key={value.title}
                className="premium-card p-6 text-center group"
                style={{
                  animationDelay: `${index * 0.1}s`
                }}
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-primary-soft/20 to-accent-soft/20 rounded-full mb-4 group-hover:scale-110 transition-transform duration-300">
                  {value.icon}
                </div>
                <h3 className="text-xl font-playfair font-semibold text-foreground mb-3">
                  {value.title}
                </h3>
                <p className="text-muted-foreground font-inter">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;