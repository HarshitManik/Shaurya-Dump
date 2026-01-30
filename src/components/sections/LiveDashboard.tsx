import React, { useEffect, useState, useMemo } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { HeartbeatIcon, BabyIcon } from '@/components/icons/MedicalIcons';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';
import { Activity, Heart, Thermometer, Droplets, Baby, AlertCircle, Play, Pause } from 'lucide-react';

interface DataPoint {
  time: string;
  fhr: number;
  maternal: number;
  contraction: number;
}

const LiveDashboard: React.FC = () => {
  const [isLive, setIsLive] = useState(true);
  const [kickCount, setKickCount] = useState(0);
  const [riskStatus, setRiskStatus] = useState<'safe' | 'warning' | 'danger'>('safe');
  const [data, setData] = useState<DataPoint[]>([]);

  // Generate initial data
  useEffect(() => {
    const initialData: DataPoint[] = [];
    for (let i = 0; i < 30; i++) {
      initialData.push({
        time: `${i}s`,
        fhr: 120 + Math.random() * 40,
        maternal: 70 + Math.random() * 20,
        contraction: Math.sin(i / 5) * 30 + 30,
      });
    }
    setData(initialData);
  }, []);

  // Simulate live data
  useEffect(() => {
    if (!isLive) return;

    const interval = setInterval(() => {
      setData(prev => {
        const newData = [...prev.slice(1)];
        const lastIndex = parseInt(prev[prev.length - 1]?.time || '0');
        newData.push({
          time: `${lastIndex + 1}s`,
          fhr: 120 + Math.random() * 40,
          maternal: 70 + Math.random() * 20,
          contraction: Math.sin((lastIndex + 1) / 5) * 30 + 30,
        });
        return newData;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isLive]);

  const currentFHR = useMemo(() => Math.round(data[data.length - 1]?.fhr || 140), [data]);
  const currentMaternal = useMemo(() => Math.round(data[data.length - 1]?.maternal || 80), [data]);

  const handleKick = () => {
    setKickCount(prev => prev + 1);
  };

  return (
    <section id="dashboard" className="py-20 bg-gradient-to-b from-background via-muted/30 to-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full text-primary text-sm font-medium mb-4">
            <Activity className="w-4 h-4" />
            <span>Real-Time Monitoring</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
            Live Monitoring Dashboard
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Medical-grade visualization of maternal and fetal vital signs with real-time risk assessment
          </p>
        </div>

        {/* Status Bar */}
        <div className="flex items-center justify-between mb-6 p-4 glass-card rounded-2xl">
          <div className="flex items-center gap-4">
            <div className={`w-4 h-4 rounded-full ${isLive ? 'bg-status-safe animate-pulse' : 'bg-muted'}`} />
            <span className="font-medium">{isLive ? 'Live Session' : 'Paused'}</span>
            <span className="text-muted-foreground text-sm">• Session ID: MFH-2024-0142</span>
          </div>
          <div className="flex items-center gap-3">
            <Button 
              variant={isLive ? "status-warning" : "status-safe"} 
              size="sm"
              onClick={() => setIsLive(!isLive)}
            >
              {isLive ? <Pause className="w-4 h-4 mr-2" /> : <Play className="w-4 h-4 mr-2" />}
              {isLive ? 'Pause' : 'Resume'}
            </Button>
          </div>
        </div>

        {/* Risk Indicator */}
        <div className="mb-8">
          <Card className={`p-6 border-2 ${
            riskStatus === 'safe' ? 'border-status-safe bg-status-safe/5' :
            riskStatus === 'warning' ? 'border-status-warning bg-status-warning/5' :
            'border-status-danger bg-status-danger/5'
          } rounded-2xl`}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className={`w-16 h-16 rounded-full flex items-center justify-center ${
                  riskStatus === 'safe' ? 'status-safe' :
                  riskStatus === 'warning' ? 'status-warning' :
                  'status-danger'
                } animate-pulse-glow`}>
                  {riskStatus === 'safe' ? (
                    <Heart className="w-8 h-8 text-white" />
                  ) : (
                    <AlertCircle className="w-8 h-8 text-white" />
                  )}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-foreground">
                    {riskStatus === 'safe' ? 'Normal - Low Risk' :
                     riskStatus === 'warning' ? 'Caution - Moderate Risk' :
                     'Alert - High Risk'}
                  </h3>
                  <p className="text-muted-foreground">
                    All vital parameters within expected ranges
                  </p>
                </div>
              </div>
              <div className="flex gap-2">
                <Button variant="ghost" size="sm" onClick={() => setRiskStatus('safe')}>Safe</Button>
                <Button variant="ghost" size="sm" onClick={() => setRiskStatus('warning')}>Warning</Button>
                <Button variant="ghost" size="sm" onClick={() => setRiskStatus('danger')}>Danger</Button>
              </div>
            </div>
          </Card>
        </div>

        {/* Main Dashboard Grid */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Fetal Metrics Panel */}
          <div className="lg:col-span-2 space-y-6">
            {/* FHR Chart */}
            <Card className="p-6 rounded-2xl">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center">
                    <HeartbeatIcon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">Fetal Heart Rate</h3>
                    <p className="text-sm text-muted-foreground">120-160 bpm baseline</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-3xl font-bold text-primary">{currentFHR}</div>
                  <div className="text-sm text-muted-foreground">bpm</div>
                </div>
              </div>
              <div className="h-48">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={data}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis dataKey="time" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                    <YAxis domain={[100, 180]} stroke="hsl(var(--muted-foreground))" fontSize={12} />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'hsl(var(--card))', 
                        border: '1px solid hsl(var(--border))',
                        borderRadius: '8px'
                      }} 
                    />
                    <Line 
                      type="monotone" 
                      dataKey="fhr" 
                      stroke="hsl(var(--primary))" 
                      strokeWidth={2}
                      dot={false}
                      animationDuration={300}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </Card>

            {/* Contraction Timeline */}
            <Card className="p-6 rounded-2xl">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-chart-contraction/20 rounded-xl flex items-center justify-center">
                  <Activity className="w-5 h-5 text-chart-contraction" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">Uterine Contractions</h3>
                  <p className="text-sm text-muted-foreground">Intensity heat map</p>
                </div>
              </div>
              <div className="h-32">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={data}>
                    <defs>
                      <linearGradient id="contractionGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="hsl(280, 60%, 55%)" stopOpacity={0.8}/>
                        <stop offset="95%" stopColor="hsl(280, 60%, 55%)" stopOpacity={0.1}/>
                      </linearGradient>
                    </defs>
                    <XAxis dataKey="time" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                    <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'hsl(var(--card))', 
                        border: '1px solid hsl(var(--border))',
                        borderRadius: '8px'
                      }} 
                    />
                    <Area 
                      type="monotone" 
                      dataKey="contraction" 
                      stroke="hsl(280, 60%, 55%)" 
                      fill="url(#contractionGradient)"
                      strokeWidth={2}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </Card>
          </div>

          {/* Right Panel - Vitals */}
          <div className="space-y-6">
            {/* Maternal Vitals */}
            <Card className="p-6 rounded-2xl">
              <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                <Heart className="w-5 h-5 text-accent" />
                Maternal Vitals
              </h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-muted/50 rounded-xl">
                  <div className="flex items-center gap-3">
                    <Heart className="w-5 h-5 text-status-danger" />
                    <span className="text-sm">Heart Rate</span>
                  </div>
                  <span className="font-semibold">{currentMaternal} bpm</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-muted/50 rounded-xl">
                  <div className="flex items-center gap-3">
                    <Droplets className="w-5 h-5 text-medical-blue" />
                    <span className="text-sm">SpO2</span>
                  </div>
                  <span className="font-semibold">98%</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-muted/50 rounded-xl">
                  <div className="flex items-center gap-3">
                    <Thermometer className="w-5 h-5 text-accent" />
                    <span className="text-sm">Temperature</span>
                  </div>
                  <span className="font-semibold">36.8°C</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-muted/50 rounded-xl">
                  <div className="flex items-center gap-3">
                    <Activity className="w-5 h-5 text-primary" />
                    <span className="text-sm">Blood Pressure</span>
                  </div>
                  <span className="font-semibold">120/80</span>
                </div>
              </div>
            </Card>

            {/* Kick Counter */}
            <Card className="p-6 rounded-2xl bg-gradient-to-br from-accent/5 to-accent/10">
              <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                <Baby className="w-5 h-5 text-accent" />
                Fetal Movement
              </h3>
              <div className="text-center">
                <div className="text-5xl font-bold text-accent mb-2">{kickCount}</div>
                <div className="text-sm text-muted-foreground mb-4">kicks recorded</div>
                <Button 
                  variant="accent" 
                  className="w-full"
                  onClick={handleKick}
                >
                  <BabyIcon className="w-5 h-5 mr-2" />
                  Record Kick
                </Button>
              </div>
              <div className="mt-4 pt-4 border-t border-border">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Target</span>
                  <span className="font-medium">10 kicks / 2 hours</span>
                </div>
              </div>
            </Card>

            {/* FBPRI Score */}
            <Card className="p-6 rounded-2xl">
              <h3 className="font-semibold text-foreground mb-4">FBPRI Score</h3>
              <div className="relative pt-2">
                <div className="flex justify-between text-xs text-muted-foreground mb-2">
                  <span>Low Risk</span>
                  <span>High Risk</span>
                </div>
                <div className="h-3 bg-gradient-to-r from-status-safe via-status-warning to-status-danger rounded-full relative">
                  <div 
                    className="absolute top-1/2 -translate-y-1/2 w-5 h-5 bg-white rounded-full shadow-lg border-2 border-status-safe"
                    style={{ left: '15%' }}
                  />
                </div>
                <div className="mt-3 text-center">
                  <span className="text-2xl font-bold text-status-safe">0.15</span>
                  <span className="text-sm text-muted-foreground ml-1">/ 1.0</span>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LiveDashboard;
