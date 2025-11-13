import { useEffect, useRef, useState } from "react";

const Impact = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  const stats = [
    { value: 50000, suffix: "+", label: "Lives Impacted", duration: 2500 },
    { value: 150, suffix: "+", label: "Villages Reached", duration: 2000 },
    { value: 25, suffix: "+", label: "Active Programs", duration: 1500 },
    { value: 35, suffix: " Years", label: "Of Service", duration: 2000 },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const CountUpAnimation = ({ end, duration, suffix }: { end: number; duration: number; suffix: string }) => {
    const [count, setCount] = useState(0);

    useEffect(() => {
      if (!isVisible) return;

      let startTime: number | null = null;
      const animate = (currentTime: number) => {
        if (!startTime) startTime = currentTime;
        const progress = Math.min((currentTime - startTime) / duration, 1);
        setCount(Math.floor(progress * end));

        if (progress < 1) {
          requestAnimationFrame(animate);
        }
      };

      requestAnimationFrame(animate);
    }, [isVisible, end, duration]);

    return (
      <span className="text-5xl md:text-6xl font-bold text-primary">
        {count.toLocaleString()}{suffix}
      </span>
    );
  };

  return (
    <section
      ref={sectionRef}
      id="impact"
      className="py-20 bg-gradient-to-br from-primary/5 to-accent/5 scroll-reveal"
    >
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Our <span className="gradient-text">Impact</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Measuring change through numbers that matter
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-background p-8 rounded-2xl shadow-lg text-center hover:shadow-xl transition-all hover:-translate-y-2 border border-border"
            >
              <div className="mb-4">
                <CountUpAnimation end={stat.value} duration={stat.duration} suffix={stat.suffix} />
              </div>
              <p className="text-lg font-semibold text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-background p-8 md:p-12 rounded-2xl shadow-lg border border-border">
          <div className="text-center max-w-3xl mx-auto">
            <h3 className="text-3xl font-bold text-foreground mb-6">Making a Difference Every Day</h3>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              Through dedicated effort and community partnership, we continue to expand our reach and deepen 
              our impact. Every number represents a life touched, a family supported, and a community transformed. 
              Join us in creating more success stories.
            </p>
            <button
              onClick={() => document.querySelector("#donate")?.scrollIntoView({ behavior: "smooth" })}
              className="bg-primary text-primary-foreground px-8 py-4 rounded-full font-semibold text-lg hover:bg-primary/90 transition-all hover:scale-105"
            >
              Support Our Mission
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Impact;
