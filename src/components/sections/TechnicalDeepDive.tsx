import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { WaveformIcon, SensorIcon } from '@/components/icons/MedicalIcons';
import { 
  Code, 
  Cpu, 
  Smartphone, 
  Cloud, 
  GitBranch, 
  Download,
  FileCode,
  Database,
  Wifi,
  ExternalLink,
  Calendar
} from 'lucide-react';

const architectureLayers = [
  {
    name: 'Hardware Layer',
    icon: <Cpu className="w-5 h-5" />,
    color: 'bg-primary',
    components: ['ESP32-WROOM-32', 'MAX30102', 'PCG Mic', 'MPU6050', 'LiPo Battery'],
    tech: 'C++, ESP-IDF, FreeRTOS',
  },
  {
    name: 'Firmware',
    icon: <FileCode className="w-5 h-5" />,
    color: 'bg-accent',
    components: ['Signal Acquisition', 'BLE GATT Server', 'Power Management', 'OTA Updates'],
    tech: 'Arduino Framework, BLE Stack',
  },
  {
    name: 'Mobile App',
    icon: <Smartphone className="w-5 h-5" />,
    color: 'bg-medical-blue',
    components: ['React Native', 'BLE Manager', 'SQLite Cache', 'Push Notifications'],
    tech: 'TypeScript, React Native',
  },
  {
    name: 'Cloud Backend',
    icon: <Cloud className="w-5 h-5" />,
    color: 'bg-status-safe',
    components: ['FastAPI', 'TensorFlow Serving', 'PostgreSQL', 'Redis Cache'],
    tech: 'Python, Docker, Kubernetes',
  },
];

const bomItems = [
  { component: 'ESP32-WROOM-32', qty: 1, cost: '₹350', supplier: 'Espressif' },
  { component: 'MAX30102 Module', qty: 1, cost: '₹180', supplier: 'Maxim' },
  { component: 'MEMS Microphone', qty: 1, cost: '₹120', supplier: 'InvenSense' },
  { component: 'MPU6050 IMU', qty: 1, cost: '₹85', supplier: 'TDK' },
  { component: 'LiPo Battery 1000mAh', qty: 1, cost: '₹250', supplier: 'Generic' },
  { component: 'PCB + Assembly', qty: 1, cost: '₹400', supplier: 'Custom' },
  { component: 'Enclosure (3D Print)', qty: 1, cost: '₹150', supplier: 'In-house' },
  { component: 'Belt + Strap', qty: 1, cost: '₹200', supplier: 'Textile' },
  { component: 'Miscellaneous', qty: 1, cost: '₹265', supplier: 'Various' },
];

const timeline = [
  { month: 'Month 1', title: 'Research & Design', tasks: ['Literature review', 'Sensor selection', 'Circuit design'], commits: 47 },
  { month: 'Month 2', title: 'Prototype Development', tasks: ['PCB fabrication', 'Firmware development', 'App scaffold'], commits: 89 },
  { month: 'Month 3', title: 'ML & Integration', tasks: ['Model training', 'Cloud deployment', 'Testing'], commits: 112 },
];

const signalProcessingSteps = [
  { name: 'Raw Signal', description: 'PPG/PCG acquisition at 500Hz' },
  { name: 'Bandpass Filter', description: '0.5-40Hz for FHR extraction' },
  { name: 'Peak Detection', description: 'Pan-Tompkins algorithm' },
  { name: 'HRV Features', description: 'SDNN, RMSSD, LF/HF calculation' },
  { name: 'ML Inference', description: 'Random Forest classification' },
];

const TechnicalDeepDive: React.FC = () => {
  const totalBOM = bomItems.reduce((sum, item) => sum + parseInt(item.cost.replace(/[₹,]/g, '')), 0);

  return (
    <section id="technical" className="py-20 bg-gradient-to-b from-muted/30 via-background to-muted/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full text-primary text-sm font-medium mb-4">
            <Code className="w-4 h-4" />
            <span>Technical Details</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
            Technical Deep-Dive
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Academic-grade documentation of the complete system architecture
          </p>
        </div>

        {/* Signal Processing Pipeline */}
        <Card className="p-8 rounded-2xl mb-12">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center">
              <WaveformIcon className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground">Signal Processing Pipeline</h3>
              <p className="text-sm text-muted-foreground">From raw sensor data to risk score</p>
            </div>
          </div>

          <div className="flex flex-wrap justify-between items-center gap-4 relative">
            {signalProcessingSteps.map((step, index) => (
              <React.Fragment key={step.name}>
                <div className="flex-1 min-w-[150px] text-center">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-2 relative">
                    <span className="text-primary font-bold">{index + 1}</span>
                    {index < signalProcessingSteps.length - 1 && (
                      <div className="absolute left-full w-full h-0.5 bg-primary/20" />
                    )}
                  </div>
                  <h4 className="font-medium text-sm">{step.name}</h4>
                  <p className="text-xs text-muted-foreground">{step.description}</p>
                </div>
              </React.Fragment>
            ))}
          </div>

          {/* Waveform Visualization */}
          <div className="mt-8 bg-muted/30 rounded-xl p-4">
            <svg className="w-full h-24" viewBox="0 0 800 80">
              {/* Raw Signal */}
              <g className="text-muted-foreground opacity-30">
                <path
                  d="M0,40 Q20,30 40,40 T80,40 Q100,20 120,40 T160,40 Q180,50 200,40 T240,40 Q260,25 280,40 T320,40 Q340,55 360,40 T400,40 Q420,30 440,40 T480,40 Q500,45 520,40 T560,40 Q580,25 600,40 T640,40 Q660,50 680,40 T720,40 Q740,35 760,40 T800,40"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1"
                />
              </g>
              {/* Processed Signal */}
              <path
                d="M0,40 L30,40 L35,25 L40,55 L45,35 L50,45 L55,40 L100,40 L105,25 L110,55 L115,35 L120,45 L125,40 L170,40 L175,25 L180,55 L185,35 L190,45 L195,40 L240,40 L245,25 L250,55 L255,35 L260,45 L265,40 L310,40 L315,25 L320,55 L325,35 L330,45 L335,40 L380,40 L385,25 L390,55 L395,35 L400,45 L405,40 L450,40 L455,25 L460,55 L465,35 L470,45 L475,40 L520,40 L525,25 L530,55 L535,35 L540,45 L545,40 L590,40 L595,25 L600,55 L605,35 L610,45 L615,40 L660,40 L665,25 L670,55 L675,35 L680,45 L685,40 L730,40 L735,25 L740,55 L745,35 L750,45 L755,40 L800,40"
                fill="none"
                stroke="hsl(var(--primary))"
                strokeWidth="2"
              />
              {/* Peak markers */}
              {[35, 105, 175, 245, 315, 385, 455, 525, 595, 665, 735].map((x) => (
                <circle key={x} cx={x} cy={25} r="3" fill="hsl(var(--accent))" />
              ))}
            </svg>
            <div className="flex justify-between text-xs text-muted-foreground mt-2">
              <span>0s</span>
              <span>Raw Signal (gray) → Processed FHR (teal) → Peaks (orange)</span>
              <span>10s</span>
            </div>
          </div>
        </Card>

        {/* Architecture Diagram */}
        <div className="grid lg:grid-cols-4 gap-4 mb-12">
          {architectureLayers.map((layer, index) => (
            <Card key={layer.name} className="p-6 rounded-2xl relative overflow-hidden">
              {index < architectureLayers.length - 1 && (
                <div className="absolute top-1/2 -right-2 w-4 h-4 bg-primary/20 rounded-full hidden lg:flex items-center justify-center z-10">
                  <div className="w-2 h-2 bg-primary rounded-full" />
                </div>
              )}
              <div className={`w-12 h-12 ${layer.color} text-white rounded-xl flex items-center justify-center mb-4`}>
                {layer.icon}
              </div>
              <h4 className="font-semibold mb-2">{layer.name}</h4>
              <p className="text-xs text-primary mb-3">{layer.tech}</p>
              <ul className="space-y-1">
                {layer.components.map((comp) => (
                  <li key={comp} className="text-sm text-muted-foreground flex items-center gap-2">
                    <div className="w-1 h-1 bg-muted-foreground rounded-full" />
                    {comp}
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>

        {/* Bill of Materials */}
        <Card className="p-6 rounded-2xl mb-12">
          <Accordion type="single" collapsible>
            <AccordionItem value="bom" className="border-none">
              <AccordionTrigger className="hover:no-underline">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-accent/10 rounded-xl flex items-center justify-center">
                    <SensorIcon className="w-5 h-5 text-accent" />
                  </div>
                  <div className="text-left">
                    <h3 className="font-semibold text-foreground">Bill of Materials (BoM)</h3>
                    <p className="text-sm text-muted-foreground">Total: ₹{totalBOM.toLocaleString()} per unit</p>
                  </div>
                </div>
              </AccordionTrigger>
              <AccordionContent>
                <div className="mt-4 overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-2 font-medium">Component</th>
                        <th className="text-center py-2 font-medium">Qty</th>
                        <th className="text-right py-2 font-medium">Cost</th>
                        <th className="text-right py-2 font-medium">Supplier</th>
                      </tr>
                    </thead>
                    <tbody>
                      {bomItems.map((item) => (
                        <tr key={item.component} className="border-b border-muted">
                          <td className="py-2">{item.component}</td>
                          <td className="text-center py-2">{item.qty}</td>
                          <td className="text-right py-2">{item.cost}</td>
                          <td className="text-right py-2 text-muted-foreground">{item.supplier}</td>
                        </tr>
                      ))}
                      <tr className="font-semibold">
                        <td className="py-2" colSpan={2}>Total</td>
                        <td className="text-right py-2">₹{totalBOM.toLocaleString()}</td>
                        <td></td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </Card>

        {/* Development Timeline */}
        <Card className="p-8 rounded-2xl mb-12">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-medical-blue/10 rounded-xl flex items-center justify-center">
              <GitBranch className="w-5 h-5 text-medical-blue" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground">Development Timeline</h3>
              <p className="text-sm text-muted-foreground">3-month project journey</p>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {timeline.map((phase, index) => (
              <div key={phase.month} className="relative">
                {index < timeline.length - 1 && (
                  <div className="absolute top-4 left-full w-full h-0.5 bg-primary/20 hidden md:block" />
                )}
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-bold">
                    {index + 1}
                  </div>
                  <div>
                    <h4 className="font-semibold">{phase.month}</h4>
                    <p className="text-sm text-primary">{phase.title}</p>
                  </div>
                </div>
                <ul className="space-y-2 ml-11">
                  {phase.tasks.map((task) => (
                    <li key={task} className="text-sm text-muted-foreground flex items-center gap-2">
                      <Calendar className="w-3 h-3" />
                      {task}
                    </li>
                  ))}
                </ul>
                <div className="ml-11 mt-3 flex items-center gap-2 text-xs text-muted-foreground">
                  <GitBranch className="w-3 h-3" />
                  {phase.commits} commits
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Download Resources */}
        <div className="grid md:grid-cols-3 gap-6">
          <Card className="p-6 rounded-2xl text-center hover-scale cursor-pointer">
            <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Download className="w-6 h-6 text-primary" />
            </div>
            <h4 className="font-semibold mb-2">Sample Dataset</h4>
            <p className="text-sm text-muted-foreground mb-4">CTG recordings with annotations</p>
            <Button variant="outline" size="sm">
              Download CSV
            </Button>
          </Card>
          <Card className="p-6 rounded-2xl text-center hover-scale cursor-pointer">
            <div className="w-12 h-12 bg-accent/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <FileCode className="w-6 h-6 text-accent" />
            </div>
            <h4 className="font-semibold mb-2">Technical Docs</h4>
            <p className="text-sm text-muted-foreground mb-4">API reference & integration guide</p>
            <Button variant="outline" size="sm">
              View Docs
            </Button>
          </Card>
          <Card className="p-6 rounded-2xl text-center hover-scale cursor-pointer">
            <div className="w-12 h-12 bg-medical-blue/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <ExternalLink className="w-6 h-6 text-medical-blue" />
            </div>
            <h4 className="font-semibold mb-2">GitHub Repo</h4>
            <p className="text-sm text-muted-foreground mb-4">Open-source firmware & app code</p>
            <Button variant="outline" size="sm">
              View on GitHub
            </Button>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default TechnicalDeepDive;
