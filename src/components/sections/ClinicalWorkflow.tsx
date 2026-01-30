import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { StethoscopeIcon, PregnantIcon } from '@/components/icons/MedicalIcons';
import { 
  Clock, 
  Activity, 
  BarChart3, 
  Bell, 
  Users, 
  User, 
  UserCheck, 
  MessageCircle,
  ChevronRight,
  AlertCircle,
  CheckCircle
} from 'lucide-react';

const workflowSteps = [
  {
    step: 1,
    title: 'Session Start',
    description: 'ASHA worker applies belt & starts app',
    duration: '2 min',
    icon: <PregnantIcon className="w-6 h-6" />,
  },
  {
    step: 2,
    title: 'Data Collection',
    description: 'Continuous FHR, movements, contractions',
    duration: '10 min',
    icon: <Activity className="w-6 h-6" />,
  },
  {
    step: 3,
    title: 'ML Processing',
    description: 'Cloud inference & risk scoring',
    duration: '30 sec',
    icon: <BarChart3 className="w-6 h-6" />,
  },
  {
    step: 4,
    title: 'Triage & Action',
    description: 'Alert routing based on risk level',
    duration: 'Instant',
    icon: <Bell className="w-6 h-6" />,
  },
];

const roleViews = {
  mother: {
    title: 'Pregnant Mother',
    description: 'Simple, reassuring interface in local language',
    features: [
      'Baby heartbeat visualization',
      'Kick counter with targets',
      'Appointment reminders',
      'Educational content',
      'Direct message to ASHA',
    ],
  },
  worker: {
    title: 'Healthcare Worker',
    description: 'Efficient data collection and monitoring',
    features: [
      'Patient list management',
      'Session recording',
      'Risk alerts dashboard',
      'Referral workflow',
      'Offline capability',
    ],
  },
  clinician: {
    title: 'Clinician',
    description: 'Comprehensive clinical decision support',
    features: [
      'Full waveform analysis',
      'Historical trends',
      'ML explainability',
      'Telemedicine integration',
      'EMR export',
    ],
  },
};

const sampleAlerts = [
  {
    type: 'danger',
    title: 'High Risk Alert',
    message: 'FBPRI score 0.82 - Immediate referral recommended',
    time: '2 min ago',
    patient: 'Priya S., 32 weeks',
  },
  {
    type: 'warning',
    title: 'Reduced Movement',
    message: 'Only 4 kicks recorded in 2 hours - Follow up needed',
    time: '15 min ago',
    patient: 'Anita K., 28 weeks',
  },
  {
    type: 'safe',
    title: 'Session Complete',
    message: 'All parameters normal - Schedule next visit',
    time: '1 hour ago',
    patient: 'Meena R., 36 weeks',
  },
];

const ClinicalWorkflow: React.FC = () => {
  const [selectedRole, setSelectedRole] = useState<'mother' | 'worker' | 'clinician'>('worker');

  return (
    <section id="workflow" className="py-20 bg-gradient-to-b from-muted/30 via-background to-muted/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-status-safe/10 rounded-full text-status-safe text-sm font-medium mb-4">
            <StethoscopeIcon className="w-4 h-4" />
            <span>Clinical Integration</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
            Clinical Workflow
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Seamless integration into existing healthcare pathways with role-based views
          </p>
        </div>

        {/* Journey Map */}
        <div className="mb-16">
          <h3 className="text-xl font-semibold text-center mb-8">10-Minute Monitoring Session</h3>
          <div className="flex flex-wrap justify-center items-start gap-4">
            {workflowSteps.map((step, index) => (
              <React.Fragment key={step.step}>
                <Card className="p-6 rounded-2xl w-64 relative">
                  <div className="absolute -top-3 -left-3 w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold text-sm">
                    {step.step}
                  </div>
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4 text-primary">
                    {step.icon}
                  </div>
                  <h4 className="font-semibold text-foreground mb-2">{step.title}</h4>
                  <p className="text-sm text-muted-foreground mb-3">{step.description}</p>
                  <div className="flex items-center gap-2 text-xs text-primary">
                    <Clock className="w-3 h-3" />
                    <span>{step.duration}</span>
                  </div>
                </Card>
                {index < workflowSteps.length - 1 && (
                  <ChevronRight className="w-6 h-6 text-muted-foreground self-center hidden lg:block" />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* Role-Based Views */}
        <div className="mb-16">
          <h3 className="text-xl font-semibold text-center mb-8">Role-Based Views</h3>
          <Tabs defaultValue="worker" className="max-w-4xl mx-auto">
            <TabsList className="grid w-full grid-cols-3 mb-8">
              <TabsTrigger value="mother" className="gap-2">
                <User className="w-4 h-4" />
                Mother
              </TabsTrigger>
              <TabsTrigger value="worker" className="gap-2">
                <Users className="w-4 h-4" />
                ASHA Worker
              </TabsTrigger>
              <TabsTrigger value="clinician" className="gap-2">
                <UserCheck className="w-4 h-4" />
                Clinician
              </TabsTrigger>
            </TabsList>

            {Object.entries(roleViews).map(([key, view]) => (
              <TabsContent key={key} value={key}>
                <Card className="p-8 rounded-2xl">
                  <div className="grid md:grid-cols-2 gap-8">
                    <div>
                      <h4 className="text-xl font-semibold mb-2">{view.title}</h4>
                      <p className="text-muted-foreground mb-6">{view.description}</p>
                      <ul className="space-y-3">
                        {view.features.map((feature, index) => (
                          <li key={index} className="flex items-center gap-3">
                            <div className="w-5 h-5 bg-primary/10 rounded-full flex items-center justify-center">
                              <CheckCircle className="w-3 h-3 text-primary" />
                            </div>
                            <span className="text-sm">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="bg-muted/50 rounded-xl p-6">
                      {/* Mock Phone UI */}
                      <div className="bg-card rounded-2xl p-4 shadow-lg max-w-xs mx-auto">
                        <div className="flex items-center justify-between mb-4">
                          <span className="text-sm font-medium">MomCare</span>
                          <div className="flex gap-1">
                            <div className="w-2 h-2 bg-status-safe rounded-full" />
                          </div>
                        </div>
                        <div className="space-y-3">
                          <div className="h-20 bg-primary/10 rounded-lg flex items-center justify-center">
                            <Activity className="w-8 h-8 text-primary" />
                          </div>
                          <div className="flex gap-2">
                            <div className="flex-1 h-16 bg-accent/10 rounded-lg" />
                            <div className="flex-1 h-16 bg-medical-blue/10 rounded-lg" />
                          </div>
                          <div className="h-8 bg-primary rounded-lg flex items-center justify-center text-primary-foreground text-xs">
                            Start Session
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
              </TabsContent>
            ))}
          </Tabs>
        </div>

        {/* Alert System Demo */}
        <div className="grid lg:grid-cols-2 gap-8">
          <Card className="p-6 rounded-2xl">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-status-danger/10 rounded-xl flex items-center justify-center">
                <Bell className="w-5 h-5 text-status-danger" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">Alert System</h3>
                <p className="text-sm text-muted-foreground">Real-time notifications</p>
              </div>
            </div>
            <div className="space-y-4">
              {sampleAlerts.map((alert, index) => (
                <div 
                  key={index}
                  className={`p-4 rounded-xl border-l-4 ${
                    alert.type === 'danger' 
                      ? 'border-l-status-danger bg-status-danger/5' 
                      : alert.type === 'warning'
                      ? 'border-l-status-warning bg-status-warning/5'
                      : 'border-l-status-safe bg-status-safe/5'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                      alert.type === 'danger' ? 'bg-status-danger text-white' :
                      alert.type === 'warning' ? 'bg-status-warning text-white' :
                      'bg-status-safe text-white'
                    }`}>
                      {alert.type === 'safe' ? (
                        <CheckCircle className="w-4 h-4" />
                      ) : (
                        <AlertCircle className="w-4 h-4" />
                      )}
                    </div>
                    <div className="flex-1">
                      <h4 className="font-medium text-sm">{alert.title}</h4>
                      <p className="text-xs text-muted-foreground">{alert.message}</p>
                      <div className="flex items-center gap-2 mt-2 text-xs text-muted-foreground">
                        <span>{alert.patient}</span>
                        <span>•</span>
                        <span>{alert.time}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Multilingual Chat */}
          <Card className="p-6 rounded-2xl">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-accent/10 rounded-xl flex items-center justify-center">
                <MessageCircle className="w-5 h-5 text-accent" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">Multilingual Support</h3>
                <p className="text-sm text-muted-foreground">Regional language interface</p>
              </div>
            </div>
            <div className="bg-muted/30 rounded-xl p-4 space-y-4">
              {/* Chat bubbles */}
              <div className="flex justify-end">
                <div className="bg-primary text-primary-foreground rounded-2xl rounded-tr-sm px-4 py-2 max-w-[80%]">
                  <p className="text-sm">बच्चे की हृदय गति कैसी है?</p>
                  <p className="text-xs opacity-70 mt-1">How is the baby's heart rate?</p>
                </div>
              </div>
              <div className="flex justify-start">
                <div className="bg-card rounded-2xl rounded-tl-sm px-4 py-2 max-w-[80%] shadow-sm">
                  <p className="text-sm">बच्चे की हृदय गति 145 bpm है - बिल्कुल सामान्य सीमा में।</p>
                  <p className="text-xs text-muted-foreground mt-1">Baby's heart rate is 145 bpm - perfectly normal.</p>
                </div>
              </div>
              <div className="flex justify-end">
                <div className="bg-primary text-primary-foreground rounded-2xl rounded-tr-sm px-4 py-2 max-w-[80%]">
                  <p className="text-sm">धन्यवाद दीदी 🙏</p>
                </div>
              </div>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {['हिंदी', 'தமிழ்', 'తెలుగు', 'বাংলা', 'मराठी'].map((lang) => (
                <span key={lang} className="px-3 py-1 bg-primary/10 text-primary text-xs rounded-full">
                  {lang}
                </span>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default ClinicalWorkflow;
