import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { SensorIcon, BeltIcon, CloudMLIcon } from '@/components/icons/MedicalIcons';
import { Cpu, Wifi, Bluetooth, Radio, ChevronRight, Smartphone, Cloud, AlertTriangle } from 'lucide-react';

interface SensorSpec {
  name: string;
  description: string;
  specs: string[];
  icon: React.ReactNode;
}

const sensors: SensorSpec[] = [
  {
    name: 'ESP32-WROOM-32',
    description: 'Main microcontroller with BLE & WiFi',
    specs: ['240MHz Dual Core', '520KB SRAM', 'BLE 4.2 + WiFi', 'Ultra-low power'],
    icon: <Cpu className="w-8 h-8" />,
  },
  {
    name: 'MAX30102',
    description: 'Pulse oximetry & heart rate sensor',
    specs: ['PPG Sensor', '18-bit ADC', 'Red + IR LEDs', 'I2C Interface'],
    icon: <Radio className="w-8 h-8" />,
  },
  {
    name: 'PCG Microphone',
    description: 'Phonocardiogram for fetal heart sounds',
    specs: ['MEMS Microphone', '20Hz-20kHz Range', 'High SNR', 'Low noise floor'],
    icon: <SensorIcon className="w-8 h-8" />,
  },
  {
    name: 'MPU6050 IMU',
    description: 'Accelerometer for fetal movement',
    specs: ['6-axis Motion', '±16g Accel', '±2000°/s Gyro', '16-bit ADC'],
    icon: <BeltIcon className="w-8 h-8" />,
  },
];

const pipelineSteps = [
  {
    title: 'Wearable Belt',
    description: 'Non-invasive sensors capture vital signs',
    icon: <BeltIcon className="w-6 h-6" />,
    color: 'bg-primary',
  },
  {
    title: 'Phone App',
    description: 'BLE connection & local processing',
    icon: <Smartphone className="w-6 h-6" />,
    color: 'bg-accent',
  },
  {
    title: 'Cloud ML',
    description: 'TensorFlow models analyze signals',
    icon: <Cloud className="w-6 h-6" />,
    color: 'bg-medical-blue',
  },
  {
    title: 'Risk Score',
    description: 'FBPRI assessment in real-time',
    icon: <AlertTriangle className="w-6 h-6" />,
    color: 'bg-status-warning',
  },
];

const SensorIntegration: React.FC = () => {
  const [flippedCard, setFlippedCard] = useState<number | null>(null);

  return (
    <section id="sensors" className="py-20 bg-gradient-to-b from-muted/30 via-background to-muted/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent/10 rounded-full text-accent text-sm font-medium mb-4">
            <SensorIcon className="w-4 h-4" />
            <span>Hardware Innovation</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
            Sensor Integration
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Medical-grade IoT components working together to provide accurate, continuous monitoring
          </p>
        </div>

        {/* How It Works Pipeline */}
        <div className="mb-16">
          <h3 className="text-xl font-semibold text-center mb-8">How It Works</h3>
          <div className="flex flex-wrap justify-center items-center gap-4">
            {pipelineSteps.map((step, index) => (
              <React.Fragment key={step.title}>
                <div className="glass-card p-6 rounded-2xl text-center hover-scale cursor-pointer min-w-[180px]">
                  <div className={`w-14 h-14 ${step.color} rounded-2xl flex items-center justify-center mx-auto mb-3 text-white shadow-lg`}>
                    {step.icon}
                  </div>
                  <h4 className="font-semibold text-foreground mb-1">{step.title}</h4>
                  <p className="text-sm text-muted-foreground">{step.description}</p>
                </div>
                {index < pipelineSteps.length - 1 && (
                  <ChevronRight className="w-6 h-6 text-muted-foreground hidden md:block" />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* Animated Data Pipeline */}
        <div className="mb-16">
          <Card className="p-8 rounded-2xl bg-gradient-to-r from-primary/5 via-accent/5 to-medical-blue/5 overflow-hidden relative">
            <div className="absolute inset-0">
              <div className="absolute top-1/2 left-0 w-full h-1 bg-gradient-to-r from-primary via-accent to-medical-blue opacity-20" />
              {/* Animated dots */}
              {[...Array(5)].map((_, i) => (
                <div
                  key={i}
                  className="absolute top-1/2 -translate-y-1/2 w-3 h-3 bg-primary rounded-full shadow-glow"
                  style={{
                    animation: 'scan 3s linear infinite',
                    animationDelay: `${i * 0.6}s`,
                  }}
                />
              ))}
            </div>
            
            <div className="relative z-10 grid md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-3">
                  <BeltIcon className="w-8 h-8 text-primary" />
                </div>
                <h4 className="font-semibold">Sensor Data</h4>
                <p className="text-sm text-muted-foreground">PPG, PCG, IMU signals</p>
              </div>
              <div>
                <div className="w-16 h-16 bg-accent/10 rounded-2xl flex items-center justify-center mx-auto mb-3">
                  <Bluetooth className="w-8 h-8 text-accent" />
                </div>
                <h4 className="font-semibold">BLE Transfer</h4>
                <p className="text-sm text-muted-foreground">Low-latency streaming</p>
              </div>
              <div>
                <div className="w-16 h-16 bg-medical-blue/10 rounded-2xl flex items-center justify-center mx-auto mb-3">
                  <Wifi className="w-8 h-8 text-medical-blue" />
                </div>
                <h4 className="font-semibold">Cloud Sync</h4>
                <p className="text-sm text-muted-foreground">Secure HTTPS/MQTT</p>
              </div>
              <div>
                <div className="w-16 h-16 bg-status-safe/10 rounded-2xl flex items-center justify-center mx-auto mb-3">
                  <CloudMLIcon className="w-8 h-8 text-status-safe" />
                </div>
                <h4 className="font-semibold">ML Inference</h4>
                <p className="text-sm text-muted-foreground">TensorFlow Lite</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Sensor Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {sensors.map((sensor, index) => (
            <div
              key={sensor.name}
              className="perspective-1000 cursor-pointer"
              onMouseEnter={() => setFlippedCard(index)}
              onMouseLeave={() => setFlippedCard(null)}
            >
              <div className={`relative transition-all duration-500 transform-style-preserve-3d ${flippedCard === index ? 'rotate-y-180' : ''}`}>
                {/* Front */}
                <Card className={`p-6 rounded-2xl h-64 ${flippedCard === index ? 'invisible' : ''} transition-all duration-300 hover:shadow-xl`}>
                  <div className="h-full flex flex-col">
                    <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center mb-4 text-primary">
                      {sensor.icon}
                    </div>
                    <h4 className="font-semibold text-foreground mb-2">{sensor.name}</h4>
                    <p className="text-sm text-muted-foreground flex-grow">{sensor.description}</p>
                    <div className="text-xs text-primary mt-4">Hover for specs →</div>
                  </div>
                </Card>

                {/* Back */}
                <Card className={`p-6 rounded-2xl h-64 absolute inset-0 rotate-y-180 backface-hidden bg-primary text-primary-foreground ${flippedCard !== index ? 'invisible' : ''}`}>
                  <div className="h-full flex flex-col">
                    <h4 className="font-semibold mb-4">Technical Specs</h4>
                    <ul className="space-y-2 flex-grow">
                      {sensor.specs.map((spec) => (
                        <li key={spec} className="text-sm flex items-center gap-2">
                          <div className="w-1.5 h-1.5 bg-primary-foreground rounded-full" />
                          {spec}
                        </li>
                      ))}
                    </ul>
                    <div className="text-xs opacity-80 mt-4">← Hover to flip back</div>
                  </div>
                </Card>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .perspective-1000 {
          perspective: 1000px;
        }
        .transform-style-preserve-3d {
          transform-style: preserve-3d;
        }
        .rotate-y-180 {
          transform: rotateY(180deg);
        }
        .backface-hidden {
          backface-visibility: hidden;
        }
      `}</style>
    </section>
  );
};

export default SensorIntegration;
