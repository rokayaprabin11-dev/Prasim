// Real client quotes only, and only with the client's written permission.
// While this list is empty, testimonial sections are hidden and "Testimonials"
// is removed from the header and footer.
//
// Example entry:
// {
//   quote: "Short quote in the client's own words.",
//   name: "Client name",
//   role: "Owner",
//   company: "Company name",
//   logo: "/images/clients/company-slug.webp", // optional, real logo only
//   rating: 5,                                 // optional
//   permission: true,
// },

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  company: string;
  logo?: string;
  rating?: 1 | 2 | 3 | 4 | 5;
  /** Only entries with permission: true are ever shown. */
  permission: boolean;
};

// TODO(Prabin): add real testimonials (with permission).
export const testimonials: Testimonial[] = [];

export const publishedTestimonials = testimonials.filter((t) => t.permission === true);
