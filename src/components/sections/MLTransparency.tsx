import React from 'react';
import { Card } from '@/components/ui/card';
import { CloudMLIcon } from '@/components/icons/MedicalIcons';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  ResponsiveContainer, 
  Cell,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  Radar,
  PieChart,
  Pie
} from 'recharts';
import { Brain, TrendingUp, CheckCircle, Database, Shield, Zap } from 'lucide-react';

const featureImportance = [
  { feature: 'FHRV', importance: 0.28, fullName: 'Fetal Heart Rate Variability' },
  { feature: 'SDNN', importance: 0.22, fullName: 'Std Dev of NN intervals' },
  { feature: 'RMSSD', importance: 0.18, fullName: 'Root Mean Square of SD' },
  { feature: 'LF/HF', importance: 0.15, fullName: 'Low/High Frequency Ratio' },
  { feature: 'Accel', importance: 0.10, fullName: 'Fetal Accelerations' },
  { feature: 'Decel', importance: 0.07, fullName: 'Fetal Decelerations' },
];

const modelMetrics = [
  { metric: 'Accuracy', value: 94 },
  { metric: 'Sensitivity', value: 96 },
  { metric: 'Specificity', value: 92 },
  { metric: 'PPV', value: 89 },
  { metric: 'NPV', value: 97 },
  { metric: 'F1 Score', value: 92 },
];

const confidenceData = [
  { name: 'Low Risk', value: 75, color: 'hsl(142, 76%, 46%)' },
  { name: 'Medium', value: 18, color: 'hsl(45, 93%, 47%)' },
  { name: 'High Risk', value: 7, color: 'hsl(0, 84%, 60%)' },
];

const liveFeatures = [
  { name: 'FHRV', value: 12.4, unit: 'ms', status: 'normal' },
  { name: 'SDNN', value: 42.8, unit: 'ms', status: 'normal' },
  { name: 'RMSSD', value: 28.3, unit: 'ms', status: 'normal' },
  { name: 'LF/HF', value: 1.24, unit: 'ratio', status: 'normal' },
  { name: 'SampEn', value: 0.89, unit: '', status: 'normal' },
  { name: 'ApEn', value: 0.76, unit: '', status: 'warning' },
];

const MLTransparency: React.FC = () => {
  return (
    <section id="ml-model" className="py-20 bg-gradient-to-b from-background to-muted/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-medical-blue/10 rounded-full text-medical-blue text-sm font-medium mb-4">
            <Brain className="w-4 h-4" />
            <span>Explainable AI</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
            ML Model Transparency
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Understanding how our FBPRI model assesses fetal blood pressure risk through interpretable machine learning
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Feature Importance */}
          <Card className="p-6 rounded-2xl">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">Feature Importance</h3>
                <p className="text-sm text-muted-foreground">FBPRI Model - Random Forest</p>
              </div>
            </div>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={featureImportance} layout="vertical">
                  <XAxis type="number" domain={[0, 0.3]} stroke="hsl(var(--muted-foreground))" fontSize={12} />
                  <YAxis type="category" dataKey="feature" stroke="hsl(var(--muted-foreground))" fontSize={12} width={60} />
                  <Bar dataKey="importance" radius={[0, 4, 4, 0]}>
                    {featureImportance.map((_, index) => (
                      <Cell 
                        key={`cell-${index}`} 
                        fill={`hsl(174, 62%, ${50 - index * 5}%)`}
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-2">
              {featureImportance.slice(0, 4).map((f) => (
                <div key={f.feature} className="text-xs p-2 bg-muted/50 rounded-lg">
                  <span className="font-medium">{f.feature}:</span>
                  <span className="text-muted-foreground ml-1">{f.fullName}</span>
                </div>
              ))}
            </div>
          </Card>

          {/* Model Performance Radar */}
          <Card className="p-6 rounded-2xl">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-accent/10 rounded-xl flex items-center justify-center">
                <CheckCircle className="w-5 h-5 text-accent" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">Model Performance</h3>
                <p className="text-sm text-muted-foreground">Validation Metrics</p>
              </div>
            </div>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart data={modelMetrics}>
                  <PolarGrid stroke="hsl(var(--border))" />
                  <PolarAngleAxis dataKey="metric" stroke="hsl(var(--muted-foreground))" fontSize={11} />
                  <Radar
                    name="Performance"
                    dataKey="value"
                    stroke="hsl(var(--accent))"
                    fill="hsl(var(--accent))"
                    fillOpacity={0.3}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>
            <div className="flex justify-center gap-4 mt-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-status-safe">94%</div>
                <div className="text-xs text-muted-foreground">Accuracy</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">0.96</div>
                <div className="text-xs text-muted-foreground">AUC-ROC</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-accent">92%</div>
                <div className="text-xs text-muted-foreground">F1 Score</div>
              </div>
            </div>
          </Card>

          {/* Live Feature Extraction */}
          <Card className="p-6 rounded-2xl">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-status-safe/10 rounded-xl flex items-center justify-center">
                <Zap className="w-5 h-5 text-status-safe" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">Live Feature Extraction</h3>
                <p className="text-sm text-muted-foreground">Real-time HRV Analysis</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {liveFeatures.map((feature) => (
                <div 
                  key={feature.name}
                  className={`p-4 rounded-xl border ${
                    feature.status === 'normal' 
                      ? 'bg-status-safe/5 border-status-safe/20' 
                      : 'bg-status-warning/5 border-status-warning/20'
                  }`}
                >
                  <div className="flex justify-between items-start mb-1">
                    <span className="text-sm font-medium">{feature.name}</span>
                    <div className={`w-2 h-2 rounded-full ${
                      feature.status === 'normal' ? 'bg-status-safe' : 'bg-status-warning'
                    } animate-pulse`} />
                  </div>
                  <div className="text-2xl font-bold text-foreground">
                    {feature.value}
                    <span className="text-sm font-normal text-muted-foreground ml-1">{feature.unit}</span>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Confidence Distribution */}
          <Card className="p-6 rounded-2xl">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-medical-blue/10 rounded-xl flex items-center justify-center">
                <CloudMLIcon className="w-5 h-5 text-medical-blue" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">Confidence Distribution</h3>
                <p className="text-sm text-muted-foreground">Model Output Analysis</p>
              </div>
            </div>
            <div className="flex items-center gap-8">
              <div className="w-40 h-40">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={confidenceData}
                      cx="50%"
                      cy="50%"
                      innerRadius={40}
                      outerRadius={60}
                      dataKey="value"
                      stroke="none"
                    >
                      {confidenceData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="flex-1 space-y-3">
                {confidenceData.map((item) => (
                  <div key={item.name} className="flex items-center gap-3">
                    <div 
                      className="w-4 h-4 rounded-full" 
                      style={{ backgroundColor: item.color }}
                    />
                    <span className="text-sm flex-1">{item.name}</span>
                    <span className="font-semibold">{item.value}%</span>
                  </div>
                ))}
              </div>
            </div>
          </Card>
        </div>

        {/* Training Data Sources */}
        <div className="mt-12 grid md:grid-cols-3 gap-6">
          <Card className="p-6 rounded-2xl text-center hover-scale cursor-pointer">
            <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Database className="w-6 h-6 text-primary" />
            </div>
            <h4 className="font-semibold mb-2">CTU-UHB Dataset</h4>
            <p className="text-sm text-muted-foreground">552 CTG recordings from Czech Technical University</p>
          </Card>
          <Card className="p-6 rounded-2xl text-center hover-scale cursor-pointer">
            <div className="w-12 h-12 bg-accent/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Database className="w-6 h-6 text-accent" />
            </div>
            <h4 className="font-semibold mb-2">PhysioNet</h4>
            <p className="text-sm text-muted-foreground">Fetal ECG and phonocardiogram databases</p>
          </Card>
          <Card className="p-6 rounded-2xl text-center hover-scale cursor-pointer">
            <div className="w-12 h-12 bg-medical-blue/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Shield className="w-6 h-6 text-medical-blue" />
            </div>
            <h4 className="font-semibold mb-2">Clinical Validation</h4>
            <p className="text-sm text-muted-foreground">IRB-approved trials at partner hospitals</p>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default MLTransparency;
