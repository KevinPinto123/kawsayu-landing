import { motion } from 'framer-motion';
import { ExternalLink, Award, Beaker, Globe } from 'lucide-react';

const ScientificValidation = () => {
  const studies = [
    {
      icon: Award,
      title: "NASA Veggie Program",
      authors: "Massa et al. 2020",
      journal: "Frontiers in Plant Science",
      results: [
        "95%+ tasa germinación en microgravedad",
        "60-80g biomasa por planta (lechugas)",
        "33-56 días ciclo completo"
      ],
      doi: "10.3389/fpls.2020.00199",
      color: "border-neon-green/50",
      bgColor: "bg-green-500/5"
    },
    {
      icon: Beaker,
      title: "Advanced Plant Habitat (APH)",
      authors: "NASA ISS Research",
      journal: "NASA Technical Reports",
      results: [
        "180 experimentos completados ISS",
        "Validación 6 especies vegetales",
        "Datos radiación cósmica integrados"
      ],
      doi: "https://science.nasa.gov/mission/advanced-plant-habitat/",
      color: "border-neon-purple/50",
      bgColor: "bg-purple-500/5"
    },
    {
      icon: Globe,
      title: "EDEN ISS Antarctic",
      authors: "DLR German Aerospace",
      journal: "Antarctic Science",
      results: [
        "268 kg producción en 9 meses",
        "Ambiente análogo extremo",
        "90% eficiencia hídrica confirmada"
      ],
      doi: "10.1017/S0954102019000270",
      color: "border-neon-cyan/50",
      bgColor: "bg-cyan-500/5"
    }
  ];

  const additionalData = [
    {
      metric: "2.5 μmol/J",
      description: "Eficiencia LED espectro 400-700nm",
      source: "NASA Plant Growth Lighting"
    },
    {
      metric: "0.5-1.0 mSv/día",
      description: "Radiación LEO vs 0.0027 mSv/día Tierra",
      source: "ISS Radiation Environment"
    },
    {
      metric: "90%",
      description: "Menos consumo agua vs agricultura tradicional",
      source: "Hydroponic Systems Analysis"
    }
  ];

  return (
    <section id="validation" className="section-padding relative overflow-hidden">
      {/* Cosmic background with parallax */}
      <div className="absolute inset-0 bg-gradient-to-b from-space-dark via-purple-900/10 to-space-dark">
        <motion.div
          animate={{
            backgroundPosition: ['0% 0%', '100% 100%'],
          }}
          transition={{
            duration: 60,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `radial-gradient(circle at 25% 25%, #06b6d4 0%, transparent 50%),
                             radial-gradient(circle at 75% 75%, #a855f7 0%, transparent 50%),
                             radial-gradient(circle at 50% 50%, #10b981 0%, transparent 50%)`
          }}
        />
      </div>

      <div className="container-max relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold font-space mb-6">
            Respaldado por <span className="gradient-text">Investigación NASA</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Validación científica rigurosa con datos reales de experimentos espaciales
          </p>
        </motion.div>

        {/* Research Papers Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {studies.map((study, index) => {
            const IconComponent = study.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.02, y: -5 }}
                className={`glass-card p-6 ${study.color} ${study.bgColor} hover:shadow-xl transition-all duration-300`}
              >
                <div className="flex items-center gap-3 mb-4">
                  <IconComponent className="w-8 h-8 text-neon-cyan" />
                  <div>
                    <h3 className="text-xl font-bold text-white">
                      {study.title}
                    </h3>
                    <p className="text-sm text-gray-400">
                      {study.authors}
                    </p>
                  </div>
                </div>

                <div className="mb-4">
                  <p className="text-sm text-neon-cyan font-medium mb-2">
                    {study.journal}
                  </p>
                </div>

                <div className="space-y-2 mb-6">
                  <h4 className="text-sm font-semibold text-gray-300 mb-2">
                    Resultados clave:
                  </h4>
                  {study.results.map((result, idx) => (
                    <div key={idx} className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 bg-neon-green rounded-full mt-2 flex-shrink-0" />
                      <p className="text-sm text-gray-300">{result}</p>
                    </div>
                  ))}
                </div>

                <a
                  href={`https://doi.org/${study.doi}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-neon-cyan hover:text-white transition-colors text-sm"
                >
                  <ExternalLink size={16} />
                  DOI: {study.doi}
                </a>
              </motion.div>
            );
          })}
        </div>

        {/* Additional Technical Data */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="glass-card p-8 border-neon-cyan/30"
        >
          <h3 className="text-2xl font-bold text-center text-white mb-8">
            Datos Técnicos Validados
          </h3>

          <div className="grid md:grid-cols-3 gap-6">
            {additionalData.map((data, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center p-4 bg-white/5 rounded-lg"
              >
                <div className="text-3xl font-bold font-mono text-neon-cyan mb-2">
                  {data.metric}
                </div>
                <p className="text-gray-300 mb-2">
                  {data.description}
                </p>
                <p className="text-xs text-gray-400 italic">
                  {data.source}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Bottom disclaimer */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: true }}
          className="text-center mt-8"
        >
          <p className="text-sm text-gray-400 italic">
            Fuentes: NASA Veggie Program, ISS Advanced Plant Habitat, DLR EDEN ISS Antarctic Research
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default ScientificValidation;