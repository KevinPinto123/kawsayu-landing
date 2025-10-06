import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Activity, Droplet, Zap, Satellite, AlertCircle, CheckCircle } from 'lucide-react';

const LiveDashboard = () => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [harvestCount, setHarvestCount] = useState(847);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
      // Simulate harvest counter increment
      if (Math.random() > 0.98) {
        setHarvestCount(prev => prev + Math.floor(Math.random() * 3) + 1);
      }
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const kpis = [
    {
      icon: Activity,
      label: "Cosecha Total",
      value: `${harvestCount} kg`,
      color: "text-neon-green",
      bgColor: "bg-green-500/10"
    },
    {
      icon: Droplet,
      label: "Consumo Agua",
      value: "12.4 L/día",
      color: "text-blue-400",
      bgColor: "bg-blue-500/10"
    },
    {
      icon: Zap,
      label: "Eficiencia Energética",
      value: "94%",
      color: "text-yellow-400",
      bgColor: "bg-yellow-500/10"
    },
    {
      icon: Satellite,
      label: "Módulos Activos",
      value: "3/3",
      color: "text-neon-cyan",
      bgColor: "bg-cyan-500/10"
    }
  ];

  const environmentalParams = [
    {
      label: "Temperatura",
      value: 22,
      unit: "°C",
      range: [20, 24],
      color: "bg-neon-cyan"
    },
    {
      label: "Humedad",
      value: 65,
      unit: "%",
      range: [60, 70],
      color: "bg-blue-400"
    },
    {
      label: "CO₂",
      value: 950,
      unit: "ppm",
      range: [800, 1200],
      color: "bg-green-400"
    },
    {
      label: "pH Nutrientes",
      value: 6.2,
      unit: "",
      range: [6.0, 6.5],
      color: "bg-purple-400"
    }
  ];

  const generateChartData = () => {
    return Array.from({ length: 30 }, (_, i) => ({
      day: i + 1,
      harvest: Math.random() * 15 + 5,
      temperature: Math.random() * 4 + 20,
      alerts: Math.random() > 0.9 ? 1 : 0
    }));
  };

  const chartData = generateChartData();

  return (
    <section id="dashboard" className="section-padding bg-gradient-to-b from-space-dark to-gray-900">
      <div className="container-max">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold font-space mb-6">
            Dashboard <span className="gradient-text">En Vivo</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Monitoreo en tiempo real de todos los sistemas KAWSAYU
          </p>
        </motion.div>

        <div className="glass-card p-8 border border-neon-cyan/30">
          {/* Header */}
          <div className="flex justify-between items-center mb-8">
            <div>
              <h3 className="text-2xl font-bold text-white">KAWSAYU Control Center</h3>
              <p className="text-gray-400">
                {currentTime.toLocaleString()} UTC | ISS Module Bay 3
              </p>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-neon-green rounded-full animate-pulse"></div>
              <span className="text-neon-green font-semibold">ONLINE</span>
            </div>
          </div>

          {/* KPIs */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {kpis.map((kpi, index) => {
              const IconComponent = kpi.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className={`${kpi.bgColor} p-4 rounded-lg border border-white/10`}
                >
                  <div className="flex items-center gap-3 mb-2">
                    <IconComponent className={`w-5 h-5 ${kpi.color}`} />
                    <span className="text-gray-300 text-sm">{kpi.label}</span>
                  </div>
                  <div className={`text-2xl font-bold font-mono ${kpi.color}`}>
                    {kpi.value}
                  </div>
                </motion.div>
              );
            })}
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Chart */}
            <div className="lg:col-span-2">
              <h4 className="text-lg font-semibold text-white mb-4">
                Producción Últimos 30 Días
              </h4>
              <div className="bg-black/20 p-4 rounded-lg">
                <div className="relative h-48">
                  <svg className="w-full h-full" viewBox="0 0 600 150">
                    {/* Grid */}
                    {[0, 1, 2, 3, 4].map(i => (
                      <line
                        key={i}
                        x1="40"
                        y1={30 + i * 24}
                        x2="560"
                        y2={30 + i * 24}
                        stroke="#374151"
                        strokeWidth="1"
                        opacity="0.3"
                      />
                    ))}
                    
                    {/* Harvest line */}
                    <polyline
                      fill="none"
                      stroke="#10b981"
                      strokeWidth="2"
                      points={chartData.map((point, i) => 
                        `${40 + (i * 520 / 29)},${130 - (point.harvest * 80 / 20)}`
                      ).join(' ')}
                    />
                    
                    {/* Temperature line */}
                    <polyline
                      fill="none"
                      stroke="#06b6d4"
                      strokeWidth="2"
                      points={chartData.map((point, i) => 
                        `${40 + (i * 520 / 29)},${130 - ((point.temperature - 18) * 80 / 8)}`
                      ).join(' ')}
                    />
                    
                    {/* Alert points */}
                    {chartData.map((point, i) => 
                      point.alerts > 0 && (
                        <circle
                          key={i}
                          cx={40 + (i * 520 / 29)}
                          cy={130 - (point.harvest * 80 / 20)}
                          r="3"
                          fill="#ef4444"
                        />
                      )
                    )}
                  </svg>
                </div>
                
                <div className="flex justify-center gap-6 mt-4">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-1 bg-neon-green"></div>
                    <span className="text-gray-300 text-sm">Cosecha (kg)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-1 bg-neon-cyan"></div>
                    <span className="text-gray-300 text-sm">Temperatura (°C)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-red-400 rounded-full"></div>
                    <span className="text-gray-300 text-sm">Alertas</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Environmental Parameters */}
            <div>
              <h4 className="text-lg font-semibold text-white mb-4">
                Parámetros Ambientales
              </h4>
              <div className="space-y-4">
                {environmentalParams.map((param, index) => {
                  const percentage = ((param.value - param.range[0]) / (param.range[1] - param.range[0])) * 100;
                  const isInRange = param.value >= param.range[0] && param.value <= param.range[1];
                  
                  return (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                      viewport={{ once: true }}
                      className="bg-black/20 p-3 rounded-lg"
                    >
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-gray-300 text-sm">{param.label}</span>
                        <span className="text-white font-mono">
                          {param.value}{param.unit}
                        </span>
                      </div>
                      
                      <div className="relative h-2 bg-gray-700 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${Math.min(percentage, 100)}%` }}
                          transition={{ duration: 1, delay: index * 0.1 }}
                          viewport={{ once: true }}
                          className={`h-full ${param.color} rounded-full`}
                        />
                        
                        {/* Optimal range indicator */}
                        <div 
                          className="absolute top-0 h-full border-l-2 border-r-2 border-white/30"
                          style={{
                            left: '0%',
                            right: '0%',
                            width: '100%'
                          }}
                        />
                      </div>
                      
                      <div className="flex justify-between text-xs text-gray-400 mt-1">
                        <span>{param.range[0]}{param.unit}</span>
                        <span className={isInRange ? 'text-neon-green' : 'text-red-400'}>
                          {isInRange ? 'ÓPTIMO' : 'FUERA DE RANGO'}
                        </span>
                        <span>{param.range[1]}{param.unit}</span>
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              {/* Alerts Panel */}
              <div className="mt-6">
                <h4 className="text-lg font-semibold text-white mb-4">Estado del Sistema</h4>
                <div className="space-y-2">
                  <div className="flex items-center gap-3 p-2 bg-green-500/10 rounded-lg">
                    <CheckCircle className="w-4 h-4 text-neon-green" />
                    <span className="text-gray-300 text-sm">Todos los sistemas operacionales</span>
                  </div>
                  <div className="flex items-center gap-3 p-2 bg-blue-500/10 rounded-lg">
                    <Activity className="w-4 h-4 text-blue-400" />
                    <span className="text-gray-300 text-sm">Próxima cosecha: Módulo 2 - 4 días</span>
                  </div>
                  <div className="flex items-center gap-3 p-2 bg-orange-500/10 rounded-lg">
                    <AlertCircle className="w-4 h-4 text-orange-400" />
                    <span className="text-gray-300 text-sm">Mantenimiento programado: 12 días</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LiveDashboard;