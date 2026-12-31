export const navigation = [
  { label: "Home", to: "/" },
  {
    label: "Conference",
    children: [
      { label: "About", to: "/about" },
      { label: "Committees", to: "/committees" },
      { label: "Important Dates", to: "/importantdates" },
    ],
  },
  {
    label: "Authors",
    children: [
      { label: "Call for Papers", to: "/callforpapers" },
      { label: "Author Guidelines", to: "/authorguidelines" },
      { label: "Proceedings", to: "/proceedings" },
    ],
  },
  // { label: "CMT Acknowledgment", to: "/cmtacknowledgment" }, 
  { label: "Registration", to: "/registration" },
  { label: "Partners", to: "/sponsors" },
  { label: "Contact", to: "/contact" },
];
