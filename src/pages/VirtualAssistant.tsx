import { useEffect, useState } from "react";
import Layout from "@/components/Layout";
import { motion } from "framer-motion";
import { AnimatedText } from "@/components/AnimatedText";
import SkillsSection from "@/components/SkillsSection-VA";
import {
  Code,
  GraduationCap,
  BookOpen,
  Coffee,
  User,
  Heart,
  Brain,
  Cpu,
  Database,
} from "lucide-react";
import InfoCard from "@/components/InfoCard";

const VirtualAssistant = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const [activeTab, setActiveTab] = useState("skills");

  const skills = [
    { name: "JavaScript", level: "Advanced" },
    { name: "CSS", level: "Advanced" },
    { name: "React.js", level: "Intermediate" },
    { name: "Node.js", level: "Intermediate" },
    { name: "SQL", level: "Intermediate" },
    { name: "C++", level: "Intermediate" },
    { name: "Typescript", level: "Intermediate" },
    { name: "AI", level: "Intermediate" },
    { name: "Material UI", level: "Beginner" },
    { name: "Selenium", level: "Beginner" },
  ];

  const softSkills = [
    {
      skill: "Problem Solving",
      description:
        "Breaking down complex technical issues to find practical fixes",
    },
    {
      skill: "Communication",
      description:
        "Explaining ideas clearly to both technical and non-technical people",
    },
    {
      skill: "Team Collaboration",
      description:
        "Working smoothly with designers, developers, and stakeholders",
    },
    {
      skill: "Adaptability",
      description: "Picking up new tools and ways of working with ease",
    },
    {
      skill: "Time Management",
      description: "Delivering projects on schedule while keeping quality high",
    },
    {
      skill: "Critical Thinking",
      description:
        "Weighing options carefully before choosing the best approach",
    },
  ];

  const tabContent = {
    skills: (
      <div className="mt-20 space-y-8">
        <SkillsSection />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.8 }}
          className="glass-panel p-6 rounded-lg backdrop-blur-md border border-white/10"
        >
          <h3 className="text-xl font-semibold mb-6 text-white">Soft Skills</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {softSkills.map((item, index) => (
              <div key={index} className="bg-secondary/50 p-4 rounded-lg">
                <h4 className="font-medium text-lg mb-1">{item.skill}</h4>
                <p className="text-sm text-muted-foreground">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    ),
  };

  return (
    <Layout>
      <section className="pt-32 pb-16">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
          >
            <span className="inline-block py-1 px-3 rounded-full text-xs font-medium bg-brand-purple/10 text-brand-purple mb-4">
              About Me
            </span>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              <AnimatedText text="Know Who I Am" once />
            </h1>
            <div className="max-w-3xl mx-auto">
              <p className="text-lg text-muted-foreground">
                I'm an IT professional passionate about creating innovative
                solutions through programming and technology.
              </p>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-24">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              whileHover={{
                boxShadow: "0 20px 25px -5px rgba(155, 135, 245, 0.15)",
              }}
            >
              <div className="glass-panel h-full p-8 rounded-lg">
                <div className="relative w-full h-80 rounded-lg mb-8 overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-brand-purple/20 to-blue-500/20"></div>
                  <img
                    src="/uploads/mirror-2.JPG"
                    alt="Profile"
                    className="w-full h-full object-cover rounded-lg"
                  />
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-col justify-center"
            >
              <h2 className="text-3xl font-bold mb-6">
                <AnimatedText text="I'm Katrina..." once />
              </h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  a Virtual Assistant with a background in Front-End Development
                  and over 2 years of experience in website support, digital
                  operations, and administrative tasks. I combine my technical
                  knowledge with organizational skills to help businesses manage
                  their day-to-day operations efficiently.
                </p>
                <p>
                  I previously worked as a Webpage Support Virtual Assistant at
                  Truegenics, where I built, maintained, and troubleshot
                  marketing funnel pages, including sales pages, promotional
                  pages, upsells, and checkout flows. I handled multiple webpage
                  tasks daily, ensuring responsive layouts, consistent designs,
                  and smooth functionality while supporting the company's
                  digital marketing operations.
                </p>
                <p>
                  Beyond webpage development, I'm comfortable handling
                  administrative support, data entry, documentation, task
                  coordination, and digital content management. I'm adaptable,
                  detail-oriented, and always eager to learn new tools and
                  workflows that help businesses work smarter. When I'm not
                  working, I enjoy gaming, gardening, and photography, which
                  keep me creative and curious.
                </p>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mb-24"
          >
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-6">Professional Skills</h2>
              <p className="text-muted-foreground max-w-3xl mx-auto">
                These are the technologies and tools I've worked with and
                continue to develop in VA.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
              {skills.map((skill, index) => (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.1 * index }}
                  whileHover={{
                    scale: 1.05,
                    boxShadow: "0 10px 25px -5px rgba(155, 135, 245, 0.2)",
                    y: -5,
                  }}
                  className="glass-panel p-6 rounded-lg text-center"
                >
                  <motion.h3
                    className="font-semibold mb-2"
                    whileHover={{ color: "#9b87f5" }}
                  >
                    {skill.name}
                  </motion.h3>
                  <span
                    className={`text-xs py-1 px-3 rounded-full ${
                      skill.level === "Advanced"
                        ? "bg-brand-purple/20 text-brand-purple"
                        : skill.level === "Intermediate"
                          ? "bg-blue-500/20 text-blue-400"
                          : "bg-green-500/20 text-green-400"
                    }`}
                  >
                    {skill.level}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <div className="min-h-[400px] mb-20">
            {tabContent[activeTab as keyof typeof tabContent]}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
          >
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-6">More About Me</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <InfoCard icon={User} title="Personal Interests">
                <ul className="space-y-2 text-muted-foreground">
                  {[
                    "Gaming",
                    "Gardening",
                    "Photography",
                    "Building small design and web projects",
                  ].map((interest, i) => (
                    <motion.li
                      key={i}
                      className="flex items-center"
                      whileHover={{ x: 5, color: "#9b87f5" }}
                    >
                      <Heart className="h-4 w-4 text-brand-purple mr-2" />
                      {interest}
                    </motion.li>
                  ))}
                </ul>
              </InfoCard>

              <InfoCard icon={Code} title="Coding Philosophy">
                <ul className="space-y-2 text-muted-foreground">
                  {[
                    "Clean and maintainable code",
                    "User-centered design",
                    "Testing before shipping",
                    "Continuous learning and improvement",
                  ].map((philosophy, i) => (
                    <motion.li
                      key={i}
                      className="flex items-center"
                      whileHover={{ x: 5, color: "#9b87f5" }}
                    >
                      <Coffee className="h-4 w-4 text-brand-purple mr-2" />
                      {philosophy}
                    </motion.li>
                  ))}
                </ul>
              </InfoCard>

              <InfoCard icon={GraduationCap} title="Education Journey">
                <ul className="space-y-2 text-muted-foreground">
                  {[
                    "IT fundamentals",
                    "Hands-on QA and Agile Scrum experience",
                    "UI/UX design",
                    "Self-directed front-end learning and projects",
                  ].map((journey, i) => (
                    <motion.li
                      key={i}
                      className="flex items-center"
                      whileHover={{ x: 5, color: "#9b87f5" }}
                    >
                      <BookOpen className="h-4 w-4 text-brand-purple mr-2" />
                      {journey}
                    </motion.li>
                  ))}
                </ul>
              </InfoCard>

              <InfoCard icon={BookOpen} title="Future Goals">
                <ul className="space-y-2 text-muted-foreground">
                  {[
                    "Growing as a front-end and UI/UX professional",
                    "Mastering ServiceNow development",
                    "Building impactful, user-friendly web applications",
                    "Mentoring and collaborating with teams",
                  ].map((goal, i) => (
                    <motion.li
                      key={i}
                      className="flex items-center"
                      whileHover={{ x: 5, color: "#9b87f5" }}
                    >
                      <GraduationCap className="h-4 w-4 text-brand-purple mr-2" />
                      {goal}
                    </motion.li>
                  ))}
                </ul>
              </InfoCard>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default VirtualAssistant;
