"use client";

import React from 'react';
import Image from 'next/image';
import { Mail, Phone, Globe, MapPin, Linkedin, Twitter, Github, Building2 } from 'lucide-react';
import { BusinessCardData } from '@/lib/types';
import { Card } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';

interface CardPreviewProps {
  data: BusinessCardData;
}

export function CardPreview({ data }: CardPreviewProps) {
  const profilePlaceholder = PlaceHolderImages.find(img => img.id === 'profile-pic');
  const logoPlaceholder = PlaceHolderImages.find(img => img.id === 'user-logo');

  // Safely determine valid sources. 
  // We prefer the user-provided URL, fallback to a placeholder, and return null if neither is valid.
  const getValidSrc = (url: string | undefined | null, placeholder: string | undefined) => {
    if (url && typeof url === 'string' && url.trim() !== "") {
      return url;
    }
    if (placeholder && typeof placeholder === 'string' && placeholder.trim() !== "") {
      return placeholder;
    }
    return null;
  };

  const logoSrc = getValidSrc(data.logoUrl, logoPlaceholder?.imageUrl);
  const profileSrc = getValidSrc(data.profileUrl, profilePlaceholder?.imageUrl);

  return (
    <div className="flex flex-col items-center justify-center w-full max-w-sm mx-auto perspective-1000">
      <Card className="relative w-full aspect-[5/8] overflow-hidden shadow-2xl transition-all duration-500 hover:rotate-y-12 border-none rounded-3xl group">
        {/* Background Accents */}
        <div 
          className="absolute top-0 left-0 w-full h-1/2 opacity-10 group-hover:h-3/5 transition-all duration-700"
          style={{ backgroundColor: data.themeColor }}
        />
        
        {/* Content Container */}
        <div className="relative z-10 flex flex-col h-full p-8">
          {/* Header Section */}
          <div className="flex justify-between items-start mb-12">
            <div className="w-16 h-16 relative overflow-hidden rounded-xl shadow-sm bg-white p-2">
              {logoSrc ? (
                <Image 
                  src={logoSrc} 
                  alt="Logo"
                  width={64}
                  height={64}
                  className="object-contain"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-secondary rounded-lg">
                  <Building2 className="w-8 h-8 text-muted-foreground/40" />
                </div>
              )}
            </div>
            {profileSrc ? (
              <div className="w-20 h-20 relative overflow-hidden rounded-full border-4 border-white shadow-md">
                <Image 
                  src={profileSrc} 
                  alt="Profile"
                  fill
                  className="object-cover"
                />
              </div>
            ) : (
              <div className="w-20 h-20 relative overflow-hidden rounded-full border-4 border-white shadow-md bg-secondary flex items-center justify-center">
                <Building2 className="w-10 h-10 text-muted-foreground/20" />
              </div>
            )}
          </div>

          {/* Identity Section */}
          <div className="mb-10">
            <h2 className="text-2xl font-bold text-foreground leading-tight tracking-tight mb-1">{data.name}</h2>
            <p className="text-sm font-semibold text-accent uppercase tracking-widest mb-1">{data.title}</p>
            <div className="flex items-center gap-2 text-muted-foreground">
              <Building2 className="w-3.5 h-3.5" />
              <p className="text-sm font-medium">{data.company}</p>
            </div>
          </div>

          {/* Contact Details */}
          <div className="space-y-4 flex-grow">
            {data.email && (
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-secondary text-primary">
                  <Mail className="w-4 h-4" />
                </div>
                <p className="text-sm font-medium truncate max-w-[200px]">{data.email}</p>
              </div>
            )}
            {data.phone && (
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-secondary text-primary">
                  <Phone className="w-4 h-4" />
                </div>
                <p className="text-sm font-medium">{data.phone}</p>
              </div>
            )}
            {data.website && (
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-secondary text-primary">
                  <Globe className="w-4 h-4" />
                </div>
                <p className="text-sm font-medium truncate max-w-[200px]">{data.website}</p>
              </div>
            )}
            {data.address && (
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-secondary text-primary">
                  <MapPin className="w-4 h-4" />
                </div>
                <p className="text-sm font-medium line-clamp-2">{data.address}</p>
              </div>
            )}
          </div>

          {/* Social Links & Branding */}
          <div className="pt-6 border-t border-border flex justify-between items-center">
            <div className="flex gap-3">
              {data.socialLinks.linkedin && <Linkedin className="w-5 h-5 text-muted-foreground hover:text-primary transition-colors" />}
              {data.socialLinks.twitter && <Twitter className="w-5 h-5 text-muted-foreground hover:text-primary transition-colors" />}
              {data.socialLinks.github && <Github className="w-5 h-5 text-muted-foreground hover:text-primary transition-colors" />}
            </div>
            <div className="text-[10px] font-bold text-muted-foreground tracking-tighter opacity-50 uppercase">
              Powered by Cardify
            </div>
          </div>
        </div>
      </Card>
      
      {/* Visual Hint for Mobile User Interface */}
      <div className="mt-8 flex gap-2">
        <div className="w-2 h-2 rounded-full bg-primary/20" />
        <div className="w-2 h-2 rounded-full bg-primary" />
        <div className="w-2 h-2 rounded-full bg-primary/20" />
      </div>
    </div>
  );
}