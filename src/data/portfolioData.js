/**
 * CENTRAL PORTFOLIO DATA STORE — RAKESH BISWAL
 * -----------------------------------------------------------------------------
 * Strict truthfulness policy:
 * - Only verified personal, academic, internship, and project details are listed.
 * - Optional missing assets/links use clearly labeled editable placeholders.
 *   Search for `EDITABLE_PLACEHOLDER` or `null` to customize with your own files/URLs.
 */

export const portfolioData = {
  personal: {
    name: "Rakesh Biswal",
    monogram: "RB",
    role: "Software Developer | AI/ML Engineer | Creative Technologist",
    roleLines: ["SOFTWARE DEVELOPER", "AI / MACHINE LEARNING ENGINEER"],
    headline: "RAKESH BISWAL",
    subHeadline: "BUILDING INTELLIGENCE. CREATING EXPERIENCES.",
    heroStatement: "SOFTWARE DEVELOPER · AI / MACHINE LEARNING ENGINEER",
    heroSubtitle:
      "Passionate about developing intelligent systems, engineering software solutions, and exploring the intersection of technology and creativity.",
    tagline: "Software Development | Full-Stack Engineering | AI & Machine Learning",
    location: "Odisha, India",
    statusLabel: "B.TECH CSE · CUPGS, BPUT · ODISHA, INDIA",
    portraitCutout: "./assets/rakesh-cutout.png",
    profileImage: "./assets/rakesh-about.jpg",
    badgeImage: "./assets/rakesh-badge.jpg",
    originalPortrait: "./assets/rakesh-portrait.jpg",
    // EDITABLE_PLACEHOLDER: Add a Formspree endpoint (e.g. "https://formspree.io/f/your-id") or Web3Forms access key to enable direct server submission
    contactFormEndpoint: "",
    // Verified PDF resume path generated in `public/assets/Rakesh_Biswal_Resume.pdf`
    resumePdfUrl: "./assets/Rakesh_Biswal_Resume.pdf",
    about: {
      whoIAm:
        "I am a Computer Science & Engineering student at CUPGS, BPUT (Rourkela, Odisha, India) focused on software engineering, full-stack web development, and applied artificial intelligence.",
      whatIDo:
        "I explore machine learning and deep learning models, work with structured datasets and computer vision pipelines, and build responsive web applications and interactive 3D interfaces.",
      whatDrivesMe:
        "Curiosity, experimentation, continuous learning, and the craft of transforming complex algorithms into clean, dependable, and intuitive software.",
      philosophy:
        "Good engineering balances mathematical rigor under the hood with clarity and restraint on the surface — every line of code and every pixel should serve a clear purpose.",
    },
    education: {
      degree: "B.Tech in Computer Science & Engineering",
      institution: "CUPGS, BPUT",
      location: "Rourkela, Odisha, India",
      period: "2024 — Present",
    },
    contact: {
      email: "rakeshbiswal6804@gmail.com",
      github: "https://github.com/RakeshBiswal-6",
      githubUsername: "RakeshBiswal-6",
      linkedin: "https://linkedin.com/in/rakesh-biswal",
      instagram: "https://www.instagram.com/rakesh._.biswal/",
      // EDITABLE_PLACEHOLDER: Add your external 3D & design portfolio profile URLs when created
      sketchfab: "",
      artstation: "",
      behance: "",
      spline: "",
    },
    // EDITABLE_PLACEHOLDER: Paste your published Spline / Sketchfab embed URLs to display live 3D embeds in Creative Lab
    embeds3D: {
      splineSceneUrl: "", // e.g. "https://my.spline.design/your-scene-id/"
      sketchfabEmbedUrl: "", // e.g. "https://sketchfab.com/models/YOUR_MODEL_ID/embed"
    },
    brandStatement: "RAKESH BISWAL · Software Developer · AI/ML · Creative Technologist",
  },

  // AI & Machine Learning Specialization Lab (Strictly verified capabilities & pipeline)
  aiLab: {
    categories: [
      {
        id: "ai-core",
        title: "Artificial Intelligence",
        accent: "violet",
        items: [
          "Artificial Intelligence",
          "Machine Learning",
          "Deep Learning",
          "Neural Networks",
          "Computer Vision (OpenCV & Keras)",
        ],
      },
      {
        id: "data-analytics",
        title: "Data & Analytics",
        accent: "blue",
        items: [
          "Data Science",
          "Data Processing (Pandas)",
          "Data Visualization (Plotly)",
          "Statistical Analysis",
          "NLP Vectorization & Cosine Similarity",
        ],
      },
      {
        id: "model-dev",
        title: "Model Development",
        accent: "purple",
        items: [
          "Model Training (Scikit-Learn & Random Forest)",
          "Model Evaluation",
          "Feature Engineering",
          "Predictive Modeling",
          "Recommender Prototyping",
        ],
      },
    ],
    pipelineStages: [
      {
        step: "01",
        name: "DATA INPUT",
        layerLabel: "Ingestion Layer",
        description:
          "Acquiring raw structured datasets, camera video frames, pollutant telemetry (PM2.5, PM10, NO2, SO2, CO), or movie metadata via APIs.",
        tools: ["Python", "OpenCV", "Pandas", "TMDB API"],
        snippet: `raw_df = pd.read_csv("air_quality_telemetry.csv")\nframes = cv2.VideoCapture(stream_source)`,
      },
      {
        step: "02",
        name: "PREPROCESSING",
        layerLabel: "Feature Layer",
        description:
          "Cleaning missing values, normalizing sensor features, detecting facial regions, and vectorizing text metadata into numerical representations.",
        tools: ["Feature Engineering", "NLP Vectorization", "OpenCV", "Pandas"],
        snippet: `features = scaler.fit_transform(clean_df[pollutants])\nvectors = vectorizer.fit_transform(metadata_corpus)`,
      },
      {
        step: "03",
        name: "MODEL TRAINING",
        layerLabel: "Neural / ML Core",
        description:
          "Training ensemble regressors, deep facial representation models, and similarity matrices tailored to each problem domain.",
        tools: ["Keras", "Random Forest", "Scikit-Learn", "Cosine Similarity"],
        snippet: `model = RandomForestRegressor(n_estimators=200, random_state=42)\nmodel.fit(X_train, y_train)`,
      },
      {
        step: "04",
        name: "EVALUATION",
        layerLabel: "Validation Layer",
        description:
          "Measuring generalization performance using validation splits, error metrics, similarity thresholds, and verification checks.",
        tools: ["Evaluation Metrics", "Validation Splits", "Plotly"],
        snippet: `predictions = model.predict(X_test)\nscore = r2_score(y_test, predictions)`,
      },
      {
        step: "05",
        name: "PREDICTION",
        layerLabel: "Inference Output",
        description:
          "Serving real-time predictions: biometric attendance verification, AQI forecasting dashboards, and ranked content recommendations.",
        tools: ["Streamlit", "Firebase", "SQLite", "Plotly"],
        snippet: `similarity = cosine_similarity(vectors)\nrecommendations = rank_top_matches(similarity, title_idx)`,
      },
    ],
  },

  // Software Engineering & Technical Skills (No invented percentage ratings)
  skillCategories: [
    {
      id: "01",
      domain: "PROGRAMMING",
      shortDesc: "Core languages for algorithmic problem-solving, systems, and web development.",
      accent: "violet",
      codeSnippet: `// Core Algorithmic Focus\n#include <vector>\n// Data structures, memory discipline & clean abstractions\nstd::vector<int> buildPipeline(const std::vector<int>& input);`,
      technologies: [
        {
          name: "Python",
          description: "Data processing, machine learning pipelines, computer vision, and scripting.",
          geometry: "icosahedron",
          tags: ["AI/ML", "Data Science", "Scripting"],
        },
        {
          name: "Java",
          description: "Object-oriented programming, modular software architecture, and core CS foundations.",
          geometry: "octahedron",
          tags: ["OOP", "Modular Design"],
        },
        {
          name: "C++",
          description: "High-performance computation, memory concepts, and Data Structures & Algorithms.",
          geometry: "box",
          tags: ["DSA", "Performance"],
        },
        {
          name: "JavaScript",
          description: "Modern ES6+ application logic, asynchronous flows, and interactive web engineering.",
          geometry: "torus",
          tags: ["ES6+", "Async", "Web"],
        },
      ],
    },
    {
      id: "02",
      domain: "FRONTEND",
      shortDesc: "Responsive, accessible interfaces and interactive 3D WebGL experiences.",
      accent: "blue",
      codeSnippet: `// Interactive 3D & Component Architecture\nexport function InterfaceLayer({ state }) {\n  return <Canvas dpr={[1, 2]}><NeuralCore active={state} /></Canvas>;\n}`,
      technologies: [
        {
          name: "React.js",
          description: "Component architecture, hooks, state management, and single-page applications.",
          geometry: "icosahedron",
          tags: ["Components", "Hooks", "SPA"],
        },
        {
          name: "Tailwind CSS",
          description: "Utility-first design systems, responsive layouts, and custom visual tokens.",
          geometry: "torus",
          tags: ["Design Systems", "Responsive"],
        },
        {
          name: "HTML5 & CSS3",
          description: "Semantic markup, accessibility, Flexbox/Grid layouts, and fluid animations.",
          geometry: "box",
          tags: ["Semantic", "Accessibility"],
        },
        {
          name: "Three.js & R3F",
          description: "Real-time WebGL scenes, custom geometries, lighting, and interactive 3D motion.",
          geometry: "octahedron",
          tags: ["WebGL", "Shaders", "GSAP"],
        },
      ],
    },
    {
      id: "03",
      domain: "BACKEND & DATA",
      shortDesc: "Server-side fundamentals, API integration, and persistent data storage.",
      accent: "violet",
      codeSnippet: `// API & Persistence Integration\nasync function syncRecord(payload) {\n  return await database.collection("records").add(payload);\n}`,
      technologies: [
        {
          name: "Node.js",
          description: "Event-driven JavaScript runtime for server logic and full-stack tooling.",
          geometry: "octahedron",
          tags: ["Runtime", "Server"],
        },
        {
          name: "Full-Stack Development",
          description: "End-to-end integration connecting interactive UIs with backend data flows.",
          geometry: "torus",
          tags: ["End-to-End", "Integration"],
        },
        {
          name: "APIs & Backend Fundamentals",
          description: "REST API consumption and structured request/response data pipelines.",
          geometry: "icosahedron",
          tags: ["REST", "TMDB API", "JSON"],
        },
        {
          name: "Database Fundamentals",
          description: "Relational and real-time storage using SQLite and Firebase.",
          geometry: "box",
          tags: ["Firebase", "SQLite"],
        },
      ],
    },
    {
      id: "04",
      domain: "CORE CONCEPTS & TOOLS",
      shortDesc: "Computer science fundamentals and modern engineering workflows.",
      accent: "blue",
      codeSnippet: `// Engineering Workflow\ngit checkout -b feat/neural-pipeline\nnpm run build && npm run preview`,
      technologies: [
        {
          name: "Data Structures & Algorithms",
          description: "Problem decomposition, complexity analysis, and algorithmic efficiency.",
          geometry: "icosahedron",
          tags: ["Problem Solving", "Algorithms"],
        },
        {
          name: "Object-Oriented Programming",
          description: "Encapsulation, inheritance, polymorphism, and maintainable class hierarchies.",
          geometry: "octahedron",
          tags: ["OOP", "Architecture"],
        },
        {
          name: "System Design & OS",
          description: "Modular system thinking, operating systems, and networking fundamentals.",
          geometry: "torus",
          tags: ["Systems", "Networking"],
        },
        {
          name: "Git, GitHub & VS Code",
          description: "Version control, collaborative repositories, debugging, and build tooling.",
          geometry: "box",
          tags: ["Version Control", "DevTools"],
        },
      ],
    },
  ],

  // Verified Projects (No invented live URLs or unverified ownership)
  projects: [
    {
      id: "face-attendance",
      title: "Face Recognition Attendance System",
      category: "Artificial Intelligence",
      status: "Core ML Project",
      visualTheme: "biometric",
      shortDesc:
        "Automated biometric attendance verification combining deep facial recognition with QR code validation and geo-fencing.",
      problem:
        "Manual roll-calls and simple QR attendance logs are slow and vulnerable to proxy check-ins across large classrooms.",
      solution:
        "Combined facial feature verification using OpenCV and Keras with QR code validation and location checking, synced to Firebase and SQLite.",
      fullDesc:
        "An automated attendance verification system combining facial feature recognition with QR code verification and location validation. Engineered to reduce proxy logging using OpenCV, Keras neural models, and real-time database synchronization.",
      features: [
        "Facial feature detection & verification pipeline via OpenCV and Keras",
        "Dual-factor QR code check paired with location/geo-fencing validation",
        "Dual persistence support with Firebase and local SQLite storage",
      ],
      architecture: "Camera Frame -> OpenCV Face Crop -> Keras Embedding Match -> QR & Geo Check -> Firebase / SQLite Log",
      tech: ["Python", "OpenCV", "Keras", "Flutter / Web", "Firebase", "SQLite"],
      githubUrl: "https://github.com/RakeshBiswal-6?tab=repositories",
      // EDITABLE_PLACEHOLDER: Replace with exact repository & live demo URL when published
      liveUrl: null,
      highlight: "Biometric AI System",
    },
    {
      id: "aqi-monitoring",
      title: "Air Quality Monitoring & Prediction",
      category: "Machine Learning",
      status: "Predictive Analytics",
      visualTheme: "telemetry",
      shortDesc:
        "Machine learning platform analyzing atmospheric pollutant levels (PM2.5, PM10, NO2, SO2, CO) and forecasting AQI indices.",
      problem:
        "Raw multi-pollutant environmental readings are difficult to interpret quickly without predictive trend modeling and clear visual feedback.",
      solution:
        "Built a Random Forest regression pipeline in Scikit-Learn and Pandas paired with interactive Plotly visualizations for pollutant analysis and AQI forecasting.",
      fullDesc:
        "An environmental analytics and prediction platform that analyzes atmospheric pollutants (PM2.5, PM10, NO2, SO2, CO) using trained ensemble regression models, paired with interactive visual data dashboards and health-threshold indicators.",
      features: [
        "Multi-pollutant ingestion & preprocessing pipeline with Pandas",
        "Ensemble AQI regression modeling using Scikit-Learn Random Forest",
        "Interactive pollutant trend charts and AQI category dashboards in Plotly",
      ],
      architecture: "Pollutant Telemetry -> Pandas Preprocessing -> Random Forest Regressor -> Plotly Interactive Dashboard",
      tech: ["Python", "Random Forest", "Scikit-Learn", "Plotly", "Pandas"],
      githubUrl: "https://github.com/RakeshBiswal-6?tab=repositories",
      // EDITABLE_PLACEHOLDER: Replace with exact repository & live demo URL when published
      liveUrl: null,
      highlight: "Predictive Analytics",
    },
    {
      id: "movie-recommendation",
      title: "Movie Recommendation System",
      category: "Machine Learning",
      status: "NLP & Similarity Engine",
      visualTheme: "similarity",
      shortDesc:
        "Content-based movie discovery engine powered by metadata vectorization, cosine similarity, and TMDB API integration.",
      problem:
        "Finding relevant films across large catalogs requires matching plot themes, genres, and cast metadata beyond simple title search.",
      solution:
        "Implemented NLP metadata vectorization and cosine similarity scoring in Python, integrated with the TMDB API inside an interactive Streamlit interface.",
      fullDesc:
        "A personalized content-based movie recommendation system that analyzes metadata vectors, plot keywords, genres, and cast relationships using cosine similarity to surface real-time cinema recommendations.",
      features: [
        "Metadata corpus construction combining genres, keywords, and cast attributes",
        "Cosine similarity matrix ranking across vectorized film descriptions",
        "Dynamic poster and metadata retrieval via TMDB API in Streamlit",
      ],
      architecture: "Metadata Corpus -> NLP Vectorization -> Cosine Similarity Matrix -> TMDB API -> Streamlit UI",
      tech: ["Python", "Cosine Similarity", "NLP Vectorization", "TMDB API", "Streamlit"],
      githubUrl: "https://github.com/RakeshBiswal-6?tab=repositories",
      // EDITABLE_PLACEHOLDER: Replace with exact repository & live demo URL when published
      liveUrl: null,
      highlight: "Recommendation Engine",
    },
    {
      id: "3d-portfolio",
      title: "Immersive 3D Personal Developer Portfolio",
      category: "Creative Development",
      status: "Active Production Build",
      visualTheme: "webgl",
      shortDesc:
        "Interactive 3D developer universe crafted with React 18, Three.js, React Three Fiber, GSAP, Framer Motion, and Tailwind CSS.",
      problem:
        "Conventional static resumes rarely demonstrate a developer's engineering craft, motion sensibility, and interactive system design directly.",
      solution:
        "Engineered a multi-environment WebGL portfolio featuring a 3D neural centerpiece, interactive AI pipeline lab, live GitHub telemetry, and responsive HUD navigation.",
      fullDesc:
        "A complete interactive 3D developer portfolio built with React 18, Vite, Three.js, React Three Fiber, GSAP, Framer Motion, and Tailwind CSS. Features custom procedural WebGL shaders/geometries, lazy-loaded scenes, and reduced-motion accessibility.",
      features: [
        "Persistent scroll-synchronized Three.js environments & interactive Neural Core",
        "Interactive 5-stage AI/ML pipeline explorer & live Creative Coding lab",
        "Accessible responsive design, WebGL fallbacks, and live GitHub API telemetry",
      ],
      architecture: "React 18 + Vite -> Lazy Three.js / R3F Scenes + GSAP -> Tailwind HUD -> Static Deployment",
      tech: ["React.js", "Three.js", "React Three Fiber", "GSAP", "Framer Motion", "Tailwind CSS"],
      githubUrl: "https://github.com/RakeshBiswal-6/rakesh-portfolio",
      liveUrl: "https://github.com/RakeshBiswal-6/rakesh-portfolio",
      highlight: "WebGL & Full-Stack UI",
    },
  ],

  // Verified Experience & Internships
  experiences: [
    {
      id: "jyesta-ml-intern",
      period: "2024",
      role: "Machine Learning Intern",
      organization: "Jyesta Corporate Entity / Partnered with E-Cell, IIT Roorkee",
      type: "Internship",
      summary:
        "Engaged in real-world data processing, feature engineering, and predictive recommendation model development.",
      responsibilities: [
        "Implemented structured data cleaning and preprocessing pipelines for analytical datasets.",
        "Prototyped predictive and recommendation workflows with feature engineering techniques.",
        "Evaluated model outputs using standard validation and evaluation metrics.",
      ],
      technologies: ["Python", "Machine Learning", "Feature Engineering", "Data Preprocessing", "Evaluation Metrics"],
      // EDITABLE_PLACEHOLDER: Add exact start/end months or verified certificate link when available
      certificateId: "ml-internship-cert",
    },
  ],

  // Verified Education, Hackathons & Certifications
  educationTimeline: [
    {
      period: "2024 — Present",
      title: "B.Tech in Computer Science & Engineering",
      institution: "CUPGS, BPUT — Rourkela, Odisha, India",
      type: "Education",
      summary:
        "Pursuing Bachelor of Technology in Computer Science & Engineering with focus on core software foundations, algorithms, systems, and artificial intelligence.",
      details: [
        "Data Structures & Algorithms",
        "Object-Oriented Programming",
        "Operating Systems & Networking",
        "Machine Learning Fundamentals",
      ],
    },
    {
      period: "2024 — 2025",
      title: "Hackathons & Technical Activities",
      institution: "Academic & National Level Events",
      type: "Achievements",
      summary:
        "Collaborated in development teams to conceptualize, build, and present functional technical prototypes under sprint constraints.",
      details: [
        "Rapid Prototype Development",
        "AI/ML Integration",
        "Technical Presentation",
      ],
      // EDITABLE_PLACEHOLDER: Add specific hackathon names, dates, and awards here
      placeholderNote: "Add specific hackathon event names, dates & results in src/data/portfolioData.js",
    },
  ],

  certifications: [
    {
      id: "ml-internship-cert",
      title: "Machine Learning Internship & Training",
      issuer: "Jyesta Corporate Entity / Partnered with E-Cell, IIT Roorkee",
      date: "2024",
      category: "Internship Certificate",
      summary:
        "Hands-on training and internship project work in data pipeline preprocessing, recommender prototyping, and ML model evaluation.",
      skills: ["Python", "Machine Learning", "Feature Engineering", "Model Evaluation"],
      // EDITABLE_PLACEHOLDER: Add actual certificate image path (e.g. "./assets/certificates/ml-intern.png") & verification URL
      imageUrl: null,
      verificationUrl: null,
    },
    {
      id: "python-data-science-cert",
      title: "Python for Data Science & Applied ML",
      issuer: "Technical Certification & Training (2023 — 2024)",
      date: "2023 — 2024",
      category: "Technical Training",
      summary:
        "Completed structured coursework and applied exercises covering Python programming, data analysis, and machine learning foundations.",
      skills: ["Python", "Data Processing", "Scikit-Learn", "Pandas"],
      // EDITABLE_PLACEHOLDER: Add issuing platform name, credential ID, image path & verification URL
      imageUrl: null,
      verificationUrl: null,
    },
    {
      id: "fullstack-git-cert",
      title: "Full-Stack Web Foundations & Git Control",
      issuer: "Technical Certifications & Workshops (2023 — 2024)",
      date: "2023 — 2024",
      category: "Workshop & Training",
      summary:
        "Practical training in modern web foundations, component-driven frontend architecture, and Git/GitHub version control workflows.",
      skills: ["HTML5", "CSS3", "JavaScript", "React.js", "Git & GitHub"],
      // EDITABLE_PLACEHOLDER: Add issuing platform name, credential ID, image path & verification URL
      imageUrl: null,
      verificationUrl: null,
    },
  ],

  worldStations: [
    {
      id: "face-attendance",
      title: "Face Recognition AI",
      category: "Computer Vision · Keras",
      pos: [-6.5, 0, -5.5],
      color: "#8B5CF6",
      summary: "Automated biometric attendance with OpenCV, Keras, QR validation, and Firebase/SQLite.",
    },
    {
      id: "aqi-monitoring",
      title: "Air Quality ML",
      category: "Random Forest · Plotly",
      pos: [6.5, 0, -5.5],
      color: "#38BDF8",
      summary: "Atmospheric pollutant forecasting (PM2.5, PM10, NO2, SO2, CO) with ensemble ML.",
    },
    {
      id: "movie-recommendation",
      title: "Movie Recommender",
      category: "NLP · Cosine Similarity",
      pos: [-6.5, 0, 5.5],
      color: "#A855F7",
      summary: "Content-based discovery engine combining metadata vectorization and TMDB API.",
    },
    {
      id: "3d-portfolio",
      title: "3D Digital Universe",
      category: "React · Three.js · GSAP",
      pos: [6.5, 0, 5.5],
      color: "#22D3EE",
      summary: "Interactive WebGL portfolio with custom 3D portrait stage and AI pipeline lab.",
    },
  ],

  github: {
    username: "RakeshBiswal-6",
    profileUrl: "https://github.com/RakeshBiswal-6",
    repoUrl: "https://github.com/RakeshBiswal-6/rakesh-portfolio",
    // Fallback repository references without invented star/commit numbers
    featuredRepos: [
      {
        name: "rakesh-portfolio",
        desc: "Interactive 3D personal developer portfolio built with React, Three.js, GSAP, and Tailwind CSS.",
        language: "JavaScript",
        url: "https://github.com/RakeshBiswal-6/rakesh-portfolio",
      },
      {
        name: "Face Recognition Attendance System",
        desc: "Automated biometric attendance verification with OpenCV, Keras, QR validation, and Firebase/SQLite.",
        language: "Python",
        url: "https://github.com/RakeshBiswal-6?tab=repositories",
      },
      {
        name: "Air Quality Monitoring & Prediction",
        desc: "Pollutant analysis and AQI prediction platform built with Random Forest, Scikit-Learn, and Plotly.",
        language: "Python",
        url: "https://github.com/RakeshBiswal-6?tab=repositories",
      },
      {
        name: "Movie Recommendation System",
        desc: "Content-based recommendation engine powered by NLP vectorization, cosine similarity, and TMDB API.",
        language: "Python",
        url: "https://github.com/RakeshBiswal-6?tab=repositories",
      },
    ],
  },
};
