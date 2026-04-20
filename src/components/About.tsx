import { Code2, Zap, Sparkles } from "lucide-react";

const About = () => {
  const highlights = [
    {
      icon: Code2,
      title: "Clean Code",
      description: "Writing maintainable and scalable code with best practices"
    },
    {
      icon: Zap,
      title: "Performance",
      description: "Optimizing applications for speed and efficiency"
    },
    {
      icon: Sparkles,
      title: "Innovation",
      description: "Constantly learning and adopting new technologies"
    }
  ];

  return (
    <section id="about" className="py-20 relative">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 animate-fade-in">
            About <span className="text-primary">Me</span>
          </h2>
          
          <div className="space-y-8 mb-16">
            <p className="text-lg text-muted-foreground leading-relaxed animate-fade-in-up">
              I'm a passionate software engineer with expertise in building modern web applications. 
              With a focus on creating efficient, scalable solutions, I turn complex problems into elegant code.
            </p>
            
            <p className="text-lg text-muted-foreground leading-relaxed animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
              My journey in software development has equipped me with a diverse skill set and the ability 
              to adapt to new technologies quickly. I believe in writing clean, maintainable code and 
              creating exceptional user experiences.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            {highlights.map((item, index) => {
              const Icon = item.icon;
              return (
                <div 
                  key={index}
                  className="bg-card border border-border rounded-lg p-6 hover:border-primary/50 hover:shadow-[0_10px_40px_rgba(255,121,0,0.15)] transition-all duration-300 animate-scale-in group"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                  <p className="text-muted-foreground">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
