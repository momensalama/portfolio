export const caseStudies = [
  {
    slug: "real-time-document-editing",
    title: "Real-time document editing",
    technologies: ["Yjs", "Hocuspocus", "WebSockets", "PostgreSQL"],
    image: "/images/collaboration.svg",
    intro: "How we made it easier to follow another person’s edits in a shared contract or policy.",
    sections: [
      {
        heading: "Two reviewers, one contract",
        text: "Imagine you’re rewriting a clause while a colleague is checking the same paragraph. You need to see where they’re working and whether they’ve changed the wording or just left a comment.",
      },
      {
        heading: "Making collaboration visible",
        text: "At Naseh, I helped build live cursors and comments for the contract and policy editor. A cursor showed where a teammate was working. A comment let them suggest a change without touching the text.",
      },
      {
        heading: "Keeping the document in sync",
        text: "We used Yjs to merge edits to the shared document. Hocuspocus carried updates between connected browsers over WebSockets, and PostgreSQL stored the document so people could pick up where they left off.",
      },
      {
        heading: "What reviewers noticed",
        text: "I wrote automated tests for the main editing flows and gathered feedback on the test release. Reviewers wanted distinct colors for each collaborator and a way to follow tracked changes. I documented both requests for the next round of work.",
      },
    ],
  },
  {
    slug: "six-charts-one-request",
    title: "Six charts, one request",
    technologies: ["REST API", "Access control", "Data aggregation"],
    image: "/images/dashboard.svg",
    intro: "How I replaced sample figures with live dashboard totals that respect each team member’s access.",
    sections: [
      {
        heading: "What should a chart count?",
        text: "The first version of Naseh’s law firm dashboard used sample figures. With real data, two people at the same firm could see different sets of cases. The totals on the dashboard needed to match the records each person could actually open.",
      },
      {
        heading: "Moving the counts to the server",
        text: "Calculating all six charts in the browser would have meant fetching separate lists of records just to count them. I proposed a single summary request, built the REST endpoint and connected it to the dashboard.",
      },
      {
        heading: "Defining the numbers",
        text: "For case totals, the endpoint applies the viewer’s access rules and excludes archived and deleted files. I used Qatar calendar days for daily trends so that two colleagues in different time zones would agree on when a day ended.",
      },
      {
        heading: "What shipped",
        text: "The dashboard went live with one request powering all six charts. I also built an empty state for new firms and made the charts respect each viewer’s reduced motion preference.",
      },
    ],
  },
];
