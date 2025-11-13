import { Target, Eye, Heart } from "lucide-react";

const About = () => {
  const values = [
    {
      icon: Target,
      title: "Our Mission",
      description: "To empower rural communities through sustainable development programs focused on education, healthcare, and economic growth."
    },
    {
      icon: Eye,
      title: "Our Vision",
      description: "A world where every individual has access to basic necessities and opportunities to thrive and reach their full potential."
    },
    {
      icon: Heart,
      title: "Our Values",
      description: "Compassion, integrity, sustainability, and community-driven solutions guide everything we do."
    }
  ];

  return (
    <section id="about" className="py-20 bg-background scroll-reveal">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            About <span className="gradient-text">Ilayugam Trust</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            The Institute of Research and Development for the Rural Poor Trust (IRDRP) since 1989
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {values.map((value, index) => (
            <div
              key={index}
              className="bg-card p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 border border-border"
            >
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                <value.icon className="text-primary" size={32} />
              </div>
              <h3 className="text-2xl font-bold text-card-foreground mb-4">{value.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{value.description}</p>
            </div>
          ))}
        </div>

        <div className="bg-muted p-8 md:p-12 rounded-2xl">
          <div className="max-w-3xl mx-auto">
            <h3 className="text-3xl font-bold text-foreground mb-6">Our Story</h3>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Since 1989, Ilayugam Trust has been at the forefront of rural development, working tirelessly 
                to improve the lives of underprivileged communities across the region. What started as a small 
                initiative has grown into a comprehensive organization touching thousands of lives.
              </p>
              <p>
                Our work spans education, healthcare, women's empowerment, sustainable agriculture, and 
                community development. We believe in creating lasting change through community participation 
                and sustainable solutions that empower people to build better futures for themselves.
              </p>
              <p>
                Through partnerships with local communities, government bodies, and international organizations, 
                we continue to expand our reach and impact, always staying true to our core mission of serving 
                those who need it most.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
