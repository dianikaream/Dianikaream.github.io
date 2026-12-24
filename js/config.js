/* Dianitech site settings.
   When JavaScript runs, this file updates the matching spots in index.html.
   Paths in the page are relative so the site works under a GitHub Pages
   subpath such as /dianitech/. The public address is https://diani.tech/.
   The founder photo is assets/founder.jpg. assets/founder-placeholder.svg
   is only used if that photo fails to load.
*/
window.DIANITECH_CONFIG = {
  // Every "Book a call" and "Book a research call" control uses this one URL.
  bookingUrl: "https://calendly.com/dianikaream/new-meeting",

  // Partnership section, contact section, and footer.
  contactEmail: "dianikaream@gmail.com",

  // Public address.
  domain: "https://diani.tech/",

  // Short public description. No performance claims or test results.
  mifConceptDescription: "The ignition concept is staged. Earlier stages are lower-cost development steps, for design, modeling, and tests. Stage 3 is the most feasible path toward ignition, and building that stage would require major capital investment, on the order of billions of dollars.",

  // Named only. The page does not describe what Fabricabio is.
  fabricabioUrl: "https://github.com/dianikaream/fabricabio",

  githubUrl: "https://github.com/dianikaream",
};
