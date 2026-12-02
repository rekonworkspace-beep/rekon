// Testimonial for the navy band above "What sets us apart". Supplied by the site owner on 2 December 2026.
// Do not edit the words. Written consent from the Vedantu founder to be quoted and named must be on file.
// Set `consent` to false (or the whole value to null) to hide the band in production.
export type Testimonial = { quote: string; name?: string; role: string; company: string; consent: boolean };

export const founderTestimonial: Testimonial | null = {
  quote:
    "Looking for a workspace in HSR Layout? This spot combines strong security with great perks including private cabins, meeting rooms, a rooftop lounge, fast Wi-Fi, tea and coffee, parking, and plenty of other convenient amenities.",
  role: "Founder",
  company: "Vedantu",
  consent: true,
};
