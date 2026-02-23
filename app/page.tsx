"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import Image from "next/image";
import { useEffect, useState, useMemo } from "react";
import { TypeAnimation } from "react-type-animation";

import Particles, { initParticlesEngine } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";

export default function Home() {

  /* ================= PARTICLES ================= */

  const [particlesInit, setParticlesInit] = useState(false);

  useEffect(() => {
    initParticlesEngine(async (engine) => {
      await loadSlim(engine);
    }).then(() => {
      setParticlesInit(true);
    });
  }, []);

  const particlesOptions = useMemo(() => ({
    background: { color: { value: "transparent" } },

    fpsLimit: 60,

    particles: {
      number: { value: 70 },

      color: { value: "#ffffff" },

      links: {
        enable: true,
        distance: 140,
        opacity: 0.15,
      },

      move: {
        enable: true,
        speed: 0.8,
      },

      opacity: { value: 0.3 },

      size: { value: { min: 1, max: 3 } },
    },

  }), []);


  /* ================= CURSOR GLOW ================= */

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springX = useSpring(mouseX, { stiffness: 100, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 100, damping: 20 });

  useEffect(() => {

    const moveCursor = (e: MouseEvent) => {
      mouseX.set(e.clientX - 200);
      mouseY.set(e.clientY - 200);
    };

    window.addEventListener("mousemove", moveCursor);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
    };

  }, [mouseX, mouseY]);


  /* ================= DATA ================= */

  const skills = [
    "C++",
    "JavaScript",
    "TypeScript",
    "React",
    "Next.js",
    "Node.js",
    "MongoDB",
    "Express",
    "Tailwind CSS",
    "Socket.io",
    "Firebase",
    "Git",
  ];

  const projects = [
    {
      title: "Cricket Highlights Platform",
      image: "/projects/cricket.png",
      desc: "Full stack cricket highlights platform with authentication, favorites, and search.",
      tech: ["React", "Node.js", "MongoDB"],
      github: "#",
      demo: "#",
    },
    {
      title: "AI Quiz Generator",
      image: "/projects/quiz.png",
      desc: "AI powered quiz generator from PDFs using GrokApi.",
      tech: ["Next.js", "Express", "AI"],
      github: "#",
      demo: "#",
    },
    {
      title: "Trading Platform",
      image: "/projects/trading.png",
      desc: "Real time trading platform using WebSockets.",
      tech: ["React", "Socket.io", "Node.js"],
      github: "#",
      demo: "#",
    },
    {
      title: "Gov Roadmap Platform",
      image: "/projects/roadmap.png",
      desc: "Interactive roadmap platform for SSC and Banking exams.",
      tech: ["Next.js", "Supabase"],
      github: "#",
      demo: "#",
    },
  ];


  /* ================= UI ================= */

  return (
    <main className="relative bg-black text-white overflow-hidden">


      {/* PARTICLES BACKGROUND */}
      {particlesInit && (
        <Particles
          options={particlesOptions}
          className="fixed inset-0 z-0"
        />
      )}


      {/* CURSOR GLOW */}
      <motion.div
        style={{
          x: springX,
          y: springY,
        }}
        className="fixed w-[400px] h-[400px] rounded-full 
        bg-gradient-to-r from-blue-500/20 to-purple-500/20 
        blur-3xl pointer-events-none z-0"
      />


      {/* GRADIENT GLOW */}
      <div className="fixed inset-0 z-0">

        <div className="absolute top-[-200px] left-[-200px] w-[500px] h-[500px] bg-purple-600 opacity-20 blur-3xl rounded-full" />

        <div className="absolute bottom-[-200px] right-[-200px] w-[500px] h-[500px] bg-blue-600 opacity-20 blur-3xl rounded-full" />

      </div>


      {/* MAIN CONTENT */}
      <div className="relative z-10">


        {/* NAVBAR */}
        <nav className="flex justify-between items-center p-6 border-b border-white/10 backdrop-blur-md">

          <h1 className="text-xl font-bold">
            Tushar Gupta
          </h1>

          <a
            href="/resume.pdf"
            download
            className="bg-white text-black px-4 py-2 rounded hover:bg-gray-200 transition"
          >
            Download Resume
          </a>

        </nav>



        {/* HERO SECTION */}
        <section className="h-screen flex flex-col justify-center items-center text-center">

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-6xl font-bold"
          >
            Tushar Gupta
          </motion.h1>


          {/* TYPING ANIMATION */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-gray-400 mt-4 text-xl h-10"
          >

            <TypeAnimation
              sequence={[
                "Full Stack Developer",
                2000,
                "AI Developer",
                2000,
                "Backend Developer",
                2000,
                "React Developer",
                2000,
                "Problem Solver",
                2000,
              ]}
              speed={50}
              repeat={Infinity}
            />

          </motion.div>


          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-gray-500 mt-4 max-w-xl"
          >
            I build modern web applications, AI tools,
            and real time platforms using cutting edge technologies.
          </motion.p>


        </section>



        {/* SKILLS */}
        <section className="max-w-5xl mx-auto p-10">

          <h2 className="text-4xl font-bold mb-6">
            Skills
          </h2>

          <div className="flex flex-wrap gap-3">

            {skills.map((skill, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.1 }}
                className="bg-white/5 border border-white/10 px-4 py-2 rounded backdrop-blur-md"
              >
                {skill}
              </motion.div>
            ))}

          </div>

        </section>



        {/* PROJECTS */}
        <section className="max-w-6xl mx-auto p-10">

          <h2 className="text-4xl font-bold mb-8">
            Projects
          </h2>


          <div className="grid md:grid-cols-2 gap-6">

            {projects.map((project, i) => (

              <motion.div
                key={i}
                whileHover={{ scale: 1.03 }}
                className="bg-white/5 border border-white/10 rounded-lg overflow-hidden backdrop-blur-md"
              >

                <Image
                  src={project.image}
                  alt={project.title}
                  width={600}
                  height={400}
                  className="w-full h-48 object-cover"
                />

                <div className="p-5">

                  <h3 className="text-xl font-semibold mb-2">
                    {project.title}
                  </h3>

                  <p className="text-gray-400 mb-3">
                    {project.desc}
                  </p>

                  <div className="flex gap-2 flex-wrap mb-4">

                    {project.tech.map((tech, j) => (
                      <span
                        key={j}
                        className="text-sm border border-white/10 px-2 py-1 rounded"
                      >
                        {tech}
                      </span>
                    ))}

                  </div>


                  {/* BUTTONS */}
                  <div className="flex gap-3">

                    <a
                      href={project.github}
                      className="border border-white/20 px-3 py-1 rounded hover:bg-white hover:text-black transition"
                    >
                      GitHub
                    </a>

                    <a
                      href={project.demo}
                      className="border border-white/20 px-3 py-1 rounded hover:bg-white hover:text-black transition"
                    >
                      Live Demo
                    </a>

                  </div>


                </div>

              </motion.div>

            ))}

          </div>

        </section>



        {/* CONTACT */}
        <section className="max-w-5xl mx-auto p-10">

          <h2 className="text-4xl font-bold mb-4">
            Contact
          </h2>

          <p className="text-gray-400">
            Email: tushargupta8065@gmail.com
          </p>

          <p className="text-gray-400">
            GitHub: github.com/tushargupta80
          </p>

          <p className="text-gray-400">
            LinkedIn: linkedin.com/in/tushar-gupta-262840278
          </p>

        </section>



        {/* FOOTER */}
        <footer className="text-center p-6 text-gray-500 border-t border-white/10">

          © 2026 Tushar Gupta — Portfolio

        </footer>


      </div>

    </main>
  );
}

{/* CONTACT */ }
<section className="max-w-5xl mx-auto p-10">

  <h2 className="text-4xl font-bold mb-4">
    Contact
  </h2>

  <p className="text-gray-400">
    Email: tushargupta8065@gmail.com
  </p>

  <p className="text-gray-400">
    GitHub: github.com/tushargupta80
  </p>

  <p className="text-gray-400">
    LinkedIn: linkedin.com/in/tushar-gupta-262840278
  </p>

</section>