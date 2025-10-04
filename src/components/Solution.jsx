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
    <section className="section-padding bg-gradient-to-b from-gray-900 to-space-dark">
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
          {/* Left side - 3D Visualization */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative aspect-square bg-gradient-to-br from-purple-900/30 to-cyan-900/30 rounded-2xl overflow-hidden">
              {/* Simulated 3D module */}
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.div
                  animate={{ 
                    rotateY: [0, 360],
                  }}
                  transition={{ 
                    duration: 20, 
                    repeat: Infinity, 
                    ease: "linear" 
                  }}
                  className="relative w-64 h-64"
                >
                  {/* Main cylinder */}
                  <div className="absolute inset-0 bg-gradient-to-r from-gray-700 to-gray-600 rounded-full opacity-80 shadow-2xl">
                    {/* LED lights simulation */}
                    <div className="absolute inset-4 bg-gradient-to-r from-purple-500/40 to-pink-500/40 rounded-full animate-pulse"></div>
                    
                    {/* Transparent panels */}
                    <div className="absolute top-8 left-8 right-8 bottom-8 border-2 border-cyan-400/50 rounded-full">
                      {/* Plants simulation */}
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="grid grid-cols-3 gap-2">
                          {[...Array(9)].map((_, i) => (
                            <motion.div
                              key={i}
                              animate={{ 
                                scale: [1, 1.1, 1],
                                opacity: [0.6, 1, 0.6] 
                              }}
                              transition={{ 
                                duration: 2, 
                                repeat: Infinity, 
                                delay: i * 0.2 
                              }}
                              className="w-3 h-3 bg-green-400 rounded-full"
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Earth in background */}
                  <div className="absolute -z-10 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-br from-blue-600 to-green-500 rounded-full opacity-20 blur-sm"></div>
                </motion.div>
              </div>
              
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