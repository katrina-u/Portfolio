import { useState } from "react";
import { motion } from "framer-motion";
import { Code } from "lucide-react";

const SkillsSection = () => {
  const [activeFilter, setActiveFilter] = useState("All");

  const skills = [
    // Administrative Support
    {
      name: "Data Entry",
      category: "Administrative",
      color: "#4285F4",
      bgColor: "bg-blue-500/20",
    },
    {
      name: "Email Management",
      category: "Administrative",
      color: "#EA4335",
      bgColor: "bg-red-500/20",
    },
    {
      name: "Calendar Management",
      category: "Administrative",
      color: "#34A853",
      bgColor: "bg-green-500/20",
    },
    {
      name: "Document Management",
      category: "Administrative",
      color: "#2563EB",
      bgColor: "bg-blue-600/20",
    },
    {
      name: "Internet Research",
      category: "Administrative",
      color: "#0EA5E9",
      bgColor: "bg-cyan-500/20",
    },
    {
      name: "File Organization",
      category: "Administrative",
      color: "#F59E0B",
      bgColor: "bg-yellow-500/20",
    },

    // Webpage Support
    {
      name: "HTML",
      category: "Web Support",
      color: "#E34F26",
      bgColor: "bg-red-500/20",
    },
    {
      name: "CSS",
      category: "Web Support",
      color: "#1572B6",
      bgColor: "bg-blue-600/20",
    },
    {
      name: "JavaScript",
      category: "Web Support",
      color: "#1572B6",
      bgColor: "bg-blue-600/20",
    },
    {
      name: "Tailwind CSS",
      category: "Web Support",
      color: "#1572B6",
      bgColor: "bg-blue-600/20",
    },
    {
      name: "PHP",
      category: "Web Support",
      color: "#1572B6",
      bgColor: "bg-blue-600/20",
    },
    {
      name: "JavaScript",
      category: "Web Support",
      color: "#F7DF1E",
      bgColor: "bg-yellow-500/20",
    },
    {
      name: "WordPress",
      category: "Web Support",
      color: "#21759B",
      bgColor: "bg-blue-500/20",
    },
    {
      name: "Landing Page Creation",
      category: "Web Support",
      color: "#8B5CF6",
      bgColor: "bg-purple-500/20",
    },
    {
      name: "Website Maintenance",
      category: "Web Support",
      color: "#06B6D4",
      bgColor: "bg-cyan-500/20",
    },
    {
      name: "Website Troubleshooting",
      category: "Web Support",
      color: "#F97316",
      bgColor: "bg-orange-500/20",
    },

    // Digital Marketing
    {
      name: "Social Media Management",
      category: "Marketing",
      color: "#1877F2",
      bgColor: "bg-blue-500/20",
    },
    {
      name: "Content Management",
      category: "Marketing",
      color: "#E1306C",
      bgColor: "bg-pink-500/20",
    },
    {
      name: "Marketing Funnel Support",
      category: "Marketing",
      color: "#8B5CF6",
      bgColor: "bg-purple-500/20",
    },
    {
      name: "SEO Basics",
      category: "Marketing",
      color: "#34A853",
      bgColor: "bg-green-500/20",
    },
    {
      name: "Product Listing",
      category: "Marketing",
      color: "#F59E0B",
      bgColor: "bg-yellow-500/20",
    },

    // Productivity & Project Management
    {
      name: "Microsoft Excel",
      category: "Tools",
      color: "#217346",
      bgColor: "bg-green-600/20",
    },
    {
      name: "Microsoft Word",
      category: "Tools",
      color: "#2B579A",
      bgColor: "bg-blue-600/20",
    },
    {
      name: "Google Workspace",
      category: "Tools",
      color: "#4285F4",
      bgColor: "bg-blue-500/20",
    },
    {
      name: "Google Sheets",
      category: "Tools",
      color: "#0F9D58",
      bgColor: "bg-green-500/20",
    },
    {
      name: "Trello",
      category: "Tools",
      color: "#0052CC",
      bgColor: "bg-blue-600/20",
    },
    {
      name: "Notion",
      category: "Tools",
      color: "#FFFFFF",
      bgColor: "bg-gray-500/20",
    },
    {
      name: "JIRA",
      category: "Tools",
      color: "#2684FF",
      bgColor: "bg-blue-500/20",
    },

    // Design & Creative
    {
      name: "Canva",
      category: "Design",
      color: "#00C4CC",
      bgColor: "bg-cyan-500/20",
    },
    {
      name: "Figma",
      category: "Design",
      color: "#F24E1E",
      bgColor: "bg-orange-500/20",
    },
    {
      name: "Adobe Photoshop",
      category: "Design",
      color: "#31A8FF",
      bgColor: "bg-blue-500/20",
    },
  ];

  const categories = [
    "All",
    "Administrative",
    "Web Support",
    "Marketing",
    "Tools",
    "Design",
  ];

  const filteredSkills =
    activeFilter === "All"
      ? skills
      : skills.filter((skill) => {
          if (activeFilter === "Administrative")
            return (
              skill.category === "Administrative" ||
              skill.category === "Administrative"
            );
          if (activeFilter === "Web Support")
            return skill.category === "Web Support";
          if (activeFilter === "Marketing")
            return skill.category === "Marketing";
          if (activeFilter === "Tools") return skill.category === "Tools";
          if (activeFilter === "Design")
            return skill.category === "Design" || skill.category === "Design";
          return skill.category === activeFilter;
        });

  const getSkillIcon = (name: string) => {
    const iconMap: { [key: string]: string } = {
      // Administrative Support
      "Data Entry": "devicon-google-plain",
      "Email Management": "devicon-google-plain",
      "Calendar Management": "devicon-google-plain",
      "Document Management": "devicon-devicon-plain",
      "Internet Research": "devicon-google-plain",
      "File Organization": "devicon-devicon-plain",

      // Webpage Support
      "HTML": "devicon-html5-plain",
      "CSS": "devicon-css3-plain",
      "Tailwind CSS": "devicon-tailwindcss-plain",
      "PHP": "devicon-php-plain",
      "JavaScript": "devicon-javascript-plain",
      "WordPress": "devicon-wordpress-plain",
      "Landing Page Creation": "devicon-html5-plain",
      "Website Maintenance": "devicon-wordpress-plain",
      "Website Troubleshooting": "devicon-chrome-plain",

      // Digital Marketing
      "Social Media Management": "devicon-facebook-plain",
      "Content Management": "devicon-wordpress-plain",
      "Marketing Funnel Support": "devicon-google-plain",
      "SEO Basics": "devicon-google-plain",
      "Product Listing": "devicon-devicon-plain",

      // Productivity & Project Management
      "Microsoft Excel": "devicon-devicon-plain",
      "Microsoft Word": "devicon-devicon-plain",
      "Google Workspace": "devicon-google-plain",
      "Google Sheets": "devicon-google-plain",
      "Trello": "devicon-trello-plain",
      "Notion": "devicon-devicon-plain",
      "JIRA": "devicon-jira-plain",

      // Design & Creative
      "Canva": "devicon-canva-original",
      "Figma": "devicon-figma-plain",
      "Adobe Photoshop": "devicon-photoshop-plain",
    };

    return iconMap[name] || "devicon-code-plain";
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.5 }}
      className="glass-panel p-8 rounded-xl backdrop-blur-md border border-white/10"
    >
      <div className="flex items-center justify-between mb-8">
        <h3 className="text-2xl font-semibold flex items-center text-white">
          <Code className="w-6 h-6 mr-3 text-brand-purple" />
          Technical Skills
        </h3>
      </div>

      {/* Category Filters */}
      <div className="flex flex-wrap gap-3 mb-8 justify-center">
        {categories.map((category) => (
          <motion.button
            key={category}
            onClick={() => setActiveFilter(category)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 backdrop-blur-sm border ${
              activeFilter === category
                ? "bg-brand-purple text-white border-brand-purple/50"
                : "bg-gray-800/30 text-gray-300 border-white/10 hover:bg-gray-800/50 hover:border-brand-purple/30"
            }`}
          >
            {category}
          </motion.button>
        ))}
      </div>

      {/* Skills Grid */}
      <motion.div
        layout
        className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-7 gap-6"
      >
        {filteredSkills.map((skill, index) => (
          <motion.div
            key={skill.name}
            layout
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{
              duration: 0.3,
              delay: index * 0.05,
              type: "spring",
              stiffness: 300,
              damping: 25,
            }}
            whileHover={{
              scale: 1.1,
              y: -5,
              transition: { duration: 0.2 },
            }}
            className="flex flex-col items-center group cursor-pointer"
          >
            <motion.div
              className={`relative w-16 h-16 ${skill.bgColor} rounded-2xl flex items-center justify-center backdrop-blur-sm border border-white/10 group-hover:border-brand-purple/50 transition-all duration-300`}
              whileHover={{
                boxShadow: "0 10px 30px -5px rgba(155, 135, 245, 0.4)",
              }}
            >
              <i
                className={`${getSkillIcon(skill.name)} text-3xl`}
                style={{ color: skill.color }}
              ></i>

              {/* Shine effect on hover */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent rounded-2xl opacity-0 group-hover:opacity-100"
                transition={{ duration: 0.3 }}
              />
            </motion.div>

            <motion.span
              className="text-xs font-medium mt-3 text-center text-gray-300 group-hover:text-white transition-colors max-w-20"
              whileHover={{ scale: 1.05 }}
            >
              {skill.name}
            </motion.span>
          </motion.div>
        ))}
      </motion.div>

      {filteredSkills.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-400">No skills found in this category.</p>
        </div>
      )}
    </motion.div>
  );
};

export default SkillsSection;
