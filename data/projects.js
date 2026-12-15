/*
  YOUR PROJECTS. To add one, copy a block and change it.
  cat   : 'ai', 'tel' or 'app' (must match PF.CATS in translations.js)
  t, d  : title and short description, as [English, Français]
  b     : bullet points, each [English, Français]
  tech  : technology chips
  demo  : null, or { url:'https://...' }  (opens in a new tab)
          or { video:'assets/demos/my-demo.mp4' } (plays inside the window)
          or { image:'assets/demos/screenshot.png' }
  code  : null, or 'https://github.com/...'
  docs  : optional list of PDFs: [ { label:['Project report','Rapport du projet'], file:'assets/docs/report.pdf' } ]
  The first 3 projects are shown on the home page.
*/
PF.projects = [
{ id:'athena', cat:'ai', yr:'2026',
  t:['Athena — multi-agent code assistant','Athena — assistant de code multi-agents'],
  d:['Planner, Coder and Reviewer agents that plan, write and review code.','Agents Planificateur, Codeur et Réviseur qui planifient, écrivent et révisent du code.'],
  b:[['Built with Microsoft AutoGen and Azure OpenAI GPT-5-mini.','Construit avec Microsoft AutoGen et Azure OpenAI GPT-5-mini.'],
     ['Deterministic pipeline stop and a 50,000-token cumulative budget.','Arrêt déterministe du pipeline et budget cumulé de 50 000 tokens.'],
     ['Streamlit interface, Docker, email-verified login, persistent history, voice input, cost tracking.','Interface Streamlit, Docker, connexion avec vérification email, historique persistant, saisie vocale, suivi des coûts.']],
  tech:['AutoGen','Azure OpenAI','Streamlit','Docker'], demo:null, code:null },

{ id:'5g', cat:'ai', yr:'2025 – 2026',
  t:['Predictive ML/DL framework for 5G','Framework prédictif ML/DL pour la 5G'],
  d:['Failure prediction and handover optimisation on a 100+ GB real 5G dataset.','Prédiction de défaillances et optimisation du handover sur un dataset 5G réel de +100 Go.'],
  b:[['Microservices architecture: Angular, Spring Boot, PostgreSQL.','Architecture microservices : Angular, Spring Boot, PostgreSQL.'],
     ['XGBoost and TabNet models, following CRISP-DM.','Modèles XGBoost et TabNet, selon CRISP-DM.'],
     ['Full MLOps pipeline: data versioning, CI, CD, continuous monitoring, with traceability from raw data to deployed model.','Pipeline MLOps complet : data versioning, CI, CD, monitoring continu, avec traçabilité de la donnée brute au modèle déployé.'],
     ['Trustworthy AI, SHAP explainability, Prometheus/Grafana and drift detection.','Trustworthy AI, explicabilité SHAP, Prometheus/Grafana et détection de drift.']],
  tech:['XGBoost','TabNet','SHAP','MLflow','Prometheus','Grafana'], demo:null, code:null,
  docs:[ { label:['Project report','Rapport du projet'], file:'' } ] },

{ id:'inv', cat:'tel', yr:'2025',
  t:['Smart inventory app — Tunisie Télécom','Inventaire intelligent — Tunisie Télécom'],
  d:['Web app with OCR to inventory telecom equipment, built during my internship.','Application web avec OCR pour inventorier les équipements télécom, réalisée pendant mon stage.'],
  b:[['Spring Boot and Angular, OCR with TensorFlow.','Spring Boot et Angular, OCR avec TensorFlow.'],
     ['Alongside field work on copper and GPON fibre, and fault resolution with HPSM/NetScan.','En parallèle du travail terrain sur cuivre et fibre GPON, et de la résolution de dérangements via HPSM/NetScan.']],
  tech:['Spring Boot','Angular','TensorFlow','OCR'], demo:null, code:null },

{ id:'radio', cat:'app', yr:'2023 – 2024',
  t:['RadioHub','RadioHub'],
  d:['Cross-platform app on web, desktop and mobile.','Application multiplateforme web, desktop et mobile.'],
  b:[['Symfony 5.4 web app, JavaFX desktop client, FlutterFlow mobile app.','Application web Symfony 5.4, client desktop JavaFX, application mobile FlutterFlow.']],
  tech:['Symfony','JavaFX','FlutterFlow','Firebase','MySQL'], demo:null, code:null },

{ id:'linea', cat:'app', yr:'2022 – 2023',
  t:['LineaVote','LineaVote'],
  d:['Desktop voting application written in C.','Application de vote desktop écrite en C.'],
  b:[['Interface designed with GLADE and GTK.','Interface conçue avec GLADE et GTK.']],
  tech:['C','GTK','GLADE'], demo:null, code:null }
];
