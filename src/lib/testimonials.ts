/**
 * Real client quotes only. Paste one in and the section appears on the home page;
 * leave the array empty and nothing renders. Never invent these.
 */
export type Testimonial = {
  quote: { ro: string; en: string };
  name: string;
  role: { ro: string; en: string };
  projectId?: string;
};

export const TESTIMONIALS: Testimonial[] = [];
