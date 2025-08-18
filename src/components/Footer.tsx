import { Instagram, MessageCircle, Facebook, Youtube } from "lucide-react";

const Footer = () => {
  const socialLinks = [
    {
      icon: <Instagram size={24} />,
      href: "https://www.instagram.com/supersprouts_",
      label: "Instagram",
      color: "hover:text-pink-500"
    },
    {
      icon: <MessageCircle size={24} />,
      href: "https://wa.me/917022076781",
      label: "WhatsApp",
      color: "hover:text-green-500"
    },
    {
      icon: <Facebook size={24} />,
      href: "#",
      label: "Facebook",
      color: "hover:text-blue-500"
    },
    {
      icon: <Youtube size={24} />,
      href: "#",
      label: "YouTube",
      color: "hover:text-red-500"
    }
  ];

  return (
    <footer className="py-12 pattern-dots relative">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-primary rounded-full flex items-center justify-center">
                <span className="text-white font-bold">SS</span>
              </div>
              <div>
                <h3 className="text-xl font-playfair font-bold text-foreground">
                  Super Sprouts
                </h3>
                <p className="text-sm text-muted-foreground font-inter">
                  Fresh • Healthy • Delicious
                </p>
              </div>
            </div>
            <p className="text-muted-foreground font-inter">
              Elevating healthy eating with premium sprout-based dishes. 
              Made fresh daily in Mysuru with love and care.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-playfair font-semibold text-foreground">
              Quick Links
            </h4>
            <div className="space-y-2">
              <a href="#home" className="block text-muted-foreground font-inter hover:text-primary transition-colors">
                Home
              </a>
              <a href="#menu" className="block text-muted-foreground font-inter hover:text-primary transition-colors">
                Menu
              </a>
              <a href="#about" className="block text-muted-foreground font-inter hover:text-primary transition-colors">
                About
              </a>
              <a
                href="https://wa.me/917022076781"
                target="_blank"
                rel="noopener noreferrer"
                className="block text-muted-foreground font-inter hover:text-primary transition-colors"
              >
                Order Now
              </a>
            </div>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h4 className="text-lg font-playfair font-semibold text-foreground">
              Connect With Us
            </h4>
            <p className="text-muted-foreground font-inter">
              Follow us on social media for updates, special offers, and healthy eating tips!
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`glass-card p-3 text-muted-foreground transition-all duration-300 ${link.color} hover:shadow-glow`}
                  aria-label={link.label}
                >
                  {link.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-glass-border pt-8 text-center">
          <p className="text-muted-foreground font-inter">
            &copy; 2025 Super Sprouts. All rights reserved. Made with ❤️ in Mysuru.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;