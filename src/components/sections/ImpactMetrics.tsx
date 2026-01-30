import React, { useEffect, useState, useRef } from 'react';
import { Card } from '@/components/ui/card';
import { Heart, TrendingDown, MapPin, IndianRupee, Users, Baby, Stethoscope, Building2 } from 'lucide-react';

interface CounterProps {
  end: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
}

const AnimatedCounter: React.FC<CounterProps> = ({ end, suffix = '', prefix = '', duration = 2000 }) => {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    let startTime: number;
    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);
      setCount(Math.floor(progress * end));
      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };
    requestAnimationFrame(animate);
  }, [isVisible, end, duration]);

  return (
    <div ref={ref} className="text-4xl md:text-5xl font-bold">
      {prefix}{count.toLocaleString()}{suffix}
    </div>
  );
};

const impactStats = [
  {
    icon: <Heart className="w-8 h-8" />,
    value: 44000,
    suffix: '+',
    label: 'Maternal deaths prevented annually',
    description: 'If deployed across 150,000 high-risk villages',
    color: 'text-status-danger',
    bg: 'bg-status-danger/10',
  },
  {
    icon: <Baby className="w-8 h-8" />,
    value: 280000,
    suffix: '+',
    label: 'Stillbirths prevented',
    description: 'Early detection of fetal distress',
    color: 'text-primary',
    bg: 'bg-primary/10',
  },
  {
    icon: <TrendingDown className="w-8 h-8" />,
    value: 35,
    suffix: '%',
    label: 'MMR Reduction potential',
    description: 'From 113 to 73 per 100,000 live births',
    color: 'text-status-safe',
    bg: 'bg-status-safe/10',
  },
  {
    icon: <Users className="w-8 h-8" />,
    value: 2,
    suffix: 'M+',
    label: 'Women reached annually',
    description: 'In underserved rural communities',
    color: 'text-accent',
    bg: 'bg-accent/10',
  },
];

const costComparison = [
  {
    name: 'Traditional CTG Machine',
    cost: '₹2,50,000 - ₹5,00,000',
    features: ['Hospital-only', 'Trained technician required', 'Limited mobility', 'High maintenance'],
    type: 'traditional',
  },
  {
    name: 'MomCare Belt',
    cost: '₹2,500',
    features: ['Village-level deployment', 'ASHA worker operated', 'Fully portable', 'Cloud-connected ML'],
    type: 'ours',
  },
];

const indiaStats = [
  { state: 'Uttar Pradesh', mmr: 167, risk: 'high' },
  { state: 'Bihar', mmr: 149, risk: 'high' },
  { state: 'Madhya Pradesh', mmr: 163, risk: 'high' },
  { state: 'Rajasthan', mmr: 141, risk: 'high' },
  { state: 'Jharkhand', mmr: 130, risk: 'medium' },
  { state: 'Odisha', mmr: 119, risk: 'medium' },
];

const ImpactMetrics: React.FC = () => {
  return (
    <section id="impact" className="py-20 bg-gradient-to-b from-background via-primary/5 to-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent/10 rounded-full text-accent text-sm font-medium mb-4">
            <TrendingDown className="w-4 h-4" />
            <span>Real-World Impact</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
            Impact Metrics
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Projected outcomes based on deployment to India's high-priority districts
          </p>
        </div>

        {/* Animated Counters */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {impactStats.map((stat) => (
            <Card key={stat.label} className="p-6 rounded-2xl text-center hover-scale">
              <div className={`w-16 h-16 ${stat.bg} rounded-2xl flex items-center justify-center mx-auto mb-4 ${stat.color}`}>
                {stat.icon}
              </div>
              <div className={stat.color}>
                <AnimatedCounter end={stat.value} suffix={stat.suffix} />
              </div>
              <h4 className="font-semibold text-foreground mt-2">{stat.label}</h4>
              <p className="text-sm text-muted-foreground mt-1">{stat.description}</p>
            </Card>
          ))}
        </div>

        {/* Cost Comparison */}
        <div className="mb-16">
          <h3 className="text-xl font-semibold text-center mb-8">Cost Comparison</h3>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {costComparison.map((item) => (
              <Card 
                key={item.name}
                className={`p-8 rounded-2xl ${
                  item.type === 'ours' 
                    ? 'border-2 border-primary bg-primary/5' 
                    : 'opacity-75'
                }`}
              >
                {item.type === 'ours' && (
                  <div className="absolute -top-3 right-4 px-3 py-1 bg-primary text-primary-foreground text-xs font-medium rounded-full">
                    Our Solution
                  </div>
                )}
                <div className="flex items-center gap-3 mb-4">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                    item.type === 'ours' ? 'bg-primary text-primary-foreground' : 'bg-muted'
                  }`}>
                    {item.type === 'ours' ? (
                      <Stethoscope className="w-6 h-6" />
                    ) : (
                      <Building2 className="w-6 h-6" />
                    )}
                  </div>
                  <div>
                    <h4 className="font-semibold">{item.name}</h4>
                    <p className={`text-2xl font-bold ${item.type === 'ours' ? 'text-primary' : ''}`}>
                      {item.cost}
                    </p>
                  </div>
                </div>
                <ul className="space-y-2">
                  {item.features.map((feature, index) => (
                    <li key={index} className="flex items-center gap-2 text-sm">
                      <div className={`w-1.5 h-1.5 rounded-full ${
                        item.type === 'ours' ? 'bg-primary' : 'bg-muted-foreground'
                      }`} />
                      {feature}
                    </li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>
        </div>

        {/* India Map Section */}
        <Card className="p-8 rounded-2xl">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-accent/10 rounded-xl flex items-center justify-center">
              <MapPin className="w-5 h-5 text-accent" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground">Priority States for Deployment</h3>
              <p className="text-sm text-muted-foreground">States with highest maternal mortality burden</p>
            </div>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            {/* Map Visualization */}
            <div className="bg-muted/30 rounded-xl p-6 flex items-center justify-center">
              <div className="relative w-full max-w-xs">
                {/* Simplified India outline */}
                <svg viewBox="0 0 200 220" className="w-full h-auto">
                  <path
                    d="M100,20 C60,20 30,50 25,90 C20,130 40,170 60,190 C80,210 120,210 140,190 C160,170 180,130 175,90 C170,50 140,20 100,20"
                    fill="hsl(var(--muted))"
                    stroke="hsl(var(--border))"
                    strokeWidth="2"
                  />
                  {/* Highlighted regions */}
                  <circle cx="80" cy="80" r="12" fill="hsl(var(--status-danger))" opacity="0.6">
                    <animate attributeName="r" values="10;14;10" dur="2s" repeatCount="indefinite" />
                  </circle>
                  <circle cx="60" cy="100" r="10" fill="hsl(var(--status-danger))" opacity="0.6">
                    <animate attributeName="r" values="8;12;8" dur="2s" repeatCount="indefinite" />
                  </circle>
                  <circle cx="100" cy="90" r="11" fill="hsl(var(--status-danger))" opacity="0.6">
                    <animate attributeName="r" values="9;13;9" dur="2s" repeatCount="indefinite" />
                  </circle>
                  <circle cx="120" cy="110" r="9" fill="hsl(var(--status-warning))" opacity="0.6">
                    <animate attributeName="r" values="7;11;7" dur="2s" repeatCount="indefinite" />
                  </circle>
                </svg>
                <div className="absolute bottom-0 left-0 right-0 text-center text-sm text-muted-foreground">
                  High-burden states highlighted
                </div>
              </div>
            </div>

            {/* State Statistics */}
            <div className="space-y-3">
              {indiaStats.map((state) => (
                <div 
                  key={state.state}
                  className="flex items-center justify-between p-3 bg-muted/30 rounded-xl"
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-3 h-3 rounded-full ${
                      state.risk === 'high' ? 'bg-status-danger' : 'bg-status-warning'
                    }`} />
                    <span className="font-medium">{state.state}</span>
                  </div>
                  <div className="text-right">
                    <span className="font-semibold">{state.mmr}</span>
                    <span className="text-sm text-muted-foreground ml-1">MMR</span>
                  </div>
                </div>
              ))}
              <p className="text-xs text-muted-foreground pt-2">
                MMR: Maternal Mortality Ratio per 100,000 live births (SRS 2018-20)
              </p>
            </div>
          </div>
        </Card>

        {/* Before/After Scenario */}
        <div className="mt-12 grid md:grid-cols-2 gap-8">
          <Card className="p-6 rounded-2xl bg-status-danger/5 border-status-danger/20">
            <h4 className="font-semibold text-foreground mb-4 flex items-center gap-2">
              <div className="w-3 h-3 bg-status-danger rounded-full" />
              Current State
            </h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <span className="text-status-danger">✗</span>
                70% deliveries without skilled attendant in rural areas
              </li>
              <li className="flex items-start gap-2">
                <span className="text-status-danger">✗</span>
                Limited access to fetal monitoring (CTG) machines
              </li>
              <li className="flex items-start gap-2">
                <span className="text-status-danger">✗</span>
                Late detection of high-risk pregnancies
              </li>
              <li className="flex items-start gap-2">
                <span className="text-status-danger">✗</span>
                44,000 maternal deaths annually
              </li>
            </ul>
          </Card>

          <Card className="p-6 rounded-2xl bg-status-safe/5 border-status-safe/20">
            <h4 className="font-semibold text-foreground mb-4 flex items-center gap-2">
              <div className="w-3 h-3 bg-status-safe rounded-full" />
              With MomCare
            </h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <span className="text-status-safe">✓</span>
                Every ASHA worker equipped with monitoring capability
              </li>
              <li className="flex items-start gap-2">
                <span className="text-status-safe">✓</span>
                AI-powered risk stratification at village level
              </li>
              <li className="flex items-start gap-2">
                <span className="text-status-safe">✓</span>
                Early referral of high-risk cases
              </li>
              <li className="flex items-start gap-2">
                <span className="text-status-safe">✓</span>
                Projected 35% reduction in maternal mortality
              </li>
            </ul>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default ImpactMetrics;
