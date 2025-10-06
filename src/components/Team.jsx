import { motion } from 'framer-motion';
import { Linkedin } from 'lucide-react';

const Team = () => {
  const teamMembers = [
    {
      name: "Valeria Villacorta",
      role: "CEO & Mission Lead",
      bio: "Ingeniera Aeroespacial, especialista en sistemas orbitales",
      avatar: "👩‍🚀"
    },
    {
      name: "Kevin Pinto", 
      role: "CTO & Systems Architecture",
      bio: "Experto en IoT espacial y sistemas hidropónicos",
      avatar: "👨‍💻"
    },
    {
      name: "Elida Nuñez",
      role: "Structural Engineering", 
      bio: "Diseño de estructuras para entornos de microgravedad",
      avatar: "👩‍🔬"
    },
    {
      name: "David Huamani",
      role: "Cloud & DevOps",
      bio: "Infraestructura de telemetría y análisis de datos",
      avatar: "👨‍💼"
    },
    {
      name: "Raul Peralta",
      role: "UX/UI Design",
      bio: "Interfaces intuitivas para control de misión",
      avatar: "👨‍🎨"
    },
    {
      name: "Marcelo Ramirez",
      role: "Growth & Partnerships",
      bio: "Relaciones estratégicas con agencias espaciales",
      avatar: "👨‍🚀"
    }
  ];

  return (
    <section id="team" className="section-padding bg-gradient-to-b from-gray-900 to-space-dark">
      <div className="container-max">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold font-space mb-6">
            Nuestro <span className="gradient-text">Equipo</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Expertos multidisciplinarios unidos por la visión de alimentar el futuro espacial
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {teamMembers.map((member, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="glass-card p-6 text-center hover:shadow-xl transition-all duration-300"
            >
              <div className="text-6xl mb-4">{member.avatar}</div>
              <h3 className="text-xl font-bold text-white mb-2">
                {member.name}
              </h3>
              <div className="text-neon-cyan font-semibold mb-3">
                {member.role}
              </div>
              <p className="text-gray-300 text-sm mb-4 leading-relaxed">
                {member.bio}
              </p>
              <button className="text-neon-cyan hover:text-white transition-colors">
                <Linkedin size={20} />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;