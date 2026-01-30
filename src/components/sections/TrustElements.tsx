import React from 'react';
import { Card } from '@/components/ui/card';
import { ShieldCheckIcon } from '@/components/icons/MedicalIcons';
import { Shield, Lock, FileCheck, GraduationCap, Award, BookOpen, ExternalLink } from 'lucide-react';

const trustPoints = [
  {
    icon: <Lock className="w-6 h-6" />,
    title: 'Data Privacy',
    description: 'End-to-end encryption, HIPAA-aligned data handling, anonymized analytics',
    color: 'text-primary',
    bg: 'bg-primary/10',
  },
  {
    icon: <Shield className="w-6 h-6" />,
    title: 'Security',
    description: 'TLS 1.3, OAuth 2.0, secure BLE pairing, regular penetration testing',
    color: 'text-medical-blue',
    bg: 'bg-medical-blue/10',
  },
  {
    icon: <FileCheck className="w-6 h-6" />,
    title: 'Regulatory Path',
    description: 'Designed for CDSCO (India), FDA 510(k), CE marking compliance',
    color: 'text-accent',
    bg: 'bg-accent/10',
  },
];

const citations = [
  {
    title: 'Fetal Heart Rate Variability Analysis Using Deep Learning',
    journal: 'IEEE Journal of Biomedical and Health Informatics',
    year: 2023,
    doi: '10.1109/JBHI.2023.XXXXX',
  },
  {
    title: 'Low-cost CTG for Resource-Limited Settings: A Systematic Review',
    journal: 'PLOS ONE',
    year: 2022,
    doi: '10.1371/journal.pone.XXXXX',
  },
  {
    title: 'Machine Learning for Fetal Distress Prediction',
    journal: 'Nature Digital Medicine',
    year: 2023,
    doi: '10.1038/s41746-023-XXXX',
  },
];

const achievements = [
  {
    icon: <Award className="w-6 h-6" />,
    title: 'Best Innovation Award',
    event: 'Smart India Hackathon 2024',
  },
  {
    icon: <GraduationCap className="w-6 h-6" />,
    title: 'Selected for Incubation',
    event: 'Thapar Institute STEP',
  },
  {
    icon: <BookOpen className="w-6 h-6" />,
    title: 'Paper Under Review',
    event: 'IEEE EMBC 2024',
  },
];

const TrustElements: React.FC = () => {
  return (
    <section id="trust" className="py-20 bg-gradient-to-b from-background to-muted/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-status-safe/10 rounded-full text-status-safe text-sm font-medium mb-4">
            <ShieldCheckIcon className="w-4 h-4" />
            <span>Trust & Credibility</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
            Built on Trust
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Academic rigor meets healthcare compliance
          </p>
        </div>

        {/* Principal Investigator */}
        <Card className="p-8 rounded-2xl mb-12 bg-gradient-to-r from-primary/5 via-transparent to-accent/5">
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="w-32 h-32 bg-primary/10 rounded-2xl flex items-center justify-center">
              <GraduationCap className="w-16 h-16 text-primary" />
            </div>
            <div className="text-center md:text-left">
              <h3 className="text-xl font-semibold text-foreground mb-2">
                Under Guidance of Prof. Kapil Tomar
              </h3>
              <p className="text-muted-foreground mb-4">
                Department of Electronics & Communication Engineering<br />
                Thapar Institute of Engineering & Technology, Patiala
              </p>
              <div className="flex flex-wrap justify-center md:justify-start gap-4">
                <span className="px-3 py-1 bg-primary/10 text-primary text-sm rounded-full">
                  Biomedical Signal Processing
                </span>
                <span className="px-3 py-1 bg-accent/10 text-accent text-sm rounded-full">
                  IoT Healthcare
                </span>
                <span className="px-3 py-1 bg-medical-blue/10 text-medical-blue text-sm rounded-full">
                  Machine Learning
                </span>
              </div>
            </div>
          </div>
        </Card>

        {/* Trust Points */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {trustPoints.map((point) => (
            <Card key={point.title} className="p-6 rounded-2xl hover-scale">
              <div className={`w-12 h-12 ${point.bg} rounded-xl flex items-center justify-center mb-4 ${point.color}`}>
                {point.icon}
              </div>
              <h4 className="font-semibold text-foreground mb-2">{point.title}</h4>
              <p className="text-sm text-muted-foreground">{point.description}</p>
            </Card>
          ))}
        </div>

        {/* Ethical Considerations */}
        <Card className="p-8 rounded-2xl mb-12">
          <h3 className="font-semibold text-foreground mb-6 flex items-center gap-2">
            <ShieldCheckIcon className="w-5 h-5 text-primary" />
            Ethical Considerations
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h4 className="font-medium text-foreground">Patient Rights</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-primary rounded-full mt-1.5" />
                  Informed consent in local languages
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-primary rounded-full mt-1.5" />
                  Right to withdraw from monitoring at any time
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-primary rounded-full mt-1.5" />
                  Clear explanation of data usage
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-primary rounded-full mt-1.5" />
                  Access to own health records
                </li>
              </ul>
            </div>
            <div className="space-y-4">
              <h4 className="font-medium text-foreground">Data Governance</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-accent rounded-full mt-1.5" />
                  Personal data stored in India (data sovereignty)
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-accent rounded-full mt-1.5" />
                  De-identified data for research
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-accent rounded-full mt-1.5" />
                  IRB approval for clinical trials
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-accent rounded-full mt-1.5" />
                  Regular data audits
                </li>
              </ul>
            </div>
          </div>
        </Card>

        {/* Academic Citations */}
        <div className="grid lg:grid-cols-2 gap-8">
          <Card className="p-6 rounded-2xl">
            <h3 className="font-semibold text-foreground mb-6 flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-primary" />
              Key References
            </h3>
            <div className="space-y-4">
              {citations.map((cite, index) => (
                <div key={index} className="p-4 bg-muted/30 rounded-xl">
                  <h4 className="font-medium text-sm text-foreground mb-1">{cite.title}</h4>
                  <p className="text-xs text-muted-foreground">{cite.journal} ({cite.year})</p>
                  <a 
                    href="#" 
                    className="text-xs text-primary flex items-center gap-1 mt-2 hover:underline"
                  >
                    <ExternalLink className="w-3 h-3" />
                    {cite.doi}
                  </a>
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-6 rounded-2xl">
            <h3 className="font-semibold text-foreground mb-6 flex items-center gap-2">
              <Award className="w-5 h-5 text-accent" />
              Achievements
            </h3>
            <div className="space-y-4">
              {achievements.map((item, index) => (
                <div key={index} className="flex items-center gap-4 p-4 bg-muted/30 rounded-xl">
                  <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center text-accent">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="font-medium text-foreground">{item.title}</h4>
                    <p className="text-sm text-muted-foreground">{item.event}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default TrustElements;
