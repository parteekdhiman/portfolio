import profileImage from "@/assets/profile.png";
import aws from "@/assets/skillimgs/aws.svg";
import docker from "@/assets/skillimgs/docker.svg";
import git from "@/assets/skillimgs/git.svg";
import nodejs from "@/assets/skillimgs/node.svg";
// import python from "@/assets/skillimgs/python.svg";
import react from "@/assets/skillimgs/react.svg";
import typescript from "@/assets/skillimgs/ts.svg";
import database from "@/assets/skillimgs/database.svg";

const SolarProfile = () => {
  const skills = [
    { name: "React", icon: react, orbitSize: 520, duration: 28, tiltX: 30, tiltY: -20 },
    { name: "TypeScript", icon: typescript, orbitSize: 380, duration: 18, tiltX: 20, tiltY: -10 },
    { name: "Node.js", icon:nodejs, orbitSize: 460, duration: 22, tiltX: -15, tiltY: 25 },
    // { name: "Python", icon: python, orbitSize: 520, duration: 28, tiltX: 30, tiltY: -20 },
    { name: "Docker", icon: docker, orbitSize: 580, duration: 30, tiltX: -25, tiltY: 20 },
    { name: "AWS", icon: aws, orbitSize: 640, duration: 32, tiltX: 20, tiltY: 10 },
    { name: "Git", icon: git, orbitSize: 700, duration: 35, tiltX: -10, tiltY: -15 },
    { name: "Database", icon: database, orbitSize: 760, duration: 38, tiltX: 25, tiltY: 25 },
  ];

  return (
    <section className="py-32 relative overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Meet <span className="text-primary">Your Developer</span>
          </h2>
          <p className="text-xl text-muted-foreground">
            Building digital solutions with passion and precision
          </p>
        </div>

        {/* Solar System Container */}
        <div
          className="relative flex items-center justify-center"
          style={{
            minHeight: "700px",
            perspective: "1000px",
            transformStyle: "preserve-3d",
          }}
        >
          {/* Central Sun */}
          <div className="relative z-20 animate-scale-in">
            <div className="relative">
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-primary to-accent blur-2xl opacity-50 animate-glow" />
              <div className="relative w-40 h-40 md:w-48 md:h-48 rounded-full overflow-hidden border-4 border-primary shadow-[0_0_60px_rgba(255,121,0,0.5)]">
                <img
                  src={profileImage}
                  alt="Profile"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 bg-card border border-primary/50 rounded-full px-6 py-2 whitespace-nowrap shadow-lg">
                <span className="font-bold text-lg">Parteek Dhiman</span>
              </div>
            </div>
          </div>

          {/* Orbits & Skills */}
          {skills.map((skill, index) => (
            <div
              key={index}
              className="absolute"
              style={{
                width: `${skill.orbitSize}px`,
                height: `${skill.orbitSize}px`,
                transform: `rotateX(${skill.tiltX}deg) rotateY(${skill.tiltY}deg)`,
                animation: `orbit-${index} ${skill.duration}s linear infinite`,
                transformStyle: "preserve-3d",
              }}
            >
              {/* Orbit Path */}
              <div
                className="absolute inset-0 border border-primary/10 rounded-full"
                style={{
                  transform: `rotateX(${skill.tiltX}deg) rotateY(${skill.tiltY}deg)`,
                }}
              ></div>

              {/* Planet (Skill) */}
              <div
                className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 group cursor-pointer"
              >
                <div className="relative">
                  <div className="absolute inset-0 rounded-full bg-primary/20 blur-lg group-hover:blur-xl transition-all" />
                  <div className="relative w-14 h-14 md:w-16 md:h-16 rounded-full bg-gradient-to-br from-card to-card/50 border-2 border-primary/30 flex items-center justify-center text-2xl md:text-3xl shadow-lg group-hover:scale-125 group-hover:border-primary transition-all duration-300">
                    <img src={skill.icon} alt={skill.name} className="w-8 h-8 md:w-10 md:h-10" />
                  </div>
                  <div className="absolute top-full mt-2 left-1/2 -translate-x-1/2 bg-card/90 backdrop-blur-sm border border-primary/30 rounded-lg px-3 py-1 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap text-sm font-medium shadow-lg">
                    {skill.name}
                  </div>
                </div>
              </div>

              {/* Orbit Animation */}
              <style>{`
                @keyframes orbit-${index} {
                  from {
                    transform: rotateX(${skill.tiltX}deg) rotateY(${skill.tiltY}deg) rotate(0deg);
                  }
                  to {
                    transform: rotateX(${skill.tiltX}deg) rotateY(${skill.tiltY}deg) rotate(360deg);
                  }
                }
              `}</style>
            </div>
          ))}
        </div>

        <div className="text-center mt-20 animate-fade-in-up">
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A passionate software engineer specializing in full-stack development,
            constantly exploring new technologies and creating innovative solutions
            that make a difference.
          </p>
        </div>
      </div>
    </section>
  );
};

export default SolarProfile;
