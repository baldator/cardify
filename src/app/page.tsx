
"use client";

import React, { useState } from 'react';
import { CardForm } from '@/components/card-form';
import { CardPreview } from '@/components/card-preview';
import { SharePanel } from '@/components/share-panel';
import { defaultCardData, BusinessCardData } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Toaster } from '@/components/ui/toaster';
import Link from 'next/link';
import { 
  Sparkles, 
  ArrowRight, 
  CreditCard, 
  Share2, 
  Zap, 
  Globe, 
  LayoutDashboard,
  Settings,
  HelpCircle,
  Menu,
  ChevronRight
} from 'lucide-react';

export default function Home() {
  const [cardData, setCardData] = useState<BusinessCardData>(defaultCardData);
  const [activeStep, setActiveStep] = useState<'design' | 'share'>('design');

  return (
    <div className="min-h-screen bg-background font-body text-foreground selection:bg-accent/20">
      <Toaster />
      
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
          
          <nav className="hidden md:flex items-center gap-8">
            <Link href="/how-it-works" className="text-sm font-medium text-foreground/70 hover:text-primary transition-colors">How it Works</Link>
            <a href="#" className="text-sm font-medium text-foreground/70 hover:text-primary transition-colors">Pricing</a>
            <a href="#" className="text-sm font-medium text-foreground/70 hover:text-primary transition-colors">Resources</a>
          </nav>

          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" className="hidden sm:flex">Log In</Button>
            <Button size="sm" className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full px-6" onClick={() => setActiveStep('design')}>
              Get Started
            </Button>
            <Button variant="ghost" size="icon" className="md:hidden">
              <Menu className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content Dashboard */}
      <main className="pt-24 pb-12 px-4 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-10">
          
          {/* Left Sidebar Navigation (Desktop) */}
          <aside className="hidden lg:block lg:col-span-1">
            <div className="sticky top-24 flex flex-col gap-6">
              <Button variant="ghost" size="icon" className={`w-12 h-12 rounded-2xl transition-all ${activeStep === 'design' ? 'bg-primary text-primary-foreground shadow-lg' : 'bg-white/50 hover:bg-white'}`} onClick={() => setActiveStep('design')}>
                <LayoutDashboard className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="icon" className={`w-12 h-12 rounded-2xl transition-all ${activeStep === 'share' ? 'bg-primary text-primary-foreground shadow-lg' : 'bg-white/50 hover:bg-white'}`} onClick={() => setActiveStep('share')}>
                <Share2 className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="icon" className="w-12 h-12 rounded-2xl bg-white/50 hover:bg-white">
                <Settings className="w-5 h-5" />
              </Button>
              <div className="mt-auto">
                <Button variant="ghost" size="icon" className="w-12 h-12 rounded-2xl bg-white/50 hover:bg-white">
                  <HelpCircle className="w-5 h-5" />
                </Button>
              </div>
            </div>
          </aside>

          {/* Center Column: Editor Form */}
          <section className="lg:col-span-6 space-y-8 animate-in slide-in-from-bottom-8 duration-700">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-accent font-semibold text-sm uppercase tracking-widest">
                <Sparkles className="w-4 h-4" />
                Digital Builder
              </div>
              <h2 className="text-4xl font-extrabold tracking-tight text-primary">
                {activeStep === 'design' ? 'Craft your professional identity' : 'Share your professional brand'}
              </h2>
              <p className="text-muted-foreground max-w-lg">
                {activeStep === 'design' 
                  ? 'Design a stunning digital business card that captures your brand and makes networking effortless.'
                  : 'Your professional card is ready. Share it with your network via QR code or save it to your phone.'}
              </p>
            </div>

            {activeStep === 'design' ? (
              <div className="bg-white/40 backdrop-blur-md p-8 rounded-3xl border border-white/60 shadow-xl shadow-primary/5">
                <CardForm data={cardData} onChange={setCardData} />
                <div className="mt-8 pt-6 border-t border-border flex justify-end">
                  <Button size="lg" className="rounded-2xl px-8 group" onClick={() => setActiveStep('share')}>
                    Next: Share Card
                    <ChevronRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </div>
              </div>
            ) : (
              <div className="bg-white/40 backdrop-blur-md p-8 rounded-3xl border border-white/60 shadow-xl shadow-primary/5">
                <SharePanel data={cardData} />
                <div className="mt-8 pt-6 border-t border-border flex justify-start">
                  <Button variant="outline" size="lg" className="rounded-2xl px-8" onClick={() => setActiveStep('design')}>
                    Back to Design
                  </Button>
                </div>
              </div>
            )}
            
            {/* Features Info */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-5 rounded-2xl bg-primary/5 border border-primary/10 flex gap-4">
                <div className="w-10 h-10 shrink-0 bg-primary/10 text-primary flex items-center justify-center rounded-xl">
                  <Zap className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-sm">Real-time Preview</h4>
                  <p className="text-xs text-muted-foreground mt-1">See your changes instantly as you type and customize your card.</p>
                </div>
              </div>
              <div className="p-5 rounded-2xl bg-accent/5 border border-accent/10 flex gap-4">
                <div className="w-10 h-10 shrink-0 bg-accent/10 text-accent flex items-center justify-center rounded-xl">
                  <Globe className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-sm">Global Reach</h4>
                  <p className="text-xs text-muted-foreground mt-1">Share your profile with anyone, anywhere via link or Google Wallet.</p>
                </div>
              </div>
            </div>
          </section>

          {/* Right Column: Real-time Preview */}
          <section className="lg:col-span-5 flex flex-col items-center justify-start py-8 lg:py-0">
            <div className="sticky top-24 w-full flex flex-col items-center space-y-8 animate-in zoom-in-95 duration-700 delay-200">
              <div className="w-full flex justify-between items-center mb-4 px-4">
                <h3 className="text-sm font-bold text-muted-foreground uppercase tracking-wider">Live Preview</h3>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                  <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Connected</span>
                </div>
              </div>
              
              <CardPreview data={cardData} />
              
              <div className="bg-white/30 backdrop-blur-md p-6 rounded-2xl border border-white/50 w-full max-w-sm">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold text-primary uppercase">Profile Completion</span>
                  <span className="text-xs font-bold text-accent">85%</span>
                </div>
                <div className="w-full h-2 bg-secondary rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-primary to-accent w-[85%] rounded-full" />
                </div>
                <p className="text-[10px] text-muted-foreground mt-3 italic text-center">
                  "A complete profile increases engagement by up to 3x."
                </p>
              </div>
            </div>
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-12 py-12 border-t border-border/50 bg-white/30">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Cardify Inc. All rights reserved. Professionalism simplified.
          </p>
        </div>
      </footer>
    </div>
  );
}
