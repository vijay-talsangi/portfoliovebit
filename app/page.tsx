"use client";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Github, Linkedin, Twitter, Mail } from "lucide-react";

const Navbar = () => (
  <motion.nav
    initial={{ y: -100 }}
    animate={{ y: 0 }}
    transition={{ duration: 0.5 }}
    className="fixed top-0 left-0 right-0 z-50 bg-black bg-opacity-50 backdrop-blur-sm"
  >
    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex items-center justify-between h-20">
        <h1 className="text-2xl font-bold text-white">Vijay Talsangi</h1>
        <div className="hidden md:flex items-center space-x-8">
          <a href="#about" className="text-gray-300 hover:text-white transition-colors">About</a>
          <a href="#projects" className="text-gray-300 hover:text-white transition-colors">Projects</a>
          <a href="#contact" className="text-gray-300 hover:text-white transition-colors">Contact</a>
        </div>
      </div>
    </div>
  </motion.nav>
);

const HeroSection = () => (
  <section className="min-h-screen flex items-center justify-center bg-black text-white relative overflow-hidden">
    <div className="absolute inset-0 bg-grid-white/[0.1]"></div>
    <div className="relative z-10 text-center p-4">
      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <Avatar className="w-32 h-32 mx-auto mb-6 border-4 border-purple-500">
          <AvatarImage src="https://github.com/shadcn.png" alt="Vijay Talsangi" />
          <AvatarFallback>VT</AvatarFallback>
        </Avatar>
      </motion.div>
      <motion.h1
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="text-5xl md:text-7xl font-extrabold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-600"
      >
        Vijay Talsangi
      </motion.h1>
      <motion.p
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.5 }}
        className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto"
      >
        Full Stack Developer | Crafting Modern, Scalable Web Applications
      </motion.p>
      <motion.div
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.7 }}
        className="mt-8 flex justify-center gap-4"
      >
        <Button asChild variant="outline" className="bg-transparent text-white hover:bg-white hover:text-black">
          <a href="#projects">View Projects</a>
        </Button>
        <Button asChild>
            <a href="#contact">Get in Touch</a>
        </Button>
      </motion.div>
    </div>
  </section>
);

const AboutSection = () => (
  <section id="about" className="py-24 bg-black text-white">
    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="text-4xl font-bold text-center mb-12">About Me</h2>
        <div className="flex flex-col md:flex-row items-center gap-12">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="md:w-1/3 flex justify-center"
          >
             <Avatar className="w-48 h-48 border-4 border-pink-500">
                <AvatarImage src="https://github.com/shadcn.png" alt="Vijay Talsangi" />
                <AvatarFallback>VT</AvatarFallback>
            </Avatar>
          </motion.div>
          <div className="md:w-2/3">
            <p className="text-lg text-gray-300 leading-relaxed">
              I'm a passionate Full Stack Developer with a knack for building beautiful, functional, and scalable web applications. With expertise in both frontend and backend technologies, I enjoy bringing ideas to life from concept to deployment. My toolkit includes React, Next.js, Node.js, and a variety of modern frameworks and libraries. I'm a lifelong learner, always excited to explore new technologies and improve my craft.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
                <span className="bg-gray-800 text-purple-400 px-4 py-2 rounded-full text-sm font-semibold">TypeScript</span>
                <span className="bg-gray-800 text-purple-400 px-4 py-2 rounded-full text-sm font-semibold">React / Next.js</span>
                <span className="bg-gray-800 text-purple-400 px-4 py-2 rounded-full text-sm font-semibold">Node.js</span>
                <span className="bg-gray-800 text-purple-400 px-4 py-2 rounded-full text-sm font-semibold">Tailwind CSS</span>
                <span className="bg-gray-800 text-purple-400 px-4 py-2 rounded-full text-sm font-semibold">GraphQL</span>
                <span className="bg-gray-800 text-purple-400 px-4 py-2 rounded-full text-sm font-semibold">Docker</span>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  </section>
);

const projects = [
  {
    title: "E-commerce Platform",
    description: "A full-featured e-commerce site with product listings, user authentication, and a Stripe-integrated checkout process. Built with Next.js and a Node.js backend.",
    tags: ["Next.js", "Node.js", "Stripe", "Prisma"],
  },
  {
    title: "Real-time Chat App",
    description: "A web-based chat application using WebSockets for instant messaging, presence indicators, and notifications. Scalable and deployed on a cloud platform.",
    tags: ["React", "Socket.io", "Express", "Redis"],
  },
  {
    title: "Project Management Tool",
    description: "A Kanban-style project management tool with drag-and-drop functionality, task assignments, and collaborative features. Built using React and Firebase.",
    tags: ["React", "Firebase", "Tailwind CSS"],
  },
];

const ProjectCard = ({ title, description, tags }: { title: string, description: string, tags: string[] }) => (
    <motion.div
        whileHover={{ y: -8, scale: 1.02 }}
        transition={{ type: "spring", stiffness: 300 }}
    >
        <Card className="bg-gray-900 border-gray-800 h-full flex flex-col">
            <CardHeader>
                <CardTitle className="text-white">{title}</CardTitle>
            </CardHeader>
            <CardContent className="flex-grow">
                <p className="text-gray-400 mb-4">{description}</p>
                <div className="flex flex-wrap gap-2">
                    {tags.map(tag => (
                        <span key={tag} className="text-xs font-semibold bg-purple-900/50 text-purple-300 px-3 py-1 rounded-full">{tag}</span>
                    ))}
                </div>
            </CardContent>
        </Card>
    </motion.div>
);

const ProjectsSection = () => (
  <section id="projects" className="py-24 bg-black text-white">
    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="text-4xl font-bold text-center mb-12">Projects</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <ProjectCard key={project.title} {...project} />
          ))}
        </div>
      </motion.div>
    </div>
  </section>
);

const ContactSection = () => (
  <section id="contact" className="py-24 bg-black text-white">
    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-2xl mx-auto text-center"
      >
        <h2 className="text-4xl font-bold mb-4">Get In Touch</h2>
        <p className="text-gray-300 mb-8">
          I'm currently open to new opportunities and collaborations. Feel free to reach out!
        </p>
        <Button asChild size="lg" className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white">
          <a href="mailto:vijay.talsangi@example.com">Say Hello</a>
        </Button>
      </motion.div>
    </div>
  </section>
);

const Footer = () => (
    <footer className="bg-gray-900 text-white py-8">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="flex justify-center gap-6 mb-4">
                <a href="#" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white"><Github /></a>
                <a href="#" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white"><Linkedin /></a>
                <a href="#" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white"><Twitter /></a>
                <a href="mailto:vijay.talsangi@example.com" className="text-gray-400 hover:text-white"><Mail /></a>
            </div>
            <p className="text-gray-500">&copy; {new Date().getFullYear()} Vijay Talsangi. All Rights Reserved.</p>
        </div>
    </footer>
);


export default function HomePage() {
  return (
    <div className="bg-black">
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <ProjectsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
