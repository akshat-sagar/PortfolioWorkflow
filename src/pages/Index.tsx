import { Code2, Database, Workflow } from "lucide-react";

const Index = () => {
  const projects = [
    {
      title: "Plant Disease Detection System",
      description: "Image-based plant disease detection using deep learning to classify leaf diseases and suggest treatments.",
      tech: "Python, TensorFlow/PyTorch, OpenCV, Flask (demo)",
      icon: <Database className="w-12 h-12 text-primary" />,
    },
    {
      title: "Recipe App",
      description: "A simple recipe discovery & organizer app with search and saved favorites — demo UI.",
      tech: "React (or Flutter for mobile demo), Node.js (demo API), local storage",
      icon: <Code2 className="w-12 h-12 text-primary" />,
    },
    {
      title: "Personal Finance Trainer App",
      description: "Budgeting & habit-tracking demo that classifies transactions and suggests saving goals.",
      tech: "React, Node.js, PostgreSQL (demo data)",
      icon: <Workflow className="w-12 h-12 text-primary" />,
    },
  ];

  const skills = [
    "Docker",
    "Kubernetes",
    "GitHub Actions",
    "Prometheus",
    "AWS (EC2, S3, VPC)",
    "CI/CD",
    "Monitoring",
  ];

  const currentYear = new Date().getFullYear();

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="container mx-auto px-6 py-20 md:py-32 max-w-4xl">
        <div className="animate-fade-in">
          <h1 className="text-5xl md:text-7xl font-bold mb-4 text-foreground tracking-tight">
            Hi, I'm Akshat Sagar
          </h1>
          <h2 className="text-2xl md:text-3xl mb-6 text-muted-foreground font-light">
            DevOps Engineer Enthusiast — Automating code & infrastructure
          </h2>
          <p className="text-lg md:text-xl text-foreground/80 max-w-2xl leading-relaxed">
            I design and automate developer workflows and cloud infrastructure. I enjoy building
            reliable systems and making developers' lives easier.
          </p>
        </div>
      </section>

      {/* Projects Section */}
      <section className="container mx-auto px-6 py-16 max-w-5xl">
        <div className="mb-12">
          <p className="text-lg text-foreground/70">
            Selected demo projects (built as proof-of-concept & learning projects).
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-card rounded-lg p-6 shadow-lg hover:shadow-xl transition-shadow duration-300"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="mb-4">{project.icon}</div>
              <h3 className="text-xl font-semibold mb-3 text-card-foreground">
                {project.title}
              </h3>
              <p className="text-card-foreground/70 mb-4 text-sm leading-relaxed">
                {project.description}
              </p>
              <p className="text-xs text-muted-foreground font-mono">{project.tech}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Skills Section */}
      <section className="container mx-auto px-6 py-16 max-w-4xl">
        <div className="flex flex-wrap gap-3 justify-center md:justify-start">
          {skills.map((skill, index) => (
            <span
              key={index}
              className="px-4 py-2 bg-secondary rounded-full text-sm font-medium text-secondary-foreground border border-border"
            >
              {skill}
            </span>
          ))}
        </div>
      </section>

      {/* About Section */}
      <section className="container mx-auto px-6 py-16 max-w-4xl">
        <div className="bg-card/80 backdrop-blur-sm rounded-lg p-8 shadow-md">
          <p className="text-lg leading-relaxed text-card-foreground">
            I'm a DevOps-focused enthusiast who loves automating repetitive work, building reliable
            pipelines, and learning cloud-native tooling. Currently building small demo projects to
            explore ML + infra integrations.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="container mx-auto px-6 py-12 max-w-4xl">
        <div className="text-center text-sm text-foreground/50">
          Made by Akshat Sagar — demo portfolio © {currentYear}
        </div>
      </footer>
    </div>
  );
};

export default Index;
