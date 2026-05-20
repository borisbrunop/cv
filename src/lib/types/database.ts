export type Profile = {
  id: string;
  name: string;
  title: string;
  bio: string;
  avatar_url: string | null;
  email: string;
  github_url: string | null;
  linkedin_url: string | null;
  location: string | null;
  resume_download_url: string | null;
  updated_at: string;
};

export type Experience = {
  id: string;
  company: string;
  role: string;
  location: string | null;
  start_date: string;
  end_date: string | null;
  description: string[];
  order_index: number;
  created_at: string;
};

export type Project = {
  id: string;
  title: string;
  description: string;
  image_url: string | null;
  live_url: string | null;
  github_url: string | null;
  tags: string[];
  order_index: number;
  featured: boolean;
  created_at: string;
};

export type Skill = {
  id: string;
  name: string;
  category: string;
  proficiency_level: number | null;
  order_index: number;
};

export type ContactMessage = {
  id: string;
  name: string;
  email: string;
  message: string;
  created_at: string;
};

export type PortfolioData = {
  profile: Profile;
  experience: Experience[];
  projects: Project[];
  skills: Skill[];
};
