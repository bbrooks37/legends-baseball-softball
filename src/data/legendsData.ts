export interface CommitmentYear {
  year: string;
  athletes: string[];
}

export const SQUARE_CONFIG = {
  // Replace this placeholder once the client generates their Square Payment Link
  placeholderCheckoutUrl: "https://square.link/u/LEGENDS-DONATION-PLACEHOLDER",
  organizationName: "Legends Baseball & Softball",
  presetAmounts: [25, 50, 100, 250, 500],
};

export const SITE_CONTENT = {
  title: "LEGENDS BASEBALL & SOFTBALL",
  subtitle: "Premier Travel Baseball/Softball Program in Polk County, FL",
  description:
    "Play hard & earn a scholarship with a top Travel Baseball/Softball Organization in Polk County, FL. Over 175 College Scholarships and Draft picks in the last 12 years. Coached by High School Coaches, Former College Players, & Former Legends Players.",
  sponsorCta: {
    heading: "Interested in Becoming a Sponsor?",
    url: "https://drive.google.com/file/d/1CV6paoGSwRYzOPihP4l/view?usp=sharing",
    buttonLabel: "View Sponsorship Packet",
  },
  playerCta: {
    heading: "Interested in becoming a Legend?",
    subtext: "Fill out this form below and we will contact you soon!",
    url: "https://form.jotform.com/262278340025048",
    buttonLabel: "Fill Out Player Interest Form",
  },
  trainers: {
    heading: "Lessons with Legends Trainers:",
    list: [
      {
        name: "Trevin Pruitt",
        type: "link" as const,
        value: "https://trevinpruittraining.com",
        display: "https://trevinpruittraining.com",
      },
      {
        name: "Kadien Dean",
        type: "phone" as const,
        value: "tel:8139281645",
        display: "813-928-1645",
      },
    ],
  },
  raffle: {
    heading: "Raffle Tickets:",
    subtext: "DOWNLOAD FUNDRAISING RAFFLE TICKETS HERE",
    url: "#raffle-placeholder",
  },
  sponsorsHeading: "Thank you to our Sponsors!",
  sponsors: [
    "The Lane Construction Corporation",
    "Winners Circle",
    "GNC Lakeside Village, Shepherd Road, & Plant City",
    "Adkins Painting & Pressure Washing, LLC",
    "Wagner Bonding & Insurance",
    "Turner Coatings, Inc.",
    "Publix Super Market Charities",
    "South State Bank",
  ],
  coachesHeading: "COACHES & STAFF",
  coachesAndStaff: [
    "Phil Pruitt – Founder/Owner & Head Coach",
    "Trevin Pruitt – Operations Director & Head Coach",
    "Robb Joyce – Head Coach",
    "Kenny Elliott – Head Coach",
    "Jason Diaz – Head Coach",
    "Victor Ortiz – Recruiting Coordinator & Assistant Coach",
    "Hayden Morris – Assistant Coach",
    "Kadien Dean – Assistant Coach",
    "Ralph Colon – Assistant Coach",
    "Matt Diaz – Assistant Coach",
    "Cesar Solis – Assistant Coach",
    "Michael Gonzalez – Assistant Coach",
    "Eric Haynes – Assistant Coach",
    "Manny Ostolaza – Assistant Coach",
    "Delbert Gonzalez – Assistant Coach",
    "Justin Cox – Assistant Coach",
    "Jared Jirau – Assistant Coach",
    "Garen Metzger",
    "Buddy Putnam",
    "Brittany Anderson – Softball Director & Head Coach",
    "Cameron Gay – Softball Assistant Coach",
  ],
  commitmentsHeading: "College Commitments/Draft Picks",
  commitments: [
    { year: "2014", athletes: ["David Hutchinson"] },
    { year: "2015", athletes: ["Baylee Waters"] },
    { year: "2016", athletes: ["Trevin Pruitt"] },
    { year: "2017", athletes: [] },
    { year: "2018", athletes: [] },
    { year: "2019", athletes: [] },
    { year: "2020", athletes: [] },
    { year: "2021", athletes: [] },
    { year: "2022", athletes: [] },
    { year: "2023", athletes: [] },
    { year: "2024", athletes: [] },
    { year: "2025", athletes: [] },
    { year: "2026", athletes: ["Malachi Colon"] },
  ] satisfies CommitmentYear[],
  contactCard: {
    name: "Coach Trevin Pruitt",
    email: "Legends.Trevin@gmail.com",
    phoneDisplay: "(863) 370-5008",
    phoneHref: "tel:8633705008",
  },
};