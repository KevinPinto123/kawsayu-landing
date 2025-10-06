import { motion } from 'framer-motion';
import { Sprout, Leaf, Award, Recycle } from 'lucide-react';

const TechProcess = () => {
  const steps = [
    {
      number: "01",
      title: "GERMINACIÓN",
      icon: Sprout,
      description: "Semillas en matriz de agar, gravedad simulada mediante clinostat",
      duration: "3-5 días",
      image: "🌱",
      details: "LED rojo-azul 400-700nm, temperatura controlada 22°C",
      color: "text-green-400",
      bgColor: "bg-green-500/10"
    },
    {
      number: "02", 
      title: "CRECIMIENTO VEGETATIVO",
      icon: Leaf,
      description: "LED espectral ajustable, sensores pH/EC automáticos",
      duration: "15-25 días",
      image: "🌿",
      details: "Temp 20-24°C, Humedad 60-70%, CO₂ 800-1200 ppm",
      color: "text-cyan-400",
      bgColor: "bg-cyan-500/10"
    },
    {
      number: "03",
      title: "MADURACIÓN", 
      icon: Award,
      description: "Monitoreo biomasa mediante cámaras ML, cosecha escalonada",
      duration: "8-15 días",
      image: "🥬",
      details: "Output: 60-80g por planta, análisis nutricional continuo",
      color: "text-purple-400",
      bgColor: "bg-purple-500/10"
    },
    {
      number: "04",
      title: "RECICLAJE",
      icon: Recycle,
      description: "Agua reciclada 90%, residuos orgánicos compostados",
      duration: "Continuo",
      image: "♻️",
      details: "Sistema cerrado, nutrientes recuperados para siguiente ciclo",
      color: "text-orange-400", 
      bgColor: "bg-orange-500/10"
    }
  ];

  return (
    <section id="process" className="section-padding bg-gradient-to-b from-gray-900 to-space-dark">
      <div className="container-max">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold font-space mb-6">
            Proceso <span className="gradient-text">Tecnológico</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Del cultivo a la cosecha: cada paso optimizado para el entorno espacial
          </p>
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-neon-cyan via-neon-purple to-neon-green opacity-30 hidden lg:block"></div>

          <div className="space-y-16">
            {steps.map((step, index) => {
              const IconComponent = step.icon;
              const isEven = index % 2 === 0;
              
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.2 }}
                  viewport={{ once: true }}
                  className={`flex flex-col lg:flex-row items-center gap-8 ${
                    isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'
                  }`}
                >
                  {/* Content */}
                  <div className="flex-1 lg:max-w-md">
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      className={`glass-card p-8 ${step.bgColor} border border-white/10`}
                    >
                      <div className="flex items-center gap-4 mb-4">
                        <div className={`text-6xl font-bold font-mono ${step.color} opacity-50`}>
                          {step.number}
                        </div>
                        <div>
                          <h3 className="text-2xl font-bold text-white mb-1">
                            {step.title}
                          </h3>
                          <div className={`text-sm font-semibold ${step.color}`}>
                            {step.duration}
                          </div>
                        </div>
                      </div>

                      <p className="text-gray-300 mb-4 leading-relaxed">
                        {step.description}
                      </p>

                      <div className="text-sm text-gray-400 italic">
                        {step.details}
                      </div>
                    </motion.div>
                  </div>

                  {/* Center Icon */}
                  <div className="relative z-10">
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      className={`w-20 h-20 ${step.bgColor} border-2 ${step.color.replace('text-', 'border-')} rounded-full flex items-center justify-center backdrop-blur-sm`}
                    >
                      <IconComponent className={`w-10 h-10 ${step.color}`} />
                    </motion.div>
                  </div>

                  {/* Visual representation */}
                  <div className="flex-1 lg:max-w-md">
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      className="glass-card p-8 text-center"
                    >
                      <div className="text-6xl mb-4">
                        {step.image}
                      </div>
                      <div className="text-lg font-semibold text-white mb-2">
                        Paso {step.number}
                      </div>
                      <div className={`text-sm ${step.color} font-medium`}>
                        {step.title}
                      </div>
                    </motion.div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Bottom summary */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <div className="glass-card p-8 border-neon-cyan/30">
            <h3 className="text-2xl font-bold text-white mb-4">
              Ciclo Completo: 33-56 días
            </h3>
            <p className="text-gray-300 max-w-2xl mx-auto">
              Sistema completamente automatizado con monitoreo IoT continuo, 
              optimizado para máxima eficiencia en condiciones de microgravedad
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default TechProcess;