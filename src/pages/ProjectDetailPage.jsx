import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { projects } from "../data/projects";
import Header from "../components/Header";
import Footer from "../components/Footer";

const ProjectDetailPage = () => {
  const { slug } = useParams();
  const [project, setProject] = useState(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const foundProject = projects.find((p) => p.slug === slug);
    setProject(foundProject);

    // Trigger animations after a short delay
    setTimeout(() => setIsLoaded(true), 100);

    // Scroll to top
    window.scrollTo(0, 0);
  }, [slug]);

  if (!project) {
    return (
      <div className="min-h-screen bg-dark-900 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-white mb-4">
            Project Not Found
          </h1>
          <Link to="/" className="text-neon-purple hover:underline">
            ← Back to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-dark-900">
      <Header />

      <main className="pt-24 pb-20">
        {/* Hero Section */}
        <section className="relative">
          {/* Background Image */}
          <div className="absolute inset-0 h-80 sm:h-96">
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-dark-900/50 via-dark-900/80 to-dark-900"></div>
          </div>

          <div className="relative container-custom pt-20 sm:pt-28 pb-12">
            {/* Back Button */}
            <Link
              to="/#projects"
              className={`inline-flex items-center gap-2 text-text-secondary hover:text-neon-purple transition-colors mb-6 text-sm ${
                isLoaded
                  ? "opacity-100 translate-x-0"
                  : "opacity-0 -translate-x-10"
              } transition-all duration-500`}
            >
              <span>←</span>
              <span>Back to Projects</span>
            </Link>

            {/* Project Title */}
            <h1
              className={`text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight ${
                isLoaded
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-10"
              } transition-all duration-700 delay-100`}
            >
              {project.title}
            </h1>

            {/* Category Badge */}
            <span
              className={`inline-block px-4 py-2 bg-gradient-primary rounded-full text-white text-sm font-medium ${
                isLoaded ? "opacity-100 scale-100" : "opacity-0 scale-90"
              } transition-all duration-500 delay-200`}
            >
              {project.category}
            </span>
          </div>
        </section>

        {/* Project Details */}
        <section className="container-custom mt-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div
              className={`lg:col-span-2 flex flex-col gap-6 ${
                isLoaded
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-10"
              } transition-all duration-700 delay-300`}
            >
              {/* Project Image */}
              <div className="card p-0 overflow-hidden neon-glow">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-auto"
                />
              </div>

              {/* Description */}
              <div className="card">
                <h2 className="text-xl sm:text-2xl font-bold text-white mb-4">
                  About This Project
                </h2>
                <p className="text-text-secondary leading-relaxed">
                  {project.details}
                </p>
              </div>

              {/* Key Features */}
              <div className="card">
                <h2 className="text-xl sm:text-2xl font-bold text-white mb-6">
                  Key Features
                </h2>
                <ul className="flex flex-col gap-3">
                  {[
                    "Fully responsive design for all devices",
                    "Optimized performance and fast load times",
                    "SEO-friendly structure and meta tags",
                    "Cross-browser compatibility",
                    "Clean and maintainable code",
                  ].map((feature, index) => (
                    <li
                      key={index}
                      className="flex items-start gap-3 text-text-secondary"
                    >
                      <span className="w-2 h-2 rounded-full bg-neon-purple mt-2 flex-shrink-0"></span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Sidebar */}
            <div
              className={`flex flex-col gap-6 ${
                isLoaded
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-10"
              } transition-all duration-700 delay-400`}
            >
              {/* Project Info Card */}
              <div className="card">
                <h3 className="text-lg font-bold text-white mb-4 pb-4 border-b border-dark-600">
                  Project Details
                </h3>

                {/* Duration */}
                <div className="mb-5">
                  <p className="text-text-muted text-sm mb-1">Duration</p>
                  <p className="text-white font-medium flex items-center gap-2">
                    <span className="text-neon-purple">⏱️</span>
                    <span>{project.duration}</span>
                  </p>
                </div>

                {/* Contributors */}
                <div className="mb-6">
                  <p className="text-text-muted text-sm mb-3">Contributors</p>
                  <div className="flex flex-col gap-2">
                    {project.contributors.map((contributor, index) => (
                      <div key={index} className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-gradient-primary flex items-center justify-center text-white text-sm font-medium flex-shrink-0">
                          {contributor.charAt(0)}
                        </div>
                        <span className="text-text-secondary text-sm">
                          {contributor}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Live URL Button */}
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary w-full"
                >
                  <span>View Live Project</span>
                  <span>↗</span>
                </a>
              </div>

              {/* Tech Stack Card */}
              <div className="card">
                <h3 className="text-lg font-bold text-white mb-4 pb-4 border-b border-dark-600">
                  Tech Stack
                </h3>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-2 bg-dark-600 text-text-secondary rounded-lg text-sm hover:bg-neon-purple/20 hover:text-neon-purple transition-all duration-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Related Projects */}
              <div className="card">
                <h3 className="text-lg font-bold text-white mb-4 pb-4 border-b border-dark-600">
                  Other Projects
                </h3>
                <div className="flex flex-col gap-4">
                  {projects
                    .filter((p) => p.id !== project.id)
                    .slice(0, 3)
                    .map((relatedProject) => (
                      <Link
                        key={relatedProject.id}
                        to={`/project/${relatedProject.slug}`}
                        className="flex items-center gap-4 group"
                      >
                        <img
                          src={relatedProject.image}
                          alt={relatedProject.title}
                          className="w-16 h-12 object-cover rounded-lg flex-shrink-0"
                        />
                        <div className="min-w-0">
                          <h4 className="text-white text-sm font-medium group-hover:text-neon-purple transition-colors truncate">
                            {relatedProject.title}
                          </h4>
                          <p className="text-text-muted text-xs">
                            {relatedProject.category}
                          </p>
                        </div>
                      </Link>
                    ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default ProjectDetailPage;
