import type { PortfolioDataBundle } from '../types/portfolio';

export const dataDe: PortfolioDataBundle = {
  personalInfo: {
    name: 'Ekkaluck (Nate) Doungmusik',
    title: 'Elektronik- und IoT-Entwickler',
    avatar: '/assets/images/my-avatar.png',
    email: 'ctrlaltnate.dev@gmail.com',
    phone: '+66 (0) 92-538-8313',
    location: 'Lampang, Thailand 52220',
    birthday: '17. Juni 1998',
    socials: {
      facebook: 'https://www.facebook.com/ctrlaltnate.dev/',
      github: 'https://github.com/ctrlaltnate-dev',
      instagram: 'https://instagram.com/ctrlaltnate_',
      linkedin: 'https://www.linkedin.com/in/ekkaluck-d',
    },
  },
  experience: [
    {
      company: 'Generation Thailand',
      role: 'Junior Software Developer Learner (Cohort #13)',
      period: 'Okt. 2026',
      logo: '/assets/images/logo-generation.svg',
      details: [
        'Abschluss eines intensiven 12-wöchigen Full-Stack-Web-Entwicklungs-Bootcamps (Cohort #13).',
        'Entwicklung von Full-Stack-Webanwendungen mit React, Node.js, Express und MongoDB/PostgreSQL in cross-funktionalen Teams.',
        'Anwendung von Agile/Scrum-Methoden durch tägliche Standups, Sprint-Planungen und Code-Reviews auf GitHub.',
      ],
    },
    {
      company: 'Fastwork',
      role: 'Elektronik-, IoT- & Software-Entwickler (Freiberufler)',
      period: '2022 — Heute',
      logo: '/assets/images/logo-fastwork.png',
      details: [
        'Entwicklung von Full-Stack-Web/Mobile-Überwachungsanwendungen und maßgeschneiderter IoT-Firmware mit Raspberry Pi, ESP32 und React.',
        'Konzeption von Hardware-Software-Integrationslösungen für maßgeschneiderte End-to-End-IoT-Plattformen und Kunden-Dashboards.',
      ],
    },
    {
      company: 'AIA Surawong HQ',
      role: 'IT-Techniker - Zentrale Anlaufstelle',
      period: '2020 — 2021',
      logo: '/assets/images/logo-aia.png',
      details: [
        'Einrichtung von Zugangskontrollen und Sicherheitsprotokollen für gedruckte Dokumente.',
        'Wartung von Druckern und RFID-Systemen, Reduzierung der Ausfallzeiten um 30%.',
        'Programmierung von Chatbots als Alternative zum Ticketsystem, um Benutzeranfragen zu verbessern.',
      ],
    },
    {
      company: 'Kantana Organization & Event Management',
      role: 'Technischer Support-Mitarbeiter / Event-Moderator',
      period: '2019',
      logo: '/assets/images/logo-kantana.png',
      details: [
        'Verantwortlich für den technischen Support im Museum und bei externen Veranstaltungen.',
        'Wartung von Multimedia-Ausstellungen (Licht/Ton) und IT-Systemen.',
        'Tätig als Museumsführer, Leitung von Gruppen und Vermittlung von Umweltwissen.',
      ],
    },
    {
      company: 'Chulalongkorn University Museum',
      role: 'Technischer Support / Museumsführer',
      period: '2019',
      logo: '/assets/images/logo-chula.png',
      details: [
        'Wartung von Multimedia- und IT-Systemen, Sicherstellung einer Verfügbarkeit von 98%.',
        'Vorbereitung von Führungen und Begleitung von Besuchern zur Verbesserung der Feedback-Werte.',
      ],
    },
    {
      company: 'EGAT Maemoh',
      role: 'Praktikum - Elektrische Instandhaltung und Gassteuerung',
      period: 'Feb — Apr 2018',
      logo: '/assets/images/logo-egat.png',
      details: [
        'Steuerung von SO2- und Gassensoren zur Reduzierung von Messfehlern um 15%.',
        'Unterstützung bei der Wartung und Reparatur von elektrischen Geräten und Sensoren im Kraftwerk.',
      ],
    },
    {
      company: 'EGAT Maemoh',
      role: 'Junior-Tourguide (Teilzeit)',
      period: '2013 — 2020',
      logo: '/assets/images/logo-egat.png',
      details: [
        'Führung von Besuchern durch das Kraftwerk für mehr als 5.000 Stunden.',
        'Erklärung der Stromerzeugung und von Umweltschutzprojekten.',
      ],
    },
  ],
  education: [
    {
      degree: 'Höheres Fachdiplom in Industrieelektronik — GPA 3.93/4.00',
      school: 'Lampang Technical College',
      year: '2017 — 2019',
      logo: '/assets/images/logo-lampang-tech.png',
    },
    {
      degree: 'Berufsabschluss in Elektroniktechnik — GPA 3.90/4.00',
      school: 'Lampang Technical College',
      year: '2015 — 2017',
      logo: '/assets/images/logo-lampang-tech.png',
    },
  ],
  awards: [
    {
      title: '3. Preis (2nd Runner-Up) & Publikumspreis — MaskedMatch, Generation Thailand Hackathon',
      year: '2026',
      image: '/assets/images/project-maskedmatch-4.jpg',
      extraImages: [
        '/assets/images/project-maskedmatch-5.jpg',
        '/assets/images/project-maskedmatch-6.jpg',
      ],
      details: [
        'Team „แหกกระท้อน“ (Haek Kra-thon) — Gewinn des 3. Preises (10.000 THB) & Publikumspreises im 72-Stunden-Hackathon (28.–30. Aug.).',
        'Rolle als Lead Web Developer / Tech Lead: Architektur, Aufbau und Live-Deployment des Blind-Recruiting-Portals auf Vercel.',
        'Unterstützt von Generation Thailand, MHESI, JobThai, ShakeSphere, MFEC, Microsoft und Canva.',
      ],
    },
    {
      title: '3. Platz, ThaiSFTT IoT Programmierwettbewerb, ToT Public Company Limited',
      year: '2020',
      image: '/assets/images/award-thaifstt.png',
      extraImages: [
        '/assets/images/award-thaifstt-2.png',
        '/assets/images/award-thaifstt-3.png',
      ],
      details: [
        'Programmierung und Aufbau eines Smart NodeMCU IoT-Systems.',
        'Ausgezeichnet für innovatives Design und Einrichtung der MikroTik IoT-Umgebung.',
      ],
    },
    {
      title: '2. Platz Royal Award, KidsAlarm (Gen2 mit KI-Integration) Junior Inventor VEC Thailand',
      year: '2018',
      image: '/assets/images/award-royal.png',
      extraImages: [
        '/assets/images/award-royal-2.png',
        '/assets/images/award-royal-3.png',
      ],
      details: [
        'Zweiter Platz für KidsAlarm (Gen 2 mit KI-Integration) (Junior Inventor VEC Thailand).',
        'Auszeichnung persönlich überreicht von Ihrer Königlichen Hoheit Prinzessin Maha Chakri Sirindhorn.',
      ],
    },
    {
      title: 'Thailand-Korea Kooperations-Workshop, Lampang Technical College',
      year: '2018',
      image: '/assets/images/award-korea.png',
      details: [
        'Zusammenarbeit mit koreanischen Forschern an gemeinsamen IoT-Lösungen.',
        'Beinhaltete Schulungen in koreanischer Sprache und Elektronik (Leiterplattendesign).',
      ],
    },
    {
      title: '1. Platz, KidsAlarm RRR Award Nationaler thailändischer Preis, Bangkok',
      year: '2016',
      image: '/assets/images/award-rrr.png',
      extraImages: [
        '/assets/images/award-rrr-2.png',
        '/assets/images/award-rrr-3.png',
      ],
      details: [
        'Entwicklung von KidsAlarm, einem KI-gesteuerten Kindersicherheitssystem im Fahrzeug.',
        'Funktionen: Automatische Belüftungssteuerung, SOS-Alarm und mobile Push-Benachrichtigungen.',
        'Das Projekt wurde am ITE College Central in Singapur präsentiert.',
      ],
    },
    {
      title: 'Thailands Top 10 Studentenvertreter, SEAMEO-Austauschprogramm @ Wuxi, China',
      year: '2016',
      image: '/assets/images/award-seameo.png',
      extraImages: ['/assets/images/award-seameo-2.png'],
      details: [
        'Auswahl für das SEAMEO-Studentenaustauschprogramm in China zur Präsentation der KidsAlarm-Innovation.',
      ],
    },
  ],
  projectsData: [
    {
      id: 'maskedmatch',
      title: 'MaskedMatch — Blind-Recruiting-Plattform',
      category: 'Full-Stack-Webanwendung',
      image: '/assets/images/project-maskedmatch-logo.svg',
      extraImages: [
        '/assets/images/project-maskedmatch.jpg',
        '/assets/images/project-maskedmatch.jpg',
        '/assets/images/project-maskedmatch-2.jpg',
        '/assets/images/project-maskedmatch-3.jpg',
        '/assets/images/project-maskedmatch-4.jpg',
        '/assets/images/project-maskedmatch-5.jpg',
        '/assets/images/project-maskedmatch-6.jpg',
        '/assets/images/project-maskedmatch-7.jpg',
        '/assets/images/project-maskedmatch-8.jpg',
        '/assets/images/project-maskedmatch-9.jpg',
      ],
      description:
        '3. Preis & Publikumspreis — Generation Thailand Hackathon 2026 (Team „แหกกระท้อน“ / Haek Kra-thon). Als Tech Lead in 72 Stunden entwickelt und auf Vercel veröffentlicht. Live-Demo: https://lnkd.in/gXdisc8U',
      richContent: [
        { type: 'h3', text: 'Zielsetzung' },
        {
          type: 'p',
          text: 'Während des 3-tägigen Hackathons (28.–30. Aug.) entwickelte Team „แหกกระท้อน“ (Haek Kra-thon) MaskedMatch, um Vorurteile im Recruiting abzubauen und Berufseinsteiger über Skill-First Blind Matching zu fördern. Live-Recruiter-Demo: https://lnkd.in/gXdisc8U',
        },
        { type: 'h3', text: 'Wichtige Merkmale' },
        {
          type: 'ul',
          items: [
            'Doppel-Auszeichnung: 3. Preis (10.000 THB) und Publikumspreis beim Generation Thailand Hackathon 2026.',
            'Lead Web Dev / Tech Lead: Responsive Next.js- & React-App von Grund auf entwickelt und in 72 Std. auf Vercel deployed.',
            'Two-Sided Swipe & KI-Assessment: CV-zu-JD-Vergleich, 11 KI-Szenariofragen und vorurteilsfreies Swipe-Matching.',
            'Starkes Partner-Netzwerk: Vorgestellt vor Generation Thailand, MHESI, JobThai, ShakeSphere, MFEC, Microsoft und Canva.',
          ],
        },
        { type: 'h3', text: 'Ablauf' },
        {
          type: 'ol',
          items: [
            'Kandidaten erstellen Skill-First-Profile; Identitätsdaten bleiben zunächst maskiert.',
            'Das Matching-System sortiert passende Profile in das Recruiter-Dashboard ein.',
            'Recruiter treffen die Vorauswahl rein nach nachgewiesenen Fähigkeiten.',
            'Die Identität wird erst nach bestätigter Shortlist für das Interview freigegeben.',
          ],
        },
      ],
    },
    {
      id: 'that-tae',
      title: 'That-Tae — Full-Stack E-Commerce',
      category: 'Full-Stack-Webanwendung',
      image: 'https://thattae.vercel.app/assets/logo_brown_choc-BxfZMUTg.png',
      extraImages: [
        '/assets/images/project-that-tae.jpg',
        '/assets/images/project-that-tae-2.jpg',
        '/assets/images/project-that-tae-3.jpg',
      ],
      description:
        'Responsive Thai-Kochset-E-Commerce-Plattform mit React, Node.js, Express, MongoDB und Tailwind CSS — Generation Thailand Cohort #13 Team-Projekt 2026. Live: https://thattae.vercel.app/',
      richContent: [
        { type: 'h3', text: 'Zielsetzung' },
        {
          type: 'p',
          text: 'Entwicklung einer vollständigen Full-Stack-E-Commerce-Plattform für Thai-Kochsets nach Elementenlehre mit Authentifizierung, Element-Quiz & Identity Pass, Produktkatalog, Warenkorbverwaltung und Checkout. Live-Demo: https://thattae.vercel.app/',
        },
        { type: 'h3', text: 'Wichtige Merkmale' },
        {
          type: 'ul',
          items: [
            'Full-Stack-Architektur: React + Tailwind CSS Frontend verbunden mit Node.js, Express und MongoDB REST-APIs.',
            'Authentifizierung: Sichere Registrierung, Anmeldung und geschützter Checkout.',
            'Einkaufserlebnis: Produktkatalog, Filter, persistenter Warenkorb und Bestellübersicht.',
            'Agiles Teamwork: Entwicklung mit Scrum-Standups, Sprint-Planung und GitHub-Code-Reviews.',
          ],
        },
        { type: 'h3', text: 'Ablauf' },
        {
          type: 'ol',
          items: [
            'Nutzer durchsuchen und filtern den Kochset-Katalog auf Mobilgeräten und Desktop.',
            'Angemeldete Nutzer verwalten Artikel und Mengen im Warenkorb.',
            'RESTful APIs validieren Bestellungen und speichern Daten sicher in MongoDB.',
            'Bestellübersichten bestätigen den Checkout und zeigen den Status an.',
          ],
        },
      ],
    },
    {
      id: 'ecg-ai',
      title: 'KI-Vorhersage von Myokardinfarkt',
      category: 'IoT & KI-Embedded-System',
      image: '/assets/images/project/ecg/cardia-logo.svg',
      extraImages: [
        '/assets/images/project/ecg/applogo.jpg',
        '/assets/images/project/ecg/app0.jpg',
        '/assets/images/project/ecg/app1.jpg',
        '/assets/images/project/ecg/app2.jpg',
        '/assets/images/project/ecg/circuitdraft1.jpg',
        '/assets/images/project/ecg/circuitdraft2.jpg',
        '/assets/images/project/ecg/circuitdraft3.jpg',
        '/assets/images/project/ecg/finishecg.jpg',
        '/assets/images/project/ecg/preparepcb.jpg',
        '/assets/images/project/ecg/testgraph.jpg',
        '/assets/images/project/ecg/testlog.jpg',
      ],
      description:
        'Entwicklung eines KI-basierten eingebetteten Systems zur Erkennung von Myokardinfarkten (MI) mit einem Single-Lead-EKG und einer Genauigkeit von ≥90%.',
      richContent: [
        { type: 'h3', text: 'Zielsetzung' },
        {
          type: 'p',
          text: 'Entwicklung eines KI-basierten eingebetteten Systems zur Erkennung von Myokardinfarkten (MI) mit einem Single-Lead-EKG und einer Genauigkeit von ≥90%.',
        },
        { type: 'h3', text: 'Systemdesign' },
        {
          type: 'ul',
          items: [
            'Platine & Schaltkreis: Kundenspezifische Leiterplatte mit ADS1293 EKG-Frontend, Arduino Pro Mini und Bluetooth (HC-05/HC-10).',
            'Edge-Gerät: Raspberry Pi CM5 (4 GB RAM, 32 GB eMMC) zur Offline- und Echtzeitverarbeitung von EKG-Signalen.',
            'Mobile App: iOS (Swift)-App zur Echtzeit-Visualisierung von EKG-Daten und MI-Warnungen.',
          ],
        },
        { type: 'h3', text: 'KI-Modell-Training' },
        {
          type: 'ul',
          items: [
            'Datensatz: PTB Diagnostic ECG Database (549 Datensätze, 294 Patienten).',
            'Vorverarbeitung: Rauschentfernung mithilfe der Fourier Decomposition Method (FDM).',
            'Merkmalsextraktion: Entropie, Kurtosis, Energie, statistische und Wavelet-Merkmale.',
            'Klassifizierung: Machine Learning (kNN, SVM) → MI vs. Nicht-MI (Gesunde + andere Krankheiten).',
            'Genauigkeit: ≥90% in der MI-Erkennung erreicht.',
          ],
        },
        { type: 'h3', text: 'Arbeitsablauf' },
        {
          type: 'ol',
          items: [
            'EKG-Erfassung (Ableitung II) → Leiterplatte (ADS1293 + Arduino).',
            'Drahtlose Übertragung auf Raspberry Pi CM5.',
            'Vorverarbeitung + Merkmalsextraktion.',
            'KI-Klassifizierung (MI / Nicht-MI).',
            'Echtzeitwarnung & Datenvisualisierung auf iOS-App.',
          ],
        },
        { type: 'h3', text: 'Wichtige Ergebnisse' },
        {
          type: 'ul',
          items: [
            'Hochpräzise MI-Erkennung (>90%).',
            'Tragbare Embedded-Hardware (Leiterplatte).',
            'Echtzeit-EKG-Überwachung mit iOS-Integration.',
          ],
        },
      ],
    },
    {
      id: 'kidsalarm',
      title: 'KidsAlarm (Kind-im-Auto-Alarm)',
      category: 'IoT & Bildverarbeitung',
      image: '/assets/images/project-kidsalarm-logo.svg',
      extraImages: [
        '/assets/images/project-kidsalarm.jpg',
        '/assets/images/project-kidsalarm-2.jpg',
        '/assets/images/project-kidsalarm-3.jpg',
        '/assets/images/project-kidsalarm-4.jpg',
      ],
      description:
        'Ein System zur Verhinderung von Todesfällen von Kindern in Fahrzeugen mithilfe von Bildverarbeitung, automatischen Sicherheitsmaßnahmen und sofortigen GPS-Benachrichtigungen.',
      richContent: [
        {
          type: 'p',
          text: 'Das Ziel des Projekts ist es, Todesfälle von Kindern in Fahrzeugen zu verhindern, die durch Einsperren und Sauerstoffmangel verursacht werden - ein vermeidbarer Unfall, der oft auf unachtsame Fahrer oder unvorhergesehene Umstände zurückzuführen ist.',
        },
        { type: 'h3', text: 'Wie es funktioniert' },
        {
          type: 'ul',
          items: [
            'Aktivierung: Das System schaltet sich ein und beginnt sofort mit der Überwachung, nachdem der Fahrer den Autoschlüssel abgezogen und das Fahrzeug verlassen hat.',
            'Erkennung: Es nutzt eine Kamera und Bildverarbeitungstechniken auf einem Raspberry Pi, um Bewegungen im Auto zu erkennen.',
            'Automatische Sicherheitsmaßnahme: Bei Erkennung eines Kindes aktiviert sich das Gerät sofort und öffnet automatisch die Autofenster, um Sauerstoffzufuhr zu gewährleisten und die Erstickungsgefahr zu verringern.',
            'Sofortige Benachrichtigung und GPS-Warnung: Das System sendet umgehend eine Alarmbenachrichtigung inklusive GPS-Standort an eine spezielle Mobil-App für Fahrer, Eltern oder andere Erziehungsberechtigte.',
            'Protokollierung und Bestätigung: Zur Unterstützung nimmt das System ein Foto als Beweis für den Alarm auf. Es speichert dann ein Protokoll und sendet eine letzte Bestätigungsbenachrichtigung an die App, sobald das Kind gerettet wurde.',
          ],
        },
        { type: 'h3', text: 'Wichtige Merkmale' },
        {
          type: 'ul',
          items: [
            'Automatische Aktivierung nach Abschalten des Fahrzeugs',
            'Echtzeit-Bewegungserkennung mit automatischer Fotoaufnahme',
            'Sofortige GPS-Alarmbenachrichtigung an die Mobil-App',
            'Automatische Ereignisprotokollierung und Rettungsbestätigung',
            'Entwickelt zur Vermeidung von Kindernotfällen im Fahrzeug',
          ],
        },
        { type: 'h3', text: 'Auszeichnungen' },
        {
          type: 'ul',
          items: [
            'Gewinner des National RRR AWARD Thailand 2016 in der Kategorie „Herausragende Innovation und Marketingplan“.',
            '2. Platz auf nationaler Ebene beim Wettbewerb „Junior Inventor VEC Thailand“, wo das Team die Auszeichnung von I.K.H. Prinzessin Bajrakitiyabha Narendira Debyavati entgegennehmen durfte.',
          ],
        },
      ],
    },
    {
      id: 'student-checker',
      title: 'Student Checker System mit RFID + WebApp',
      category: 'Cloud IoT & RFID-System',
      image: '/assets/images/project-studentchecker-logo.svg',
      extraImages: [
        '/assets/images/project-studentchecker.jpg',
        '/assets/images/project-studentchecker-2.jpg',
        '/assets/images/project-studentchecker-3.jpg',
      ],
      description:
        'Ein intelligentes Echtzeit-Anwesenheits- und Verfolgungssystem für Schüler, das manuelle Prozesse durch RFID- und Firebase Cloud-Integration ersetzt.',
      richContent: [
        {
          type: 'p',
          text: 'Dieses Projekt entwickelt ein intelligentes, in Echtzeit arbeitendes System zur Anwesenheitserfassung und Nachverfolgung von Schülern, um manuelle papierbasierte Prozesse zu ersetzen. Das System kombiniert RFID-Technologie, eingebettete Systeme und Cloud-basierte Webanwendungen, um Genauigkeit, Effizienz und die Sicherheit der Schüler zu verbessern. Es ermöglicht eine automatische Anwesenheitserfassung, Echtzeitüberwachung des Status und eine zentrale Datenverwaltung durch eine skalierbare IoT-Architektur.',
        },
        {
          type: 'p',
          text: 'Das System besteht aus zwei Hauptkomponenten. Die Hardwareeinheit, die aus einem Raspberry Pi 4, einem RFID RC522-Lesegerät und einem OLED-Display besteht, liest die RFID-Karten der Schüler und synchronisiert die Anwesenheitsdaten sofort über Wi-Fi mit der Cloud. Die Webanwendung, die mit Google Firebase (Realtime Database, Authentication und Hosting) entwickelt wurde, ermöglicht es Lehrern und Eltern, in Echtzeit geräteübergreifend auf Anwesenheitsinformationen zuzugreifen.',
        },
        { type: 'h3', text: 'Wie es funktioniert' },
        {
          type: 'ol',
          items: [
            'RFID-Karten-Scan: Schüler halten ihre RFID-Karte an das Raspberry Pi 4 Terminal mit RC522-Lesegerät.',
            'Lokale Rückmeldung: Das integrierte OLED-Display bestätigt den Check-in/Check-out sofort direkt vor Ort.',
            'Cloud-Synchronisierung: Anwesenheitsdaten werden unmittelbar per Wi-Fi mit der Google Firebase Realtime Database synchronisiert.',
            'Echtzeit-Zugriff: Lehrkräfte und Eltern rufen Live-Anwesenheit, Transportstatus und Zahlungsdaten geräteübergreifend in der React WebApp ab.',
          ],
        },
        { type: 'h3', text: 'Wichtige Merkmale' },
        {
          type: 'ul',
          items: [
            'Echtzeitige RFID-basierte Anwesenheitsverfolgung',
            'Kontaktloses und papierloses System',
            'Cloud-synchronisierte Datenbank (NoSQL – Firebase)',
            'Rollenbasierte Zugriffskontrolle (Admin / Elternteil)',
            'Überwachung des Check-ins/Check-outs bei Schülertransporten basierend auf React WebApp',
            'Unterstützung finanzieller Daten für tägliche/monatliche Zahlungsverfolgung',
            'Plattformübergreifender Webzugang (Desktop & Mobile)',
            'Eingebettetes System, programmiert in Python auf Raspberry Pi',
          ],
        },
        {
          type: 'p',
          text: 'Das System wurde auf Hardware-Genauigkeit, Webfunktionalität, Browser-Kompatibilität und Benutzerzufriedenheit getestet. Die Ergebnisse zeigen verbesserte Effizienz, reduzierte Verwaltungsfehler, erhöhte Sicherheitstransparenz und eine stärkere digitale Infrastruktur für die Implementierung intelligenter Schulen. Dieses Projekt zeigt die praktische Integration von Embedded-Systemen, IoT und Cloud Computing in der Bildungstechnologie.',
        },
      ],
    },
    {
      id: 'smart-guide',
      title: 'Smart Guide – Krankenhaus-Navigation',
      category: 'Embedded BLE & Navigation',
      image: '/assets/images/project-smartguide-logo.svg',
      extraImages: [
        '/assets/images/project-smartguide.jpg',
        '/assets/images/project-smartguide-2.jpg',
        '/assets/images/project-smartguide-3.jpg',
      ],
      description:
        'Eingebettetes Krankenhaus-Navigationssystem, das Patienten mithilfe von BLE RSSI, NFC und LVGL Schritt für Schritt durch Behandlungsstationen führt.',
      richContent: [
        {
          type: 'p',
          text: 'Ein eingebettetes Krankenhaus-Navigationssystem, das Patienten durch Behandlungsstationen navigiert, indem es Annäherungserkennung, sichere Identifikation und Echtzeit-Workflowsteuerung kombiniert. Das System ersetzt komplexe Indoor-Positionierung durch ein leichtgewichtiges BLE-RSSI-Entfernungsschätzmodell.',
        },
        {
          type: 'p',
          text: 'Das System nutzt die auf BLE-RSSI basierende Annäherungserkennung zur Entfernungsbestimmung und löst die Navigation aus, wenn sich der Benutzer innerhalb eines definierten Schwellenwerts (~4 Meter) befindet. Dies bietet eine kostengünstige Indoor-Positionierungslösung ohne GPS. Die Workflowkontrolle wird über einen endlichen Automaten (FSM) verwaltet, wodurch sichergestellt wird, dass Patienten einer strikten Sequenz folgen (REGISTRIERT → FILTER → ARZT → ZAHLUNG → APOTHEKE → FERTIG) mit Echtzeit-Synchronisierung per HTTP.',
        },
        {
          type: 'p',
          text: 'Die Patientenidentität wird mit NFC-Tags gesichert, wodurch falsche Schrittübergänge vermieden und manuelle Fehler reduziert werden. Das eingebettete System integriert eine GUI (LVGL) und digitales Audio-Feedback (I2S DAC), um klare visuelle und sprachliche Anweisungen zu geben. Die gesamte Kommunikation kombiniert BLE (Annäherung), HTTP (Status-Synchronisierung), NFC (ID-Verifizierung) und I2S (Audio) in einer einheitlichen eingebetteten Navigationsarchitektur.',
        },
        { type: 'h3', text: 'Wie es funktioniert' },
        {
          type: 'ol',
          items: [
            'BLE-Annäherungserkennung: Misst die BLE-RSSI-Signalstärke, um Patienten innerhalb von ~4 Metern vor einer Station zu erkennen.',
            'NFC-ID-Verifizierung: Patienten scannen ihr NFC-Tag zur sicheren Identifikation und Vermeidung falscher Stationswechsel.',
            'FSM-Workflow-Prüfung: Ein endlicher Automat stellt die feste Abfolge sicher (REGISTRIERT → FILTER → ARZT → ZAHLUNG → APOTHEKE → FERTIG).',
            'HTTP-Status-Sync: Alle Schrittübergänge werden in Echtzeit über HTTP mit der WebApp-Verwaltung synchronisiert.',
            'LVGL & Audio-Führung: Klare visuelle Hinweise auf dem LVGL-Display sowie Sprachansagen per I2S DAC führen zur nächsten Station.',
          ],
        },
        { type: 'h3', text: 'Technische Highlights' },
        {
          type: 'ul',
          items: [
            'Entfernungsschätzung basierend auf BLE RSSI',
            'FSM (Finite State Machine) Workflow-Design',
            'Modulare Embedded-Architektur',
            'Echtzeit-Ereignisgesteuertes System',
            'Skalierbare Mehrstationenstruktur',
          ],
        },
        { type: 'h3', text: 'Anwendungspotenzial' },
        {
          type: 'ul',
          items: [
            'Smart Hospitals',
            'Gesundheitsautomatisierung',
            'Indoor-IoT-Navigationssysteme',
            'Eingebettete Feedback-Geräte in Echtzeit kombiniert mit HTTP-WebApp-Management',
          ],
        },
      ],
    },
    {
      id: 'smartcane',
      title: 'SmartCane IoT-Assistenzgerät',
      category: 'Assistenz-IoT-System',
      image: '/assets/images/project-smartcane-logo.svg',
      extraImages: [
        '/assets/images/project-smartcane.jpg','/assets/images/project-smartcane-2.jpg'],
      description:
        'IoT-basiertes intelligentes Assistenzsystem zur Überwachung des Echtzeit-Standorts eines Benutzers, Sturzerkennung und Sicherheitsstatus über Geofencing.',
      richContent: [
        {
          type: 'p',
          text: 'SmartCane ist ein IoT-basiertes intelligentes Hilfssystem zur Überwachung des Echtzeitstandorts und Sicherheitsstatus eines Benutzers. Das System integriert einen intelligenten Gehstock mit einer Webanwendung zur Live-Verfolgung, zum Geofencing und zur Fernüberwachung.',
        },
        {
          type: 'p',
          text: 'SmartCane vereint ein IoT-Gerät und ein KI-Dashboard zur Verfolgung des Live-GPS-Standorts eines Benutzers, zur Statusüberwachung des Geräts und zur Sicherstellung der Sicherheit in einer vordefinierten Sicherheitszone. Das System nutzt Firebase für die Echtzeit-Datensynchronisierung und Google Maps API für die Visualisierung, sodass Pflegekräfte Benutzer aus der Ferne überwachen können und Benachrichtigungen erhalten, sollten diese den Bereich verlassen.',
        },
        { type: 'h3', text: 'Wie es funktioniert' },
        {
          type: 'ul',
          items: [
            'Das SmartCane-Gerät sendet GPS-Standort- und Statusdaten (Bewegungs-/Sturzerkennungsdaten (IMU-Sensor)) an die Firebase Realtime Database.',
            'Die Webanwendung ruft die Daten in Echtzeit ab.',
            'Das System berechnet die Entfernung zwischen aktuellem Standort und dem Zuhause (Sicherheitszone).',
            "Wenn der Benutzer den definierten Radius verlässt: Das System zeigt die Warnung 'Außerhalb des Bereichs' an.",
            'Google Maps API visualisiert: Live-Position, Heimatort und Geofence-Radius (Sicherheitskreis).',
          ],
        },
        { type: 'h3', text: 'Wichtige Features' },
        {
          type: 'ul',
          items: [
            'Echtzeit-GPS-Tracking, Geofencing mit anpassbarem Radius und Statusüberwachung (Online/Offline)',
            'Sturzerkennung mithilfe von Bewegungssensoren (IMU)',
            'Visualisierung der Sicherheitszone mit Google Maps',
            'Automatische Adressenumwandlung aus Koordinaten (Reverse Geocoding)',
            'Firebase-basierte Cloud-Synchronisation in Echtzeit',
            'Responsive Web-Schnittstelle (Mobile & Desktop)',
            'Einstellungsseite für Wohnort & Radius-Konfiguration per REACT WebApp',
          ],
        },
      ],
    },
  ],
  services: [
    {
      title: 'IoT & Elektronik',
      description: 'Ich entwickle und präsentiere IoT-Systeme mit Raspberry Pi, NodeMCU und diversen Mikrocontrollern.',
      icon: 'iot',
    },
    {
      title: 'Programmierung',
      description: 'Full-Stack- & Embedded-Entwicklung mit JavaScript, TypeScript, Go, Python, C/C++, HTML/CSS sowie Mobile-Apps.',
      icon: 'programming',
    },
    {
      title: 'IT-Systeme',
      description: 'Praktische Erfahrung in Hardware-Wartung, CCTV-Installation, Druckerrechte-Verwaltung sowie Licht-, Ton- und Bühnentechnik für Events.',
      icon: 'it-systems',
    },
    {
      title: 'Software-Tools',
      description: 'Ich bin sicher im Umgang mit Visual Studio Code, Microsoft Office, Adobe Photoshop und KiCad.',
      icon: 'software-tools',
    },
  ],
  skillsData: [
    {
      category: 'Programmierung',
      items: [
        { name: 'JavaScript', icon: '/assets/images/logo-tech-javascript.svg' },
        { name: 'TypeScript', icon: '/assets/images/logo-tech-typescript.svg' },
        { name: 'Python', icon: '/assets/images/icon-python.png' },
        { name: 'C++', icon: '/assets/images/icon-c.png' },
        { name: 'Go', icon: '/assets/images/logo-tech-go.svg' },
        { name: 'Kotlin', icon: '/assets/images/icon-kotlin.png' },
        { name: 'Swift', icon: '/assets/images/icon-swift.png' },
      ],
    },
    {
      category: 'Full-Stack Web',
      items: [
        { name: 'React', icon: '/assets/images/logo-tech-react.svg' },
        { name: 'Next.js', icon: '/assets/images/logo-tech-nextjs.svg' },
        { name: 'Node.js', icon: '/assets/images/logo-tech-nodejs.svg' },
        { name: 'Express.js', icon: '/assets/images/logo-tech-express.svg' },
        { name: 'Tailwind CSS', icon: '/assets/images/logo-tech-tailwind.svg' },
        { name: 'Redux', icon: '/assets/images/logo-tech-redux.svg' },
        { name: 'HTML5', icon: '/assets/images/icon-html.png' },
        { name: 'CSS3', icon: '/assets/images/icon-css.png' },
      ],
    },
    {
      category: 'IoT & Elektronik',
      items: [
        { name: 'Raspberry Pi', icon: '/assets/images/icon-raspberry-pi.png' },
        { name: 'ESP32', icon: '/assets/images/icon-nodemcu.png' },
        { name: 'MQTT', icon: '/assets/images/logo-tech-mqtt.svg' },
        { name: 'IoT Device', icon: '/assets/images/icon-microcontroller.png' },
        { name: 'PCB Design', icon: '/assets/images/icon-pcb.png' },
      ],
    },
    {
      category: 'Datenbanken & Cloud',
      items: [
        { name: 'PostgreSQL', icon: '/assets/images/logo-tech-postgresql.svg' },
        { name: 'MongoDB', icon: '/assets/images/logo-tech-mongodb.svg' },
        { name: 'Firebase', icon: '/assets/images/logo-tech-firebase.svg' },
        { name: 'Supabase', icon: '/assets/images/logo-tech-supabase.svg' },
        { name: 'Vercel', icon: '/assets/images/logo-tech-vercel.svg' },
      ],
    },
    {
      category: 'IT-Systeme',
      items: [
        { name: 'RFID', icon: '/assets/images/icon-rfid.png' },
        { name: 'Access Control', icon: '/assets/images/icon-user.png' },
        { name: 'Printers', icon: '/assets/images/icon-printer.png' },
      ],
    },
    {
      category: 'DevOps & Werkzeuge',
      items: [
        { name: 'Git', icon: '/assets/images/logo-tech-git.svg' },
        { name: 'GitHub', icon: '/assets/images/logo-tech-github.svg' },
        { name: 'Docker', icon: '/assets/images/logo-tech-docker.svg' },
        { name: 'Postman', icon: '/assets/images/logo-tech-postman.svg' },
        { name: 'Figma', icon: '/assets/images/logo-tech-figma.svg' },
        { name: 'VS Code', icon: '/assets/images/icon-vscode.png' },
        { name: 'KiCad', icon: '/assets/images/icon-kicad.png' },
        { name: 'Photoshop', icon: '/assets/images/icon-photoshop.png' },
        { name: 'Lightroom', icon: '/assets/images/icon-lightroom.png' },
        { name: 'Final Cut Pro', icon: '/assets/images/icon-finalcut.png' },
        { name: 'MS Office', icon: '/assets/images/icon-office.png' },
      ],
    },
  ],
  aboutMe: {
    headlinePre: 'Hochmotivierter',
    headlineHighlight: 'Elektronik- und IoT-Entwickler',
    headlinePost: 'mit Expertise in IoT-Prototyping, eingebetteten Systemen und IT-Support.',
    description:
      'Nachgewiesene starke Problemlösungsfähigkeiten und Erfolg bei kostensenkenden und effizienzsteigernden Projekten. Gewinner mehrerer nationaler und internationaler Innovationspreise.',
    quote:
      '"Ich suche nach einer Position, in der ich mein technisches Wissen und mein Talent zur Problemlösung einbringen kann."',
  },
};
