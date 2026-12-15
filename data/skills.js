/* Skill groups: [title, list]. A title can be a single string or [EN, FR]. */
PF.skills = [
  ['AI / ML / DL','Python, TensorFlow, PyTorch, Scikit-learn, XGBoost, LSTM, SHAP'],
  [['Generative AI','IA générative'],'LLM, Azure OpenAI, AutoGen, prompt engineering, diffusion'],
  ['MLOps / DevOps','MLflow, Docker, CI/CD, Prometheus, Grafana, Git'],
  ['Big Data','Spark, Hadoop, Kafka, Hive'],
  [['Networks &amp; Telecom','Réseaux &amp; Télécom'],'5G/4G, GPON, ADSL, WAN, xDSL'],
  [['Development','Développement'],'Spring Boot, Angular, Streamlit, Symfony, JavaFX, FlutterFlow, JavaScript, C, C++, Java'],
  [['Databases','Bases de données'],'PostgreSQL, MySQL, MongoDB, Redis, MinIO, Firebase'],
  [['Other','Autres'],'UML, Scrum, Hedera, Linux, Cisco']
];

/*
  CERTIFICATIONS WITH EVIDENCE
  t      : certification name
  issuer : who issued it (AWS Academy, NVIDIA, Hedera...)
  date   : MM/YYYY
  badge  : picture of the badge, e.g. 'assets/certs/aws-cloud-foundations.png'  ('' shows a placeholder)
  url    : public verification / credential link (Credly, Accredible, NVIDIA...)  ('' hides the button)
  file   : the certificate PDF, e.g. 'assets/certs/aws-cloud-foundations.pdf'     ('' hides the button)
*/
PF.certifications = [
  { t:'Cloud Foundations (Graduate) — Training Badge', issuer:'AWS Academy', date:'11/2026',
    badge:'assets/certs/aws-cloud-foundations-badge.png',
    url:'https://www.credly.com/go/URlycIFZ',
    file:'assets/certs/aws-cloud-foundations-certificate.jpg' },
  { t:'Hedera Business Foundation (HBF)', issuer:'Hedera', date:'11/2026',
    badge:'assets/certs/hedera-hbf-preview.jpg', url:'', file:'assets/certs/hedera-hbf.pdf' },
  { t:'Hedera Certified Developer Associate (HCDA)', issuer:'Hedera', date:'11/2026',
    badge:'assets/certs/hedera-hcda-preview.jpg', url:'', file:'assets/certs/hedera-hcda.pdf' },
  { t:'Applications of AI for Anomaly Detection', issuer:'NVIDIA', date:'10/2026',
    badge:'assets/certs/nvidia-anomaly-detection-preview.jpg', url:'', file:'assets/certs/nvidia-anomaly-detection.pdf' },
  { t:'Hedera Certified Foundation (HCF)', issuer:'Hedera', date:'10/2026',
    badge:'assets/certs/hedera-hcf-preview.jpg', url:'', file:'assets/certs/hedera-hcf.pdf' },
  { t:'Generative AI with Diffusion Models', issuer:'NVIDIA', date:'10/2026',
    badge:'assets/certs/nvidia-diffusion-models-preview.jpg', url:'', file:'assets/certs/nvidia-diffusion-models.pdf' }
];
