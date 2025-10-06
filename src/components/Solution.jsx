import { motion } from 'framer-motion';
import { Droplets, Zap, Wifi, Layers, Satellite, FileText } from 'lucide-react';

const Solution = () => {
  const features = [
    {
      icon: Droplets,
      title: "Sistema Hidropónico Cerrado",
      description: "90% reciclaje de agua, nutrientes optimizados para microgravedad",
      color: "text-blue-400"
    },
    {
      icon: Zap,
      title: "Iluminación LED Espectral",
      description: "115W consumo, espectro 400-700nm optimizado para fotosíntesis",
      color: "text-purple-400"
    },
    {
      icon: Wifi,
      title: "Monitoreo IoT Tiempo Real",
      description: "Sensores pH, EC, temperatura, humedad con telemetría continua",
      color: "text-cyan-400"
    },
    {
      icon: Layers,
      title: "Diseño Modular Escalable",
      description: "2.5 m³ por módulo, configuración flexible según misión",
      color: "text-green-400"
    },
    {
      icon: Satellite,
      title: "Integración ISS/Estaciones",
      description: "Compatible con ISS, Gateway lunar y estaciones privadas",
      color: "text-orange-400"
    }
  ];

  return (
    <section id="solution" className="section-padding bg-gradient-to-b from-gray-900 to-space-dark">
      <div className="container-max">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold font-space mb-6">
            <span className="gradient-text">KAWSAYU</span> Solution
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Sistema modular de agricultura orbital que revoluciona la producción de alimentos en el espacio
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left side - Architecture Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative aspect-square bg-gradient-to-br from-purple-900/30 to-cyan-900/30 rounded-2xl overflow-hidden">
              <img
                src="/images/vista.jpg"
                alt="KAWSAYU orbital agriculture module technical visualization"
                className="w-full h-full object-cover rounded-xl"
              />
              
              {/* Floating data points */}
              {[...Array(6)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-2 h-2 bg-neon-cyan rounded-full"
                  style={{
                    left: `${20 + Math.random() * 60}%`,
                    top: `${20 + Math.random() * 60}%`,
                  }}
                  animate={{
                    scale: [1, 1.5, 1],
                    opacity: [0.5, 1, 0.5],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    delay: i * 0.3,
                  }}
                />
              ))}
            </div>
          </motion.div>

          {/* Right side - Features */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            {features.map((feature, index) => {
              const IconComponent = feature.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ x: 10 }}
                  className="flex items-start gap-4 p-4 glass-card hover:shadow-lg transition-all duration-300"
                >
                  <div className={`${feature.color} mt-1`}>
                    <IconComponent size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-gray-300 leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              viewport={{ once: true }}
              className="pt-6"
            >
              <button className="btn-secondary flex items-center gap-3">
                <FileText size={20} />
                Especificaciones Técnicas PDF
              </button>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Solution;