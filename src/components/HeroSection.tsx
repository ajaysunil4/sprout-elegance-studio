import heroImage from "@/assets/hero-sprouts.jpg";
import heroTextImage from "@/assets/hero-text-image.jpg";

const HeroSection = () => {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative overflow-hidden pattern-organic"
    >
      <div className="container mx-auto px-6 py-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="space-y-8 animate-slide-up">
            <div className="grid lg:grid-cols-2 gap-8 items-center">
              <div className="space-y-6">
                <h1 className="text-5xl lg:text-7xl font-playfair font-bold text-foreground leading-tight">
                  Fresh.
                  <br />
                  <span className="text-primary">Healthy.</span>
                  <br />
                  <span className="bg-gradient-accent bg-clip-text text-transparent">
                    Delicious
                  </span>
                  <br />
                  Sprouts.
                </h1>
                <p className="text-xl text-muted-foreground font-inter leading-relaxed">
                  Elevate your health with our premium sprout-based dishes.
                  Each bowl is crafted with care, combining fresh sprouts with
                  nature's finest ingredients.
                </p>
              </div>
              
              {/* Text Side Image */}
              <div className="relative">
                <div className="premium-card p-4 animate-float">
                  <img
                    src={heroTextImage}
                    alt="Fresh sprout bowl showcasing our healthy ingredients"
                    className="w-full h-auto rounded-lg shadow-strong"
                  />
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button className="btn-hero">
                Explore Our Menu
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8">
              <div className="text-center">
                <div className="text-3xl font-playfair font-bold text-primary">100%</div>
                <div className="text-sm text-muted-foreground font-inter">Fresh Daily</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-playfair font-bold text-primary">₹50+</div>
                <div className="text-sm text-muted-foreground font-inter">From Price</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-playfair font-bold text-primary">4.9★</div>
                <div className="text-sm text-muted-foreground font-inter">Customer Rating</div>
              </div>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative">
            <div className="premium-card p-6 animate-float">
              <img
                src={heroImage}
                alt="Premium sprout bowl with fresh ingredients"
                className="w-full h-auto rounded-lg shadow-strong"
              />
              
              {/* Floating Price Tag */}
              <div className="absolute -top-4 -right-4 glass-card p-4 animate-glow">
                <div className="text-center">
                  <div className="text-sm text-muted-foreground font-inter">Starting from</div>
                  <div className="text-2xl font-playfair font-bold text-primary">₹50</div>
                </div>
              </div>
            </div>

            {/* Decorative Elements */}
            <div className="absolute -z-10 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-primary-soft/20 rounded-full blur-3xl"></div>
            <div className="absolute -z-10 top-1/4 right-1/4 w-48 h-48 bg-accent-soft/30 rounded-full blur-2xl"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;