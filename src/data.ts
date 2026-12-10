// Portfolio content: each project is defined once and can belong to several filters.
export const categories = ['AI', 'ML', 'Data', 'BI', 'Research', 'IoT', 'Software'] as const;
export type Category = typeof categories[number];
export type Project = {
  id: string; title: string; context: string; categories: Category[];
  summary: string; approach: string; contributions: string[]; result: string;
  tools: string[]; link?: string; linkLabel?: string;
};
export type Experience = {
  period: string; org: string; role: string; place: string; text: string;
  responsibilities: string[]; tools: string[]; project?: string;
};

export const projects: Project[] = [
  {
    "id": "unlearning",
    "title": "Multi-Layer Agentic Framework for LLM Unlearning",
    "context": "Final-year research · AI Movement, UM6P · 2026",
    "categories": [
      "AI",
      "ML",
      "Research"
    ],
    "summary": "Selective forgetting in compound AI systems while preserving useful model knowledge.",
    "approach": "Designed a three-layer framework spanning model parameters, retrieval and inference. The study addresses information that may remain recoverable even after parameter-level unlearning.",
    "contributions": [
      "Investigated post-training unlearning, including LUNAR followed by NPO, and parameter-efficient adaptation using LoRA/QLoRA.",
      "Integrated agentic RAG with LangGraph and FAISS to filter retrieved documents and control the information available to the model.",
      "Added inference-time response control to address residual disclosure risks.",
      "Evaluated LLaMA and Mistral on TOFU for selective forgetting, knowledge retention and robustness to reformulated queries.",
      "Compared the unlearned model alone with the same model augmented by agentic RAG on 216 adversarial queries."
    ],
    "result": "With Mistral-7B, attack success decreased from 27.9% to 4.6% on the evaluated adversarial queries (23.3 percentage points). Presented related research at IWSIF 2026.",
    "tools": [
      "Python",
      "PyTorch",
      "LangGraph",
      "FAISS",
      "Hugging Face",
      "LoRA / QLoRA",
      "LUNAR",
      "NPO",
      "TOFU"
    ]
  },
  {
    "id": "revofin",
    "title": "RevoFin — AI-Powered Investment Recommendation",
    "context": "Academic project · AI & Finance Hackathon · 2025",
    "categories": [
      "AI",
      "Data",
      "BI",
      "Research",
      "Software"
    ],
    "summary": "A retrieval-augmented assistant for exploring investment opportunities in Morocco.",
    "approach": "Designed an end-to-end decision-support application combining institutional information, document retrieval and an interactive interface. Recommendations take the investor’s budget and business sector into account.",
    "contributions": [
      "Collected socioeconomic data and institutional documents from Morocco’s High Commission for Planning (HCP) and Ministry of Finance.",
      "Used web scraping and data preparation to organize the collected information for document ingestion and indexing.",
      "Built a RAG pipeline with LangChain and Transformer-based models to retrieve relevant context and generate regional recommendations.",
      "Integrated the AI pipeline with a FastAPI backend and React.js frontend.",
      "Designed the interaction around budget, investment sector and regional opportunities."
    ],
    "result": "Interactive investment decision-support prototype; second prize at the AI & Finance Hackathon, INSEA (2025).",
    "tools": [
      "Python",
      "Web scraping",
      "LangChain",
      "Transformers",
      "RAG",
      "FastAPI",
      "React.js"
    ]
  },
  {
    "id": "recruitbot",
    "title": "RecruitBot AI HR — Intelligent Recruitment Assistant",
    "context": "Academic project · Generative AI & automation",
    "categories": [
      "AI",
      "Software"
    ],
    "summary": "A RAG-based assistant for candidate recommendations and interview invitation workflows.",
    "approach": "Developed a recruitment support prototype using Mistral and semantic retrieval over indexed CVs. The assistant connects candidate information with recruitment needs and supports communication automation.",
    "contributions": [
      "Vectorized and indexed candidate CVs in a vector database.",
      "Used LangChain and retrieval-augmented generation to retrieve relevant candidate information.",
      "Integrated Mistral to generate candidate recommendations from retrieved CV context.",
      "Automated the sending of interview invitations."
    ],
    "result": "Prototype combining candidate information retrieval, recommendations and automated invitations. Intended to support recruiters rather than replace human hiring decisions.",
    "tools": [
      "Python",
      "Mistral",
      "LangChain",
      "Transformers",
      "RAG",
      "Vector database",
      "NLP",
      "Automation"
    ]
  },
  {
    "id": "ids",
    "title": "Hybrid ML–DL Intrusion Detection Framework",
    "context": "Academic research · IoT cybersecurity",
    "categories": [
      "AI",
      "ML",
      "Research",
      "IoT"
    ],
    "summary": "Comparative evaluation of ten machine learning and deep learning models for IoT network intrusion detection.",
    "approach": "Built a comparative experimental pipeline on CIC-IoT-2025, covering binary and multiclass attack classification, preprocessing, dimensionality reduction and model evaluation.",
    "contributions": [
      "Analyzed and preprocessed 685,671 network flows.",
      "Reduced 71 input features to 48 using correlation-based feature selection; applied PCA in the machine learning pipeline.",
      "Trained and compared six machine learning models and four deep learning architectures, including tree-based models, CNN, BiLSTM and Transformers.",
      "Evaluated detection performance and benchmarked inference latency and computational efficiency.",
      "Combined XGBoost and LightGBM in an ensemble for binary classification."
    ],
    "result": "The XGBoost–LightGBM ensemble achieved 96% binary classification accuracy and 0.9844 ROC-AUC.",
    "tools": [
      "Python",
      "Scikit-learn",
      "Random Forest",
      "XGBoost",
      "LightGBM",
      "CNN",
      "BiLSTM",
      "Transformers",
      "PCA",
      "CIC-IoT-2025"
    ]
  },
  {
    "id": "etafl",
    "title": "ETAFL — Event-Triggered Adaptive Federated Learning for IoT Intrusion Detection",
    "context": "Research collaboration · INPT · 2026",
    "categories": [
      "AI",
      "ML",
      "Research",
      "IoT"
    ],
    "summary": "Adaptive federated intrusion detection for resource-constrained IoT environments.",
    "approach": "Investigated how federated learning can adapt client participation and aggregation to balance detection quality with communication and resource constraints, including residual energy.",
    "contributions": [
      "Developed an event-triggered adaptive client participation mechanism using threshold-based updates.",
      "Used a multilayer perceptron (MLP) for local intrusion detection and a utility-weighted FedAvg aggregation strategy.",
      "Considered heterogeneous, non-IID IoT data and the trade-off between local learning, communication and detection quality.",
      "Used comparative evaluation to study intrusion detection performance and resource-aware participation."
    ],
    "result": "Research paper accepted at the 9th International Conference on Advanced Communication Technologies and Networking (CommNet 2026). Proceedings link pending.",
    "tools": [
      "Python",
      "PyTorch",
      "Federated learning",
      "FedAvg",
      "MLP",
      "IoT security",
      "Non-IID data"
    ]
  },
  {
    "id": "fireman",
    "title": "Fireman — Fire & Smoke Detection",
    "context": "Academic project · Computer vision",
    "categories": [
      "AI",
      "ML",
      "Research"
    ],
    "summary": "An object detection application for identifying fire and smoke in images.",
    "approach": "Built a computer vision workflow using YOLOv8-nano and a dataset of 21,527 images, with a focus on detection quality and integration into an interactive application.",
    "contributions": [
      "Worked with a collection of 21,527 fire and smoke images.",
      "Used YOLOv8-nano and PyTorch for object detection.",
      "Evaluated detection performance using precision and mean average precision.",
      "Integrated the detection workflow with Streamlit and ONNX."
    ],
    "result": "Reported experimental precision of 74.2% and mAP@50 of 70.7%; interactive fire and smoke detection application.",
    "tools": [
      "Python",
      "YOLOv8-nano",
      "PyTorch",
      "Computer vision",
      "Object detection",
      "ONNX",
      "Streamlit"
    ]
  },
  {
    "id": "handwriting",
    "title": "Handwriting Recognition — VGG16",
    "context": "Academic project · Deep learning",
    "categories": [
      "ML",
      "Research"
    ],
    "summary": "Recognition of handwritten characters using a convolutional neural network inspired by VGG16.",
    "approach": "Developed and evaluated a CNN-based image classification workflow using the UNIPEN handwriting dataset and TensorFlow.",
    "contributions": [
      "Performed exploratory data analysis on handwriting samples.",
      "Prepared the data for supervised image classification.",
      "Used a convolutional architecture inspired by VGG16.",
      "Evaluated training and validation accuracy to assess classification performance."
    ],
    "result": "Reported 97% training accuracy and 96% validation accuracy.",
    "tools": [
      "Python",
      "TensorFlow",
      "CNN",
      "VGG16",
      "UNIPEN",
      "EDA",
      "Image classification"
    ]
  },
  {
    "id": "skillgap",
    "title": "Skill Gap Analysis — Data Engineering & Business Intelligence",
    "context": "Academic project · ETL & analytics",
    "categories": [
      "Data",
      "BI"
    ],
    "summary": "A data integration and reporting project for identifying gaps between training and professional skills.",
    "approach": "Designed an ETL workflow to transform collected professional profile information into structured analytical data, then visualize training–skills gaps in BI dashboards.",
    "contributions": [
      "Collected and cleaned data from LinkedIn profiles using Python.",
      "Used Talend to implement extraction, transformation and loading workflows.",
      "Structured the data in a PostgreSQL-based data warehouse for analytical querying.",
      "Created reporting dashboards using Power BI and Tableau.",
      "Analyzed skills-related indicators and gaps between training and professional competencies."
    ],
    "result": "Delivered skill-gap analysis dashboards supporting exploration and reporting of training–skills mismatches.",
    "tools": [
      "Python",
      "Web scraping",
      "Talend",
      "PostgreSQL",
      "SQL",
      "ETL",
      "Data warehouse",
      "Power BI",
      "Tableau",
      "KPIs"
    ]
  },
  {
    "id": "kafka",
    "title": "Chatting Room — Real-Time Data Streaming",
    "context": "Academic project · Event-driven software",
    "categories": [
      "Data",
      "IoT",
      "Software"
    ],
    "summary": "A multi-user messaging application using event streaming and bidirectional communication.",
    "approach": "Designed an event-driven architecture connecting a React frontend, Python services, Apache Kafka and WebSockets.",
    "contributions": [
      "Implemented the multi-user messaging interface with React.js.",
      "Connected Python services with Kafka producers and consumers for asynchronous message exchange.",
      "Integrated WebSockets for bidirectional real-time communication between users and the application.",
      "Containerized the application using Docker."
    ],
    "result": "Working real-time messaging prototype demonstrating event streaming and multi-user interaction.",
    "tools": [
      "Python",
      "React.js",
      "Apache Kafka",
      "WebSocket",
      "Docker",
      "Event-driven architecture"
    ]
  },
  {
    "id": "weather",
    "title": "Smart Weather Monitoring",
    "context": "Academic project · IoT & time-series data",
    "categories": [
      "Data",
      "BI",
      "IoT"
    ],
    "summary": "Real-time weather monitoring with time-series storage and automated notifications.",
    "approach": "Combined IoT messaging, time-series data management and automation to monitor weather-related measurements and notify users.",
    "contributions": [
      "Used MQTT for communication and ingestion of sensor measurements.",
      "Built Node-RED workflows to process and monitor incoming data.",
      "Stored time-stamped measurements in InfluxDB for historical analysis.",
      "Integrated Telegram notifications for automated alerts."
    ],
    "result": "Real-time monitoring workflow with historical time-series data and automated Telegram alerts.",
    "tools": [
      "MQTT",
      "InfluxDB",
      "Node-RED",
      "Telegram",
      "Time-series data",
      "IoT"
    ]
  },
  {
    "id": "iot",
    "title": "Smart IoT Data Dashboard",
    "context": "Academic project · Connected systems & web development",
    "categories": [
      "Data",
      "BI",
      "IoT",
      "Software"
    ],
    "summary": "A connected temperature and humidity monitoring application with a layered backend.",
    "approach": "Built a five-layer software architecture — presentation, service, business, DAO and data — to separate the interface, application logic and persistence.",
    "contributions": [
      "Used ESP32 and DHT11 with Arduino tooling to collect temperature and humidity readings.",
      "Developed a Node.js and Express.js backend with HTTP APIs for accessing sensor data.",
      "Implemented data access through the DAO layer and organized business logic separately.",
      "Developed web interfaces for authentication, sensor management and data visualization.",
      "Enabled real-time monitoring and access to measurement history."
    ],
    "result": "IoT dashboard connecting sensor acquisition, backend data handling and web-based monitoring.",
    "tools": [
      "ESP32",
      "DHT11",
      "Arduino",
      "Node.js",
      "Express.js",
      "HTML/CSS",
      "HTTP API",
      "DAO",
      "IoT"
    ]
  },
  {
    "id": "credit",
    "title": "Credit Prediction Bot",
    "context": "Academic project · Predictive modeling & web development",
    "categories": [
      "ML",
      "BI",
      "Software"
    ],
    "summary": "A machine learning prototype for predicting loan eligibility from applicant characteristics.",
    "approach": "Combined supervised classification with an interactive frontend to explore predictions based on personal and financial information in a Kaggle loan dataset.",
    "contributions": [
      "Analyzed and preprocessed applicant data from Kaggle.",
      "Trained a logistic regression classifier using Scikit-learn.",
      "Integrated model predictions into a Vue.js interface using Vuetify.",
      "Presented predictions to support exploration of loan eligibility."
    ],
    "result": "Interactive credit prediction prototype, not a validated production lending or approval system.",
    "tools": [
      "Python",
      "Scikit-learn",
      "Logistic regression",
      "Kaggle",
      "Vue.js",
      "Vuetify"
    ]
  },
  {
    "id": "crypto",
    "title": "Crypto Price Alert",
    "context": "Academic project · Software automation",
    "categories": [
      "Software"
    ],
    "summary": "An automated notification application for tracking cryptocurrency prices.",
    "approach": "Combined web data retrieval and a Python-based application to support cryptocurrency price monitoring and alert delivery.",
    "contributions": [
      "Used Selenium to retrieve cryptocurrency price information from web pages.",
      "Implemented application logic with Python and Flask.",
      "Integrated SMTP for automated email notifications."
    ],
    "result": "Price monitoring and email notification prototype.",
    "tools": [
      "Python",
      "Flask",
      "Selenium",
      "SMTP",
      "Web automation"
    ]
  },
  {
    "id": "privacy",
    "title": "Sensitive Data Detection & Anonymization",
    "context": "Data Science internship · INPT · 2025",
    "categories": [
      "AI",
      "ML",
      "Software"
    ],
    "summary": "An AI-assisted solution for detecting, anonymizing and protecting sensitive information.",
    "approach": "Combined computer vision, natural language processing and encryption in a data protection workflow, with cloud deployment for application access.",
    "contributions": [
      "Designed a sensitive data detection workflow using computer vision and NLP.",
      "Integrated automatic anonymization of detected sensitive information.",
      "Added encryption mechanisms to protect processed data.",
      "Validated application functionality and deployed the solution on AWS EC2 with Docker and Nginx.",
      "Worked with Google Drive in the project’s data workflow."
    ],
    "result": "Deployed anonymization solution combining AI-based detection and data protection mechanisms.",
    "tools": [
      "Python",
      "Computer vision",
      "NLP",
      "Encryption",
      "AWS EC2",
      "Docker",
      "Nginx",
      "Google Drive"
    ]
  },
  {
    "id": "multimodal",
    "title": "Multimodal Machine Unlearning",
    "context": "Research extension · AI Movement, UM6P · 2026",
    "categories": [
      "AI",
      "ML",
      "Research"
    ],
    "summary": "An experimental extension of selective forgetting to vision-language models.",
    "approach": "Investigated machine unlearning beyond text-only inputs, using a multimodal case study to study targeted forgetting while preserving useful capabilities.",
    "contributions": [
      "Prepared image-based data for a controlled multimodal case study.",
      "Investigated vision-language models, including Qwen-VL and InternVL2.5.",
      "Explored parameter-efficient adaptation with LoRA/QLoRA.",
      "Examined selective forgetting in a multimodal setting as an extension of the main unlearning framework."
    ],
    "result": "Exploratory research extension; no final quantitative benchmark is reported here.",
    "tools": [
      "Python",
      "PyTorch",
      "Qwen-VL",
      "InternVL2.5",
      "LoRA / QLoRA",
      "Vision-language models",
      "Machine unlearning"
    ]
  },
  {
    "id": "management",
    "title": "Internal Project Management Application",
    "context": "Full-stack internship · RC2K Engineering · 2023",
    "categories": [
      "Software"
    ],
    "summary": "An internal web application for tracking projects and team tasks.",
    "approach": "Developed project and task tracking interfaces with a Laravel backend and a Vue/Nuxt frontend using Vuetify components.",
    "contributions": [
      "Implemented an internal web application for project management.",
      "Developed user-facing interfaces to track project tasks and progress.",
      "Used Laravel, Nuxt.js, Vue.js and Vuetify to organize the application.",
      "Focused on usability and team collaboration."
    ],
    "result": "Internal project tracking application supporting collaboration and task visibility.",
    "tools": [
      "Laravel",
      "Nuxt.js",
      "Vue.js",
      "Vuetify",
      "Full-stack development"
    ]
  },
  {
    "id": "edi",
    "title": "EDI Data Flow Analysis & Incident Resolution",
    "context": "EDI consulting internship · CGI · 2024",
    "categories": [
      "Data"
    ],
    "summary": "Monitoring and troubleshooting business-critical electronic data interchange flows.",
    "approach": "Worked on operational data-flow analysis, incident investigation and corrective solution validation in collaboration with technical and functional teams.",
    "contributions": [
      "Monitored EDI flows and analyzed anomalies with Splunk and Apache Kafka.",
      "Investigated the impact of data exchange incidents on business operations.",
      "Collaborated with Business Analysts and technical teams to identify root causes.",
      "Contributed to validating corrective solutions and deployments using ITIL and Lean Management practices."
    ],
    "result": "Supported reliability and continuity of critical data exchanges through incident analysis and corrective validation.",
    "tools": [
      "EDI",
      "Splunk",
      "Apache Kafka",
      "ITIL",
      "Lean Management",
      "Root cause analysis"
    ]
  },
  {
    "id": "municipal",
    "title": "Municipal Web Portal Modernization",
    "context": "Front-end internship · Municipality of Salé · 2022",
    "categories": [
      "Software"
    ],
    "summary": "Contribution to the modernization of a municipal web portal and staff onboarding.",
    "approach": "Supported the improvement of the public-sector portal by analyzing user needs, updating web content and assisting municipal staff.",
    "contributions": [
      "Analyzed user requirements for the municipal portal.",
      "Contributed to portal modernization using Odoo ERP and web technologies.",
      "Updated website content and supported staff in learning how to use the platform."
    ],
    "result": "Contribution to portal modernization and user training.",
    "tools": [
      "Odoo ERP",
      "JavaScript",
      "Web development",
      "User support"
    ]
  }
];

export const experience: Experience[] = [
  {
    "period": "Feb – Aug 2026",
    "org": "AI Movement Center · UM6P",
    "role": "AI Engineering & Research Intern · Final-Year Project",
    "place": "Rabat, Morocco",
    "text": "Conducted applied research on trustworthy AI, machine unlearning and the evaluation of compound LLM systems.",
    "responsibilities": [
      "Reviewed machine unlearning approaches across training, post-training and inference.",
      "Designed and implemented experimental agentic AI pipelines, including retrieval filtering and inference-time control.",
      "Conducted comparative experiments on LLaMA and Mistral, analyzing forgetting, retained knowledge and adversarial robustness.",
      "Investigated multimodal extensions and contributed to scientific reporting and research dissemination."
    ],
    "tools": [
      "Python",
      "PyTorch",
      "LangGraph",
      "FAISS",
      "Hugging Face",
      "LoRA / QLoRA"
    ],
    "project": "unlearning"
  },
  {
    "period": "2025 – 2026",
    "org": "Algorithmics Rabat-Souissi",
    "role": "Programming Instructor",
    "place": "Rabat, Morocco",
    "text": "Taught programming and web development to learners at different levels, supporting their technical progress and autonomy.",
    "responsibilities": [
      "Delivered Visual Programming (Scratch), Website Creation, Python Start and Python Pro courses.",
      "Taught Python Start and Python Pro at levels 1 and 2.",
      "Guided students through programming exercises and practical projects, including web applications and introductory machine learning activities.",
      "Adapted explanations to learners’ needs, monitored progress and prepared individual feedback and recommendations."
    ],
    "tools": [
      "Python",
      "Scratch",
      "HTML/CSS",
      "Web development",
      "Teaching",
      "Student mentoring"
    ]
  },
  {
    "period": "Jun – Jul 2025",
    "org": "INPT",
    "role": "Data Science Intern · End-of-Year Internship",
    "place": "Rabat, Morocco",
    "text": "Developed an applied AI solution focused on sensitive data detection and protection.",
    "responsibilities": [
      "Combined computer vision and NLP to identify sensitive information.",
      "Implemented anonymization and encryption mechanisms.",
      "Validated the application and prepared a secure cloud deployment using Docker and Nginx on AWS EC2."
    ],
    "tools": [
      "Python",
      "Computer vision",
      "NLP",
      "Encryption",
      "AWS EC2",
      "Docker",
      "Nginx",
      "Google Drive"
    ],
    "project": "privacy"
  },
  {
    "period": "Apr – Sep 2024",
    "org": "CGI Technologies and Solutions",
    "role": "EDI Consultant Intern · Final-Year Internship",
    "place": "Rabat, Morocco",
    "text": "Worked with business-critical data exchanges and incident analysis in an enterprise consulting environment.",
    "responsibilities": [
      "Monitored EDI flows using Splunk and Kafka and investigated anomalies affecting business operations.",
      "Collaborated with Business Analysts, technical teams and functional teams to investigate incidents and identify root causes.",
      "Contributed to corrective solution validation and deployment follow-up.",
      "Applied ITIL and Lean Management practices in the context of operational continuity."
    ],
    "tools": [
      "EDI",
      "Splunk",
      "Apache Kafka",
      "ITIL",
      "Lean Management"
    ],
    "project": "edi"
  },
  {
    "period": "Apr – Jun 2023",
    "org": "RC2K Engineering",
    "role": "Full-Stack Developer Intern · Technical Internship",
    "place": "Casablanca, Morocco",
    "text": "Developed an internal web application for project management and task tracking.",
    "responsibilities": [
      "Implemented user-facing project and task management interfaces.",
      "Worked with Laravel and the Nuxt.js/Vue.js frontend, using Vuetify for interface components.",
      "Focused on practical usability, task visibility and team collaboration."
    ],
    "tools": [
      "Laravel",
      "Nuxt.js",
      "Vue.js",
      "Vuetify"
    ],
    "project": "management"
  },
  {
    "period": "Jun – Jul 2022",
    "org": "Municipality of Salé",
    "role": "Front-End Developer Intern · Observation Internship",
    "place": "Salé, Morocco",
    "text": "Contributed to the modernization of the municipal web portal and supported its users.",
    "responsibilities": [
      "Analyzed user requirements and contributed to the modernization of the municipal portal.",
      "Updated web content using Odoo ERP and web development tools.",
      "Trained municipal staff in the use of the platform."
    ],
    "tools": [
      "Odoo ERP",
      "JavaScript",
      "Web development",
      "User training"
    ],
    "project": "municipal"
  }
];

export const publications = [
 {type:'Preprint · HAL · 2026',title:'When Forgetting Fails: Machine Unlearning for Large Language Models Across Training, Post-Training, and Inference',authors:'M. Assellaou, O. Souissi, Y. Mechqrane, Z. Adammiche, E. Talha et al.',note:'Survey on machine unlearning across the LLM lifecycle.',url:'https://hal.science/hal-05653389v1'},
 {type:'Accepted paper · CommNet 2026',title:'ETAFL: Event-Triggered Adaptive Federated Learning for IoT Intrusion Detection',authors:'Z. Saraoui, Z. Adammiche, Y. Ben Maissa, R. El Mokadem.',note:'Accepted for CommNet 2026; proceedings link pending.'},
 {type:'Conference presentation · IWSIF 2026',title:'Multi-Layer Architecture for LLM Unlearning in Compound AI Systems: From Model Parameters to Retrieval and Inference-Time Control',authors:'Z. Adammiche, M. Assellaou, O. Souissi.',note:'Presented at INPT in October 2026; invited to submit a version for a Springer edited book.'}
];
export const education = [
 {date:'2024–2026',title:'Master of Engineering · IoT & Big Data',school:'INPT, Rabat'},
 {date:'2023–2024',title:'Professional Bachelor’s · Information Systems & Big Data',school:'EST Salé, Mohammed V University'},
 {date:'2021–2023',title:'University Diploma of Technology · Software Engineering',school:'EST Salé, Mohammed V University'}
];
export const certifications: {issuer:string;title:string;date:string;url?:string;duration?:string;instructors?:string}[] = [
 {issuer:'Oracle',title:'Oracle Cloud Infrastructure (OCI) — Data Science',date:'Oct 2025'},
 {issuer:'Oracle',title:'Oracle AI Vector Search',date:'Oct 2025'},
 {issuer:'Udemy',title:'AI Engineer Core Track: LLM Engineering, RAG, QLoRA, Agents',date:'10 Dec 2026',duration:'33.5 hours',instructors:'Ed Donner & Ligency',url:'https://ude.my/UC-1c78b9bd-b131-418e-b10a-10f4d73f402d'},
 {issuer:'Udemy',title:'AI Engineer Agentic Track: The Complete Agent & MCP Course',date:'10 Dec 2026',duration:'21 hours',instructors:'Ed Donner & Ligency',url:'https://ude.my/UC-b3431f98-24cf-4571-8a82-dad1f10de71d'},
 {issuer:'Redis',title:'Redis for .NET Developers',date:'Mar 2024'},
 {issuer:'TCF',title:'French language assessment — B2',date:'Nov 2025'}
];
export const skills = [
 ['AI & research','LLMs, RAG, LangGraph, LangChain, MCP, Machine Unlearning, LoRA / QLoRA, Hugging Face, Multi-agent systems'],
 ['Machine learning','PyTorch, TensorFlow, Scikit-learn, XGBoost, LightGBM, CNN, LSTM, YOLO, OpenCV'],
 ['Programming & data','Python, SQL, R, Java, JavaScript, Scala, Pandas, NumPy'],
 ['Data engineering','Kafka, PySpark, Hadoop, Talend, ETL, PostgreSQL, MongoDB, Redis, FAISS'],
 ['Software & deployment','React, Vue.js, Nuxt.js, Vuetify, Laravel, FastAPI, Flask, AWS, Docker, Nginx, Git'],
 ['IoT & visualization','ESP32, Raspberry Pi, MQTT, CoAP, Power BI, Tableau, Matplotlib']
];
