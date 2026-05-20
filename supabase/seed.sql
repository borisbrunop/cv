-- Sample seed data (run after 001_initial_schema.sql)

insert into public.profile (
  name, title, bio, avatar_url, email, github_url, linkedin_url, location, resume_download_url
) values (
  'Your Name',
  'Senior Full-Stack Developer',
  'I build polished, performant web applications with modern TypeScript stacks. Passionate about clean architecture, great UX, and shipping products that matter.',
  'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop',
  'hello@example.com',
  'https://github.com/yourusername',
  'https://linkedin.com/in/yourusername',
  'Paris, France',
  'https://example.com/resume.pdf'
);

insert into public.experience (company, role, location, start_date, end_date, description, order_index) values
(
  'Acme Corp',
  'Senior Software Engineer',
  'Remote',
  '2022-01-01',
  null,
  array[
    'Led migration of monolith to Next.js micro-frontends',
    'Reduced API latency by 40% through query optimization',
    'Mentored a team of 4 engineers'
  ],
  2
),
(
  'StartupXYZ',
  'Full-Stack Developer',
  'Paris, France',
  '2019-06-01',
  '2021-12-31',
  array[
    'Built customer dashboard from scratch with React and Node.js',
    'Integrated Stripe billing and webhooks',
    'Shipped MVP in 3 months'
  ],
  1
);

insert into public.projects (title, description, image_url, live_url, github_url, tags, order_index, featured) values
(
  'Portfolio CMS',
  'Dynamic portfolio site powered by Supabase and Next.js with ISR and dark mode.',
  'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=450&fit=crop',
  'https://example.com',
  'https://github.com/yourusername/portfolio',
  array['Next.js', 'Supabase', 'TypeScript', 'Tailwind'],
  2,
  true
),
(
  'Task Flow',
  'Collaborative task manager with real-time updates and team workspaces.',
  'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=800&h=450&fit=crop',
  'https://example.com/tasks',
  'https://github.com/yourusername/taskflow',
  array['React', 'Node.js', 'PostgreSQL'],
  1,
  false
);

insert into public.skills (name, category, proficiency_level, order_index) values
('TypeScript', 'Languages', 95, 1),
('Python', 'Languages', 80, 2),
('React', 'Frontend', 95, 1),
('Next.js', 'Frontend', 90, 2),
('Tailwind CSS', 'Frontend', 90, 3),
('Node.js', 'Backend', 85, 1),
('PostgreSQL', 'Backend', 85, 2),
('Docker', 'DevOps', 75, 1),
('AWS', 'DevOps', 70, 2);
