import { motion } from 'framer-motion';
import { Calculator, Play } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { translations } from '../utils/translations';

const Hero = () => {
  const { language } = useLanguage();
  const t = translations[language];

  const metrics = [
    {
      value: "75%",
      label: t.hero.metrics.costReduction,
      color: "text-neon-green",
      border: "border-neon-green/50"
    },
    {
      value: "33-56",
      label: t.hero.metrics.cycleDays,
      color: "text-neon-cyan",
      border: "border-neon-cyan/50"
    },
    {
      value: "95%",
      label: t.hero.metrics.successRate,
      color: "text-neon-purple",
      border: "border-neon-purple/50"
    }
  ];

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background with space station interior */}
      <div className="absolute inset-0 bg-gradient-to-br from-space-dark via-purple-900/20 to-cyan-900/20">
        <div className="absolute inset-0 opacity-30" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%2306b6d4' fill-opacity='0.05'%3E%3Ccircle cx='30' cy='30' r='1'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }}></div>
      </div>

      {/* Floating particles */}
      <div className="absolute inset-0">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-neon-cyan rounded-full opacity-60"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.3, 1, 0.3],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      <div className="container-max relative z-10">
        <div className="text-center">
          {/* Main Title */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl font-bold font-space mb-6"
          >
            <span className="gradient-text">{t.hero.title}</span>
            <br />
            <span className="text-white text-4xl md:text-5xl">
              {t.hero.subtitle}
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl text-gray-300 mb-8 max-w-4xl mx-auto"
          >
            {t.hero.description}
          </motion.p>

          {/* Key Achievement Highlights */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-wrap justify-center gap-6 mb-12 text-sm"
          >
            <div className="flex items-center gap-2 text-neon-green">
              <div className="w-2 h-2 bg-neon-green rounded-full animate-pulse"></div>
              <span>NASA Validated Technology</span>
            </div>
            <div className="flex items-center gap-2 text-neon-cyan">
              <div className="w-2 h-2 bg-neon-cyan rounded-full animate-pulse"></div>
              <span>ISS Compatible Design</span>
            </div>
            <div className="flex items-center gap-2 text-neon-purple">
              <div className="w-2 h-2 bg-neon-purple rounded-full animate-pulse"></div>
              <span>Mars Mission Ready</span>
            </div>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-6 justify-center mb-16"
          >
            <button className="btn-primary flex items-center gap-3 text-lg">
              <Play size={20} />
              {t.hero.ctaPrimary}
            </button>
            <button className="btn-secondary flex items-center gap-3 text-lg">
              <Calculator size={20} />
              {t.hero.ctaSecondary}
            </button>
          </motion.div>

          {/* Metrics Cards */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto"
          >
            {metrics.map((metric, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.05 }}
                className={`glass-card p-6 ${metric.border} hover:shadow-lg transition-all duration-300`}
              >
                <div className={`text-3xl font-bold font-mono ${metric.color} mb-2`}>
                  {metric.value}
                </div>
                <div className="text-gray-300 text-sm">
                  {metric.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-6 h-10 border-2 border-neon-cyan rounded-full flex justify-center"
        >
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-1 h-3 bg-neon-cyan rounded-full mt-2"
          />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;