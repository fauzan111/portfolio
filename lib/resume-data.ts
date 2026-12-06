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
  href?: string;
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
  title: "AI ENGINEER",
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
    role: "AI/ML Engineer",
    company: "GEKO S.p.A",
    context: "Energy & Ambient",
    location: "Naples, Italy",
    period: "July 2025 – June 2026",
    highlights: [
      "Developed and deployed electricity-consumption forecasting models (XGBoost, Scikit-learn) with Optuna hyperparameter optimisation for seasonal Italian energy-demand patterns, Built an automated model evaluation and monitoring pipeline integrated into CI/CD (GitHub Actions + Docker),enabling real-time performance tracking and early drift detection across live forecasting outputs.",
      "Containerised all ML services with Docker for reproducible training, testing, and inference environments across development and production, reducing environment-related failures to zero.",
      "Applied PyTorch-based deep learning and ONNX model optimisation to energy time-series models, reducing inference latency for CPU-constrained production environments. Engineered a production-grade ETL pipeline processing Italian smart-meter energy data with multi-layer validation achieving 99% data integrity before model ingestion. ",
    ],
  },
  {
    role: "Data Analyst",
    company: "LTIMindtree",
    location: "Kolkata, India",
    period: "Jan 2021 – Oct 2023",
    highlights: [
      "Authored complex SQL pipelines for data extraction and transformation, reducing manual reporting preparation time by ~30% through automation.",
      "Built and maintained Power BI dashboards for KPI monitoring used daily by cross-functional teams, replacing manual spreadsheet workflows with live data connections.",
      "Conducted exploratory data analysis on large structured datasets, identifying data-quality issues and correcting upstream ETL logic. ",
    ],
  },
];

export const education: EducationItem[] = [
  {
    degree: "Master's in Data Science",
    institution: "University of Napoli Federico II, ITALY",
    period: "2023 – 2026",
  },
  {
    degree: "Bachelor of Computer Application",
    institution: "Asansol Engineering College, INDIA",
    note: "Grade 9/10",
    period: "2018 – 2021",
  },
];

export const projects: ProjectItem[] = [
  {
    name: "EdgeRoute — Network-aware inference placement",
    description:
      "Built a measured inference-placement lab with three CPU-limited worker containers, refreshed telemetry and a guarded q90 latency predictor. Compared learned routing with always-near, lowest-RTT and least-queue baselines in 80 frozen prospective runs covering 2,560 foreground requests. Enforced original deadlines and bounded retries, independently accounted for duplicate work, and delivered recorded request replay. Results are mixed: learned routing did not consistently outperform the strongest baseline; the single-host emulation and telemetry-refresh limitation are documented.",
    tags: ["Python", "scikit-learn", "NumPy", "Docker", "Quantile regression", "Systems evaluation"],
    href: "https://github.com/fauzan111/network-aware-edge-inference-placement",
  },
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
    name: " GDPR-Guardian - PII Detection & Redaction Service (NLP / Governance) ",
    description:
      "Production-ready NLP service for automated PII detection and redaction in Italian/European text. Custom Microsoft Presidio recognisers detect Codice Fiscale and Italian-specific entities using spaCy's Italian model and custom NER. FastAPI gateway with Docker containerisation and an automated test suite in CI/CD - aligned with GDPR by Design and EU AI Act Article 10 datagovernance requirements.", 
    tags: [" Microsoft Presidio - spaCy (Italian NLP) - FastAPI - Docker - CI/CD - EU AI Act - GDPR "]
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
