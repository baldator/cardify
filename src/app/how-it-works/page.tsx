
import React from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { 
  CreditCard, 
  ChevronRight, 
  Edit3, 
  Palette, 
  Cpu, 
  Share2, 
  Wallet, 
  Zap,
  ArrowLeft
} from 'lucide-react';

export default function HowItWorks() {
  const steps = [
    {
      icon: <Edit3 className="w-6 h-6" />,
      title: "1. Fill Your Profile",
      description: "Enter your name, job title, company, and contact details. Add your professional social links to make connecting even easier.",
      color: "bg-blue-500/10 text-blue-500"
    },
    {
      icon: <Palette className="w-6 h-6" />,
      title: "2. Personalize Your Brand",
      description: "Upload your company logo and a professional headshot. Choose a theme color that reflects your personal or corporate brand identity.",
      color: "bg-purple-500/10 text-purple-500"
    },
    {
      icon: <Cpu className="w-6 h-6" />,
      title: "3. AI Optimization",
      description: "Our Genkit-powered engine optimizes your metadata and generates a professional confirmation message for your digital wallet pass.",
      color: "bg-amber-500/10 text-amber-500"
    },
    {
      icon: <Share2 className="w-6 h-6" />,
      title: "4. Share Instantly",
      description: "Generate a unique QR code for your card or save it directly to your Google Wallet. Share via link, scan, or NFC-enabled wallet pass.",
      color: "bg-emerald-500/10 text-emerald-500"
    }
  ];

  return (
    <div className="min-h-screen bg-background font-body text-foreground selection:bg-accent/20">
      {/* Top Navigation */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border/50">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 group cursor-pointer">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-primary-foreground group-hover:rotate-12 transition-transform duration-300">
              <CreditCard className="w-5 h-5" />
            </div>
            <h1 className="text-xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">
              Cardify
            </h1>
          </Link>
          
          <Link href="/">
            <Button variant="ghost" size="sm" className="flex items-center gap-2">
              <ArrowLeft className="w-4 h-4" />
              Back to Editor
            </Button>
          </Link>
        </div>
      </header>

      <main className="pt-32 pb-24 px-4 max-w-5xl mx-auto">
        <div className="text-center space-y-6 mb-20 animate-in fade-in slide-in-from-top-4 duration-1000">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/5 border border-primary/10 text-primary text-sm font-bold uppercase tracking-wider">
            <Zap className="w-4 h-4" />
            Streamlined Networking
          </div>
          <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight text-primary">
            How Cardify Works
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Revolutionize your professional introductions. From design to digital wallet in seconds.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-20">
          {steps.map((step, index) => (
            <div 
              key={index} 
              className="group p-8 rounded-3xl bg-white/50 backdrop-blur-md border border-white/60 shadow-lg hover:shadow-xl transition-all duration-500 animate-in fade-in slide-in-from-bottom-8"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <div className={`w-14 h-14 ${step.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500`}>
                {step.icon}
              </div>
              <h3 className="text-2xl font-bold mb-4">{step.title}</h3>
              <p className="text-muted-foreground leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="bg-gradient-to-br from-primary to-accent p-12 rounded-[2.5rem] text-primary-foreground text-center space-y-8 shadow-2xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl group-hover:scale-125 transition-transform duration-700" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-black/10 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl group-hover:scale-125 transition-transform duration-700" />
          
          <div className="relative z-10 space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold">Ready to digitize your identity?</h2>
            <p className="text-primary-foreground/80 max-w-xl mx-auto text-lg">
              Join thousands of professionals who are making better first impressions with Cardify.
            </p>
          </div>
          
          <div className="relative z-10 flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/">
              <Button size="lg" className="bg-white text-primary hover:bg-white/90 rounded-2xl px-10 h-14 text-lg font-bold group">
                Create My Card
                <ChevronRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <Button variant="outline" size="lg" className="border-white/20 hover:bg-white/10 text-white rounded-2xl px-10 h-14 text-lg">
              <Wallet className="w-5 h-5 mr-2" />
              See Demo Pass
            </Button>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="py-12 border-t border-border/50 bg-white/30">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Cardify Inc. All rights reserved. Professionalism simplified.
          </p>
        </div>
      </footer>
    </div>
  );
}
