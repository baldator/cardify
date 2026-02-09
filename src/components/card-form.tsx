
"use client";

import React from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { BusinessCardData } from '@/lib/types';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Separator } from '@/components/ui/separator';
import { Briefcase, User, Phone, Share2, Palette } from 'lucide-react';

interface CardFormProps {
  data: BusinessCardData;
  onChange: (data: BusinessCardData) => void;
}

export function CardForm({ data, onChange }: CardFormProps) {
  const handleChange = (field: string, value: string) => {
    onChange({ ...data, [field]: value });
  };

  const handleSocialChange = (field: string, value: string) => {
    onChange({
      ...data,
      socialLinks: { ...data.socialLinks, [field]: value }
    });
  };

  return (
    <div className="space-y-6">
      <Tabs defaultValue="basic" className="w-full">
        <TabsList className="grid grid-cols-4 w-full h-12 mb-6">
          <TabsTrigger value="basic" className="flex items-center gap-2">
            <User className="w-4 h-4" />
            <span className="hidden sm:inline">Info</span>
          </TabsTrigger>
          <TabsTrigger value="company" className="flex items-center gap-2">
            <Briefcase className="w-4 h-4" />
            <span className="hidden sm:inline">Brand</span>
          </TabsTrigger>
          <TabsTrigger value="contact" className="flex items-center gap-2">
            <Phone className="w-4 h-4" />
            <span className="hidden sm:inline">Contact</span>
          </TabsTrigger>
          <TabsTrigger value="social" className="flex items-center gap-2">
            <Share2 className="w-4 h-4" />
            <span className="hidden sm:inline">Social</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="basic" className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Full Name</Label>
            <Input id="name" value={data.name} onChange={(e) => handleChange('name', e.target.value)} placeholder="e.g. Alex Sterling" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="title">Job Title</Label>
            <Input id="title" value={data.title} onChange={(e) => handleChange('title', e.target.value)} placeholder="e.g. Principal Designer" />
          </div>
          <div className="pt-4 space-y-2">
            <Label className="flex items-center gap-2">
              <Palette className="w-4 h-4" />
              Theme Accent Color
            </Label>
            <div className="flex gap-3">
              {['#243A73', '#6A459A', '#1A1A1A', '#C0392B', '#27AE60'].map((color) => (
                <button
                  key={color}
                  onClick={() => handleChange('themeColor', color)}
                  className={`w-10 h-10 rounded-full border-2 transition-all ${data.themeColor === color ? 'scale-110 border-primary shadow-lg' : 'border-transparent scale-100'}`}
                  style={{ backgroundColor: color }}
                />
              ))}
            </div>
          </div>
        </TabsContent>

        <TabsContent value="company" className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="company">Company Name</Label>
            <Input id="company" value={data.company} onChange={(e) => handleChange('company', e.target.value)} placeholder="Cardify Inc." />
          </div>
          <div className="space-y-2">
            <Label htmlFor="logo">Logo URL</Label>
            <Input id="logo" value={data.logoUrl || ''} onChange={(e) => handleChange('logoUrl', e.target.value)} placeholder="https://..." />
            <p className="text-[10px] text-muted-foreground">Recommend 1:1 aspect ratio SVG or PNG.</p>
          </div>
          <div className="space-y-2">
            <Label htmlFor="profile">Profile Photo URL</Label>
            <Input id="profile" value={data.profileUrl || ''} onChange={(e) => handleChange('profileUrl', e.target.value)} placeholder="https://..." />
          </div>
        </TabsContent>

        <TabsContent value="contact" className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="email">Email Address</Label>
            <Input id="email" type="email" value={data.email} onChange={(e) => handleChange('email', e.target.value)} placeholder="alex@company.com" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="phone">Phone Number</Label>
            <Input id="phone" value={data.phone} onChange={(e) => handleChange('phone', e.target.value)} placeholder="+1 (555) 000-0000" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="website">Website</Label>
            <Input id="website" value={data.website} onChange={(e) => handleChange('website', e.target.value)} placeholder="www.company.com" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="address">Address</Label>
            <Input id="address" value={data.address} onChange={(e) => handleChange('address', e.target.value)} placeholder="Street, City, Country" />
          </div>
        </TabsContent>

        <TabsContent value="social" className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="linkedin">LinkedIn Profile</Label>
            <Input id="linkedin" value={data.socialLinks.linkedin || ''} onChange={(e) => handleSocialChange('linkedin', e.target.value)} placeholder="linkedin.com/in/username" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="twitter">Twitter / X Handle</Label>
            <Input id="twitter" value={data.socialLinks.twitter || ''} onChange={(e) => handleSocialChange('twitter', e.target.value)} placeholder="twitter.com/username" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="github">GitHub Profile</Label>
            <Input id="github" value={data.socialLinks.github || ''} onChange={(e) => handleSocialChange('github', e.target.value)} placeholder="github.com/username" />
          </div>
        </TabsContent>
      </Tabs>
      
      <Separator />
      
      <div className="bg-primary/5 p-4 rounded-xl border border-primary/10">
        <p className="text-xs text-muted-foreground leading-relaxed">
          <strong>Tip:</strong> Use high-quality URLs for logos and photos to ensure they look sharp on the generated Google Wallet passes.
        </p>
      </div>
    </div>
  );
}
