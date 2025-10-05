import { Award, Heart, Users } from "lucide-react";

const About = () => {
  const values = [
    {
      icon: Heart,
      title: "Authentic Cuisine",
      description: "We bring traditional Japanese flavors using time-honored recipes and techniques passed down through generations.",
    },
    {
      icon: Award,
      title: "Quality Ingredients",
      description: "Only the finest, freshest ingredients are selected for our dishes, sourced from trusted suppliers.",
    },
    {
      icon: Users,
      title: "Community Focus",
      description: "We're proud to serve our community and create memorable dining experiences for every guest.",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="pt-24 pb-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">
              About Tatami
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              A journey through authentic Japanese culinary traditions
            </p>
          </div>

          {/* Story Section */}
          <div className="max-w-4xl mx-auto mb-16">
            <div className="bg-card rounded-2xl p-8 lg:p-12 shadow-[var(--shadow-card)]">
              <h2 className="text-2xl lg:text-3xl font-bold text-foreground mb-6">
                Our Story
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Founded with a passion for authentic Japanese cuisine, Tatami brings the essence of Japan's rich culinary heritage to your table. Our name, inspired by the traditional Japanese flooring, represents our commitment to honoring time-tested traditions while creating a warm, welcoming atmosphere.
                </p>
                <p>
                  Our master chefs have trained in Japan and bring decades of experience in crafting exquisite dishes that celebrate the pure, natural flavors of premium ingredients. From our signature sushi to hearty ramen bowls, every dish is prepared with meticulous attention to detail and genuine care.
                </p>
                <p>
                  At Tatami, we believe that dining is not just about food—it's about creating moments of joy and connection. Whether you're joining us for a quiet lunch, a family celebration, or a romantic dinner, we're dedicated to making your experience unforgettable.
                </p>
              </div>
            </div>
          </div>

          {/* Values Section */}
          <div className="mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground text-center mb-12">
              What We Stand For
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              {values.map((value, index) => (
                <div
                  key={index}
                  className="bg-card rounded-2xl p-8 text-center shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-elegant)] transition-all duration-300 hover:-translate-y-1"
                >
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary mb-4">
                    <value.icon className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-3">
                    {value.title}
                  </h3>
                  <p className="text-muted-foreground">
                    {value.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Location & Hours */}
          <div className="max-w-4xl mx-auto">
            <div className="bg-card rounded-2xl p-8 lg:p-12 shadow-[var(--shadow-card)]">
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-4">
                    Visit Us
                  </h3>
                  <p className="text-muted-foreground mb-2">
                    123 Sakura Street
                  </p>
                  <p className="text-muted-foreground mb-2">
                    Downtown District
                  </p>
                  <p className="text-muted-foreground">
                    City, State 12345
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-4">
                    Opening Hours
                  </h3>
                  <div className="space-y-2 text-muted-foreground">
                    <div className="flex justify-between">
                      <span>Monday - Friday</span>
                      <span className="font-medium">11:00 AM - 10:00 PM</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Saturday - Sunday</span>
                      <span className="font-medium">12:00 PM - 11:00 PM</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
