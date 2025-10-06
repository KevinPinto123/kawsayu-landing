import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Mail, CheckCircle } from 'lucide-react';

const CallToAction = () => {
  const [email, setEmail] = useState('');
  const [partnership, setPartnership] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate form submission
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  const partners = [
    { name: "NASA", logo: "🚀", status: "En conversaciones" },
    { name: "ESA", logo: "🇪🇺", status: "En conversaciones" },
    { name: "SpaceX", logo: "🛸", status: "En conversaciones" }
  ];

  return (
    <section id="contact" className="section-padding relative overflow-hidden">
      {/* Earth from orbit background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/30 via-space-dark to-green-900/20">
          <motion.div
            animate={{ 
              backgroundPosition: ['0% 0%', '100% 100%'],
            }}
            transition={{ 
              duration: 30, 
              repeat: Infinity, 
              ease: "linear" 
            }}
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage: `radial-gradient(circle at 20% 80%, #06b6d4 0%, transparent 50%),
                               radial-gradient(circle at 80% 20%, #10b981 0%, transparent 50%)`
            }}
          />
        </div>
      </div>

      <div className="container-max relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-bold font-space mb-6">
            Únete a la Revolución de la
            <br />
            <span className="gradient-text">Agricultura Espacial</span>
          </h2>
          <p className="text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
            KAWSAYU está construyendo la infraestructura alimentaria para las próximas décadas de exploración humana
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto"
        >
          <div className="glass-card p-8 border-neon-cyan/30">
            {!submitted ? (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-white font-semibold mb-3">
                    Accede a la Demo Completa
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="tu@email.com"
                      className="w-full pl-12 pr-4 py-4 bg-black/20 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:border-neon-cyan focus:outline-none transition-colors"
                      required
                    />
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    id="partnership"
                    checked={partnership}
                    onChange={(e) => setPartnership(e.target.checked)}
                    className="w-5 h-5 text-neon-cyan bg-black/20 border-white/20 rounded focus:ring-neon-cyan focus:ring-2"
                  />
                  <label htmlFor="partnership" className="text-gray-300">
                    Quiero información sobre partnership
                  </label>
                </div>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  type="submit"
                  className="w-full btn-primary flex items-center justify-center gap-3 text-lg py-4"
                >
                  Acceder a Demo Completa
                  <ArrowRight size={20} />
                </motion.button>
              </form>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-8"
              >
                <CheckCircle className="w-16 h-16 text-neon-green mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-white mb-2">
                  ¡Gracias por tu interés!
                </h3>
                <p className="text-gray-300">
                  Te contactaremos pronto con acceso exclusivo a la demo completa
                </p>
              </motion.div>
            )}
          </div>
        </motion.div>

        {/* Partners */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <p className="text-gray-400 mb-8">Conversaciones activas con:</p>
          <div className="flex justify-center items-center gap-12 flex-wrap">
            {partners.map((partner, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.1 }}
                className="flex flex-col items-center gap-2"
              >
                <div className="text-4xl">{partner.logo}</div>
                <div className="text-white font-semibold">{partner.name}</div>
                <div className="text-xs text-gray-400">{partner.status}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CallToAction;