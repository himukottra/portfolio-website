/*
  EDIT THIS FILE to keep your portfolio up to date.
  Add your photograph as: assets/profile-photo.jpg
  Add or remove projects and research entries inside their arrays.
*/

window.PORTFOLIO = {
  profile: {
    name: "Al-Amin Hossain Imon",
    location: "Bangladesh",
    kicker: "DATA SCIENCE · MACHINE LEARNING · COMPUTER VISION",
    summary: "I’m a Computer Science and Engineering student interested in building thoughtful, data-driven solutions. My work and learning focus on machine learning, deep learning, statistical analysis, computer vision, and research at the intersection of AI and biology.",
    aboutLead: "I enjoy taking a problem from an open question to a clear, testable experiment — understanding the data, choosing a suitable method, and learning from the results.",
    aboutDetail: "My interests span applied data science and research-driven machine learning. I value reproducible experiments, careful evaluation, and communicating technical ideas in a way people can understand.",
    contactDescription: "I’m happy to connect about data science opportunities, research collaboration, or interesting ideas.",
    photoUrl: "assets/profile-photo.jpg",
    photoAlt: "Portrait of Al-Amin Hossain Imon",
    resumeUrl: "assets/Resume_of_Imon.pdf", // Example: "assets/Al-Amin-Hossain-Imon-CV.pdf"
    email: "hkottr@gmail.com",
    github: "https://github.com/himukottra",
    linkedin: "https://www.linkedin.com/in/imon-550656271"
  },

  projects: [
    {
      title: "Web Scraping and Data Analysis of Stock Prices of GTA-VI & House Rent in the Capital City of Bangladesh",
      type: "Data pipeline analysis",
      description: "A project on web scraping and data analysis of stock prices for GTA-VI. I collected data from various sources and performed exploratory data analysis to identify trends and patterns.",
      tags: ["Python", "BeautifulSoup", "Pandas", "Data visualization"],
    
      projectUrl: "https://www.kaggle.com/datasets/himukottra/gta-v-to-gta-vi-stock-history",
      projectUrl: "https://www.kaggle.com/datasets/himukottra/house-rent-in-the-capital-city-of-bangladesh"
    },
    {
      title: "Retail Data: Statistical Exploration",
      type: "Data analysis",
      description: "An analysis of grocery retail data, including data cleaning, exploratory analysis, descriptive statistics, visualization, and statistical questions that can be investigated from the dataset.",
      tags: ["Python", "Pandas", "Statistics", "Data visualization"],
      codeUrl: "https://github.com/himukottra",
      projectUrl: ""
    }
  ],

  research: {
    summary: "I am interested in research that uses machine learning to study scientific and healthcare problems. My current interests include molecular machine learning, reaction prediction, and medical computer vision.",
    topics: ["Molecular machine learning", "Cheminformatics", "Medical AI", "Computer vision"],
    items: [
      {
        title: "MCR-Net: Reactant-Only Reaction-Center Localization",
        type: "Undergraduate thesis · Molecular machine learning",
        description: "A reactant-only reaction-center localization approach using multi-channel spatial molecular tensors and a U-Net-inspired encoder–decoder architecture.",
        tags: ["Cheminformatics", "Molecular ML", "Reaction-center localization"],
        paperUrl: "",
        codeUrl: ""
      },
      {
        title: "Hepatocellular Carcinoma Detection from Histopathological Images",
        type: "Medical AI · Histopathology",
        description: "A histopathology image classification study exploring Vision Transformer features, feature selection, and a calibrated ensemble learning pipeline for hepatocellular carcinoma detection.",
        tags: ["Computer vision", "Vision Transformer", "Medical imaging"],
        paperUrl: "",
        codeUrl: ""
      },
      {
        title: "An Explainable Hybrid Ensemble Framework with FT-Transformer for Multi-Class Thyroid Disease Detection ",
        type: "Medical AI · ECG analysis",
        description: "A hybrid ensemble framework for multi-class thyroid disease detection from ECG signals, combining FT-Transformer features with traditional machine learning classifiers and explainable AI techniques.",
        tags: ["Ensemble learning", "Medical imaging", "Deep learning"],
        paperUrl: "",
        codeUrl: ""
      }
    ]
  }
};
