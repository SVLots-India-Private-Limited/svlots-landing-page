/**
 * What a general enquiry can be about: the SVLots software, and field teams
 * for work on the land. Replaces the old services list in the contact form
 * (SVLots presents itself as a software company; founder, 22 Dec 2026).
 */
export const enquiryTopics = [
  { slug: "record360", title: "SVLots Record360 (documentation and planning)" },
  { slug: "platform", title: "SVLots Platform (ownership and care)" },
  { slug: "svlots-build", title: "SVLots Build (development and construction)" },
  { slug: "svlots-sales", title: "SVLots Sales (marketing and sales)" },
  { slug: "field-teams", title: "Field insights and data (survey and site reports)" },
] as const;
