import { motion } from 'framer-motion';
import { Github, Linkedin, Twitter, FileText, Mail } from 'lucide-react';

const Footer = () => {
  const links = {
    resources: [
      { name: "Documentación Técnica", href: "#", icon: FileText },
      { name: "Business Model Canvas", href: "#" },
      { name: "Research Papers", href: "#" },
      { name: "GitHub Repository", href: "#", icon: Github }
    ],
    contact: [
      { name: "info@kawsayu.space", href: "mailto:info@kawsayu.space", icon: Mail },
      { name: "/company/kawsayu", href: "#", icon: Linkedin },
      { name: "@kawsayu_space", href: "#", icon: Twitter }
    ],
    legal: [
      { name: "Política Privacidad", href: "#" },
      { name: "Términos de Uso", href: "#" }
    ]
  };

  return (
    <footer className="bg-black border-t border-white/10">
      <div className="container-max py-16">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Logo and tagline */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="md:col-span-1"
          >
            <div className="mb-4">
              <h3 className="text-2xl font-bold gradient-text font-space">
                KAWSAYU
              </h3>
              <p className="text-gray-400 italic mt-2">
                "Kawsay - Quechua: La vida que crece"
              </p>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed">
              Revolucionando la agricultura espacial para las próximas décadas de exploración humana.
            </p>
          </motion.div>

          {/* Resources */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <h4 className="text-white font-semibold mb-4">Recursos</h4>
            <ul className="space-y-2">
              {links.resources.map((link, index) => {
                const IconComponent = link.icon;
                return (
                  <li key={index}>
                    <a
                      href={link.href}
                      className="text-gray-400 hover:text-neon-cyan transition-colors text-sm flex items-center gap-2"
                    >
                      {IconComponent && <IconComponent size={16} />}
                      {link.name}
                    </a>
                  </li>
                );
              })}
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h4 className="text-white font-semibold mb-4">Contacto</h4>
            <ul className="space-y-2">
              {links.contact.map((link, index) => {
                const IconComponent = link.icon;
                return (
                  <li key={index}>
                    <a
                      href={link.href}
                      className="text-gray-400 hover:text-neon-cyan transition-colors text-sm flex items-center gap-2"
                    >
                      {IconComponent && <IconComponent size={16} />}
                      {link.name}
                    </a>
                  </li>
                );
              })}
            </ul>
          </motion.div>

          {/* Legal */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <h4 className="text-white font-semibold mb-4">Legal</h4>
            <ul className="space-y-2">
              {links.legal.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-neon-cyan transition-colors text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Bottom section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="border-t border-white/10 mt-12 pt-8"
        >
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-gray-400 text-sm">
              © 2025 KAWSAYU - Seedspace Team. Todos los derechos reservados.
            </div>
            <div className="text-gray-500 text-xs text-center md:text-right">
              <p>Data sources: NASA Veggie (Massa 2020), SpaceX Falcon 9 Pricing Guide 2024,</p>
              <p>ISS Operations Cost Model, DLR EDEN ISS Antarctic Research</p>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;