# I-CoNNECT 2027 --- Official Conference Website

The frontend website for I-CoNNECT 2027, an international research conference organized by the Department of Physics, National Institute of Technology Durgapur, and technically co-sponsored by IEEE West Bengal.

-   **Conference dates:** 3--5 September 2027
-   **Website:** [iconnect2027.nitdgp.ac.in](https://iconnect2027.nitdgp.ac.in/)
-   **Organizing institute:** National Institute of Technology Durgapur, West Bengal, India

## Overview

The website provides a central platform for conference announcements, research tracks, paper submission guidelines, important dates, registration, committees, proceedings, sponsors and contact information. It uses a responsive, component-based frontend with conference content maintained separately from presentation logic.

## Technology Stack

  Technology                 
  --------------------------- 
  React                       
  Vite                        
  React Router               
  CSS                         
  Node.js and npm             
  Docker and Docker Compose   
  Nginx                       

## Getting Started

### Prerequisites

-   Git
-   Node.js 22 (recommended to match the deployment environment)
-   npm
-   Docker and Docker Compose, if deploying with containers

### Local Development

Clone this repository using its GitHub clone URL, then open the repository directory.

``` bash
npm install
npm run dev
```

Open `http://localhost:5173` in your browser, or use the URL printed by Vite.


### Production Build

``` bash
npm run build

```

Vite generates the production files in `dist/`.

## Project Structure

``` text
.
├── public/                 # Static public files (including SEO files when added)
├── src/
│   ├── assets/             # Images, logos and other visual assets
│   ├── components/         # Shared UI components and layout
│   ├── data/               # Centralized conference information
│   ├── pages/              # Individual website pages
│   ├── sections/           # Reusable conference content sections
│   ├── styles/             # Global styles and design variables
│   ├── utils/              # Utility functions
│   ├── App.jsx
│   ├── AppRoutes.jsx       # Route definitions
│   └── main.jsx            # Application entry point
├── index.html              # HTML entry point and SEO metadata
├── package.json
├── vite.config.js
├── Dockerfile              # Deployment configuration
├── docker-compose.yml      # Container orchestration 
└── README.md
```

## Website Pages

  Page                Route
  ------------------- ----------------------
  Home                `/`
  About               `/about`
  Committees          `/committees`
  Call for Papers     `/call-for-papers`
  Important Dates     `/important-dates`
  Author Guidelines   `/author-guidelines`
  Registration        `/registration`
  Proceedings         `/proceedings`
  Sponsors            `/sponsors`
  Contact             `/contact`

Unknown routes display a Not Found page.

## Updating Conference Content

Most conference information can be updated directly in `src/data/` without modifying the UI components.

  -----------------------------------------------------------------------------------------------
  File                                Content
  ----------------------------------- -----------------------------------------------------------
  `conference.js`                     Conference name, dates, countdown, organizer and overview

  `announcements.js`                  Conference announcements

  `importantDates.js`                 Submission and conference deadlines

  `researchTracks.js`                 Research tracks and topics

  `committees.js`                     Committee members

  `speakers.js`                       Speaker information

  `guidelines.js`                     Author and submission guidelines

  `registrationFees.js`               Registration fees

  `proceedings.js`                    Publication and proceedings information

  `sponsors.js`                       Organizers and sponsors

  `contact.js`                        Contact information

  `links.js`                          Submission, registration, brochure and template links

  `navigation.js`                     Navigation menu entries

  `assets.js`                         Shared asset references
  -----------------------------------------------------------------------------------------------

Keep unconfirmed information as `null` or an empty array where supported. Configure confirmed external URLs in `links.js`; the existing link utility supports internal fallback routes or unavailable-link states. Do not publish unverified deadlines, fees or publication claims.

For visual changes, edit `src/styles/global.css` for shared design variables, `src/components/Navbar/Navbar.css` for navigation, and `src/sections/Hero/Hero.css` for the homepage hero.

## Deployment

The intended deployment uses Docker Compose on a Linux server with Nginx as the public reverse proxy.

``` bash
docker compose up -d --build
```

Useful maintenance commands:

``` bash
docker compose ps
docker compose logs -f
docker compose down
```

To deploy updated code from the configured branch:

``` bash
git pull --ff-only
docker compose up -d --build
```

If using a GitHub Actions self-hosted runner, restrict deployment to the intended branch and trusted workflows, and ensure the runner has the required repository and Docker permissions. Do not commit credentials, private keys or runner registration tokens.


## Contribution Guidelines

1.  Create a new branch from the current main development branch.
2.  Make focused changes and follow the existing component and CSS conventions.
3.  Verify desktop and mobile layouts, navigation, links and updated conference information.
4.  Run `npm run dev` or `npm run build` before submitting a pull request.
5.  Request review before merging changes into the deployment branch.

## Maintenance Checklist

-   Keep conference dates, countdown and deadlines synchronized.
-   Verify submission, registration and brochure links before publishing.
-   Check committee, speaker, sponsor and contact information for accuracy.
-   Test direct navigation to each public route and verify mobile responsiveness.


## Contact

For conference-related enquiries, refer to the [Contact page](https://iconnect2027.nitdgp.ac.in/contact). 
For website issues, use the repository's issue tracker 

