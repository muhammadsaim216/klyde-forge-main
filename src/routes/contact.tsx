import { createFileRoute } from "@tanstack/react-router";
import { Contact } from "@/components/sections/Contact";

// Import your exact Supabase client instance
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Klyde" },
      { name: "description", content: "Tell us about your project. We reply within one business day." },
      { property: "og:title", content: "Contact — Klyde" },
      { property: "og:description", content: "Start a project with Klyde." },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: ContactPage,
});

function ContactPage() {
  // Define the functional mutation to insert submission data directly into your Supabase public table
  const handleFormSubmit = async (values: {
    name: string;
    email: string;
    company?: string;
    budget?: string;
    message: string;
  }) => {
    const { data, error } = await supabase
      .from("contact_messages")
      .insert([
        {
          name: values.name,
          email: values.email,
          company: values.company || null,
          budget: values.budget || null,
          message: values.message,
        },
      ]);

    if (error) {
      throw error;
    }
    return data;
  };

  // Safe Typecast to allow injecting submission handlers seamlessly 
  // without modifying your underlying Contact UI block right away.
  const ContactComponent = Contact as React.ComponentType<any>;

  return (
    <div className="pt-16">
      <ContactComponent onSubmitMessage={handleFormSubmit} />
    </div>
  );
}