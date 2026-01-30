import React from 'react';
import { HeartbeatIcon, BabyIcon } from '@/components/icons/MedicalIcons';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card } from '@/components/ui/card';
import { 
  Activity, 
  FileText, 
  Github, 
  BookOpen, 
  Mail, 
  MapPin, 
  Phone,
  Linkedin,
  Twitter,
  Send
} from 'lucide-react';

const quickLinks = [
  { name: 'Dashboard Demo', icon: <Activity className="w-4 h-4" />, href: '#dashboard' },
  { name: 'Technical Docs', icon: <FileText className="w-4 h-4" />, href: '#technical' },
  { name: 'GitHub', icon: <Github className="w-4 h-4" />, href: '#' },
  { name: 'Research Paper', icon: <BookOpen className="w-4 h-4" />, href: '#' },
];

const badges = [
  'Smart India Hackathon 2024 Finalist',
  'IEEE EMBC 2024 Submission',
  'TIET Innovation Challenge Winner',
];

const Footer: React.FC = () => {
  return (
    <footer className="bg-foreground text-background py-16">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
                <HeartbeatIcon className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="text-xl font-display font-bold">MomCare</span>
            </div>
            <p className="text-background/70 text-sm mb-6">
              Bringing ICU-level maternal-fetal care to every village through AI-powered wearable monitoring.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-background/10 rounded-lg flex items-center justify-center hover:bg-background/20 transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-background/10 rounded-lg flex items-center justify-center hover:bg-background/20 transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-background/10 rounded-lg flex items-center justify-center hover:bg-background/20 transition-colors">
                <Github className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a 
                    href={link.href}
                    className="flex items-center gap-2 text-background/70 hover:text-background transition-colors text-sm"
                  >
                    {link.icon}
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-background/70 text-sm">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0" />
                <span>Thapar Institute of Engineering<br />Patiala, Punjab 147004</span>
              </li>
              <li className="flex items-center gap-2 text-background/70 text-sm">
                <Mail className="w-4 h-4" />
                <a href="mailto:momcare@thapar.edu" className="hover:text-background">momcare@thapar.edu</a>
              </li>
              <li className="flex items-center gap-2 text-background/70 text-sm">
                <Phone className="w-4 h-4" />
                <span>+91 175 239 3021</span>
              </li>
            </ul>
          </div>

          {/* Contact Form */}
          <div>
            <h4 className="font-semibold mb-4">Collaboration Inquiry</h4>
            <form className="space-y-3">
              <Input 
                placeholder="Your email" 
                className="bg-background/10 border-background/20 text-background placeholder:text-background/50"
              />
              <Textarea 
                placeholder="Your message" 
                rows={3}
                className="bg-background/10 border-background/20 text-background placeholder:text-background/50 resize-none"
              />
              <Button className="w-full bg-primary hover:bg-primary/90">
                <Send className="w-4 h-4 mr-2" />
                Send Message
              </Button>
            </form>
          </div>
        </div>

        {/* Social Proof Badges */}
        <div className="mt-12 pt-8 border-t border-background/10">
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            {badges.map((badge) => (
              <div 
                key={badge}
                className="px-4 py-2 bg-background/10 rounded-full text-sm flex items-center gap-2"
              >
                <BabyIcon className="w-4 h-4 text-accent" />
                {badge}
              </div>
            ))}
          </div>
          
          <div className="text-center text-background/50 text-sm">
            <p>© 2024 MomCare Project. Developed at Thapar Institute under Prof. Kapil Tomar.</p>
            <p className="mt-2">
              This is a research prototype. Not approved for clinical use.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
