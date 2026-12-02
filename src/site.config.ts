/**
 * One place for the site's settings and business details.
 * Everything here comes from the website brief in wattl (briefs/website-specification.md).
 */
export const site = {
  name: 'My Maths Mentor',

  title: 'My Maths Mentor | Maths Confidence from Year 5 to GCSE in Stockport',
  description:
    'Patient, one-to-one maths mentoring in Stockport with Emma Ryan, for children who’ve lost confidence in maths. Years 5 to 11, including GCSE, and home education.',
  strapline: 'Confidence counts.',

  owner: 'Emma Ryan',
  locality: 'Stockport',
  region: 'Greater Manchester',

  email: 'emma@mymathsmentor.com',
} as const;
