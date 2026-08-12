/**
 * Single source of truth for all resume / portfolio content.
 *
 * The UI components only read from here. When you replace the visual design
 * later, keep this file as-is (or extend it) and rebuild the components around
 * the same data shape — no content edits needed.
 */

export type Profile = {
  name: string;
  title: string;
  location: string;
  phones: string[];
  email: string;
  links: { label: string; href: string }[];
  objective: string;
};

export type ExperienceItem = {
  role: string;
  company: string;
  context?: string;
  location: string;
  period: string;
  highlights: string[];
};

export type EducationItem = {
  degree: string;
  institution: string;
  note?: string;
  period: string;
};

export type ProjectItem = {
  name: string;
  description: string;
  tags?: string[];
};

export type SkillGroup = {
  category: string;
  items: string[];
};

export type LanguageItem = {
  name: string;
  level: string;
};

export const profile: Profile = {
  name: "Fauzan Ejaz",
  title: "Data Scientist",
  location: "MILAN, Italy",
  phones: ["+39 3421014345", "+91 9832887252"],
  email: "ejazfauzan14@gmail.com",
  links: [{ label: "GitHub", href: "https://github.com/fauzan111" }],
  objective:
    "Data-driven professional with hands-on experience in data analysis, statistical modeling, and machine learning. Transformed into a Data Scientist. Skilled in Python, SQL, and predictive analytics with a strong foundation in automation and MLOps practices. Passionate about transforming complex data into actionable insights that enhance decision-making, optimize performance, and drive business growth within collaborative, innovation-focused teams.",
};

export const skills: SkillGroup[] = [
  {
    category: "Technical",
    items: [
      "Python",
      "R",
      "SQL",
      "Scala",
      "Apache Spark",
      "ETL Pipelines",
      "Data Warehousing",
      "AWS (S3, EC2, Lambda, Redshift)",
      "Machine Learning",
      "Generative AI",
      "Big Data Processing",
      "Pandas",
      "NumPy",
      "Matplotlib",
      "Power BI",
      "Model Optimization",
      "CI/CD",
      "Git",
      "Agile & Scrum",
    ],
  },
  {
    category: "Soft Skills",
    items: [
      "Analytical Thinking",
      "Problem Solving",
      "Ownership & Accountability",
      "Collaboration & Communication",
      "Time Management",
      "Adaptability",
      "Self-Motivated & Goal-Oriented",
    ],
  },
];

export const languages: LanguageItem[] = [
  { name: "Italian", level: "B1" },
  { name: "English", level: "C1" },
  { name: "Arabic", level: "A1" },
  { name: "Hindi", level: "C1" },
  { name: "Urdu", level: "C1" },
  { name: "Bengali", level: "B1" },
];

export const experience: ExperienceItem[] = [
  {
    role: "Data Scientist",
    company: "GEKO S.p.A",
    context: "Energy & Ambient",
    location: "Naples, Italy",
    period: "July 2025 – June 2026",
    highlights: [
      "Developed a production-ready time series forecasting pipeline using Python, Pandas, Scikit-learn, and XGBoost, predicting hourly electricity consumption across Italian zones with improved accuracy through Optuna hyperparameter tuning and temporal cross-validation.",
      "Implemented unsupervised clustering (K-Means, DTW, HAC) on zone-wise consumption and weather patterns to identify region-specific behaviours, enabling cluster-based model training that improved RMSE and R² performance by over 15% compared to baseline models.",
      "Engineered advanced features including lag variables, rolling statistics, Fourier seasonality terms, and weather-based indicators (temperature, humidity, altitude), and automated model training, evaluation, and saving workflows for each cluster — preparing the pipeline for production deployment and monitoring.",
    ],
  },
  {
    role: "Data Analyst",
    company: "LTIMindtree",
    location: "Kolkata, India",
    period: "Jan 2021 – Oct 2023",
    highlights: [
      "Utilized SQL for database querying and data extraction, Python for data wrangling and analysis, and Excel for data manipulation and visualization.",
      "Developed and maintained automated reporting dashboards using Tableau to track key performance indicators and metrics.",
    ],
  },
];

export const education: EducationItem[] = [
  {
    degree: "Master's in Data Science",
    institution: "University of Napoli Federico II, Italy",
    period: "2023 – 2026",
  },
  {
    degree: "Bachelor of Computer Application",
    institution: "Asansol Engineering College",
    note: "Grade 9/10",
    period: "2018 – 2021",
  },
];

export const projects: ProjectItem[] = [
  {
    name: "Multi-Tenant AI Customer Support Agent Platform (LLM / Agentic AI)",
    description:
      "Production multi-tenant support agent built on LangGraph with per-tenant pgvector RAG isolation, verified for zero cross-tenant leakage under concurrent load (~53 req/s across 3 tenants). A confidence-based deterministic gate escalates low-confidence answers to human agents via webhook, with per-tenant usage metering and a live dashboard. Runs fully offline (local embeddings + extractive fallback) or against Postgres/pgvector; GitHub Actions CI and deployed live on Render. ",
    tags: ["LangGraph - RAG - pgvector - FastAPI - Docker - CI/CD - Render (live)"],
  },
  {
    name: "Insurance Claims Triage & Risk-Scoring Agent (ML + LLM / EU AI Act)",
    description:
      "Compliance-focused claims-triage system combining a deterministic policy verifier, a trained scikit-learn fraud classifier (fixed seed, top-factor explainability) and an LLM that drafts settlement reasoning while code computes the amount. A non-bypassable human-approval gate is the only path to settlement, backed by a fully queryable audit trail attributing every step to code / model / LLM / human. README maps the pipeline to EU AI Act high-risk controls. ",
    tags: ["Scikit-learn - LangGraph - Explainable ML - FastAPI - Docker - EU AI Act "],
  },
  {
    name: "Document Intelligence & ERP Integration Agent (LLM / Automation)",
    description:
      "Preprocessed 360K+ Amazon food reviews using NLP techniques (tokenization, stop-word removal, TF-IDF). Fine-tuned a transformer-based BERT/RoBERTa model to classify sentiment into positive, neutral, and negative, achieving an 88% F1-score and outperforming VADER and baseline models. Handled imbalanced classes, implemented multilingual detection, and served the model with MLflow plus live monitoring via Weights & Biases in a Docker-ready deployment.",
    tags: ["LLM Extraction - Pydantic - OCR (Tesseract) - SAP OData -FastAPI - Docker - CI/CD  "],
  },
  {
    name: "Grid Anomaly Detection & Predictive Maintenance Pipeline (Energy / MLOps)",
    description:
      "End-to-end MLOps pipeline for predictive fault detection on Italian electricity-grid sensor data (TERNA/GSE public datasets), pairing an LSTM sequence model with Isolation Forest to flag early anomaly signals. Implemented the full production loop - MLflow experiment tracking, Airflow automated retraining, Evidently AI drift monitoring, and a FastAPI inference service containerised with Docker and deployed via GitHub Actions CI/CD.",
    tags: ["Python - LSTM - Isolation Forest - MLflow - Evidently AI - Apache Airflow - FastAPI - Docker - GitHub Actions "],
  },
  {
    name: "Transformer Fine-tuning Pipeline - BERT / RoBERTa (NLP)",
    description:
      "End-to-end pipeline fine-tuning BERT and RoBERTa on 360K+ text samples, achieving 88% F1-score on 3-class sentiment classification and outperforming VADER and TF-IDF baselines. Handled class imbalance, subword tokenisation, and multilingual input; full experiment tracking and model registry via MLflow and Weights & Biases. Deployed a Docker-ready inference endpoint; reproducible via fixed seeds, versioned datasets, pinned dependencies. ",
    tags: ["Hugging Face Transformers - BERT / RoBERTa - PyTorch - MLflow - Weights & Biases - Docker "],
  },
  {
    name: "AI-Powered Commerce Agent",
    description:
      "An AI-powered commerce agent built with LangGraph and the OpenAI API to automate product recommendations, order lookups, and policy-based cancellations. Implemented strict policy enforcement, traceable decision logging, and modular testing for intelligent and secure e-commerce interactions.",
    tags: ["LangGraph", "OpenAI API", "Agents"],
  },
];
