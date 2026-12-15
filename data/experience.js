/*
  Work experience, shown as a timeline on the About page. Newest first.
  docs: attestation and report PDFs. An entry with file:'' is hidden until you add the file.
*/
PF.experience = [
{ t:'Smartovate', r:['Engineering internship','Stage d’ingénieur'], w:['July – August 2026','Juillet – Août 2026'],
  b:[['Designed Athena, a multi-agent prototype automating planning, coding and code review.','Conception d’Athena, prototype multi-agents automatisant planification, codage et revue de code.'],
     ['Delivered in Scrum (4 sprints).','Livré en Scrum (4 sprints).']],
  docs:[ { label:['Internship certificate','Attestation de stage'], file:'' },       // e.g. 'assets/docs/attestation-smartovate.pdf'
         { label:['Internship report','Rapport de stage'], file:'' } ] },           // e.g. 'assets/docs/rapport-smartovate.pdf'
{ t:'Tunisie Télécom — ULS ZRIG, Gabès', r:['Company immersion internship','Stage d’immersion en entreprise'], w:['July – August 2025','Juillet – Août 2025'],
  b:[['Maintained copper and GPON fibre infrastructure and resolved faults.','Maintenance des infrastructures cuivre/fibre GPON et résolution de dérangements.'],
     ['Built a smart inventory web app.','Développement d’une application web d’inventaire intelligente.']],
  docs:[ { label:['Internship certificate','Attestation de stage'], file:'' },
         { label:['Internship report','Rapport de stage'], file:'' } ] }
];
