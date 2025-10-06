import { motion } from 'framer-motion';
import { Play, ExternalLink, Download, Box } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const Simulations3D = () => {
  const { language } = useLanguage();
  
  const content = {
    en: {
      title: "3D Technical Models",
      subtitle: "Engineering Visualizations",
      description: "Comprehensive 3D models and technical documentation showcasing KAWSAYU's innovative orbital agriculture system",
      mainVideo: {
        title: "KAWSAYU System Overview",
        description: "Complete technical visualization of the modular orbital agriculture system with detailed component breakdown"
      },
      cta: {
        viewModels: "View 3D Models & Simulations",
        documentation: "Technical Documentation"
      },
      features: [
        "High-fidelity Blender 3D models",
        "Technical component breakdowns", 
        "Microgravity physics simulations",
        "ISS integration demonstrations"
      ]
    },
    es: {
      title: "Modelos Técnicos 3D",
      subtitle: "Visualizaciones de Ingeniería",
      description: "Modelos 3D completos y documentación técnica que muestran el innovador sistema de agricultura orbital KAWSAYU",
      mainVideo: {
        title: "Resumen del Sistema KAWSAYU",
        description: "Visualización técnica completa del sistema modular de agricultura orbital con desglose detallado de componentes"
      },
      cta: {
        viewModels: "Ver Modelos 3D y Simulaciones",
        documentation: "Documentación Técnica"
      },
      features: [
        "Modelos 3D de alta fidelidad en Blender",
        "Desgloses técnicos de componentes",
        "Simulaciones de física en microgravedad", 
        "Demostraciones de integración ISS"
      ]
    }
  };

  const t = content[language];

  // Google Drive links
  const driveLinks = {
    models: "https://drive.google.com/drive/folders/1P_T7AUmxeD_8cW5O6nsgM5zSdiD6SgZX",
    documentation: "https://drive.google.com/drive/folders/1lBBiadUGC-EFJjHtb7sOoE9FULgoqiT0"
  };

  const VideoCard = ({ videoId, title, description, isMain = false }) => (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      whileHover={{ scale: 1.02, y: -5 }}
      className={`glass-card overflow-hidden hover:shadow-xl transition-all duration-300 ${
        isMain ? 'md:col-span-2' : ''
      }`}
    >
      <div className="relative aspect-video bg-gradient-to-br from-purple-900/30 to-cyan-900/30">
        {/* YouTube Embed Placeholder */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <div className="w-20 h-20 bg-red-600 rounded-full flex items-center justify-center mb-4 mx-auto">
              <Play className="w-8 h-8 text-white ml-1" />
            </div>
            <p className="text-gray-300 text-sm">Video will be embedded here</p>
            <p className="text-xs text-gray-400 mt-1">ID: {videoId}</p>
          </div>
        </div>
        
        {/* Play overlay */}
        <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
          <motion.div
            whileHover={{ scale: 1.1 }}
            className="w-16 h-16 bg-neon-cyan/80 rounded-full flex items-center justify-center"
          >
            <Play className="w-6 h-6 text-white ml-1" />
          </motion.div>
        </div>
      </div>
      
      <div className="p-6">
        <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
        <p className="text-gray-300 text-sm leading-relaxed">{description}</p>
      </div>
    </motion.div>
  );

  return (
    <section id="simulations" className="section-padding bg-gradient-to-b from-gray-900 to-space-dark">
      <div className="container-max">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-4 mb-6">
            <Box className="w-12 h-12 text-neon-purple" />
            <div>
              <h2 className="text-4xl md:text-5xl font-bold font-space">
                <span className="gradient-text">{t.title}</span>
              </h2>
              <p className="text-neon-cyan font-semibold text-lg">{t.subtitle}</p>
            </div>
          </div>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">{t.description}</p>
        </motion.div>

        {/* Main Video Section */}
        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          {/* Video Preview */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative aspect-video bg-gradient-to-br from-purple-900/30 to-cyan-900/30 rounded-2xl overflow-hidden glass-card">
              {/* Video Preview */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    className="w-24 h-24 bg-gradient-to-r from-neon-cyan to-neon-purple rounded-full flex items-center justify-center mb-6 mx-auto cursor-pointer"
                    onClick={() => window.open(driveLinks.models, '_blank')}
                  >
                    <Play className="w-12 h-12 text-white ml-2" />
                  </motion.div>
                  <h3 className="text-2xl font-bold text-white mb-3">{t.mainVideo.title}</h3>
                  <p className="text-gray-300 mb-4">{t.mainVideo.description}</p>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => window.open(driveLinks.models, '_blank')}
                    className="btn-primary flex items-center gap-3 mx-auto"
                  >
                    <ExternalLink size={20} />
                    {t.cta.viewModels}
                  </motion.button>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Features List */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="flex flex-col justify-center"
          >
            <h3 className="text-3xl font-bold text-white mb-8">Technical Features</h3>
            <div className="space-y-6">
              {t.features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-start gap-4"
                >
                  <div className="w-8 h-8 bg-neon-cyan/20 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <Box className="w-4 h-4 text-neon-cyan" />
                  </div>
                  <p className="text-gray-300 text-lg">{feature}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Resources Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
          className="glass-card p-8 text-center border-neon-cyan/30"
        >
          <h3 className="text-3xl font-bold text-white mb-8">Technical Resources</h3>
          <div className="grid md:grid-cols-2 gap-6">
            {/* 3D Models */}
            <motion.div
              whileHover={{ scale: 1.02, y: -5 }}
              className="glass-card p-6 bg-gradient-to-br from-purple-500/10 to-cyan-500/10"
            >
              <Box className="w-12 h-12 text-neon-purple mx-auto mb-4" />
              <h4 className="text-xl font-bold text-white mb-3">3D Models & Simulations</h4>
              <p className="text-gray-300 text-sm mb-6">
                High-fidelity Blender models, technical animations, and component breakdowns
              </p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => window.open(driveLinks.models, '_blank')}
                className="btn-primary flex items-center justify-center gap-3 w-full"
              >
                <ExternalLink size={20} />
                {t.cta.viewModels}
              </motion.button>
            </motion.div>

            {/* Documentation */}
            <motion.div
              whileHover={{ scale: 1.02, y: -5 }}
              className="glass-card p-6 bg-gradient-to-br from-green-500/10 to-blue-500/10"
            >
              <Download className="w-12 h-12 text-neon-green mx-auto mb-4" />
              <h4 className="text-xl font-bold text-white mb-3">Technical Documentation</h4>
              <p className="text-gray-300 text-sm mb-6">
                Complete specifications, business model canvas, and engineering documentation
              </p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => window.open(driveLinks.documentation, '_blank')}
                className="btn-secondary flex items-center justify-center gap-3 w-full"
              >
                <Download size={20} />
                {t.cta.documentation}
              </motion.button>
            </motion.div>
          </div>
          
          <div className="mt-8 p-4 bg-black/20 rounded-lg">
            <p className="text-sm text-gray-300 text-center">
              {language === 'en' 
                ? "All resources are freely accessible and include technical specifications, 3D models (.blend, .fbx, .obj), and comprehensive documentation"
                : "Todos los recursos son de libre acceso e incluyen especificaciones técnicas, modelos 3D (.blend, .fbx, .obj) y documentación completa"
              }
            </p>
          </div>
        </motion.div>


      </div>
    </section>
  );
};

export default Simulations3D;