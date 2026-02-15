"use client";

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { QrCode, Copy, Check, Download, ExternalLink, Wallet } from 'lucide-react';
import { toast } from '@/hooks/use-toast';
import { BusinessCardData } from '@/lib/types';
import { generateWalletPass } from '@/ai/flows/generate-wallet-pass-flow';

interface SharePanelProps {
  data: BusinessCardData;
}

export function SharePanel({ data }: SharePanelProps) {
  const [copied, setCopied] = useState(false);
  const [generating, setGenerating] = useState(false);

  const shareUrl = `https://cardify.io/v/${data.name.toLowerCase().replace(/\s+/g, '-')}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
    toast({
      title: "Link Copied",
      description: "Your digital business card link is ready to share.",
    });
  };

  const handleGenerateWalletPass = async () => {
    setGenerating(true);
    try {
      const result = await generateWalletPass({
        name: data.name,
        company: data.company,
        title: data.title,
        email: data.email,
        themeColor: data.themeColor
      });

      if (result.success) {
        toast({
          title: "Pass Ready!",
          description: result.message,
        });
        // In a real app, you might redirect to the passUrl or open it in a new tab
        window.open(result.passUrl, '_blank');
      }
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Generation Failed",
        description: "Could not connect to the pass service. Please try again.",
      });
    } finally {
      setGenerating(false);
    }
  };

  return (
    <div className="space-y-6">
      <Card className="border-none shadow-md overflow-hidden bg-white/50 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <QrCode className="w-5 h-5 text-accent" />
            Share via QR Code
          </CardTitle>
          <CardDescription>Scan this code to instantly view and save the contact.</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col items-center justify-center p-8">
          <div className="bg-white p-4 rounded-3xl shadow-sm border border-border mb-6 group cursor-pointer hover:shadow-xl transition-all duration-300">
            {/* Inline SVG QR Simulation */}
            <svg width="200" height="200" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="group-hover:scale-105 transition-transform duration-500">
              <rect x="20" y="20" width="40" height="40" stroke={data.themeColor} strokeWidth="8" />
              <rect x="32" y="32" width="16" height="16" fill={data.themeColor} />
              <rect x="140" y="20" width="40" height="40" stroke={data.themeColor} strokeWidth="8" />
              <rect x="152" y="32" width="16" height="16" fill={data.themeColor} />
              <rect x="20" y="140" width="40" height="40" stroke={data.themeColor} strokeWidth="8" />
              <rect x="32" y="152" width="16" height="16" fill={data.themeColor} />
              
              <rect x="80" y="20" width="20" height="20" fill="#6A459A" />
              <rect x="110" y="40" width="20" height="20" fill={data.themeColor} />
              <rect x="80" y="60" width="40" height="20" fill="#6A459A" opacity="0.6" />
              <rect x="20" y="80" width="20" height="40" fill={data.themeColor} />
              <rect x="140" y="80" width="40" height="40" fill="#6A459A" />
              <rect x="80" y="100" width="40" height="20" fill={data.themeColor} />
              <rect x="80" y="140" width="20" height="40" fill="#6A459A" opacity="0.4" />
              <rect x="110" y="160" width="60" height="20" fill={data.themeColor} />
              <rect x="40" y="100" width="20" height="20" fill="#6A459A" />
            </svg>
          </div>
          <div className="flex gap-2 w-full">
            <Button variant="outline" className="flex-1" onClick={handleCopy}>
              {copied ? <Check className="w-4 h-4 mr-2" /> : <Copy className="w-4 h-4 mr-2" />}
              {copied ? "Copied!" : "Copy Link"}
            </Button>
            <Button className="flex-1 bg-accent hover:bg-accent/90">
              <Download className="w-4 h-4 mr-2" />
              Save PNG
            </Button>
          </div>
        </CardContent>
      </Card>

      <div className="space-y-4">
        <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider ml-1">Advanced Sharing</h3>
        <Button 
          className="w-full h-14 bg-[#1a1a1b] hover:bg-[#2a2a2b] text-white flex justify-between px-6 rounded-2xl group overflow-hidden relative"
          onClick={handleGenerateWalletPass}
          disabled={generating}
        >
          <div className="flex items-center gap-3 relative z-10">
            <div className="p-2 bg-white/10 rounded-lg group-hover:scale-110 transition-transform">
              <Wallet className="w-5 h-5" />
            </div>
            <span className="font-medium">{generating ? "Generating..." : "Add to Google Wallet"}</span>
          </div>
          <ExternalLink className="w-4 h-4 opacity-50 relative z-10" />
          {generating && (
            <div className="absolute inset-0 bg-primary/20 animate-pulse" />
          )}
        </Button>
        <p className="text-[11px] text-center text-muted-foreground px-4">
          Google Wallet passes allow users to save your card to their phone's native wallet for offline access.
        </p>
      </div>
    </div>
  );
}
