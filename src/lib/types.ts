
export interface BusinessCardData {
  name: string;
  title: string;
  company: string;
  email: string;
  phone: string;
  website: string;
  address: string;
  logoUrl?: string;
  profileUrl?: string;
  themeColor: string;
  socialLinks: {
    linkedin?: string;
    twitter?: string;
    github?: string;
  };
}

export const defaultCardData: BusinessCardData = {
  name: "Alex Sterling",
  title: "Principal Designer",
  company: "Cardify Creative",
  email: "alex@cardify.io",
  phone: "+1 (555) 123-4567",
  website: "www.cardify.io",
  address: "123 Innovation Way, San Francisco, CA",
  themeColor: "#243A73",
  socialLinks: {
    linkedin: "linkedin.com/in/alexsterling",
    twitter: "twitter.com/alexsterling",
  }
};
