// content.js

export const PROFILE = {
  name: "Wong Tsz Yeung Jason (Jason Wong)",
  location: "Hong Kong SAR",
  titlePrimary: "Software Engineer",
  titleSecondary: "Open to Application Support / QA / SQL-focused roles",
  education:
    "BSc (Hons) in Computing, The Hong Kong Polytechnic University — Second-Class Honours, 2025.",
  shortIntro:
    "Software Developer · Simulation, AR & Web",
  summary: "I build driving simulators, augmented reality applications and web software in Hong Kong. At GoToSim, I turned my university capstone into a prototype for investor and customer demonstrations.",
  certification: "Microsoft Certified: Azure AI Fundamentals (AI-900)",
  contact: {
    email: "Wongbu0195@gmail.com",
    linkedin: "linkedin.com/in/jasonbubu",
    github: "github.com/tszsheep"
  }
};

export const SKILLS = {
  languages: ["C#", "Java", "Python", "JavaScript", "TypeScript", "SQL"],
  web: ["React", "Node.js", "Three.js", "A-Frame", "WebGL", "8th Wall"],
  systems: ["Firebase", "MongoDB", "Git", "Docker", "Linux"],
  additionals: ["Unity", "AR Foundation", "Unreal Engine", "Blender", "Figma"],
  ai: ["Azure Custom Vision", "Unity Sentis", "Codex", "Workflow automation"]
};

export const PROJECTS = [
  {
    id: "gotosim",
    // gotosim screenshots
    screenshot: "./assets/gallery/gotosim/15.webp",
    gallery: [
      { type: "image", src: "./assets/gallery/gotosim/15.webp", caption: "Driver’s view of the Hong Kong route with gear and steering indicators." },
    ],
    // end gotosim screenshots
    name: "GoToSim",
    period: "May 2025 – Nov 2026",
    oneLiner: "Software Developer · Hong Kong driving simulator",
    responsibilities: [
      "Reworked my Unity and C# capstone into a working prototype in one month, an estimated 67% less time than the company roadmap allowed.",
      "Implemented 70+ traffic-rule checks across two driving-test routes for at least five investor and customer demonstrations.",
      "Documented five functional modules to help the team maintain and extend the simulator."
    ],
    tech: ["Unity","C#","Blender"],
    links: {}
  },

  {
    id: "webar",
    name: "PolyU-GO!",
    period: "Sep – Nov 2024",
    oneLiner: "Contract Software Developer · The Hong Kong Polytechnic University",
    responsibilities: [
      "Built a mobile WebAR scavenger hunt for COMP Info Day in four weeks. Firebase analytics recorded 2,000+ users and 500 concurrent users.",
      "Worked with COMP and Marketing through three Agile iterations to refine the React interface and gameplay. About 90% of visitor feedback was positive.",
      "Optimised 43 campus models for Android and iOS and used Three.js and A-Frame to render the campus in 8th Wall."
    ],
    tech: ["React","TypeScript","Three.js","A-Frame","8th Wall","Firebase","Blender"],
    links: {"repo":"https://github.com/tszsheep/PolyU-GO"},
    screenshot: "./assets/screenshots/webar.png",
    gallery: [
      { type: "image", src: "./assets/gallery/webar/01.webp", tag: "",   caption: "Main Interface" },
      { type: "image", src: "./assets/gallery/webar/02.webp", tag: "",   caption: "Main Interface" },
      { type: "image", src: "./assets/gallery/webar/03.webp", tag: "",   caption: "webGL disabled view" },
      { type: "image", src: "./assets/gallery/webar/04.webp", tag: "",   caption: "Figma Design" },
      { type: "image", src: "./assets/gallery/webar/05.webp", tag: "",   caption: "8th-Wall Development" },
      { type: "image", src: "./assets/gallery/webar/06.webp", tag: "",   caption: "3D Model Implementation" },
      { type: "image", src: "./assets/gallery/webar/07.webp", tag: "",   caption: "3D Model Implementation" },
      { type: "image", src: "./assets/gallery/webar/08.webp", tag: "",   caption: "Campus 3D Model Design" },
      { type: "image", src: "./assets/gallery/webar/09.webp", tag: "",   caption: "Full Campus View" },
    ],
  },

  {
    id: "unity",
    name: "3CForge Company Limited",
    period: "Apr – Jul 2024",
    oneLiner: "Software Developer Intern · InnoEX driving simulator",
    responsibilities: [
      "Built a 1:1 model of the Happy Valley driving-test route in Unity, including roads, buildings and roadside objects, for an InnoEX demo delivered in two weeks.",
      "Programmed a five-stage C# workflow that let visitors start a drive, navigate the route, trigger rule checks, finish and restart.",
      "Validated 70 traffic-rule checks and fixed simulation defects overnight so the exhibit could reopen for demonstrations."
    ],
    tech: ["Unity","C#","OpenStreetMap","Google Maps"],
    links: {},
    screenshot: "./assets/screenshots/unity-driving.png",
        gallery: [
      { type: "image", src: "./assets/gallery/unity/01.webp", tag: "", caption: "AI Vehicle Behaviour Debug" },
      { type: "image", src: "./assets/gallery/unity/02.webp", tag: "", caption: "Capstone Project Title Screen" },
      { type: "image", src: "./assets/gallery/unity/03.webp", tag: "", caption: "Capstone Project Result Report" },
      { type: "image", src: "./assets/gallery/unity/04.webp", tag: "", caption: "NPC Vehicle Waypoint Design" },
      { type: "image", src: "./assets/gallery/unity/05.webp", tag: "", caption: "NPC Vehicle Waypoint Design" },
      { type: "image", src: "./assets/gallery/unity/06.webp", tag: "", caption: "Map Comparison with the actual Google Street View" },
      { type: "image", src: "./assets/gallery/unity/07.webp", tag: "", caption: "Map Comparison with the actual Google Street View" },
      { type: "image", src: "./assets/gallery/unity/08.webp", tag: "", caption: "Map Comparison with the actual Google Street View" },
      { type: "image", src: "./assets/gallery/unity/09.webp", tag: "", caption: "Map Comparison with the actual Google Street View" },
      { type: "image", src: "./assets/gallery/unity/10.webp", tag: "", caption: "Map Comparison with the actual Google Street View" },
      { type: "image", src: "./assets/gallery/unity/11.webp", tag: "", caption: "Map Comparison with the actual Google Street View" },
      { type: "image", src: "./assets/gallery/unity/12.webp", tag: "", caption: "Map Comparison with the actual Google Street View" },
      { type: "image", src: "./assets/gallery/unity/13.webp", tag: "", caption: "Map Comparison with the actual Google Street View" },
      { type: "image", src: "./assets/gallery/unity/14.webp", tag: "", caption: "Map Comparison with the actual Google Street View" },
      { type: "image", src: "./assets/gallery/unity/16.webp", tag: "", caption: "Traffic Intersection Design" },
      { type: "image", src: "./assets/gallery/unity/17.webp", tag: "", caption: "NPC Vehicle collider design" },
      { type: "image", src: "./assets/gallery/unity/18.webp", tag: "", caption: "AI Vehicle Behaviour Log" },
      { type: "image", src: "./assets/gallery/unity/19.webp", tag: "", caption: "Map Design in Blender" },
      { type: "image", src: "./assets/gallery/unity/20.webp", tag: "", caption: "Traffic-rule Alert UI" },
    ],
  },

  {
    id: "dysphagia",
    zoomable: false,
    // dysphagia screenshots
    screenshot: "./assets/gallery/dysphagia/01.png",
    gallery: [
      { type: "image", src: "./assets/gallery/dysphagia/01.png", caption: "Front view of the airway and lungs overlaid on the training mannequin." },
      { type: "image", src: "./assets/gallery/dysphagia/02.png", caption: "Side view of the anatomy overlay during a swallowing simulation." },
      { type: "image", src: "./assets/gallery/dysphagia/03.jpeg", caption: "AR tracking test showing feature points detected on a reference object." },
    ],
    // end dysphagia screenshots
    name: "AR-Guided Dysphagia Management Trainer",
    period: "Independent project",
    oneLiner: "An interactive swallowing simulation for a training mannequin",
    responsibilities: [
      "Used AR Foundation to anchor anatomy overlays to a mannequin. Users can tap structures to read descriptions and compare animations of normal swallowing and choking.",
      "Photographed and labelled 1,500+ images to train an Azure Custom Vision model to recognise three spoon types.",
      "Integrated the model with Unity Sentis so the prototype responds to the selected spoon with real-time animation feedback."
    ],
    tech: ["Unity","C#","AR Foundation","Azure Custom Vision","Unity Sentis"],
    links: {}
  },

  {
    id: "wishcraft",
    name: "BladeCyber · WishCraft Development",
    period: "Jun 2017 – Nov 2020",
    oneLiner: "Co-Founder & Game Developer · Minecraft MMORPG",
    responsibilities: [
      "Worked with an 11-person team to run a server with 7,000+ registered players and 150+ concurrent players at peak.",
      "Configured dungeon encounters and monster skills with SkillAPI and MythicMobs. Reduced particle effects after players reported frame drops during boss fights.",
      "Triaged 15+ tickets each week in a Discord community of 1,000+ members and prioritised gameplay fixes."
    ],
    tech: ["SkillAPI","MythicMobs","Linux","Minecraft"],
    links: {},
    screenshot: "./assets/screenshots/wishcraft.png",
        gallery: [
      { type: "image", src: "./assets/gallery/wishcraft/01.webp", tag: "",   caption: "Server Banner" },
      { type: "image", src: "./assets/gallery/wishcraft/02.webp", tag: "", caption: "Hero Class Skills Design" },
      { type: "image", src: "./assets/gallery/wishcraft/03.webp", tag: "",   caption: "Character Skill Design" },
      { type: "image", src: "./assets/gallery/wishcraft/04.webp", tag: "", caption: "Boss Map" },
      { type: "image", src: "./assets/gallery/wishcraft/05.webp", tag: "",   caption: "Lobby Map" },
      { type: "image", src: "./assets/gallery/wishcraft/06.webp", tag: "", caption: "RPG Item Design" },
      { type: "image", src: "./assets/gallery/wishcraft/07.webp", tag: "",   caption: "Quest Design" },
      { type: "image", src: "./assets/gallery/wishcraft/08.webp", tag: "", caption: "GamePlay POV" },
      { type: "image", src: "./assets/gallery/wishcraft/09.webp", tag: "",   caption: "User Interface" },
      { type: "image", src: "./assets/gallery/wishcraft/10.webp", tag: "", caption: "Combat Skills Design" },
      { type: "image", src: "./assets/gallery/wishcraft/11.webp", tag: "",   caption: "Game Map" },
      { type: "image", src: "./assets/gallery/wishcraft/12.webp", tag: "", caption: "Game Map Design Progress" },
      { type: "image", src: "./assets/gallery/wishcraft/13.webp", tag: "",   caption: "Game Map High-Level View" },
      { type: "image", src: "./assets/gallery/wishcraft/14.webp", tag: "", caption: "Custom Design Weapon Texture" },
      { type: "image", src: "./assets/gallery/wishcraft/15.webp", tag: "",   caption: "Weapon Design Showcase" },
      { type: "image", src: "./assets/gallery/wishcraft/16.webp", tag: "", caption: "Skills Icon Design Showcase" },
      { type: "image", src: "./assets/gallery/wishcraft/17.webp", tag: "",   caption: "Monster/Boss Design Showcase" },
      { type: "image", src: "./assets/gallery/wishcraft/18.webp", tag: "", caption: "Game Interface Showcase" },
    ],
  },

  {
    id: "capstone",
    name: "AI-Based Private Car Driving Simulator",
    period: "2024 – 2025",
    oneLiner: "PolyU computing capstone · Hong Kong driving tests",
    responsibilities: [
      "Built a Unity simulator that recreates Hong Kong driving-test scenarios and reports the results of each drive.",
      "Designed waypoint paths for simulated traffic and tested vehicle behaviour at intersections.",
      "Used this project as the starting point for the GoToSim prototype."
    ],
    tech: ["Unity","C#","Blender"],
    links: {"repo":"https://github.com/tszsheep/Capstone-driving-sims-HK"},
    screenshot: "./assets/screenshots/capstone.png",
  },

  {
    id: "petmatch",
    name: "PetMatch",
    period: "2025",
    oneLiner: "A full-stack application for finding pets",
    responsibilities: [
      "Built a React interface for browsing pet profiles and swiping to express interest.",
      "Designed the MongoDB data model and Node.js API to save preferences and matches.",
      "Standardised local setup with Docker and added a continuous integration workflow for the two-week sprint."
    ],
    tech: ["React","Node.js","MongoDB","Docker","Git"],
    links: {"repo":"https://github.com/tszsheep/pet-match"},
    screenshot: "./assets/screenshots/petmatch.png",
    gallery: [
      { type: "image", src: "./assets/gallery/petmatch/01.webp", tag: "",  caption: "Main Interface" },
    ],
  },

  {
    id: "candy",
    name: "Revenge Recipe",
    period: "2024",
    oneLiner: "A candy-themed role-playing game built in Unity",
    responsibilities: [
      "Designed the terrain and laid out the game map in one week.",
      "Modelled the playable character and monsters in Blender.",
      "Programmed quest progression and the boss encounter in C#."
    ],
    tech: ["Unity","C#","Blender"],
    links: {},
    screenshot: "./assets/screenshots/candy.png",
    gallery: [
      { type: "image", src: "./assets/gallery/candy/01.webp", tag: "",  caption: "Game Play Screenshots" },
      { type: "image", src: "./assets/gallery/candy/02.webp", tag: "",  caption: "Game Play Screenshots" },
      { type: "image", src: "./assets/gallery/candy/03.webp", tag: "",  caption: "Game Play Screenshots" },
      { type: "image", src: "./assets/gallery/candy/04.webp", tag: "",  caption: "Game Play Screenshots" },
      { type: "image", src: "./assets/gallery/candy/05.webp", tag: "",  caption: "Game Play Screenshots" },
      { type: "image", src: "./assets/gallery/candy/06.webp", tag: "",  caption: "Game Play Screenshots" },
      { type: "image", src: "./assets/gallery/candy/07.webp", tag: "",  caption: "Game Play Screenshots" },
      { type: "image", src: "./assets/gallery/candy/08.webp", tag: "",  caption: "Game Play Screenshots" },
      { type: "image", src: "./assets/gallery/candy/09.webp", tag: "",  caption: "Game Play Screenshots" },
      { type: "image", src: "./assets/gallery/candy/10.webp", tag: "",  caption: "Game Play Screenshots" },
      { type: "image", src: "./assets/gallery/candy/11.webp", tag: "",  caption: "Game Play Screenshots" },
      { type: "image", src: "./assets/gallery/candy/12.webp", tag: "",  caption: "Game Play Screenshots" },
      { type: "image", src: "./assets/gallery/candy/13.webp", tag: "",  caption: "Game Play Screenshots" },
      { type: "image", src: "./assets/gallery/candy/14.webp", tag: "",  caption: "Game Play Screenshots" },
      { type: "image", src: "./assets/gallery/candy/15.webp", tag: "",  caption: "Game Play Screenshots" },
      { type: "image", src: "./assets/gallery/candy/16.webp", tag: "",  caption: "Game Play Screenshots" },
      { type: "image", src: "./assets/gallery/candy/17.webp", tag: "",  caption: "Game Play Screenshots" },
      { type: "image", src: "./assets/gallery/candy/18.webp", tag: "",  caption: "Game Play Screenshots" },
      { type: "image", src: "./assets/gallery/candy/19.webp", tag: "",  caption: "Game Play Screenshots" },
      { type: "image", src: "./assets/gallery/candy/20.webp", tag: "",  caption: "Game Play Screenshots" },
      { type: "image", src: "./assets/gallery/candy/21.webp", tag: "",  caption: "Game Play Screenshots" },
      { type: "image", src: "./assets/gallery/candy/22.webp", tag: "",  caption: "Game Play Screenshots" },
      { type: "image", src: "./assets/gallery/candy/23.webp", tag: "",  caption: "Game Play Screenshots" },
      { type: "image", src: "./assets/gallery/candy/24.webp", tag: "",  caption: "Game Play Screenshots" },
      { type: "image", src: "./assets/gallery/candy/25.webp", tag: "",  caption: "Game Play Screenshots" },
      { type: "image", src: "./assets/gallery/candy/26.webp", tag: "",  caption: "Game Play Screenshots" },
      { type: "image", src: "./assets/gallery/candy/27.webp", tag: "",  caption: "Game Play Screenshots" },
      { type: "image", src: "./assets/gallery/candy/28.webp", tag: "",  caption: "Game Play Screenshots" },
      { type: "image", src: "./assets/gallery/candy/29.webp", tag: "",  caption: "Game Play Screenshots" },
      { type: "image", src: "./assets/gallery/candy/30.webp", tag: "",  caption: "Game Play Screenshots" },
      { type: "image", src: "./assets/gallery/candy/31.webp", tag: "",  caption: "Game Play Screenshots" },
      { type: "image", src: "./assets/gallery/candy/32.webp", tag: "",  caption: "Game Play Screenshots" },
      { type: "image", src: "./assets/gallery/candy/33.webp", tag: "",  caption: "Game Play Screenshots" },
      { type: "image", src: "./assets/gallery/candy/34.webp", tag: "",  caption: "Game Play Screenshots" },
      { type: "image", src: "./assets/gallery/candy/35.webp", tag: "",  caption: "Game Play Screenshots" },
    ],
  },

  {
    id: "unreal",
    name: "Unreal Island",
    period: "2024",
    oneLiner: "An Unreal Engine study of coastal terrain and materials",
    responsibilities: [
      "Sculpted cliffs and shorelines and checked their silhouettes from player viewpoints.",
      "Built a landscape material that blends textures by slope and elevation, reducing manual painting.",
      "Adjusted foliage density, levels of detail and Nanite settings for real-time rendering."
    ],
    tech: ["Unreal Engine","Landscape","Nanite","Foliage"],
    links: {},
    screenshot: "./assets/screenshots/unreal.png",
    gallery: [
      { type: "image", src: "./assets/gallery/unreal/01.webp", tag: "",  caption: "Final Result Screenshots" },
      { type: "image", src: "./assets/gallery/unreal/02.webp", tag: "",  caption: "Development Progress" },
      { type: "image", src: "./assets/gallery/unreal/03.webp", tag: "",  caption: "Development Progress" },
      { type: "image", src: "./assets/gallery/unreal/04.webp", tag: "",  caption: "Development Progress" },
      { type: "image", src: "./assets/gallery/unreal/05.webp", tag: "",  caption: "Development Progress" },
      { type: "image", src: "./assets/gallery/unreal/06.webp", tag: "",  caption: "Development Progress" },
      { type: "image", src: "./assets/gallery/unreal/07.webp", tag: "",  caption: "Development Progress" },
      { type: "image", src: "./assets/gallery/unreal/08.webp", tag: "",  caption: "Development Progress" },
      { type: "image", src: "./assets/gallery/unreal/09.webp", tag: "",  caption: "Development Progress" },
      { type: "image", src: "./assets/gallery/unreal/10.webp", tag: "",  caption: "Development Progress" },
      { type: "image", src: "./assets/gallery/unreal/11.webp", tag: "",  caption: "Development Progress" },
      { type: "image", src: "./assets/gallery/unreal/12.webp", tag: "",  caption: "Development Progress" },
      { type: "image", src: "./assets/gallery/unreal/13.webp", tag: "",  caption: "Development Progress" },
      { type: "image", src: "./assets/gallery/unreal/14.webp", tag: "",  caption: "Development Progress" },
      { type: "image", src: "./assets/gallery/unreal/15.webp", tag: "",  caption: "Development Progress" },

    ],
  }
];

export const LOOKING_FOR = {
  text:
    "I’m looking for software development, application support and QA roles where I can build features, investigate defects and test how systems behave in use."
};

// Update navigation if you use ELEVATOR_FLOORS for a sidebar/scroll UI
export const ELEVATOR_FLOORS = [
  { floor: 1, key: "about", label: "About" },
  { floor: 2, key: "projects", label: "Projects" },
  { floor: 3, key: "skills", label: "Skills" },
  { floor: 4, key: "looking", label: "What I’m Looking For" },
  { floor: 5, key: "contact", label: "Contact" }
];
