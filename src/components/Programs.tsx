import { GraduationCap, Heart, Wheat, Users, Droplet, Home } from "lucide-react";

const Programs = () => {
  const programs = [
    {
      icon: GraduationCap,
      title: "Education & Literacy",
      description: "Providing quality education and literacy programs to children and adults in rural communities.",
      color: "bg-blue-500"
    },
    {
      icon: Heart,
      title: "Healthcare Services",
      description: "Mobile health clinics, awareness programs, and medical camps for preventive and primary healthcare.",
      color: "bg-red-500"
    },
    {
      icon: Users,
      title: "Women Empowerment",
      description: "Skill development, self-help groups, and economic opportunities for women in rural areas.",
      color: "bg-purple-500"
    },
    {
      icon: Wheat,
      title: "Sustainable Agriculture",
      description: "Training farmers in organic methods, crop diversification, and sustainable farming practices.",
      color: "bg-green-500"
    },
    {
      icon: Droplet,
      title: "Water & Sanitation",
      description: "Clean water access, sanitation facilities, and hygiene education for healthy communities.",
      color: "bg-cyan-500"
    },
    {
      icon: Home,
      title: "Rural Development",
      description: "Infrastructure development, housing projects, and community building initiatives.",
      color: "bg-orange-500"
    }
  ];

  return (
    <section id="programs" className="py-20 bg-muted scroll-reveal">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Our <span className="gradient-text">Programs</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Comprehensive initiatives designed to create sustainable impact across multiple sectors
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {programs.map((program, index) => (
            <div
              key={index}
              className="bg-background p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all hover:-translate-y-2 border border-border group"
            >
              <div className={`w-16 h-16 ${program.color} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                <program.icon className="text-white" size={32} />
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-4">{program.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{program.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Programs;
