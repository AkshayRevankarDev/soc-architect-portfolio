export const resumeData = {
  name: "Akshay Revankar",
  role: "SoC Platform Architect & Strategic Software Professional",
  contact: {
    email: "akshayrevankar60@gmail.com",
    phone: "+1 (716) 750-9332",
    linkedin: "https://linkedin.com/in/akshayrevankar", // Placeholder if not provided, but inferred
    github: "https://github.com/akshayrevankar", // Placeholder
  },
  bio: "Strategic software professional with 2+ years of experience in backend and full-stack development, moving towards SoC Platform Architecture. Skilled in building scalable applications, optimizing databases, and implementing test-driven solutions for high-performance systems.",
  experience: [
    {
      company: "Weiss Labs",
      role: "Graduate Research Assistant",
      period: "Jan 2026 – Present",
      location: "Buffalo, New York",
      highlights: [
        "Analyzing high-dimensional Fitbit sleep data using AI/ML to identify physiological patterns.",
        "Building automated pipelines for longitudinal sensor data to improve diagnostic research accuracy.",
        "Translating biometric signals into clinical insights using Python."
      ]
    },
    {
      company: "Instinet Private Limited",
      role: "Backend Developer",
      period: "Sep 2023 – Jul 2024",
      location: "Bangalore, India",
      highlights: [
        "Engineered data acquisition pipelines via web scraping across 100+ sources, reducing manual entry by 80%.",
        "Optimized 20+ RESTful APIs using C# and ASP .NET, reducing response times by 30%.",
        "Achieved 99.5% uptime by resolving 95% of critical bugs through Postman testing."
      ]
    },
    {
      company: "RCKR",
      role: "Software Developer",
      period: "Aug 2022 – Sep 2023",
      location: "Bangalore, India",
      highlights: [
        "Managed healthcare datasets enabling secure processing of 100,000+ sensitive records.",
        "Developed modular endpoints for symptom tracking and analytics-ready data collection.",
        "Implemented OAuth 2.0 and role-based authorization ensuring HIPAA compliance."
      ]
    },
    {
      company: "Nagarro",
      role: "Software Development Intern",
      period: "Feb 2022 – Aug 2022",
      location: "Bangalore, India",
      highlights: [
        "Delivered 10+ backend features using Java and Spring Boot, reducing latency from 800ms to 300ms.",
        "Built scalable services handling 100,000+ daily requests with zero production defects.",
        "Reduced bug density by 60% through TDD and peer code reviews."
      ]
    }
  ],
  education: [
    {
      school: "University at Buffalo, SUNY",
      degree: "Master of Science in Artificial Intelligence",
      year: "Expected May 2027"
    },
    {
      school: "MS Ramaiah Institute of Technology",
      degree: "Bachelor of Engineering in Computer Science",
      year: "Aug 2022"
    }
  ],
  skills: {
    languages: ["Java", "C#", "Python", "JavaScript", "C", "C++"],
    ai_ml_data: ["PyTorch", "TensorFlow", "Scikit-learn", "Pandas", "XGBoost", "SQL", "NoSQL"],
    tools: ["ASP .NET Core", "Spring Boot", "Angular", "React", "Git", "Postman"],
    // Inferred hardware skills for the target role if user wants to showcase them, 
    // but sticking to Resume data strictly as requested.
    // However, user asked to group by "Hardware", "Software", "Architecture".
    // I will map resume skills to these categories where possible, 
    // and add placeholders if 'Hardware' is empty based on resume?
    // Resume lists "C, C++" which fits Hardware/Low-level.
    // I'll categorize best effort.
  },
  projects: [
    {
      title: "Medical Anomaly Detection & Report Generation",
      tech: "VQ-GAN & Latent Transformer",
      description: "Developed deep learning pipelines for high-fidelity reconstruction of pneumonia and brain scans. Leveraged generative modeling to synthesize medical imagery, mitigating data scarcity."
    },
    {
      title: "Time Series Forecasting of Airbnb Market Trends",
      tech: "XGBoost",
      description: "Engineered a predictive framework to forecast seasonal pricing trends based on historical market volatility. Optimized model performance through advanced feature engineering."
    },
    {
      title: "Face Mask Detection using Deep Learning",
      tech: "CNN & SSD-MobileNet",
      description: "Architected a real-time detection system achieving 96% accuracy. Recognized with the Best Project 2022 award for technical innovation."
    }
  ]
};

export const skillsCategories = [
  {
    name: "Software & Languages",
    skills: ["Java", "C#", "Python", "JavaScript", "C++", "C", "SQL", "NoSQL"]
  },
  {
    name: "AI & Data Architecture",
    skills: ["PyTorch", "TensorFlow", "Scikit-learn", "Pandas", "XGBoost", "Data Pipelines"]
  },
  {
    name: "Frameworks & Tools",
    skills: ["ASP.NET Core", "Spring Boot", "React", "Angular", "Git", "Postman", "OAuth 2.0"]
  }
];
