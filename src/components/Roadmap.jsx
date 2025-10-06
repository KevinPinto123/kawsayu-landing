import { motion } from 'framer-motion';
import { CheckCircle, Clock, Calendar, Target, Rocket, Building, Users, Briefcase } from 'lucide-react';

const Roadmap = () => {
  const timeline = [
    {
      quarter: "2025 Q2",
      title: "Plataforma Digital MVP",
      status: "completed",
      investment: "$0",
      icon: CheckCircle,
      color: "text-neon-green"
    },
    {
      quarter: "2025 Q3", 
      title: "Prototipo Terrestre",
      status: "in-progress",
      investment: "$30K",
      icon: Clock,
      color: "text-yellow-400"
    },
    {
      quarter: "2026 Q1",
      title: "Tests Cámara Vacío",
      status: "planned",
      investment: "$80K", 
      icon: Calendar,
      color: "text-gray-400"
    },
    {
      quarter: "2026 Q4",
      title: "Vuelo Parabólico",
      status: "planned",
      investment: "$150K",
      icon: Calendar,
      color: "text-gray-400"
    },
    {
      quarter: "2027 Q3",
      title: "Módulo Orbital Demo ISS",
      status: "target",
      investment: "$3.2M",
      icon: Target,
      color: "text-neon-cyan"
    },
    {
      quarter: "2028",
      title: "Despliegue Comercial",
      status: "target",
      investment: "$15M+",
      icon: Rocket,
      color: "text-neon-purple"
    }
  ];

  const businessModels = [
    {
      title: "Infraestructura Dedicada",
      icon: Building,
      client: "Agencias Espaciales",
      price: "$15.7M CAPEX + $400K/año OPEX",
      benefit: "Control total, personalización completa",
      color: "border-neon-green/50",
      bgColor: "bg-green-500/5"
    },
    {
      title: "Suscripción Compartida", 
      icon: Users,
      client: "Universidades, Startups",
      price: "$180K/trimestre",
      benefit: "Sin inversión inicial, flexible",
      color: "border-neon-cyan/50",
      bgColor: "bg-cyan-500/5"
    },
    {
      title: "Servicios Premium",
      icon: Briefcase,
      client: "Misiones Especializadas",
      price: "Consultoría: $75K/misión",
      benefit: "Desarrollo cultivos custom, experiencias turismo",
      color: "border-neon-purple/50",
      bgColor: "bg-purple-500/5"
    }
  ];

  return (
    <section id="roadmap" className="section-padding bg-gradient-to-b from-space-dark to-gray-900">
      <div className="container-max">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold font-space mb-6">
            <span className="gradient-text">Roadmap</span> & Business Model
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Estrategia de desarrollo y modelos de monetización escalables
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="mb-20">
          <h3 className="text-2xl font-bold text-white mb-8 text-center">
            Timeline de Desarrollo
          </h3>
          
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-neon-green via-neon-cyan to-neon-purple opacity-30 transform -translate-y-1/2 hidden lg:block"></div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
              {timeline.map((item, index) => {
                const IconComponent = item.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="relative"
                  >
                    <div className="glass-card p-4 text-center hover:shadow-lg transition-all duration-300">
                      <div className={`w-12 h-12 mx-auto mb-3 rounded-full flex items-center justify-center ${
                        item.status === 'completed' ? 'bg-green-500/20' :
                        item.status === 'in-progress' ? 'bg-yellow-500/20' :
                        item.status === 'target' ? 'bg-cyan-500/20' : 'bg-gray-500/20'
                      }`}>
                        <IconComponent className={`w-6 h-6 ${item.color}`} />
                      </div>
                      
                      <div className="text-sm font-semibold text-neon-cyan mb-1">
                        {item.quarter}
                      </div>
                      
                      <h4 className="text-white font-medium mb-2 text-sm leading-tight">
                        {item.title}
                      </h4>
                      
                      <div className="text-xs text-gray-400">
                        {item.investment}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Business Models */}
        <div>
          <h3 className="text-2xl font-bold text-white mb-8 text-center">
            Modelos de Ingreso
          </h3>
          
          <div className="grid md:grid-cols-3 gap-8">
            {businessModels.map((model, index) => {
              const IconComponent = model.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.02, y: -5 }}
                  className={`glass-card p-6 ${model.color} ${model.bgColor} hover:shadow-xl transition-all duration-300`}
                >
                  <div className="flex items-center gap-3 mb-4">
                    <IconComponent className="w-8 h-8 text-neon-cyan" />
                    <h4 className="text-xl font-bold text-white">
                      {model.title}
                    </h4>
                  </div>
                  
                  <div className="space-y-3">
                    <div>
                      <span className="text-sm text-gray-400">Cliente:</span>
                      <p className="text-white font-medium">{model.client}</p>
                    </div>
                    
                    <div>
                      <span className="text-sm text-gray-400">Precio:</span>
                      <p className="text-neon-green font-mono text-sm">{model.price}</p>
                    </div>
                    
                    <div>
                      <span className="text-sm text-gray-400">Beneficio:</span>
                      <p className="text-gray-300 text-sm leading-relaxed">{model.benefit}</p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Investment Summary */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
          className="mt-16"
        >
          <div className="glass-card p-8 border-neon-cyan/30 text-center">
            <h3 className="text-2xl font-bold text-white mb-4">
              Inversión Total Requerida
            </h3>
            <div className="grid md:grid-cols-3 gap-6">
              <div>
                <div className="text-3xl font-bold font-mono text-neon-green mb-2">
                  $260K
                </div>
                <p className="text-gray-300">Fase I: Desarrollo & Testing</p>
              </div>
              <div>
                <div className="text-3xl font-bold font-mono text-neon-cyan mb-2">
                  $3.2M
                </div>
                <p className="text-gray-300">Fase II: Demo Orbital</p>
              </div>
              <div>
                <div className="text-3xl font-bold font-mono text-neon-purple mb-2">
                  $15M+
                </div>
                <p className="text-gray-300">Fase III: Comercialización</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Roadmap;