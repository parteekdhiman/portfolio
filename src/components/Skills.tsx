import { useEffect, useState } from "react";

const Skills = () => {
  const skillCategories = [
    {
      title: "Frontend",
      skills: [
        { name: "React", level: 95 },
        { name: "TypeScript", level: 90 },
        { name: "Tailwind CSS", level: 92 },
        { name: "React.js", level: 85 },
        { name: "Next.js", level: 88 },
      ]
    },
    {
      title: "Backend",
      skills: [
        { name: "Node.js", level: 90 },
        // { name: "Python", level: 85 },
        { name: "MySQL", level: 92 },
        { name: "MongoDB", level: 82 },
        { name: "GraphQL", level: 87 },
      ]
    },
    {
      title: "Tools & Other",
      skills: [
        { name: "Git", level: 93 },
        { name: "Docker", level: 85 },
        { name: "AWS", level: 80 },
        { name: "CI/CD", level: 83 },
        { name: "Testing", level: 88 },
      ]
    }
  ];

  const [animatedLevels, setAnimatedLevels] = useState<number[][]>(
    skillCategories.map(cat => cat.skills.map(() => 0))
  );
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          skillCategories.forEach((category, catIndex) => {
            category.skills.forEach((skill, skillIndex) => {
              let current = 0;
              const increment = skill.level / 50;
              const timer = setInterval(() => {
                current += increment;
                if (current >= skill.level) {
                  setAnimatedLevels((prev) => {
                    const newLevels = [...prev];
                    newLevels[catIndex][skillIndex] = skill.level;
                    return newLevels;
                  });
                  clearInterval(timer);
                } else {
                  setAnimatedLevels((prev) => {
                    const newLevels = [...prev];
                    newLevels[catIndex][skillIndex] = Math.floor(current);
                    return newLevels;
                  });
                }
              }, 20);
            });
          });
        }
      },
      { threshold: 0.3 }
    );

    const element = document.getElementById("skills");
    if (element) observer.observe(element);

    return () => observer.disconnect();
  }, [hasAnimated]);

  return (
    <section id="skills" className="py-20 relative">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 animate-fade-in">
          Technical <span className="text-primary">Skills</span>
        </h2>
        
        <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <div 
              key={categoryIndex}
              className="animate-fade-in-up"
              style={{ animationDelay: `${categoryIndex * 0.1}s` }}
            >
              <h3 className="text-2xl font-semibold mb-6 text-primary">{category.title}</h3>
              <div className="space-y-4">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex} className="group">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium">{skill.name}</span>
                      <span className="text-sm text-primary">
                        {animatedLevels[categoryIndex]?.[skillIndex] || 0}%
                      </span>
                    </div>
                    <div className="h-2 bg-card border border-border rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-primary to-accent transition-all duration-1000 ease-out rounded-full"
                        style={{
                          width: `${animatedLevels[categoryIndex]?.[skillIndex] || 0}%`,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
