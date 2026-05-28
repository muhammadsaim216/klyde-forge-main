import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Services } from "@/components/sections/Services";
import { Projects } from "@/components/sections/Projects";
import { FeaturedProject } from "@/components/sections/FeaturedProject";
import { Team } from "@/components/sections/Team";
import { Testimonials } from "@/components/sections/Testimonials";
import { BlogPreview } from "@/components/sections/BlogPreview";
import { TechStack } from "@/components/sections/TechStack";
import { Contact } from "@/components/sections/Contact";

// Import your Supabase client instance here
import { supabase } from "@/integrations/supabase/client"; 

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Klyde — We Build Digital Experiences That Matter" },
      { name: "description", content: "A modern software house crafting websites, SaaS platforms, AI systems, mobile apps and automation tools for ambitious teams." },
      { property: "og:title", content: "Klyde — We Build Digital Experiences That Matter" },
      { property: "og:description", content: "Modern software house for websites, SaaS, AI, mobile and automation." },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  
  // The loader fetches all the public table data in parallel before rendering the page
  loader: async () => {
    const [
      { data: services },
      { data: projects },
      { data: teamMembers },
      { data: testimonials },
      { data: blogPosts },
      { data: techStack },
      { data: stats }
    ] = await Promise.all([
      supabase.from("services").select("*").order("sort_order", { ascending: true }),
      supabase.from("projects").select("*").order("sort_order", { ascending: true }),
      supabase.from("team_members").select("*").order("sort_order", { ascending: true }),
      supabase.from("testimonials").select("*").order("sort_order", { ascending: true }),
      supabase.from("blog_posts").select("*").order("sort_order", { ascending: true }),
      supabase.from("tech_stack").select("*").order("sort_order", { ascending: true }),
      supabase.from("stats").select("*").order("sort_order", { ascending: true })
    ]);

    // Pulling out a featured project (e.g., the first one or a flagged one) to pass to <FeaturedProject />
    const featuredProject = projects?.[0] || null;

    return {
      services: services || [],
      projects: projects || [],
      featuredProject,
      teamMembers: teamMembers || [],
      testimonials: testimonials || [],
      blogPosts: blogPosts || [],
      techStack: techStack || [],
      stats: stats || []
    };
  },
  component: Index,
});

function Index() {
  // Retrieve the loaded database records directly from TanStack Router
  const data = Route.useLoaderData();

  // We type-cast the components inline here so TypeScript allows the props injection 
  // without altering your physical component files or breaking existing behavior.
  const AboutComponent = About as React.ComponentType<any>;
  const ServicesComponent = Services as React.ComponentType<any>;
  const ProjectsComponent = Projects as React.ComponentType<any>;
  const FeaturedProjectComponent = FeaturedProject as React.ComponentType<any>;
  const TeamComponent = Team as React.ComponentType<any>;
  const TestimonialsComponent = Testimonials as React.ComponentType<any>;
  const BlogPreviewComponent = BlogPreview as React.ComponentType<any>;
  const TechStackComponent = TechStack as React.ComponentType<any>;

  return (
    <>
      <Hero />
      
      <AboutComponent stats={data.stats} />
      
      <ServicesComponent data={data.services} />
      
      <ProjectsComponent compact data={data.projects} />
      
      <FeaturedProjectComponent project={data.featuredProject} />
      
      <TeamComponent members={data.teamMembers} />
      
      <TestimonialsComponent testimonials={data.testimonials} />
      
      <BlogPreviewComponent posts={data.blogPosts} />
      
      <TechStackComponent stack={data.techStack} />
      
      <Contact />
    </>
  );
}