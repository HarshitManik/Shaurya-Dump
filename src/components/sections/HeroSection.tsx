import React, { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { HeartbeatIcon, BeltIcon } from '@/components/icons/MedicalIcons';
import { Activity, Play, ChevronDown } from 'lucide-react';

const HeroSection: React.FC = () => {
  const [heartbeatValue, setHeartbeatValue] = useState(142);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
    const interval = setInterval(() => {
      setHeartbeatValue(prev => {
        const change = Math.floor(Math.random() * 5) - 2;
        return Math.max(120, Math.min(160, prev + change));
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-primary/5 via-background to-medical-blue/5">
      {/* Animated Background Particles */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="particle"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 6}s`,
              opacity: 0.3,
            }}
          />
        ))}
      </div>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-transparent to-accent/10" />

      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Content */}
          <div className={`space-y-8 ${isVisible ? 'animate-slide-in-left' : 'opacity-0'}`}>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full text-primary text-sm font-medium">
              <Activity className="w-4 h-4" />
              <span>AI-Powered Maternal Care</span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold leading-tight text-foreground">
              Bringing{' '}
              <span className="gradient-text">ICU-Level Care</span>
              <br />
              to Every Village
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground max-w-lg">
              A wearable IoT solution for continuous maternal-fetal monitoring, 
              delivering real-time risk assessment to underserved communities.
            </p>

            <div className="flex flex-wrap gap-4">
              <Button variant="hero" size="xl" className="group">
                <Play className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform" />
                Start Demo
              </Button>
              <Button variant="hero-outline" size="xl">
                Learn More
              </Button>
            </div>

            {/* Quick Stats */}
            <div className="flex flex-wrap gap-8 pt-8 border-t border-border/50">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">95%</div>
                <div className="text-sm text-muted-foreground">Detection Rate</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-accent">₹2,500</div>
                <div className="text-sm text-muted-foreground">Device Cost</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-medical-blue">10 min</div>
                <div className="text-sm text-muted-foreground">Session Time</div>
              </div>
            </div>
          </div>

          {/* Right Side - Live Data Visualization */}
          <div className={`relative ${isVisible ? 'animate-slide-in-right' : 'opacity-0'}`}>
            {/* Main Visualization Card */}
            <div className="glass-card rounded-3xl p-8 relative overflow-hidden">
              {/* Heartbeat Animation Background */}
              <div className="absolute inset-0 opacity-10">
                <svg className="w-full h-full" viewBox="0 0 400 200">
                  <path
                    d="M0,100 L50,100 L70,60 L90,140 L110,80 L130,120 L150,100 L200,100 L220,60 L240,140 L260,80 L280,120 L300,100 L400,100"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="text-primary animate-pulse"
                  />
                </svg>
              </div>

              {/* Sensor Belt Visualization */}
              <div className="relative mb-8">
                <div className="w-48 h-48 mx-auto relative">
                  {/* Pregnant Silhouette */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <svg viewBox="0 0 100 120" className="w-full h-full text-primary/20">
                      <ellipse cx="50" cy="70" rx="35" ry="45" fill="currentColor" />
                      <circle cx="50" cy="20" r="15" fill="currentColor" />
                    </svg>
                  </div>
                  
                  {/* Belt Around */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/4 w-32">
                    <div className="relative">
                      <BeltIcon size={80} className="text-accent mx-auto animate-pulse" />
                      {/* Sensor Indicators */}
                      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                        <div className="w-4 h-4 bg-status-safe rounded-full animate-pulse shadow-[0_0_15px_hsl(142_76%_46%)]" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Live Data Streams */}
              <div className="grid grid-cols-2 gap-4">
                {/* FHR Display */}
                <div className="bg-background/50 rounded-2xl p-4 text-center">
                  <div className="text-xs text-muted-foreground uppercase tracking-wide mb-1">
                    Fetal Heart Rate
                  </div>
                  <div className="flex items-center justify-center gap-2">
                    <HeartbeatIcon className="w-6 h-6 text-status-safe animate-heartbeat" />
                    <span className="text-3xl font-bold text-foreground">{heartbeatValue}</span>
                    <span className="text-sm text-muted-foreground">bpm</span>
                  </div>
                  <div className="mt-2 text-xs text-status-safe font-medium">Normal Range</div>
                </div>

                {/* Risk Status */}
                <div className="bg-background/50 rounded-2xl p-4 text-center">
                  <div className="text-xs text-muted-foreground uppercase tracking-wide mb-1">
                    Risk Status
                  </div>
                  <div className="flex items-center justify-center">
                    <div className="w-12 h-12 rounded-full status-safe flex items-center justify-center">
                      <span className="text-white font-bold text-lg">OK</span>
                    </div>
                  </div>
                  <div className="mt-2 text-xs text-status-safe font-medium">Low Risk</div>
                </div>
              </div>

              {/* Waveform Preview */}
              <div className="mt-4 bg-background/30 rounded-xl p-4 data-stream">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-2 h-2 bg-status-safe rounded-full animate-pulse" />
                  <span className="text-xs text-muted-foreground">Live FHR Waveform</span>
                </div>
                <svg className="w-full h-12" viewBox="0 0 300 40">
                  <path
                    d="M0,20 Q10,20 15,20 T30,20 35,10 40,30 45,15 50,25 55,20 Q65,20 75,20 T90,20 95,10 100,30 105,15 110,25 115,20 Q125,20 135,20 T150,20 155,10 160,30 165,15 170,25 175,20 Q185,20 195,20 T210,20 215,10 220,30 225,15 230,25 235,20 Q245,20 255,20 T270,20 275,10 280,30 285,15 290,25 295,20 300,20"
                    fill="none"
                    stroke="hsl(var(--status-safe))"
                    strokeWidth="2"
                    className="animate-pulse"
                  />
                </svg>
              </div>
            </div>

            {/* Floating Cards */}
            <div className="absolute -top-4 -right-4 glass-card rounded-xl p-3 animate-float">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-primary/20 rounded-lg flex items-center justify-center">
                  <Activity className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <div className="text-xs text-muted-foreground">SpO2</div>
                  <div className="font-semibold text-foreground">98%</div>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-4 -left-4 glass-card rounded-xl p-3 animate-float" style={{ animationDelay: '2s' }}>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-accent/20 rounded-lg flex items-center justify-center">
                  <HeartbeatIcon className="w-4 h-4 text-accent" />
                </div>
                <div>
                  <div className="text-xs text-muted-foreground">Movements</div>
                  <div className="font-semibold text-foreground">12 kicks</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <ChevronDown className="w-8 h-8 text-muted-foreground" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
