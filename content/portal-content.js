window.createPortalContent = function () {
    const CURR = [
      { id:'m1', label:'Modul 1', title:'Einführung Digital Sales', weeks:'6 Wochen', groups:[
        { id:'1.1', code:'1.1', title:'Orientierung im digitalen Vertrieb', lessons:[
          {id:'1.1.1', title:'Einführung & Kennenlernen'},
          {id:'1.1.2', title:'SaaS & Tech-Ökosystem'},
          {id:'1.1.3', title:'Sales & Sales Development'},
          {id:'1.1.4', title:'Aufgaben & Erfolgsfaktoren'},
        ]},
        { id:'1.2', code:'1.2', title:'Denkweise, Priorisierung & Zusammenarbeit', lessons:[
          {id:'1.2.1', title:'Widerstandsfähigkeit & Mindset'},
          {id:'1.2.2', title:'Selbstvertrauen stärken & Feedback geben'},
          {id:'1.2.3', title:'Metrik-Orientierung & Energiemuster'},
          {id:'1.2.4', title:'Prioritäten, Energiemanagement & Gewohnheiten'},
        ]},
        { id:'1.3', code:'1.3', title:'Verkaufspsychologie & Kommunikation', lessons:[
          {id:'1.3.1', title:'Der B2B Einkaufsprozess'},
          {id:'1.3.2', title:'Der B2B Verkaufsprozess'},
          {id:'1.3.3', title:'Einführung B2B Verkaufspsychologie'},
          {id:'1.3.4', title:'Wahrnehmung des Kunden im Verkauf'},
          {id:'1.3.6', title:'Aufbau von Rapport'},
          {id:'1.3.7', title:'Sprache & Fragen richtig nutzen'},
          {id:'1.3.8', title:'Gesprächsführung & Closing im Verkauf'},
          {id:'1.3.9', title:'Fallbeispiel Clarity Flow'},
        ]},
        { id:'1.4', code:'1.4', title:'MS 365 & Cloud für den Vertriebsalltag', lessons:[
          {id:'1.4.1', title:'M365 & Cloud Basics'},
          {id:'1.4.2', title:'M365 Cloud Bereitstellungsmodelle'},
          {id:'1.4.3', title:'MS 365 Apps für den Vertriebsalltag'},
          {id:'1.4.4', title:'MS 365 Produktivitätsapps'},
        ]},
        { id:'1.5', code:'1.5', title:'Digitale Tools & Leadsuche (LinkedIn)', lessons:[
          {id:'1.5.1', title:'LinkedIn als strategisches Vertriebsinstrument'},
          {id:'1.5.2', title:'Professionelles LinkedIn-Profil'},
          {id:'1.5.3', title:'Content- & Netzwerkstrategie auf LinkedIn'},
          {id:'1.5.4', title:'Intelligente Ansprache auf LinkedIn'},
        ]},
      ]},
      { id:'m2', label:'Modul 2', title:'Spezialisierung digitale Sales Tools', weeks:'22 Wochen', groups:[
        { id:'2.1', code:'2.1', title:'Erstansprache, Qualifizierung & Leadmanagement', lessons:[
          {id:'2.1.1', title:'Inbound vs. Outbound Sales'},
          {id:'2.1.2', title:'Grundlagen der Vertriebsförderung'},
          {id:'2.1.3', title:'Lead-Qualifizierungs-Systeme'},
          {id:'2.1.4', title:'Zusammenarbeit Sales & Marketing'},
          {id:'2.1.6', title:'Käufer-Personas'},
          {id:'2.1.7', title:'Jobs to be Done'},
          {id:'2.1.8', title:'Hero Statements'},
          {id:'2.1.9', title:'Content im Vertriebsprozess'},
          {id:'2.1.11', title:'Content-Erstellung im Unternehmen'},
          {id:'2.1.12', title:'Strategischen Content erstellen'},
          {id:'2.1.13', title:'Kundenbetreuung nach Verkaufsabschluss'},
          {id:'2.1.14', title:'Digitale Tools im Vertrieb'},
        ]},
        { id:'2.2', code:'2.2', title:'Kaltakquise & Gesprächsführung', lessons:[
          {id:'2.2.2', title:'Bedarfsanalyse im Cold Calling'},
          {id:'2.2.3', title:'Nutzenargumentation im Sales'},
          {id:'2.2.4', title:'Einwandbehandlung'},
          {id:'2.2.5', title:'Abschlusstechniken im Sales'},
        ]},
        { id:'2.3', code:'2.3', title:'Inbound Sales: Digitaler Vertriebsprozess', lessons:[
          {id:'2.3.1', title:'Einführung Inbound Sales'},
          {id:'2.3.2', title:'Inbound Lead Strategie & Datenerfassung'},
          {id:'2.3.3', title:'Zielkunden definieren'},
          {id:'2.3.4', title:'Kontaktaufnahme mit Inbound Leads'},
          {id:'2.3.6', title:'Cold E-Mail & Erstkontakt aus HubSpot'},
          {id:'2.3.7', title:'Cold Calling: Vorbereitung & Durchführung'},
          {id:'2.3.8', title:'Sequenzen & Reaktionen'},
          {id:'2.3.9', title:'Das Qualifizierungsgespräch (GCP-TCI-BA)'},
          {id:'2.3.11', title:'Solution Selling – Lösungsverkauf (Recap)'},
          {id:'2.3.12', title:'Personalisierte Verkaufspräsentationen'},
          {id:'2.3.13', title:'Erfolgreiche Abschlüsse herbeiführen'},
          {id:'2.3.14', title:'KI-Tools im digitalen Vertrieb anwenden'},
        ]},
        { id:'2.4', code:'2.4', title:'Lead Management & -reporting', lessons:[
          {id:'2.4.1', title:'Einführung in das Lead Management'},
          {id:'2.4.2', title:'Übergabe und Qualifizierung von Leads'},
          {id:'2.4.3', title:'Lead Nurturing & segmentbezogene Inhalte'},
          {id:'2.4.4', title:'Lead Scoring in HubSpot'},
          {id:'2.4.6', title:'Lead Routing in HubSpot'},
          {id:'2.4.7', title:'Datenqualität & Datenpflege im CRM'},
          {id:'2.4.8', title:'Leads reaktivieren'},
          {id:'2.4.9', title:'Lead Management erfolgreich steuern'},
          {id:'2.4.11', title:'Vertriebsdaten richtig nutzen'},
          {id:'2.4.12', title:'Reporting im Vertrieb gezielt einsetzen'},
          {id:'2.4.13', title:'Sales Dashboards erstellen'},
          {id:'2.4.14', title:'Pipeline Management & Umsatzprognose'},
        ]},
        { id:'2.6', code:'2.6', title:'HubSpot Prüfungsvorbereitung', lessons:[
          {id:'2.6.1', title:'Recap: Reibungsloser Vertrieb & Sales Enablement'},
          {id:'2.6.2', title:'Recap: Inbound Sales'},
          {id:'2.6.4', title:'Recap: HubSpot Sales-Tools & Reporting'},
        ]},
        { id:'2.7', code:'2.7', title:'Account Management & Customer Support', lessons:[
          {id:'2.7.1', title:'Grundlagen & strategische Bedeutung von KAM'},
          {id:'2.7.2', title:'KAM-Strategie & Auswahl der Schlüsselkunden'},
          {id:'2.7.3', title:'Key Account Planung & Prozesse'},
          {id:'2.7.4', title:'Herausforderungen & Best Practices im KAM'},
        ]},
      ]},
    ];

    const HUB = [
      { id:'hub-2.3.1', code:'2.3.1', title:'Einrichten' },
      { id:'hub-2.3.2', code:'2.3.2', title:'Daten importieren' },
      { id:'hub-2.3.3', code:'2.3.3', title:'Zielkunden finden & recherchieren' },
      { id:'hub-2.3.4', code:'2.3.4', title:'Kontaktaufnahme mit Inbound Leads' },
      { id:'hub-2.3.6', code:'2.3.6', title:'Cold E-Mail & Erstkontakt' },
      { id:'hub-2.3.7', code:'2.3.7', title:'Cold Calling: Vorbereitung, Durchführung & Dokumentation' },
      { id:'hub-2.3.8', code:'2.3.8', title:'Sequenzen & Reaktionen: Automatisierten Outreach steuern' },
      { id:'hub-2.3.9', code:'2.3.9', title:'Das Qualifizierungsgespräch (GCP-TCI-BA)' },
      { id:'hub-2.4.11', code:'2.4.11', title:'Funnel-Analyse & Vertriebsdaten interpretieren' },
      { id:'hub-2.4.12', code:'2.4.12', title:'Reporting im Vertrieb gezielt einsetzen' },
      { id:'hub-2.4.13', code:'2.4.13', title:'Sales Dashboards erstellen' },
      { id:'hub-2.4.14', code:'2.4.14', title:'Pipeline Management und Umsatzprognose' },
      { id:'hub-2.7.1', code:'2.7.1', title:'Grundlagen & Bedeutung von KAM' },
      { id:'hub-2.7.2', code:'2.7.2', title:'KAM-Strategie & Auswahl der Schlüsselkunden' },
      { id:'hub-2.7.3', code:'2.7.3', title:'Key Account Planning & -Prozesse' },
    ];

    const COMPACT = [
      { id:'sec0', code:'01', title:'Überblick', subs:['Die wichtigsten Lernbereiche','Wie die Bereiche zusammenhängen'] },
      { id:'sec1', code:'02', title:'SaaS & Cloud', subs:['Kernaussagen','Zentrale Begriffe und Definitionen','Cloud Service Modelle (IaaS, PaaS, SaaS, On-Premises)','Praxisbeispiel'] },
      { id:'sec2', code:'03', title:'B2B-Einkauf', subs:['Kernaussagen','Zentrale Begriffe und Definitionen','Der B2B-Kaufprozess nach Gartner','Die Rollen im B2B Buying Center','Praxisbeispiel'] },
      { id:'sec3', code:'04', title:'Organisation & Rollen', subs:['Kernaussagen','Zentrale Begriffe und Definitionen','Zusammenarbeit zwischen SDR/BDR und AE','Praxisbeispiel'] },
      { id:'sec4', code:'05', title:'Mindset & Energie', subs:['Kernaussagen','Zentrale Begriffe und Definitionen','Der Feedback-Prozess in 4 Schritten','Gewohnheiten etablieren (Die Gewohnheitsschleife)','Eisenhower-Matrix','ABC-Analyse','Pomodoro-Technik','Praxisbeispiel'] },
      { id:'sec5', code:'06', title:'Psychologie & NLP', subs:['Kernaussagen','Zentrale Begriffe und Definitionen','Das VAK-Modell (Sensorische Präferenzen)','Kommunikationsfilter im Vertrieb','Praxisbeispiel'] },
      { id:'sec6', code:'07', title:'Inbound & Outbound', subs:['Kernaussagen','Zentrale Begriffe und Definitionen','Die Phasen der Käuferreise (Buyer\'s Journey)','Jobs to be Done (JTBD) Framework','Hero Statements','Praxisbeispiel'] },
      { id:'sec7', code:'08', title:'Lead-Management', subs:['Kernaussagen','Zentrale Begriffe und Definitionen','Der SLA-Umsatzberechnungs-Prozess','Das POP-Modell für Smarketing-Meetings','Praxisbeispiel'] },
      { id:'sec8', code:'09', title:'Outreach & Social Selling', subs:['Kernaussagen','Zentrale Begriffe und Definitionen','Der Aufbau einer professionellen LinkedIn-Landingpage','Anatomie der wirksamen Cold E-Mail','Der strukturierte Cold Call (Die 5 Phasen)','Praxisbeispiel'] },
      { id:'sec9', code:'10', title:'Bedarfsanalyse & Verhandlung', subs:['Kernaussagen','Zentrale Begriffe und Definitionen','Das GCP-TCI-BA Qualifizierungs-Framework','Die Nutzenbrücke in der Praxis','Die 5 Phasen der Einwandbehandlung','Die wichtigsten Einwandbehandlungs-Techniken','Praxisbeispiel'] },
      { id:'sec10', code:'11', title:'Digitale Tools & IT', subs:['Kernaussagen','Zentrale Begriffe und Definitionen','Aufbau eines automatisierten Workflow-Prozesses','Praxisbeispiel'] },
      { id:'sec11', code:'12', title:'Content & Kundenbetreuung', subs:['Kernaussagen','Zentrale Begriffe und Definitionen','Die 5 Phasen des Customer Lifecycles','Kunden beim Systemwechsel unterstützen','Praxisbeispiel'] },
      { id:'sec12', code:'13', title:'Frameworks im Überblick', subs:['Vergleichstabelle'] },
      { id:'sec13', code:'14', title:'Prüfungswissen kompakt', subs:['Die wichtigsten Definitionen','Die wichtigsten Modelle','Die wichtigsten Kennzahlen'] },
    ];

    const CONTENT = {
      'hub-2.3.1': {
        hero: { eyebrow:'HubSpot · TaskSheets & Musterlösungen', title:'2.3.1 · HubSpot einrichten', desc:'In dieser Einheit machst du deinen HubSpot-Arbeitsbereich startklar. Du verschaffst dir einen Überblick über HubSpot als Plattform, richtest deinen Account inklusive Developer Test Account ein und legst dein erstes Unternehmen mit passenden Kontakten im CRM an. Damit steht die Grundlage, auf der du im weiteren Kursverlauf deinen gesamten Vertriebsprozess aufbaust.', chips:['Task Sheet + Musterlösung','3 Aufgaben + Bonus','HubSpot Sales Hub'] },
        sections: [
          { eyebrow:'Task Sheet 2.3.1', title:'HubSpot einrichten', pill:'Task Sheet 2.3.1', blocks:[
            { t:'heading', text:'Aufgabe 1: HubSpot verstehen – Funktionen & Einsatzbereiche' },
            { t:'note', text:'60 Minuten' },
            { t:'lead', text:'Bevor du mit HubSpot arbeitest, solltest du verstehen, was die Plattform bietet und für welche Unternehmen sie sich eignet.' },
            { t:'checklist', items:[
              { title:'Frage 1', text:'Welche Hubs/Module bietet HubSpot an, und welche Funktionen daraus sind für den B2B-Vertriebsprozess besonders relevant?' },
              { title:'Frage 2', text:'HubSpot bietet mehrere Preisstufen (Free, Starter, Professional, Enterprise) mit stark unterschiedlichem Funktionsumfang. Für welche Art von Unternehmen (Größe, Vertriebsstruktur, Wachstumsphase) macht der Einsatz von HubSpot grundsätzlich Sinn, und ab welcher Stufe lohnt sich ein Umstieg auf höhere Tarife?' },
            ] },
            { t:'note', text:'Tipp: Vergleicht dazu die offizielle HubSpot-Preisübersicht sowie 1–2 unabhängige Vergleichsartikel. Beantwortet beide Fragen schriftlich.' },

            { t:'heading', text:'Aufgabe 2: HubSpot-Account und Developer Test Account einrichten' },
            { t:'note', text:'60 Minuten' },
            { t:'lead', text:'Jetzt richtest du deinen Zugang ein – inklusive des Developer Test Accounts, mit dem du im Kurs den vollen Funktionsumfang nutzt.' },
            { t:'checklist', items:[
              { title:'Regulären HubSpot-Account erstellen', text:'Registriere dich kostenlos auf hubspot.com und erstelle dir einen Account.' },
              { title:'Developer Test Account erstellen', text:'Leg zusätzlich einen App Developer Account an. Dieser kann über die linke Navigationsleiste über Entwicklung > Testen > Test-Accounts > Entwickler-Test-Account erstellen erstellt werden und wird automatisch für ca. 90 Tage mit Enterprise-Funktionsumfang freigeschaltet. Prüfe anhand von 2–3 Menüpunkten (z. B. Workflows, Sequenzen, Benutzerdefinierte Berichte), dass der Test Account tatsächlich Enterprise-Features zeigt.' },
            ] },
            { t:'note', text:'Hinweis: Im weiteren Kursverlauf arbeitest du ausschließlich mit dem Developer Test Account, da dort der volle Funktionsumfang (Sequenzen, Workflows, Lead Scoring, Forecasting, Round-Robin-Routing etc.) verfügbar ist.' },

            { t:'heading', text:'Aufgabe 3: Unternehmen und Kontakte im CRM anlegen' },
            { t:'note', text:'60 Minuten' },
            { t:'lead', text:'Mit den ersten echten Datensätzen füllst du dein CRM: Ein Unternehmen und passende Kontakte bilden die Basis für alles Weitere.' },
            { t:'checklist', items:[
              { title:'Unternehmen anlegen', text:'Geh in deinem Developer Test Account zu CRM > Unternehmen und klicke auf „Unternehmen erstellen“. Leg ein Unternehmen an, das zu deinem ICP passt.' },
              { title:'Zwei Kontakte anlegen', text:'Geh zu CRM > Kontakte und lege zwei Kontakte an, die zu deinen definierten Buyer Personas passen. Verknüpfe beide im Unternehmens-Datensatz unter „Verknüpfte Kontakte“.' },
              { title:'Füge zusätzliche Details hinzu', text:'Öffne die neuen Kontakte und ergänze weitere relevante Felder (z. B. Berufsbezeichnung, Website, Lifecycle-Phase = „Lead“). Das übt das Ausfüllen von Datensätzen und gibt dem Kontaktprofil mehr Substanz.' },
            ] },

            { t:'heading', text:'Bonusaufgabe 4: Follow-up-Aufgabe erstellen' },
            { t:'note', text:'10 Minuten' },
            { t:'lead', text:'Erstelle in HubSpot eine Aufgabe (Task) zur Nachverfolgung bei einem deiner beiden neuen Kontakte, z. B. „In 7 Tagen nachfassen bei [Kontaktname]“. Stelle ein passendes Fälligkeitsdatum ein und prüfe anschließend im Menü CRM > Aufgaben, ob die Aufgabe korrekt gelistet ist.' },
          ] },

          { eyebrow:'Musterlösung 2.3.1', title:'HubSpot einrichten – Musterlösung', pill:'Musterlösung 2.3.1', blocks:[
            { t:'heading', text:'Aufgabe 1: HubSpot verstehen – Funktionen & Einsatzbereiche' },
            { t:'checklist', items:[
              { title:'Frage 1: Welche Hubs/Module bietet HubSpot an, und welche Funktionen daraus sind für den B2B-Vertriebsprozess besonders relevant?', text:'HubSpot baut auf einem gemeinsamen Smart CRM auf und gliedert seine Funktionen in mehrere „Hubs“: Marketing Hub (Leadgenerierung, E-Mail, Nurturing), Sales Hub (Deals & Pipelines, Sequenzen, Aufgaben, Meetings, Lead Scoring, Reporting), Service Hub (Tickets, Wissensdatenbank), Content Hub (Website, Blog), Data Hub (Datensynchronisation, Automatisierung) und Revenue Hub (Angebote, Rechnungen, Zahlungen). Für den B2B-Vertrieb ist vor allem der Sales Hub zentral – Pipeline- und Deal-Management, Sequenzen für Follow-ups, Lead Scoring und Reporting. Ergänzend liefert der Marketing Hub Leadgenerierung und Nurturing, der Service Hub die Phase nach dem Abschluss (Onboarding, Tickets).' },
              { title:'Frage 2: HubSpot bietet mehrere Preisstufen (Free, Starter, Professional, Enterprise) mit stark unterschiedlichem Funktionsumfang. Für welche Art von Unternehmen macht der Einsatz grundsätzlich Sinn, und ab welcher Stufe lohnt sich ein Umstieg?', text:'HubSpot ist grundsätzlich für Unternehmen sinnvoll, die Leads, Kundenbeziehungen und ihren Vertriebsprozess zentral steuern wollen – besonders für B2B-Unternehmen mit mehrstufigem Vertrieb. Free/Starter eignen sich für den Einstieg und kleine Teams (Basis-CRM, Kontakt- und Deal-Verwaltung). Professional richtet sich an wachsende Teams, die Automatisierung brauchen (Workflows, Sequenzen, mehr Reporting); der Umstieg lohnt sich, sobald manuelle Prozesse zu aufwendig werden. Enterprise ist für größere oder komplexere Organisationen mit erweiterten Anforderungen gedacht (z. B. Lead Scoring mit Decay, benutzerdefinierte Objekte, feinere Rechte). Faustregel: die Stufe wählen, die zum aktuellen Prozess- und Automatisierungsbedarf passt – und erst upgraden, wenn konkrete Anforderungen es erfordern.' },
            ] },

            { t:'heading', text:'Aufgabe 2: HubSpot-Account und Developer Test Account einrichten' },
            { t:'note', text:'Praktische HubSpot-Durchführung – keine Musterlösung erforderlich; Nachweis über den Abgabe-Check im Task Sheet.' },

            { t:'heading', text:'Aufgabe 3: Unternehmen und Kontakte im CRM anlegen' },
            { t:'note', text:'Praktische HubSpot-Durchführung – keine Musterlösung erforderlich; Nachweis über den Abgabe-Check im Task Sheet.' },

            { t:'heading', text:'Bonusaufgabe 4: Follow-up-Aufgabe erstellen' },
            { t:'note', text:'Praktische HubSpot-Durchführung – keine Musterlösung erforderlich; Nachweis über den Abgabe-Check im Task Sheet.' },
          ] },
        ]
      },
      'hub-2.3.2': {
        hero: { eyebrow:'HubSpot · TaskSheets & Musterlösungen', title:'2.3.2 · Daten importieren', desc:'In dieser Einheit füllst du dein CRM mit Leben: Du lernst alle Wege kennen, wie Daten in HubSpot gelangen, bringst per Import einen ganzen Datenbestand ins System und baust dein erstes Formular, über das sich echte Leads selbst eintragen. Damit legst du die Datenbasis, mit der du im weiteren Kursverlauf arbeitest.', chips:['Task Sheet + Musterlösung','3 Aufgaben','CRM-Import & Formulare'] },
        sections: [
          { eyebrow:'Task Sheet 2.3.2', title:'Daten importieren', pill:'Task Sheet 2.3.2', blocks:[
            { t:'heading', text:'Aufgabe 1: Möglichkeiten der Datenerfassung recherchieren' },
            { t:'note', text:'60 Minuten' },
            { t:'lead', text:'Bevor du Kontakte und Unternehmen importierst, verschaffe dir einen Überblick über alle Wege, wie Daten in HubSpot gelangen können.' },
            { t:'checklist', items:[
              { title:'Datenerfassungswege dokumentieren', text:'Recherchiere und dokumentiere schriftlich alle Möglichkeiten, wie Daten (Kontakte, Unternehmen, Deals) in HubSpot erfasst werden können – sowohl manuell als auch automatisiert. Berücksichtige mindestens: Manuelle Erfassung (Einzeldatensätze, mobile Tools), Bulk-Import (Dateien, Migration aus anderen Systemen), Formularbasierte Erfassung (Website, Landing Pages, Pop-ups), Kommunikationskanäle (Chat, E-Mail, Meetings), Technische/automatisierte Wege (Tracking, Ads-Integrationen, API/Zapier, Datenanreicherung). Beschreibe zu jeder Kategorie kurz, wie die Methode funktioniert und wann sie im Vertriebsalltag typischerweise zum Einsatz kommt (z. B. eher Inbound vs. Outbound, Einzelfall vs. Massendaten).' },
              { title:'Dich selbst als Kontakt anlegen', text:'Lege dich selber über die manuelle Erfassung als Kontakt an. Gehe hierzu auf der linken Seite auf CRM > Kontakte und klicke oben rechts auf die Schaltfläche „Kontakte hinzufügen“.' },
            ] },
            { t:'note', text:'Tipp: Nutze dazu die offizielle HubSpot Knowledge Base sowie die Produktseiten der einzelnen Hubs.' },

            { t:'heading', text:'Aufgabe 2: Unternehmen und Kontakte importieren' },
            { t:'note', text:'45 Minuten' },
            { t:'lead', text:'Jetzt kommt der Datenbestand ins System: Mit zwei vorbereiteten Listen führst du deinen ersten Import durch – erst Kontakte, dann Unternehmen.' },
            { t:'checklist', items:[
              { title:'Kontakte importieren', text:'Importiere die Kontaktliste „HubSpot_Kontakte_Import“ (im Google Classroom hinterlegt) in dein CRM. Navigiere dazu zu CRM > Kontakte und klicke oben rechts auf „Kontakte importieren“. Wähle Importieren > Erweiterte Importe > Kontakte aus und schließe den Import gemäß den angezeigten Schritten ab.' },
              { title:'Unternehmen importieren', text:'Führe nun dieselben Schritte für Unternehmen mit der Liste „HubSpot_Unternehmen_Import“ aus.' },
            ] },
            { t:'note', text:'Hinweis: In diesem HubSpot-Artikel wird der Import von Kontakten erläutert: knowledge.hubspot.com/de/import-and-export/import-contacts-quick-import' },

            { t:'heading', text:'Aufgabe 3: Leads generieren mit HubSpot-Formularen' },
            { t:'note', text:'45 Minuten' },
            { t:'lead', text:'In HubSpot lassen sich Formulare direkt auf Webseiten einbetten, um Leads zu generieren. Dabei stehen verschiedene vorgefertigte Formularvorlagen zur Verfügung, die sofort einsatzbereit sind.' },
            { t:'checklist', items:[
              { title:'Formular erstellen', text:'Klicke in der linken Navigationsleiste auf Marketing > Formulare und erstelle ein neues Formular über die Schaltfläche „Formular erstellen“. Starte ohne Vorlage, füge das Feld Telefonnummer hinzu und verändere die Hintergrundfarbe in eine beliebige Farbe. Die entsprechenden Funktionen findest du im Bearbeitungsmodus des Formulars auf der linken Seite.' },
              { title:'Formular teilen & Leads sammeln', text:'Sende das Formular an zwei Kursteilnehmende sowie einen Tutor und bitte sie, es auszufüllen. Die entsprechenden Kontakte werden dadurch automatisch in HubSpot angelegt. Diese Kontakte werden zur Weiterbearbeitung benötigt.' },
            ] },
          ] },

          { eyebrow:'Musterlösung 2.3.2', title:'Daten importieren – Musterlösung', pill:'Musterlösung 2.3.2', blocks:[
            { t:'heading', text:'Aufgabe 1: Möglichkeiten der Datenerfassung recherchieren' },
            { t:'checklist', items:[
              { title:'Manuelle Erfassung', text:'Einzelne Datensätze werden über CRM > Kontakte bzw. Unternehmen > „Erstellen“ von Hand angelegt; mobil ergänzt die HubSpot-App das u. a. mit einem Visitenkarten-Scanner. Typischer Einsatz: wertvolle Einzelfälle wie Messekontakte, eingehende Anrufe oder selbst recherchierte Wunschkunden – eher Outbound bzw. Einzelfall statt Masse.' },
              { title:'Bulk-Import', text:'CSV- oder Excel-Dateien werden über CRM > Kontakte > Importieren eingespielt; dabei werden Spalten den HubSpot-Eigenschaften zugeordnet (Mapping), Duplikate erkennt HubSpot an der E-Mail-Adresse. Typischer Einsatz: Migration aus einem anderen System oder gesammelte Listen (Messe, Webinar) – Massendaten, meist einmalig.' },
              { title:'Formularbasierte Erfassung', text:'Formulare (Marketing > Formulare) werden auf Websites, Landing Pages oder als Pop-up eingesetzt; beim Absenden legt HubSpot den Kontakt automatisch an – inklusive aller Formularfelder und der Quelle. Typischer Einsatz: Inbound-Leadgenerierung, laufend und rund um die Uhr.' },
              { title:'Kommunikationskanäle', text:'Ein verbundenes E-Mail-Postfach protokolliert Nachrichten am Datensatz und kann neue Absender als Kontakte anlegen; Website-Chat/Chatbots erfassen Chat-Besucher samt Gesprächsverlauf; wer über einen Meeting-Link bucht, wird automatisch als Kontakt angelegt. Typischer Einsatz: laufend und „nebenbei“ – sowohl Inbound als auch Outbound.' },
              { title:'Technische/automatisierte Wege', text:'Der Trackingcode verknüpft Seitenbesuche mit bekannten Kontakten; Ads-Integrationen (z. B. LinkedIn- oder Google-Lead-Formulare) übertragen Anzeigen-Leads direkt ins CRM; über API/Zapier legen andere Systeme (Shop, Event-Tool) Datensätze automatisch an; Datenanreicherung ergänzt fehlende Firmendaten. Typischer Einsatz: skalierend und laufend – vor allem Inbound und Systemintegration.' },
            ] },
            { t:'note', text:'Praktische HubSpot-Durchführung – keine Musterlösung erforderlich; Nachweis über den Abgabe-Check im Task Sheet.' },
            { t:'heading', text:'Aufgabe 2: Unternehmen und Kontakte importieren' },
            { t:'note', text:'Praktische HubSpot-Durchführung – keine Musterlösung erforderlich; Nachweis über den Abgabe-Check im Task Sheet.' },
            { t:'heading', text:'Aufgabe 3: Leads generieren mit HubSpot-Formularen' },
            { t:'note', text:'Praktische HubSpot-Durchführung – keine Musterlösung erforderlich; Nachweis über den Abgabe-Check im Task Sheet.' },
          ] },
        ]
      },
      'hub-2.3.3': {
        hero: { eyebrow:'HubSpot · TaskSheets & Musterlösungen', title:'2.3.3 · Zielkunden finden & recherchieren', desc:'In dieser Einheit gehst du vom Profil in die Praxis: Du übersetzt deinen ICP in konkrete Suchkriterien, recherchierst echte Unternehmen, die dazu passen, und baust dir im CRM eine priorisierte Prospect-Liste auf – die Grundlage für deinen Erstkontakt in den kommenden Lektionen.', chips:['Task Sheet + Musterlösung','3 Aufgaben + Bonus','ICP → Prospect-Liste'] },
        sections: [
          { eyebrow:'Task Sheet 2.3.3', title:'Zielkunden finden & recherchieren', pill:'Task Sheet 2.3.3', blocks:[
            { t:'heading', text:'Aufgabe 1: ICP in Suchkriterien übersetzen' },
            { t:'note', text:'45 Minuten' },
            { t:'lead', text:'Ein ICP ist nur so gut, wie du danach suchen kannst – deshalb machst du ihn jetzt konkret und filterbar.' },
            { t:'checklist', items:[
              { title:'ICP übersetzen', text:'Nimm den ICP aus deinem Facts Doc und übersetze ihn in konkrete, suchbare Kriterien: Branche(n), Unternehmensgröße, Region und typische Jobtitel der Personen, die an einer Kaufentscheidung beteiligt sind (Buying Committee). „Mittelständische Unternehmen“ reicht nicht – jedes Kriterium muss so konkret sein, dass du danach filtern und suchen kannst.' },
              { title:'Trigger-Signale ergänzen', text:'Ergänze 2–3 Trigger-Signale, an denen du erkennst, dass ein Unternehmen gerade jetzt Bedarf haben könnte (z. B. offene Stellen im Vertrieb, Wachstums- oder Expansionsmeldungen, neue Geschäftsführung).' },
              { title:'Suchkriterien-Tabelle erstellen', text:'Halte das Ergebnis schriftlich als Suchkriterien-Tabelle fest (Kriterium – konkreter Wert – Begründung). Diese Tabelle ist deine Arbeitsgrundlage für Aufgabe 2.' },
            ] },

            { t:'heading', text:'Aufgabe 2: Prospects recherchieren & im CRM anlegen' },
            { t:'note', text:'60 Minuten' },
            { t:'lead', text:'Jetzt wird es real: Du suchst echte Unternehmen, die zu deinen Kriterien passen, und bringst sie strukturiert in dein CRM.' },
            { t:'checklist', items:[
              { title:'Recherchieren', text:'Finde über die LinkedIn-Unternehmenssuche (Filter nach Branche, Größe, Region) und/oder ergänzende Webrecherche (Branchenverzeichnisse, Unternehmenswebsites) 5–8 echte Unternehmen, die deinen Suchkriterien aus Aufgabe 1 entsprechen.' },
              { title:'Im CRM anlegen', text:'Lege jedes gefundene Unternehmen unter CRM > Unternehmen an und ergänze pro Unternehmen mindestens einen passenden Ansprechpartner unter CRM > Kontakte (Name und Jobtitel aus LinkedIn; E-Mail-Feld kannst du leer lassen oder fiktiv befüllen). Verknüpfe Kontakt und Unternehmen miteinander.' },
              { title:'Qualifizierungs-Notiz', text:'Hinterlege an jedem Unternehmensdatensatz eine kurze Notiz: Warum passt dieses Unternehmen zu deinem ICP? Welche konkreten Signale sprechen dafür?' },
            ] },
            { t:'note', text:'Hinweis: Es geht um Qualität, nicht Masse – lieber 5 sauber begründete Prospects als 8 wahllose Treffer.' },

            { t:'heading', text:'Aufgabe 3: Priorisieren & nächste Schritte anlegen' },
            { t:'note', text:'45 Minuten' },
            { t:'lead', text:'Nicht alle Prospects sind gleich vielversprechend – du priorisierst, machst die Einstufung im CRM sichtbar und bereitest den Erstkontakt vor.' },
            { t:'checklist', items:[
              { title:'Top 3 auswählen', text:'Wähle aus deinen Prospects die drei Unternehmen aus, die du zuerst kontaktieren würdest. Dokumentiere deine Begründung schriftlich: Was macht genau diese drei am vielversprechendsten? Ordne die gestern erstellten drei Kontakte (Kursteilnehmer und Tutor) den jeweiligen Unternehmen zu. Achte darauf, dass alle relevanten Unternehmensinformationen (z. B. Unternehmensgröße, Branche usw.) vollständig ausgefüllt sind.' },
              { title:'ICP-Einstufung anlegen & setzen', text:'Lege zunächst ein neues Custom Property für Unternehmen an: Gehe zu Einstellungen (Zahnrad) > Datenmanagement > Eigenschaften, wähle als Objekttyp Unternehmenseigenschaften und erstelle über „Eigenschaft erstellen“ die Eigenschaft „ICP-Fit“ (Feldtyp: Dropdown-Auswahl, Werte: Ja / Teilweise / Nein). Setze das Property anschließend bei allen angelegten Unternehmen auf den passenden Wert – bei den Top 3 entsprechend hoch.' },
              { title:'Follow-up-Aufgabe anlegen', text:'Erstelle für jeden Top-3-Prospect eine Aufgabe (Task) in HubSpot, z. B. „Erstkontakt vorbereiten“, mit passendem Fälligkeitsdatum. Damit ist deine Pipeline für den Erstkontakt in den kommenden Lektionen vorbereitet.' },
            ] },

            { t:'heading', text:'Bonusaufgabe 4: Trigger-Events recherchieren' },
            { t:'note', text:'30 Minuten' },
            { t:'lead', text:'Recherchiere für deine Top-3-Prospects aktuelle Anlässe für eine Kontaktaufnahme: Unternehmens-News, Finanzierungsrunden, neue Stellenausschreibungen oder Produktlaunches. Hinterlege die gefundenen Trigger-Events als Notiz am jeweiligen Unternehmensdatensatz.' },
          ] },

          { eyebrow:'Musterlösung 2.3.3', title:'Zielkunden finden & recherchieren – Musterlösung', pill:'Musterlösung 2.3.3', blocks:[
            { t:'note', text:'Beispielunternehmen: Kravio GmbH – Produkt: Cloud-Software für digitale Dienstplanung und Zeiterfassung. Kravio löst das Problem, dass Schichtbetriebe ihre Dienstpläne oft manuell per Excel oder Aushang erstellen – fehleranfällig, zeitraubend und schwer gesetzeskonform zu halten.' },
            { t:'note', text:'ICP: Zielbranchen: Filial-Einzelhandel, Gastronomie(-ketten), stationäre Pflege · Unternehmensgröße: 50–250 Mitarbeitende · Region: DACH, Schwerpunkt Deutschland · Buyer Personas: „HR-Heike“ (Personalleitung, Entscheiderin & Nutzerin), „Geschäftsführer-Gerd“ (Budget/Entscheider bei kleineren Betrieben), „Betriebsleiter-Ben“ (operativer Nutzer).' },
            { t:'heading', text:'Aufgabe 1: ICP in Suchkriterien übersetzen' },
            { t:'table', head:['Kriterium','Konkreter, suchbarer Wert','Begründung'], rows:[
              ['Branche','Filial-Einzelhandel, Gastronomie(-ketten), stationäre Pflege','Branchen mit echtem Schichtbetrieb – hier ist manuelle Dienstplanung am schmerzhaftesten'],
              ['Unternehmensgröße','50–250 Mitarbeitende','Genug Schichtkomplexität für klaren Bedarf, aber (noch) keine eigene IT-Abteilung für Eigenentwicklung'],
              ['Region','Deutschland (DACH)','Deutsches Arbeitszeitgesetz, deutschsprachiger Support, lokale Referenzkunden'],
              ['Jobtitel (Buying Committee)','Personalleitung/HR-Leitung, Geschäftsführung, Betriebs-/Filialleitung','Kombination aus Entscheider (Budget) und Nutzer (operativer Schmerz)'],
            ] },
            { t:'lead', text:'Trigger-Signale:' },
            { t:'table', head:['Trigger-Signal','Warum es auf akuten Bedarf hindeutet'], rows:[
              ['Stellenausschreibung im HR-/Personalbereich bzw. neu ausgeschriebene Stellen','Wachsender Personalbereich = steigender Planungsaufwand, Budget ist vorhanden'],
              ['Ankündigung neuer Filialen/Standorte','Mehr Standorte = überproportional komplexere Dienstplanung'],
              ['Wechsel in der Personal- oder Geschäftsleitung','Neue Entscheider hinterfragen bestehende Prozesse und sind offener für einen Tool-Wechsel'],
            ] },
            { t:'heading', text:'Aufgabe 2: Prospects recherchieren & im CRM anlegen' },
            { t:'note', text:'Rechercheergebnis mit fiktiven Beispiel-Prospects – alle Unternehmen sind frei erfunden. Die ICP-Fit-Einstufung erfolgt im Task Sheet erst in Aufgabe 3.2 über ein Custom Property, hier zur Übersicht bereits eingetragen.' },
            { t:'table', head:['Unternehmen','Branche','MA','ICP-Fit','Ansprechpartner','Qualifizierungs-Notiz'], rows:[
              ['BrotZeit Filialbäckerei GmbH','Filialbäckerei','ca. 180','Ja','M. Steiner (Geschäftsführung)','24 Filialen, klassischer Schichtbetrieb; Größe mittig im Zielkorridor – manuelle Planung über 24 Standorte = hoher Schmerz.'],
              ['Lindenhof Pflegegruppe GmbH','Stationäre Pflege','ca. 220','Ja','A. Brandt (Personalleitung)','4 Häuser im 24/7-Betrieb mit strengen Besetzungsvorgaben – Gesetzeskonformität ist der Kernnutzen von Kravio.'],
              ['GrillWerk Systemgastronomie GmbH','Systemgastronomie','ca. 140','Ja','S. Yildiz (Betriebsleitung)','9 Standorte, hohe Aushilfs-/Teilzeitquote mit ständig wechselnden Schichten – exakt der Kravio-Use-Case.'],
              ['NordKauf Handelsgruppe AG','Filial-Einzelhandel','ca. 600','Teilweise','K. Lorenz (HR-Leitung)','Branche passt, aber über der Zielgröße – ab hier oft eigene IT/Enterprise-Lösung. Nur verfolgen, wenn kein System im Einsatz ist.'],
              ['VitaMobil Ambulante Pflege GmbH','Ambulante Pflege','ca. 35','Teilweise','T. Funke (Inhaber/GF)','Passende Branche, aber unter Zielgröße – beobachten, ob Wachstum erkennbar ist.'],
              ['Röstbar Kaffeekontor GmbH','Café-Betrieb','ca. 28','Nein','–','Zu klein, 3 Standorte mit überschaubaren Schichten – bewusst aussortieren.'],
            ] },
            { t:'note', text:'Praktische HubSpot-Durchführung – keine Musterlösung erforderlich; Nachweis über den Abgabe-Check im Task Sheet.' },
            { t:'heading', text:'Aufgabe 3: Priorisieren & nächste Schritte anlegen' },
            { t:'lead', text:'Aus den sechs Prospects werden die drei mit ICP-Fit „Ja“ ausgewählt und nach Abschlusswahrscheinlichkeit priorisiert – die Kombination aus ICP-Fit, Dringlichkeit (Trigger) und Erreichbarkeit des Entscheiders gibt den Ausschlag.' },
            { t:'checklist', items:[
              { title:'Priorität 1 – Lindenhof Pflegegruppe GmbH', text:'Höchste Dringlichkeit: In der Pflege ist die gesetzeskonforme Schichtbesetzung nicht nur lästig, sondern haftungs- und prüfungsrelevant – der Schmerz ist akut und der Nutzen von Kravio unmittelbar messbar. Mit ca. 220 Mitarbeitenden über 4 Häuser liegt das Unternehmen im oberen, budgetstarken Bereich des Zielkorridors. Laut LinkedIn gab es kürzlich einen Wechsel in der Personalleitung – ein idealer Zeitpunkt, da neue Entscheider bestehende Prozesse aktiv hinterfragen.' },
              { title:'Priorität 2 – BrotZeit Filialbäckerei GmbH', text:'Sehr klarer ICP-Fit: 24 Filialen bedeuten hohe Planungskomplexität, die Größe (ca. 180 MA) sitzt mittig im Zielkorridor. Der aktuelle Trigger – drei angekündigte Neueröffnungen – verschärft den Planungsaufwand genau jetzt und liefert einen konkreten Gesprächsaufhänger. Etwas nachrangig gegenüber Lindenhof, weil der regulatorische Druck im Einzelhandel geringer ist als in der Pflege.' },
              { title:'Priorität 3 – GrillWerk Systemgastronomie GmbH', text:'Guter Fit über Branche und Schichtmodell (hohe Aushilfsquote, ständige Planänderungen). Die offene HR-Manager-Stelle signalisiert, dass Personalprozesse gerade aufgebaut werden – ein Tool-Einstieg ist zu diesem Zeitpunkt wahrscheinlicher. Nachrangig, weil mit ca. 140 MA am unteren Rand des Korridors und die Entscheiderstruktur (Franchise) noch unklar ist.' },
            ] },
            { t:'note', text:'Nicht im Erstkontakt-Fokus: NordKauf (Branche passt, aber über der Zielgröße – Eigenbau-Risiko) und VitaMobil (zu klein) bleiben als „Teilweise“ beobachtet, aber ohne Priorität; die Röstbar wird aussortiert. Custom Property „ICP-Fit“ (Dropdown Ja/Teilweise/Nein) wird bei allen Unternehmen gesetzt, für jeden Top-3-Prospect eine Follow-up-Aufgabe „Erstkontakt vorbereiten“ angelegt. Praktische HubSpot-Durchführung – keine Musterlösung erforderlich; Nachweis über den Abgabe-Check im Task Sheet.' },
            { t:'heading', text:'Bonusaufgabe 4: Trigger-Events recherchieren' },
            { t:'lead', text:'Für die drei Top-Prospects wird je ein konkretes Trigger-Event recherchiert und daraus ein Personalisierungsaufhänger für die spätere Cold E-Mail abgeleitet. Genau dieser Aufhänger unterscheidet später eine relevante Erstansprache von einer Massen-E-Mail.' },
            { t:'table', head:['Unternehmen','Konkretes Trigger-Event','Aufhänger für die erste Cold E-Mail'], rows:[
              ['Lindenhof Pflegegruppe','Neue Personalleiterin seit ca. 2 Monaten (LinkedIn-Jobwechsel)','Glückwunsch zur neuen Rolle + Bezug auf typische erste 90-Tage-Prioritäten in der Pflege-Personalplanung'],
              ['BrotZeit Filialbäckerei','Ankündigung von 3 neuen Filialen (Regionalpresse/LinkedIn-Post)','Bezug auf die Expansion: Wie wird die Dienstplanung über bald 27 Filialen sichergestellt?'],
              ['GrillWerk Systemgastronomie','Stellenausschreibung „HR Manager (m/w/d)“','Bezug auf den Aufbau des HR-Bereichs: Dienstplanung als früher Baustein, der später viel Handarbeit spart'],
            ] },
          ] },
        ]
      },
      'hub-2.3.4': {
        hero: { eyebrow:'HubSpot · TaskSheets & Musterlösungen', title:'2.3.4 · Kontaktaufnahme mit Inbound Leads', desc:'Heute kontaktierst du deine Inbound-Leads per E-Mail über HubSpot und lernst, wie du deine Gmail-Adresse mit HubSpot verknüpfst, um E-Mails direkt aus dem CRM zu senden und zu tracken. Falls du schon Leads aus vorherigen Aufgaben hast, nutze diese – falls nicht, erstelle einen Test-Kontakt in HubSpot.', chips:['Task Sheet + Musterlösung','Gmail-Integration','E-Mail-Tracking & Follow-up'] },
        sections: [
          { eyebrow:'Task Sheet 2.3.4 · 1', title:'Kontaktaufnahme mit Inbound Leads', pill:'Task Sheet 1', blocks:[
            { t:'heading', text:'Aufgabe 1: Formular-Leads sichten & vervollständigen' },
            { t:'note', text:'30 Minuten' },
            { t:'lead', text:'Deine Formular-Leads aus der letzten Lektion warten bereits im CRM – bevor du mit ihnen arbeitest, bringst du ihre Datensätze auf Stand.' },
            { t:'checklist', items:[
              { title:'Sichten', text:'Die Kontakte, die dein Formular ausgefüllt haben, sind automatisch in deinem CRM gelandet. Gehe zu CRM > Kontakte und identifiziere diese Formular-Leads. Prüfe je Kontakt, welche Felder befüllt sind – meist liegen nur Name und E-Mail vor.' },
              { title:'Vervollständigen', text:'Öffne jeden dieser Leads und ergänze die relevanten Felder: Jobbezeichnung, ggf. Telefonnummer, und setze die Lifecycle-Phase auf „Lead“. Wo echte Daten fehlen, darfst du plausible fiktive Werte ergänzen oder Felder leer lassen.' },
              { title:'Unternehmen verknüpfen', text:'Lege für jeden Lead ein passendes (fiktives) Unternehmen an bzw. verknüpfe ein bereits vorhandenes unter CRM > Unternehmen, sodass Kontakt und Company verbunden sind. So entsteht die vollständige B2B-Datenstruktur, auf der die nächsten Schritte aufbauen.' },
            ] },

            { t:'heading', text:'Aufgabe 2: Ersten Deal je Lead anlegen & in die Pipeline überführen' },
            { t:'note', text:'30 Minuten' },
            { t:'lead', text:'Jetzt wird jeder Lead offiziell zur Verkaufschance: Mit dem ersten Deal landet er in deiner Pipeline.' },
            { t:'checklist', items:[
              { title:'Deal anlegen', text:'Erstelle für jeden Lead einen ersten Deal unter CRM > Deals > Deal erstellen. Vergib einen aussagekräftigen Deal-Namen (z. B. „[Unternehmen] – Erstkontakt“) und ordne den zugehörigen Kontakt sowie das Unternehmen zu.' },
              { title:'Betrag & Pipeline', text:'Trage einen geschätzten Deal-Betrag ein und wähle deine im Setup angelegte Sales Pipeline. Setze die Deal-Stage auf die erste Stufe („Termin vereinbart“).' },
              { title:'Verknüpfung prüfen', text:'Öffne jeden Deal und stelle sicher, dass Kontakt und Unternehmen korrekt verknüpft sind. Nur so laufen alle künftigen Aktivitäten (E-Mails, Calls, Notizen) automatisch an einem Ort zusammen. Damit ist jeder Lead offiziell in deinem Verkaufszyklus.' },
            ] },

            { t:'heading', text:'Aufgabe 3: Lifecycle-Phase und Deal-Stage verstehen' },
            { t:'note', text:'30 Minuten' },
            { t:'lead', text:'In den Aufgaben 1 und 2 hast du zwei verschiedene Status-Angaben gesetzt: die Lifecycle-Phase am Kontakt und die Deal-Stage am Deal. Beide werden häufig verwechselt – mit diesen Fragen sicherst du das Verständnis.' },
            { t:'checklist', items:[
              { title:'Frage 1', text:'Erkläre den Unterschied zwischen der Lifecycle-Phase eines Kontakts/Unternehmens und der Deal-Stage. Gehe darauf ein, welchen Zustand jede der beiden beschreibt und auf welchem Objekt (Kontakt/Unternehmen bzw. Deal) sie jeweils gepflegt wird.' },
              { title:'Frage 2', text:'Ein Kontakt kann die Lifecycle-Phase „Lead“ haben, während sein zugehöriger Deal in einer frühen Stage wie „Termin vereinbart“ steht. Skizziere, wie sich beide Werte parallel im Laufe eines erfolgreichen Verkaufszyklus verändern – von der ersten Kontaktaufnahme bis zum gewonnenen Abschluss. Nenne für die wichtigsten Schritte jeweils die passende Lifecycle-Phase und die passende Deal-Stage.' },
            ] },
            { t:'note', text:'Tipp: Nutze die HubSpot Knowledge Base (Suchbegriffe „Lifecycle Stage“ und „Deal Stage“) sowie deine eigene Pipeline aus dem Setup als Referenz.' },

            { t:'heading', text:'Aufgabe 4: Erstkontakt aufnehmen & protokollieren' },
            { t:'note', text:'30 Minuten' },
            { t:'lead', text:'Der Deal steht – jetzt zählt die schnelle, persönliche Reaktion. Du formulierst deine erste Kontaktaufnahme mit direktem Bezug auf die Formular-Aktion, nach dem Muster aus der Vorlesung.' },
            { t:'checklist', items:[
              { title:'Erstkontakt formulieren', text:'Wähle einen deiner Formular-Leads und formuliere eine kurze Erstansprache – als E-Mail (3–5 Sätze) oder als Gesprächseinstieg für einen Anruf. Beziehe dich konkret auf die Aktion des Leads („Du hast unser Formular ausgefüllt …“), stelle eine offene Frage zu seinem Anliegen und biete Hilfe statt Pitch. Halte den Text schriftlich fest.' },
              { title:'In HubSpot protokollieren', text:'Dokumentiere den (fiktiven) Kontaktversuch am Kontakt: Hinterlege die E-Mail als Notiz bzw. protokolliere den Anruf über „Anruf protokollieren“ – inklusive kurzem Vermerk zum Ergebnis und zum vereinbarten nächsten Schritt.' },
            ] },

            { t:'heading', text:'Bonusaufgabe 5: Teammitglied anlegen & Zuständigkeiten verteilen' },
            { t:'note', text:'30 Minuten' },
            { t:'lead', text:'In der Praxis arbeitet selten eine Person allein im CRM – Deals und Kunden werden auf mehrere Vertriebler aufgeteilt. Simuliere das, indem du einen zweiten Nutzer anlegst und die Zuständigkeiten verteilst.' },
            { t:'checklist', items:[
              { title:'Fiktives Teammitglied anlegen', text:'Gehe zu Einstellungen (Zahnrad) > Nutzer & Teams und lade über „Nutzer erstellen“ ein fiktives Teammitglied ein. Nutze dafür eine zweite eigene E-Mail-Adresse.' },
              { title:'Zuweisungskriterien festlegen', text:'Überlege dir, nach welchen Kriterien Deals in deinem Unternehmen den Vertriebsmitarbeitenden zugewiesen werden könnten (z. B. nach Region, Branche oder Auslastung), und halte deine Überlegungen schriftlich fest.' },
              { title:'Deals zuweisen', text:'Öffne deine angelegten Deals und verteile sie über das Feld „Für Deal zuständiger Mitarbeiter“ auf die beiden Nutzer (dich selbst und das neue Teammitglied), sodass jeder Nutzer mindestens einen Deal betreut.' },
              { title:'Unternehmen zuweisen', text:'Weise ebenso über das Feld „Für Unternehmen zuständiger Mitarbeiter“ die zugehörigen Unternehmen den beiden Nutzern zu. Achte darauf, dass Deal- und Unternehmens-Owner sinnvoll zusammenpassen – derselbe Vertriebler betreut Kunde und zugehörigen Deal.' },
            ] },
          ] },

          { eyebrow:'Musterlösung 2.3.4 · 1', title:'Kontaktaufnahme mit Inbound Leads – Musterlösung', pill:'Musterlösung 1', blocks:[
            { t:'heading', text:'Aufgabe 1: Formular-Leads sichten & vervollständigen' },
            { t:'note', text:'Praktische HubSpot-Durchführung – keine Musterlösung erforderlich; Nachweis über den Abgabe-Check im Task Sheet.' },
            { t:'heading', text:'Aufgabe 2: Ersten Deal je Lead anlegen & in die Pipeline überführen' },
            { t:'note', text:'Praktische HubSpot-Durchführung – keine Musterlösung erforderlich; Nachweis über den Abgabe-Check im Task Sheet.' },
            { t:'heading', text:'Aufgabe 3: Lifecycle-Phase und Deal-Stage verstehen' },
            { t:'checklist', items:[
              { title:'Frage 1 – Unterschied Lifecycle-Phase vs. Deal-Stage', text:'Die Lifecycle-Phase beschreibt die Beziehung einer Person bzw. eines Unternehmens zu deinem Unternehmen – über alle Geschäfte hinweg: vom ersten Kontakt (Lead) über qualifizierte Phasen (MQL, SQL, Opportunity) bis zum Kunden. Sie wird am Kontakt- bzw. Unternehmensdatensatz gepflegt und bewegt sich in der Regel nur vorwärts. Die Deal-Stage beschreibt dagegen den Fortschritt einer einzelnen, konkreten Verkaufschance innerhalb deiner Pipeline – von „Termin vereinbart“ bis „Abgeschlossen und gewonnen/verloren“. Sie wird am Deal gepflegt. Ein Kontakt kann mehrere Deals mit unterschiedlichen Stages haben, hat aber immer nur eine Lifecycle-Phase. Kurz: Lifecycle-Phase = Beziehung (Objekt: Kontakt/Unternehmen), Deal-Stage = Fortschritt eines Geschäfts (Objekt: Deal).' },
              { title:'Frage 2 – Paralleler Verlauf im Verkaufszyklus', text:'Beispielhafter Parallelverlauf entlang der Kurs-Pipeline – die Lifecycle-Phase wechselt seltener als die Deal-Stage: Lead füllt das Formular aus → Lifecycle „Lead“, noch kein Deal. Erstkontakt erfolgreich, Termin steht, Deal wird angelegt → Lifecycle „Opportunity“, Deal-Stage „Termin vereinbart“. Qualifizierungsgespräch bestätigt Bedarf & Budget → Lifecycle „Opportunity“, Deal-Stage „Für Kauf qualifiziert“. Produktpräsentation wird terminiert und gehalten → Lifecycle „Opportunity“, Deal-Stage „Präsentation vereinbart“. Entscheidungsträger gibt grünes Licht → Lifecycle „Opportunity“, Deal-Stage „Entscheidungsträger hat zugestimmt“. Angebot/Vertrag geht raus → Lifecycle „Opportunity“, Deal-Stage „Vertrag gesendet“. Vertrag unterschrieben – Abschluss → Lifecycle „Kunde“, Deal-Stage „Abgeschlossen und gewonnen“.' },
            ] },
            { t:'note', text:'Hinweis: Je nach Setup kann die Lifecycle-Phase zwischen „Lead“ und „Opportunity“ zusätzlich MQL/SQL durchlaufen; entscheidend ist die Logik: Die Lifecycle-Phase springt bei Meilensteinen der Beziehung, die Deal-Stage bei jedem Fortschritt der Verkaufschance.' },
            { t:'heading', text:'Aufgabe 4: Erstkontakt aufnehmen & protokollieren' },
            { t:'checklist', items:[
              { title:'Erstkontakt formulieren (Beispiel-E-Mail)', text:'„Hallo Frau Müller, Sie haben gerade unser Formular ausgefüllt – vielen Dank für Ihr Interesse! Damit ich Ihnen die wirklich passenden Informationen zusammenstellen kann: Was genau möchten Sie aktuell lösen oder verbessern? Gern teile ich vorab ein paar Erfahrungen, wie andere Unternehmen das Thema angehen. Wenn es hilft, finden wir dafür diese Woche 15 Minuten.“ Warum diese E-Mail funktioniert: (1) Bezug zur konkreten Aktion des Leads statt Standardtext, (2) eine offene Frage, die den Bedarf ermitteln soll, (3) Hilfe und Mehrwert statt Produkt-Pitch, (4) ein leichter, unverbindlicher nächster Schritt. Als Anruf-Einstieg funktioniert dieselbe Logik.' },
              { title:'In HubSpot protokollieren', text:'Praktische HubSpot-Durchführung – keine Musterlösung erforderlich; Nachweis über den Abgabe-Check im Task Sheet.' },
            ] },
            { t:'heading', text:'Bonusaufgabe 5: Teammitglied anlegen & Zuständigkeiten verteilen' },
            { t:'checklist', items:[
              { title:'Zuweisungskriterien (Beispiele)', text:'(1) Region: Jeder Vertriebler betreut ein festes Gebiet – kurze Wege, lokale Marktkenntnis, klare Zuordnung neuer Leads über die Postleitzahl. (2) Branche: Zuweisung nach Branchenschwerpunkt (z. B. Handel vs. Pflege) – der Vertriebler kennt die typischen Schmerzpunkte und spricht die Sprache der Zielgruppe. (3) Auslastung: Neue Deals gehen an den Vertriebler mit der geringsten Anzahl offener Deals – gleichmäßige Verteilung und keine liegen gebliebenen Leads. In der Praxis wird oft kombiniert: primär nach Branche, bei Gleichstand nach Auslastung.' },
              { title:'Deals & Unternehmen zuweisen', text:'Praktische HubSpot-Durchführung – keine Musterlösung erforderlich; Nachweis über den Abgabe-Check im Task Sheet.' },
            ] },
          ] },

          { eyebrow:'Task Sheet 2.3.4 · 2', title:'Kontaktaufnahme mit Inbound Leads', pill:'Task Sheet 2', blocks:[
            { t:'heading', text:'Aufgabe 1: Kontaktstrategie für deine Leads festlegen' },
            { t:'note', text:'60 Minuten' },
            { t:'checklist', items:[
              { title:'Zwei Inbound-Leads auswählen', text:'Wähle zwei Inbound-Leads aus, die du heute kontaktieren wirst. Falls du noch keine Leads hast, erstelle zwei Test-Kontakte in HubSpot mit Name, E-Mail und einer passenden Aktion (z. B. hat ein Whitepaper heruntergeladen oder hat eine Demo-Anfrage gestellt).' },
              { title:'Informationen zu den Leads sammeln', text:'Öffne die Kontakte in HubSpot und prüfe, welche Aktion sie durchgeführt haben. Notiere zu jedem Lead: Woher stammt der Lead? Welche Interessen oder Probleme könnte die Person haben? Welcher Mehrwert ist für sie relevant?' },
              { title:'Ansprache festlegen', text:'Entscheide, mit welcher Nachricht du den Lead kontaktierst. Schreibe für beide Leads je eine kurze Notiz, worauf du dich in deiner Ansprache beziehen wirst. Beispiel: „Du hast letzte Woche unser Whitepaper zu [Thema] heruntergeladen – ich wollte nachfragen, ob du es hilfreich fandest oder noch offene Fragen hast.“ oder „Ich habe gesehen, dass du dich für unser Webinar angemeldet hast – falls du weitere Infos brauchst, melde dich gern.“' },
              { title:'Kontakt-Kanal wählen', text:'Diese Aufgabe fokussiert sich auf E-Mail über HubSpot, da es am effizientesten ist.' },
            ] },

            { t:'heading', text:'Aufgabe 2: E-Mail-Kontaktaufnahme mit Inbound-Leads' },
            { t:'note', text:'60 Minuten' },
            { t:'lead', text:'Schritt 1: Gmail mit HubSpot verbinden & Test-E-Mail senden – bevor du mit der Kontaktaufnahme startest, verbinde dein Gmail-Konto mit HubSpot. Dadurch kannst du E-Mails direkt im CRM senden und verfolgen, wann Leads sie öffnen.' },
            { t:'checklist', items:[
              { title:'HubSpot-Einstellungen öffnen', text:'Klicke in HubSpot oben rechts auf das Zahnrad-Symbol (Einstellungen).' },
              { title:'Gmail-Konto verbinden', text:'Gehe zu Allgemein > E-Mail und klicke auf Persönliche E-Mail-Adresse verknüpfen. Wähle Gmail aus und melde dich mit deinen Google-Zugangsdaten an.' },
              { title:'Berechtigungen erteilen', text:'Bestätige die angeforderten Berechtigungen und schließe die Verknüpfung ab.' },
              { title:'Test-E-Mail senden', text:'Wähle dich selbst oder einen Test-Kontakt in HubSpot aus, klicke auf E-Mail senden, schreibe eine kurze Test-Nachricht und versende sie.' },
              { title:'Tracking prüfen', text:'Öffne deine Test-Mail in Gmail und sieh in HubSpot nach, ob die E-Mail als „geöffnet“ markiert wurde. Falls ja, funktioniert das E-Mail-Tracking korrekt.' },
            ] },
            { t:'lead', text:'Schritt 2: Inbound-Leads per HubSpot-E-Mail kontaktieren – jetzt nutzt du die Gmail-Verknüpfung, um deine Inbound-Leads direkt über HubSpot zu kontaktieren.' },
            { t:'checklist', items:[
              { title:'Lead auswählen', text:'Gehe in HubSpot > Kontakte, suche deinen Lead und öffne den Datensatz.' },
              { title:'E-Mail schreiben', text:'Klicke im Kontakt auf „E-Mail“ und verfasse eine kurze, personalisierte Nachricht. Betreff: „Dein Whitepaper-Download – noch Fragen?“ Einleitung mit Bezug zur Aktion des Leads, Mehrwert anbieten, klaren Call-to-Action setzen.' },
              { title:'E-Mail senden & protokollieren', text:'Stelle sicher, dass E-Mail-Tracking aktiviert ist und sende die Nachricht. Wiederhole die Schritte für den zweiten Lead.' },
            ] },

            { t:'heading', text:'Aufgabe 3: Follow-up in HubSpot planen' },
            { t:'note', text:'60 Minuten' },
            { t:'checklist', items:[
              { title:'Antwort prüfen', text:'Überprüfe, ob eine Antwort eingegangen ist. Falls ja, überlege den nächsten Schritt (z. B. Termin vereinbaren, weitere Infos senden). Falls keine Antwort kam, erstelle eine Follow-up-Aufgabe.' },
              { title:'Follow-up-Aufgabe in HubSpot erstellen', text:'Gehe im Kontakt auf „Aufgabe erstellen“ und setze die Fälligkeit auf 3–5 Tage in der Zukunft, z. B. „Follow-up mit [Name] per E-Mail – nachfragen, ob noch Fragen zum Whitepaper bestehen.“' },
              { title:'Follow-up-E-Mail vorbereiten', text:'Schreibe eine kurze Nachfass-Mail, die du in ein paar Tagen senden wirst: Bezug auf die erste E-Mail, zusätzlicher Mehrwert (z. B. Blog-Artikel oder Webinar-Link), klarer Call-to-Action.' },
            ] },

            { t:'heading', text:'Bonusaufgabe: HubSpot-Sequenz für automatisiertes Follow-up einrichten' },
            { t:'note', text:'120 Minuten' },
            { t:'lead', text:'Mit einer Follow-up-Sequenz kannst du automatisch E-Mails an Inbound-Leads senden, falls sie nicht antworten. Diese Funktion ist erst ab Sales Hub Professional verfügbar (14-tägige Testversion nutzbar). Alternativ genügt die manuelle Follow-up-Methode.' },
            { t:'checklist', items:[
              { title:'Sequenz erstellen', text:'Gehe in HubSpot zu Sales > Sequenzen und klicke auf „Sequenz erstellen“. Wähle „Neue Sequenz“, gib ihr einen Namen (z. B. „Follow-up für Inbound-Leads“) und starte mit einer leeren Sequenz.' },
              { title:'Erste Follow-up-E-Mail hinzufügen', text:'Klicke auf + und wähle „Automatisierte E-Mail“. Verwende eine bestehende Vorlage oder erstelle eine neue E-Mail mit Bezug auf den Lead (z. B. „Hast du noch Fragen zum Whitepaper?“).' },
              { title:'Verzögerung & zweite E-Mail einrichten', text:'Füge eine Verzögerung von 3–5 Tagen hinzu. Erstelle eine zweite Follow-up-E-Mail mit zusätzlichem Mehrwert (z. B. „Hier ein weiteres Fallbeispiel…“). Optional: eine Aufgabe hinzufügen (z. B. „Nachfassen per Anruf“).' },
              { title:'Sequenz testen & aktivieren', text:'Speichere die Sequenz und teste sie mit einem eigenen Kontakt. Schreibe einen echten Inbound-Lead in die Sequenz ein und überprüfe, ob die Mails wie geplant gesendet werden.' },
            ] },
            { t:'note', text:'Alternative für HubSpot Free (manuelles Follow-up mit Aufgaben): Erstelle nach jeder gesendeten E-Mail in HubSpot eine Aufgabe für das nächste Follow-up (z. B. in 3 Tagen), notiere was in der nächsten E-Mail stehen soll, und führe das Follow-up manuell durch.' },

            { t:'heading', text:'Zusätzliche Lesetipps' },
            { t:'checklist', items:[
              { title:'HubSpot Prospecting Tool | Erklärung & Beispiele (Deutsch 2025)', text:'Zeigt, wie du mit dem HubSpot-Prospecting-Tool Inbound-Leads effizient ansprichst, Follow-ups planst und deine Vertriebsaktivitäten über das Lead-Objekt verwaltest. youtube.com/watch?v=DYQCepMDB-Y' },
              { title:'HubSpot Sequenzen erstellen – Unterschiede zu den HubSpot Workflows', text:'Zeigt, wie du eine automatisierte Follow-up-Sequenz in HubSpot erstellst und wie sich Sequenzen im Sales Hub von Workflows im Marketing Hub unterscheiden. youtube.com/watch?v=EksX46I5Z28' },
              { title:'HubSpot Tutorial – Marketing Hub: Lead Nurturing (Formulareinsendung)', text:'Erklärt Schritt für Schritt, wie du einen Lead-Nurturing-Workflow aufbaust, der nach einer Formulareinsendung automatisch startet. youtube.com/watch?v=kDhil7zrH3k' },
            ] },
          ] },

          { eyebrow:'Musterlösung 2.3.4 · 2', title:'Kontaktaufnahme mit Inbound Leads – Schritt-für-Schritt', pill:'Musterlösung 2', blocks:[
            { t:'note', text:'Bebilderte Schritt-für-Schritt-Anleitung zum Task Sheet – die Screenshots aus der Vorlage folgen, sobald verfügbar; die Textschritte sind vollständig.' },
            { t:'heading', text:'Aufgabe 1: Kontaktstrategie für deine Leads festlegen' },
            { t:'checklist', items:[
              { title:'Zwei Leads auswählen (Kontakte öffnen → auswählen)', text:'Wähle zwei Inbound-Leads aus, die du heute kontaktieren wirst. Falls du noch keine Leads hast, erstelle zwei Test-Kontakte in HubSpot mit Name, E-Mail und einer passenden Aktion.' },
              { title:'Informationen sammeln (bisherige Aktivitäten/Notizen checken)', text:'Öffne die Kontakte in HubSpot und prüfe, welche Aktion sie durchgeführt haben. Notiere Herkunft, Interessen/Probleme und relevanten Mehrwert je Lead.' },
              { title:'Ansprache festlegen', text:'Schreibe für beide Leads je eine kurze Notiz, worauf du dich in deiner Ansprache beziehen wirst.' },
            ] },
            { t:'heading', text:'Aufgabe 2: E-Mail-Kontaktaufnahme mit Inbound-Leads' },
            { t:'checklist', items:[
              { title:'Gmail mit HubSpot verbinden (Zahnrad → Einstellungen)', text:'Allgemein > E-Mail > Persönliche E-Mail-Adresse verknüpfen, Gmail auswählen, mit Google-Zugangsdaten anmelden, Berechtigungen bestätigen.' },
              { title:'Test-E-Mail senden & Tracking prüfen (Zahnrad → Objekte → Aktivitäten)', text:'Test-E-Mail an dich selbst oder einen Test-Kontakt senden. In den Aktivitäts-Feldern die Tracking-Felder aktivieren und prüfen, ob die E-Mail als „geöffnet“ markiert wird.' },
              { title:'Inbound-Lead kontaktieren (Kontakt öffnen → E-Mail schreiben)', text:'Betreff „Dein Whitepaper-Download – noch Fragen?“, Einleitung mit Bezug zur Aktion des Leads, Mehrwert anbieten, klaren Call-to-Action setzen; danach für den zweiten Lead wiederholen.' },
            ] },
            { t:'heading', text:'Aufgabe 3: Follow-up in HubSpot planen' },
            { t:'checklist', items:[
              { title:'Aufgabe erstellen (Fälligkeit + Name wählen)', text:'Fälligkeit auf 3–5 Tage in der Zukunft setzen, z. B. „Follow-up mit [Name] per E-Mail – nachfragen, ob noch Fragen zum Whitepaper bestehen.“' },
              { title:'Follow-up-E-Mail vorbereiten', text:'Bezug auf die erste E-Mail, zusätzlicher Mehrwert, klarer Call-to-Action.' },
            ] },
            { t:'heading', text:'Bonusaufgabe: HubSpot-Sequenz für automatisiertes Follow-up einrichten' },
            { t:'checklist', items:[
              { title:'Sequenz erstellen', text:'Sales > Sequenzen > Sequenz erstellen, neue leere Sequenz mit Namen (z. B. „Follow-up für Inbound-Leads“).' },
              { title:'Erste Follow-up-E-Mail hinzufügen', text:'Automatisierte E-Mail mit Bezug auf den Lead auswählen oder erstellen.' },
              { title:'Verzögerung & zweite E-Mail einrichten', text:'3–5 Tage Verzögerung, zweite Follow-up-E-Mail mit zusätzlichem Mehrwert, optional eine Aufgabe (z. B. „Nachfassen per Anruf“).' },
              { title:'Sequenz senden & Kontakte aufnehmen', text:'Sequenz speichern, mit eigenem Kontakt testen, dann einen echten Inbound-Lead einschreiben und den Versand prüfen.' },
            ] },
            { t:'note', text:'Alternative für HubSpot Free: Ohne Sales Hub Starter Follow-ups manuell über Aufgaben steuern – nach jeder E-Mail eine Aufgabe für das nächste Follow-up anlegen.' },
          ] },
        ]
      },
      'hub-2.3.6': {
        hero: { eyebrow:'HubSpot · TaskSheets & Musterlösungen', title:'2.3.6 · Cold E-Mail & Erstkontakt', desc:'Du schreibst heute deine erste Cold E-Mail direkt in HubSpot: als wiederverwendbares Sales-Template mit echten Personalisierungstoken, getestet aus Empfängersicht und mit sauberem Follow-up. Deine Empfänger sind die Prospects aus Woche 1.', chips:['Task Sheet + Musterlösung','Sales-Templates & Snippets','Cold-E-Mail-Playbook'] },
        sections: [
          { eyebrow:'Task Sheet 2.3.6', title:'Cold E-Mail & Erstkontakt aus HubSpot', pill:'Task Sheet 2.3.6', blocks:[
            { t:'heading', text:'Aufgabe 1: Cold E-Mail als HubSpot-Template erstellen & versenden' },
            { t:'note', text:'60 Minuten' },
            { t:'lead', text:'Ziel: Nicht im Texteditor, sondern gleich als Template. Wähle einen vorhandenen Kontakt mit deiner E-Mail aus deinem CRM, der zu deiner Zielgruppe passt.' },
            { t:'checklist', items:[
              { title:'Template anlegen', text:'Navigiere zu CRM > Nachrichtenvorlagen > Neu erstellen. Wähle „Von Grund auf neu“ und vergib einen Namen nach dem Schema Cold_Outreach_[ICP-Branche]_V1 (z. B. Cold_Outreach_SaaS_V1).' },
              { title:'E-Mail mit Personalisierungstoken schreiben', text:'Nutze mindestens 3 HubSpot-Token, z. B. {{contact.firstname}}, {{company.name}}, {{contact.jobtitle}}. Maximal 120 Wörter Fließtext. Struktur: Hook → Relevanz → Wert → CTA. Prüfe vor dem Speichern: Personalisierter Hook? Ein konkreter Nutzen? Genau ein CTA? Kein Pitch-Overload?' },
              { title:'Vorschau prüfen & senden', text:'Öffne den Kontakt im CRM und klicke im Aktivitätsfeed auf „E-Mail senden“. Wähle dein Template. Prüfe, ob alle Token korrekt befüllt werden. Sende an deine eigene Test-Adresse ab.' },
              { title:'Follow-up-Task anlegen', text:'Erstelle in der Kontakt-Timeline eine Aufgabe (Task): Fälligkeit +5 Tage, Typ „E-Mail“, Priorität „Hoch“. Notiere das Ziel der Follow-up-E-Mail in der Task-Beschreibung.' },
            ] },
            { t:'note', text:'Tipp: In der Template-Vorschau siehst du, welche Token befüllt werden und welche leer bleiben. Bleibt ein Token leer, ersetze ihn manuell durch den konkreten Wert oder formuliere die Stelle neutral um – leere Token wirken unprofessionell.' },

            { t:'heading', text:'Aufgabe 2: E-Mail aus Empfängersicht bewerten & Variante 2 in HubSpot anlegen' },
            { t:'note', text:'45 Minuten' },
            { t:'lead', text:'Ziel: Du hast gerade eine E-Mail an dich selbst gesendet. Jetzt wertest du sie aus dem echten Postfach aus und erstellst eine überarbeitete Version (V2) direkt in HubSpot.' },
            { t:'checklist', items:[
              { title:'E-Mail im Postfach öffnen', text:'Lies die Test-E-Mail, als wärst du der Empfänger. Beantworte schriftlich (als Notiz im Kontaktdatensatz): Ist sofort klar, was ich will? Klingt es nach einem echten Menschen oder nach einer Vorlage? Was würde mich zum Antworten motivieren, was abhalten?' },
              { title:'Template-Performance prüfen', text:'Gehe zu CRM > Nachrichtenvorlagen und öffne Cold_Outreach_[ICP-Branche]_V1. Notiere, ob bereits Werte für Öffnungsrate und Klickrate sichtbar sind.' },
              { title:'V2 anlegen und eine Variable ändern', text:'Erstelle Cold_Outreach_[ICP-Branche]_V2. Ändere genau eine Variable gegenüber V1 (Hook, Betreffzeile, CTA oder Länge). Trage im Beschreibungsfeld ein, was du geändert hast und warum.' },
              { title:'Follow-up mit V2 auslösen', text:'Öffne die Task aus Aufgabe 1 und führe sie aus: Sende V2 deines Templates als Follow-up an denselben Kontakt. Was hat HubSpot in der Timeline protokolliert?' },
            ] },
            { t:'note', text:'Praxis-Tipp: In echten Kampagnen änderst du immer nur eine Variable pro Test, sonst weißt du nicht, was die Verbesserung gebracht hat.' },

            { t:'heading', text:'Aufgabe 3: Snippet-Bibliothek aufbauen & zweiten Lead bearbeiten' },
            { t:'note', text:'45 Minuten' },
            { t:'lead', text:'Ziel: Mit Snippets hinterlegst du häufig genutzte Textbausteine in HubSpot und rufst sie beim Schreiben per Shortcut ab. Baue deine erste Bibliothek auf und teste sie direkt am zweiten Kontakt.' },
            { t:'checklist', items:[
              { title:'Snippets erstellen', text:'Gehe zu CRM > Snippets > Snippet erstellen. Erstelle mindestens 3 Textbausteine, z. B. verschiedene Hook-Formulierungen oder CTA-Varianten passend zu deiner Branche. Vergib klare Shortcut-Namen (z. B. #hook_pain, #cta_demo).' },
              { title:'Snippets in einer neuen E-Mail abrufen', text:'Öffne einen zweiten vorhandenen Kontakt aus deinem CRM, diesmal aus einer anderen Buyer Persona. Klicke auf „E-Mail senden“ und rufe mindestens einen Snippet per Shortcut ab (Hashtag eingeben, Snippet auswählen).' },
              { title:'V2-Template für den zweiten Kontakt anpassen & senden', text:'Wähle Cold_Outreach_[ICP-Branche]_V2 und passe eine Formulierung manuell für die andere Buyer Persona an. Was hast du geändert, und warum passt es besser zu dieser Persona?' },
              { title:'Peer-Review', text:'Tauscht gegenseitig eure Test-E-Mails aus. Feedback in maximal 2 Minuten auf genau zwei Fragen: „Was würde dich als Empfänger wirklich zum Antworten bringen?“ und „Welche Zeile wirkt am generischsten?“' },
            ] },
            { t:'note', text:'Snippets sind in HubSpot auch in Notizen, Tasks und im Ticket-System verfügbar – eine gepflegte Bibliothek spart im Alltag viel Zeit.' },

            { t:'heading', text:'Bonusaufgabe 4: Betreffzeilen-A/B mit Hypothese' },
            { t:'note', text:'20 Minuten' },
            { t:'lead', text:'Ziel: Der Betreff entscheidet über die Öffnung. Du legst eine zweite Betreffzeilen-Variante an und formulierst vorab, warum sie besser abschneiden sollte.' },
            { t:'checklist', items:[
              { title:'Variante A/B festhalten', text:'Öffne Cold_Outreach_[ICP-Branche]_V1 und notiere den bestehenden Betreff als Variante A. Formuliere eine Variante B, die genau einen Aspekt anders macht (z. B. Zahl statt Frage, Nutzen statt Neugier).' },
              { title:'Hypothese eintragen', text:'Trage beide Betreffzeilen plus deine Hypothese („B gewinnt, weil …“) ins Beschreibungsfeld des Templates ein.' },
            ] },

            { t:'heading', text:'Bonusaufgabe 5: Playbook (Leitfaden) für Cold Outreach erstellen' },
            { t:'note', text:'30 Minuten' },
            { t:'checklist', items:[
              { title:'Leitfaden erstellen', text:'Gehe zu CRM > Leitfäden > Leitfaden erstellen. Erstelle einen Leitfaden „Cold Outreach Checkliste“ mit mindestens 5 Fragen oder Checklisten-Punkten (z. B. „Ist der Hook personalisiert?“, „Max. 120 Wörter?“, „CTA klar?“).' },
              { title:'Leitfaden testen', text:'Öffne einen Kontakt und starte den Leitfaden direkt aus dem Datensatz. Was passiert mit den Antworten in der Timeline?' },
            ] },
          ] },

          { eyebrow:'Musterlösung 2.3.6', title:'Cold E-Mail & Erstkontakt aus HubSpot – Musterlösung', pill:'Musterlösung 2.3.6', blocks:[
            { t:'heading', text:'Aufgabe 1: Cold E-Mail als HubSpot-Template erstellen & versenden' },
            { t:'checklist', items:[
              { title:'Template anlegen', text:'Cold_Outreach_Pflege_V1 – Beschreibungsfeld: „Erstkontakt Pflege-ICP, Aufhänger Ausfallmanagement, CTA kurzer Austausch. Stand: V1.“' },
              { title:'E-Mail mit Personalisierungstoken schreiben', text:'Betreff: „Dienstplan: 5 Std./Woche sparen.“ Text: „Hallo Frau {{contact.lastname}}, Ihr Beitrag im PDL-Forum zum Ausfallmanagement hat mich zum Nachdenken gebracht. Viele Einrichtungen wie {{company.name}} verlieren die meiste Zeit nicht bei der Planung selbst, sondern beim kurzfristigen Schichttausch. Dazu habe ich eine 2-Seiten-Checkliste mit den drei häufigsten Zeitfressern und wie Teams sie ohne neue Software entschärfen. Lohnt aus Ihrer Sicht als {{contact.jobtitle}} ein kurzer Austausch dazu, Mittwoch oder Donnerstag? Viele Grüße, Jonas Weber, Kravio GmbH“ – 78 Wörter, drei Token, Struktur Hook → Relevanz → Wert → CTA.' },
              { title:'Vorschau prüfen & senden', text:'Alle Token korrekt befüllt, Test-E-Mail an die eigene Adresse gesendet.' },
              { title:'Follow-up-Task anlegen', text:'Typ E-Mail, Fälligkeit +5 Tage, Priorität Hoch. Beschreibung: „Follow-up zur Checkliste. Ziel: Antwort auslösen. Neuer Mehrwert: Praxisbeispiel Gastro-Kette (Planungszeit 5,5 Std. auf 40 Min.). Nicht nur nachfragen.“' },
            ] },
            { t:'heading', text:'Aufgabe 2: E-Mail aus Empfängersicht bewerten & Variante 2 in HubSpot anlegen' },
            { t:'checklist', items:[
              { title:'E-Mail im Postfach öffnen', text:'Klarheit: Ja, nach zwei Sätzen ist klar, dass es um Zeitverlust beim Schichttausch geht und ein kurzer Austausch gewünscht ist. Menschlich? Überwiegend ja; die Formulierung „aus Ihrer Sicht als Pflegedienstleitung“ klingt leicht nach Serienbrief, weil der Jobtitel als Token eingefügt wird. Motivation: Zum Antworten motiviert die Checkliste ohne Gegenleistung; abhalten würde ein voller Kalender, deshalb muss das Follow-up die Hürde weiter senken.' },
              { title:'V2 anlegen und eine Variable ändern', text:'Cold_Outreach_Pflege_V2, geänderte Variable: nur der Betreff, neu: „Frage zum Ausfallmanagement bei {{company.name}}“. Eintrag im Beschreibungsfeld: „V2, Änderung: Betreff von Nutzen-Formel auf persönliche Frage. Hypothese: Der Firmenname im Betreff erhöht die Öffnungsrate, weil die Mail wie eine individuelle Anfrage wirkt. Alles andere identisch zu V1.“' },
              { title:'Follow-up mit V2 auslösen', text:'Task aus Aufgabe 1 geöffnet und ausgeführt: V2 als Follow-up an denselben Kontakt gesendet, Task als erledigt markiert. Die Timeline zeigt jetzt chronologisch: gesendete E-Mail V1, angelegte und erledigte Task, gesendete E-Mail V2 sowie die Öffnungs-Ereignisse der Test-Adresse – nichts davon wurde manuell nachgetragen.' },
            ] },
            { t:'heading', text:'Aufgabe 3: Snippet-Bibliothek aufbauen & zweiten Lead bearbeiten' },
            { t:'checklist', items:[
              { title:'Snippets erstellen', text:'#hook_pain: „Viele Betriebe verlieren die meiste Zeit nicht bei der Planung, sondern beim kurzfristigen Schichttausch.“ #hook_stellen: „Ihre aktuelle Stellenanzeige für die Schichtleitung hat mich auf Sie aufmerksam gemacht.“ #cta_termin: „Lohnt ein kurzer Austausch dazu, Mittwoch oder Donnerstag?“' },
              { title:'Snippets in einer neuen E-Mail abrufen', text:'Zweiter Kontakt: Ben Krüger (Persona Betriebsleitung Gastronomie). Im E-Mail-Fenster wurde #hook_stellen per Hashtag abgerufen. Effekt: Der Einstieg steht in Sekunden, die Schreibzeit halbiert sich, und der Kopf bleibt frei für die individuelle Anpassung.' },
              { title:'V2-Template für den zweiten Kontakt anpassen & senden', text:'Geändert wurde die Problem-Zeile: aus „Ausfallmanagement in der Pflege“ wurde „Schichtplanung über mehrere Standorte, gerade wenn Aushilfen kurzfristig abspringen“. Begründung: Ben Krügers Alltag dreht sich um Standorte und Aushilfen, nicht um Pflegedienste; die Persona bestimmt die Sprache, der Trigger (Stellenanzeige) liefert den Aufhänger.' },
            ] },
            { t:'heading', text:'Bonusaufgabe 4: Betreffzeilen-A/B mit Hypothese' },
            { t:'checklist', items:[
              { title:'Variante A/B & Hypothese', text:'Variante A: „Dienstplan: 5 Std./Woche sparen“. Variante B: „Frage zum Ausfallmanagement bei {{company.name}}“. Hypothese im Beschreibungsfeld: „B gewinnt, weil eine persönliche Frage mit Firmenname weniger nach Werbung aussieht als eine Nutzen-Formel.“' },
              { title:'Messkriterium', text:'Nach 20 Sendungen je Variante gewinnt der Betreff mit der höheren Öffnungsrate; ein Abstand unter fünf Prozentpunkten gilt als Gleichstand und die nächste Variable wird getestet.' },
            ] },
            { t:'heading', text:'Bonusaufgabe 5: Playbook (Leitfaden) für Cold Outreach erstellen' },
            { t:'checklist', items:[
              { title:'Leitfaden „Cold Outreach Checkliste“', text:'1. Hook personalisiert und belegbar? 2. Maximal 120 Wörter? 3. Genau ein CTA? 4. Alle Token in der Vorschau gefüllt? 5. Papierkorb-Test bestanden (würde ich das selbst zu Ende lesen)?' },
              { title:'Leitfaden testen', text:'Beim Start aus dem Kontaktdatensatz werden die Antworten als Playbook-Eintrag in der Timeline gespeichert und sind damit für das ganze Team nachvollziehbar.' },
            ] },
          ] },
        ]
      },
      'hub-2.3.7': {
        hero: { eyebrow:'HubSpot · TaskSheets & Musterlösungen', title:'2.3.7 · Cold Calling: Vorbereitung, Durchführung & Dokumentation', desc:'Ein Cold Call entscheidet sich in den ersten 20 Sekunden und in der Vorbereitung davor. Viele Calls laufen über das Diensthandy oder andere Systeme – professionell wird es dadurch, dass trotzdem jeder Call sauber im CRM landet. Heute richtest du alles dafür ein, führst deinen ersten simulierten Cold Call und protokollierst ihn vollständig.', chips:['Task Sheet + Musterlösung','Call-Prep-Playbook','Cold-Calling-Simulation'] },
        sections: [
          { eyebrow:'Task Sheet 2.3.7', title:'Cold Calling: Vorbereitung, Durchführung & Dokumentation', pill:'Task Sheet 2.3.7', blocks:[
            { t:'heading', text:'Aufgabe 1: Call-Setup & Call-Prep-Playbook (Leitfaden) aufsetzen' },
            { t:'note', text:'45 Minuten' },
            { t:'lead', text:'Ziel: Du machst dein CRM callfertig und baust dir den Leitfaden, mit dem du gleich telefonierst.' },
            { t:'checklist', items:[
              { title:'„Anruf protokollieren“ & Ergebnis-Labels kennenlernen', text:'Öffne einen Kontakt im CRM und klicke im Aktivitätsfeed auf „Anruf protokollieren“. Sieh dir die Felder an: Richtung, Datum und Uhrzeit, Anrufergebnis, Notizfeld. Noch nichts weiter protokollieren, du weißt jetzt, wohin nach Aufgabe 2 jeder Call gehört.' },
              { title:'Call-Prep-Playbook anlegen', text:'Erstelle unter CRM > Leitfäden einen Leitfaden „Call-Prep Cold Calling“ mit drei Abschnitten: (1) Elevator Pitch, maximal 30 Sekunden, gesprochene Sprache. (2) 2 bis 3 offene Einstiegsfragen passend zu deiner Buyer Persona. (3) Einwand-Antworten zu drei typischen Einwänden („Keine Zeit“, „Kein Bedarf“, „Schicken Sie Unterlagen“).' },
              { title:'Pitch laut einüben & Loom testen', text:'Sprich deinen Elevator Pitch laut und stoppe die Zeit. Ziel: unter 30 Sekunden, natürlich, kein Ablesen. Mache anschließend ein kurzes Loom-Test-Recording (30 Sekunden), damit die Aufnahme in Aufgabe 2 reibungslos klappt.' },
            ] },
            { t:'note', text:'Tipp: Füge bei Bedarf weitere Anrufergebnisse hinzu: Einstellungen (Zahnrad) > Calling-Feature > Anruf-Setup > Anrufergebnis nachverfolgen > Optionen bearbeiten. Der Unterschied zwischen einem guten und einem schlechten Cold Call liegt selten am Talent, fast immer an der Vorbereitung.' },

            { t:'heading', text:'Aufgabe 2: Cold Call mit Lead-Peer simulieren' },
            { t:'note', text:'45 Minuten' },
            { t:'lead', text:'Ziel: Jetzt wird es ernst: Du führst einen vollständigen Cold Call durch, mit einem Kommilitonen als Lead. Dein Peer spielt eine Buyer Persona, du führst das Gespräch wie am Telefon.' },
            { t:'checklist', items:[
              { title:'Vorbereitung', text:'Öffne den Kontaktdatensatz deines Ziel-Leads und starte dein Call-Prep-Playbook aus dem Datensatz. Dein Peer macht sich mit der Persona vertraut und bereitet einen leichten Einwand vor (z. B. „Schicken Sie mir erstmal Unterlagen“).' },
              { title:'Cold Call durchführen, wie am Telefon', text:'Führt den Call als realistische Telefon-Simulation durch: Slack Call ohne Kamera, oder per Telefon bzw. Meet mit Kamera aus. Struktur: Einstieg → Elevator Pitch → Einstiegsfrage → Einwand behandeln → nächsten Schritt vereinbaren. Dauer: maximal 5 Minuten. Zeichne den Call mit Loom auf.' },
              { title:'Rollen tauschen', text:'Danach übernimmst du die Lead-Rolle für den Cold Call deines Peers. Gib einen leichten Einwand, und erst wenn dein Peer gut reagiert, optional einen härteren.' },
              { title:'Kurz-Feedback', text:'Bewertet euch gegenseitig auf drei Dimensionen (je 1 bis 5): Pitch, Fragen, Einwandbehandlung. Haltet das Feedback als Kommentar im Kontaktdatensatz fest.' },
            ] },
            { t:'note', text:'Call-Tipp: Kamera aus zwingt dich, alles über die Stimme zu transportieren, genau wie im echten Cold Call. Und: Lächeln hört man – steh beim Call auf, deine Stimme klingt dann automatisch energiereicher und präsenter.' },

            { t:'heading', text:'Aufgabe 3: Call im CRM protokollieren & Follow-up steuern' },
            { t:'note', text:'30 Minuten' },
            { t:'lead', text:'Ziel: Ein Call ohne Dokumentation ist für dein CRM wertlos. Du protokollierst den simulierten Anruf aus Aufgabe 2 jetzt manuell, exakt so, wie du später echte Calls vom Diensthandy nachträgst.' },
            { t:'checklist', items:[
              { title:'Anruf protokollieren', text:'Öffne den Ziel-Kontakt und klicke auf „Anruf protokollieren“. Trage ein: Richtung „Ausgehend“, Datum und Uhrzeit des Calls sowie das passende Ergebnis aus deinen in Aufgabe 1 konfigurierten Labels (z. B. „Verbunden mit Interesse“).' },
              { title:'Gesprächsnotiz strukturieren', text:'Schreibe direkt in die Anruf-Aktivität eine Notiz mit drei Punkten: Ergebnis in einem Satz / Kernaussagen des Leads / behandelter Einwand plus deine Antwort. Füge den Loom-Link zur Aufnahme aus Aufgabe 2 in die Notiz ein.' },
              { title:'Follow-up-Task erstellen', text:'Lege eine Task an: Typ, Fälligkeit und Beschreibung passend zum vereinbarten nächsten Schritt (z. B. „Unterlagen senden, Nachfassen in 3 Tagen“).' },
              { title:'Selbstreflexion', text:'Hör dir deine Loom-Aufnahme einmal an. Notiere dann unter der Gesprächsnotiz zwei Sätze: Was lief gut? Was würde ich beim nächsten Call anders machen?' },
            ] },

            { t:'heading', text:'Bonusaufgabe 4: Voicemail-Skript vorbereiten' },
            { t:'note', text:'20 Minuten' },
            { t:'checklist', items:[
              { title:'Voicemail-Snippet erstellen', text:'Erstelle unter CRM > Snippets den Baustein #call_vm mit einem 20-Sekunden-Voicemail-Skript: Name, ein Satz Relevanz, Rückrufnummer, konkreter nächster Schritt. Sprich es laut ein und stoppe die Zeit.' },
            ] },

            { t:'heading', text:'Bonusaufgabe 5: Zweiter Call mit hartem Einwand' },
            { t:'note', text:'30 Minuten' },
            { t:'checklist', items:[
              { title:'Peer-Call wiederholen', text:'Wiederhole den Peer-Call aus Aufgabe 2, diesmal startet dein Peer direkt mit einem harten Einwand („Kein Interesse“ oder „Woher haben Sie meine Nummer?“). Protokolliere auch diesen Call vollständig mit Ergebnis-Label und Notiz.' },
            ] },
          ] },

          { eyebrow:'Musterlösung 2.3.7', title:'Cold Calling: Vorbereitung, Durchführung & Dokumentation – Musterlösung', pill:'Musterlösung 2.3.7', blocks:[
            { t:'heading', text:'Aufgabe 1: Call-Setup & Call-Prep-Playbook (Leitfaden) aufsetzen' },
            { t:'checklist', items:[
              { title:'Ergebnis-Labels ergänzt', text:'Mögliche Ergänzungen des Label-Sets: Nicht erreicht · Voicemail hinterlassen · Verbunden mit Interesse · Verbunden ohne Bedarf · Termin vereinbart.' },
              { title:'Elevator Pitch (27 Sekunden)', text:'„Kravio hilft Schichtbetrieben wie Pflegegruppen und Gastro-Ketten, ihre Dienstpläne in Minuten statt Stunden zu bauen. Fällt jemand aus, regelt das Team den Tausch selbst in der App. Das heißt: keine Sonntags-Telefonate mehr und Pläne, die früh und fair stehen.“' },
              { title:'Offene Einstiegsfragen', text:'„Wie lösen Sie kurzfristige Ausfälle heute?“ · „Wie viel Zeit kostet Sie die Wochenplanung aktuell?“ · „Was müsste ein Plan können, damit Ihr Team zufriedener ist?“' },
              { title:'Einwand-Antworten', text:'Keine Zeit: „Verstehe ich, genau deshalb nur eine Frage: Wie viel Zeit kostet Sie die Dienstplanung pro Woche? Wenn es mehr als eine Stunde ist, lohnt ein 15-Minuten-Termin.“ Kein Bedarf: „Okay. Darf ich fragen, wie Sie kurzfristige Ausfälle heute lösen? Wenn das rund läuft, will ich Ihre Zeit nicht weiter beanspruchen.“ Unterlagen: „Mache ich gern. Was hilft Ihnen mehr: der Ablauf oder ein Praxisbeispiel? Und wann darf ich kurz nachfassen?“' },
            ] },
            { t:'heading', text:'Aufgabe 2: Cold Call mit Lead-Peer simulieren' },
            { t:'checklist', items:[
              { title:'Call durchgeführt & Feedback', text:'Struktur eingehalten: Einstieg → Elevator Pitch → Einstiegsfrage → Einwand behandeln → nächsten Schritt vereinbaren, maximal 5 Minuten, mit Loom aufgezeichnet. Rollen getauscht, gegenseitiges Feedback zu Pitch, Fragen und Einwandbehandlung als Kommentar im Kontaktdatensatz festgehalten.' },
            ] },
            { t:'heading', text:'Aufgabe 3: Call im CRM protokollieren & Follow-up steuern' },
            { t:'checklist', items:[
              { title:'Anruf protokolliert', text:'Richtung „Ausgehend“, Datum/Uhrzeit sowie Ergebnis-Label (z. B. „Verbunden mit Interesse“) eingetragen; das Label erscheint danach in der Aktivitäts-Timeline des Kontakts.' },
              { title:'Gesprächsnotiz & Follow-up', text:'Notiz mit Ergebnis in einem Satz, Kernaussagen des Leads und behandeltem Einwand plus Antwort, inklusive Loom-Link. Follow-up-Task mit Typ, Fälligkeit und Beschreibung passend zum vereinbarten nächsten Schritt angelegt (z. B. „Unterlagen senden, Nachfassen in 3 Tagen“).' },
            ] },
            { t:'heading', text:'Bonusaufgabe 4: Voicemail-Skript vorbereiten' },
            { t:'checklist', items:[
              { title:'Snippet #call_vm', text:'„Guten Tag Frau Vogel, Jonas Weber von Kravio. Es geht um die Zeit, die Ihr Team jeden Monat beim kurzfristigen Schichttausch verliert. Ich probiere es morgen Vormittag noch einmal, Sie erreichen mich unter 0221 123456. Bis dahin!“' },
            ] },
            { t:'heading', text:'Bonusaufgabe 5: Zweiter Call mit hartem Einwand' },
            { t:'checklist', items:[
              { title:'„Woher haben Sie meine Nummer?“', text:'„Aus den öffentlich zugänglichen Kontaktdaten Ihrer Einrichtung. Ausschlaggebend für meinen Anruf war außerdem Ihr Beitrag zum Ausfallmanagement – deshalb dachte ich, das Thema könnte für Sie relevant sein. Darf ich Ihnen in 20 Sekunden sagen, warum ich gerade Sie kontaktiert habe? Wenn Sie danach sagen, dass es für Sie nicht interessant ist, beenden wir das Gespräch sofort.“ (Alternativ: „Ist das Thema für Sie aktuell überhaupt noch relevant oder haben Sie das inzwischen gelöst?“) Learning: Auch nach einem harten Einstieg einmal eine offene Frage anbieten, dann erst beenden.' },
            ] },
          ] },
        ]
      },
      'hub-2.3.8': {
        hero: { eyebrow:'HubSpot · TaskSheets & Musterlösungen', title:'2.3.8 · Sequenzen & Reaktionen', desc:'Einzelne E-Mails und Calls hast du gemeistert. Jetzt verbindest du alles zu einem automatisierten, mehrstufigen Outreach-Prozess, rollst ihn auf echte Kontakte aus, wertest die Reaktionen systematisch aus und machst die heißen Leads terminreif.', chips:['Task Sheet + Musterlösung','5-Schritte-Sequenz','Reaktions-Auswertung'] },
        sections: [
          { eyebrow:'Task Sheet 2.3.8', title:'Sequenzen & Reaktionen: Automatisierten Outreach steuern', pill:'Task Sheet 2.3.8', blocks:[
            { t:'heading', text:'Aufgabe 1: Deine 5-Steps-Sequenz aufbauen & ausrollen' },
            { t:'note', text:'60 Minuten' },
            { t:'checklist', items:[
              { title:'Sequenz-Ziel festlegen', text:'Bevor du baust, entscheide: Was soll diese Sequenz erreichen: Antwort, Termin, Ressource oder Reaktivierung? Notiere das Ziel in einem Satz, es kommt ins Beschreibungsfeld.' },
              { title:'Sequence anlegen', text:'Gehe zu Sales > Sequenzen > Neue Sequenz erstellen, Name: Outreach_[ICP-Branche]_5Steps. Trage dein Ziel ins Beschreibungsfeld ein.' },
              { title:'Die fünf Schritte bauen', text:'Schritt 1 (Tag 0): Erstkontakt-E-Mail (bestehendes Template aus der Cold-E-Mail-Lektion). Schritt 2 (Tag 2): Call-Task „Cold Call mit Call-Prep-Playbook durchführen“. Schritt 3 (Tag 4): Follow-up-E-Mail, kurz, neuer Blickwinkel, anderer CTA. Schritt 4 (Tag 6, optional): LinkedIn-Task „Profil ansehen und Bezugspunkt notieren“ oder Vernetzungsanfrage. Schritt 5 (Tag 8): Break-up-E-Mail, respektvoller Abschluss mit konkretem Ausweg.' },
              { title:'Token-Check', text:'Prüfe die Vorschau jeder E-Mail: mindestens zwei Token pro Mail, alle korrekt aufgelöst? Notiere je Schritt die verwendeten Token.' },
              { title:'Auf Leads ausrollen (optional)', text:'Wähle einen Kontakt mit deiner E-Mail aus deinem CRM. Begründe in einem Satz, warum er passt, und schreibe ihn über „Kontakte aufnehmen“ ein. Prüfe die Enrollment-Regeln: Pausiert die Sequenz bei Antwort automatisch? Endet sie bei Opt-out?' },
            ] },
            { t:'note', text:'Der Call-Task mitten in der Sequenz macht den Unterschied zwischen E-Mail-Spam und echtem Multi-Channel-Outreach: HubSpot pausiert automatisch und erinnert dich, wenn du dran bist.' },

            { t:'heading', text:'Aufgabe 2: Outreach-Reaktionen systematisch auswerten' },
            { t:'note', text:'45 Minuten' },
            { t:'lead', text:'Ziel: Du hast E-Mails gesendet, Calls geführt und Sequenzen ausgerollt. Jetzt kommt der Schritt, der über deinen Vertriebserfolg entscheidet: die Reaktionen systematisch auswerten und daraus die richtigen Schlüsse ziehen, statt nach Bauchgefühl weiterzumachen.' },
            { t:'checklist', items:[
              { title:'Aktivitäts-Timeline auswerten', text:'Öffne nacheinander alle Kontakte, die du in den letzten Lektionen kontaktiert hast. Prüfe je Kontakt die Timeline: E-Mail geöffnet, geklickt, beantwortet? Call-Ergebnis? Sequenz-Status?' },
              { title:'Reaktions-Übersicht erstellen', text:'Halte die Auswertung strukturiert fest, eine Zeile je Kontakt: Kontakt / letzte Aktivität / Reaktionstyp / Datum.' },
              { title:'Drei-Gruppen-Einteilung', text:'Ordne jeden Kontakt einer Gruppe zu: (A) Bereit für Qualifizierungsgespräch – hat geantwortet oder klares Interesse gezeigt. (B) Weiter nurturen – Öffnungen oder Klicks, aber keine Antwort. (C) Closed Lost – Opt-out, klare Absage oder keine Reaktion nach vollem Sequenz-Durchlauf. Begründe jede Zuordnung in einem Satz.' },
            ] },
            { t:'note', text:'„Keine Antwort“ heißt nicht automatisch „kein Interesse“. Erst nach dem vollständigen Sequenz-Durchlauf inklusive Break-up-E-Mail ist Closed Lost gerechtfertigt.' },

            { t:'heading', text:'Aufgabe 3: Deal-Stages aktualisieren & Meetings buchen' },
            { t:'note', text:'45 Minuten' },
            { t:'lead', text:'Ziel: Deine Kategorisierung muss sich jetzt im CRM widerspiegeln, sonst arbeitet deine Pipeline mit veralteten Informationen. Und für die heißen Leads gilt: so schnell und reibungslos wie möglich zum Termin.' },
            { t:'checklist', items:[
              { title:'Meeting-Link einrichten', text:'Gehe zu Sales > Meeting-Planer und erstelle deinen persönlichen Meeting-Link: 30 Minuten Dauer, deine Verfügbarkeiten, plus zwei Pflichtfragen im Buchungsformular.' },
              { title:'Deal-Stages aktualisieren', text:'Aktualisiere für alle kategorisierten Kontakte die Deals in CRM > Deals: Gruppe A → nächste Phase, Gruppe B → Phase halten, Gruppe C → „Closed Lost“ mit kurzer Begründungs-Notiz. Haben Kontakte noch keinen Deal? Dann lege ihn jetzt an (Schema: „Firma – {Produkt} Einführung“).' },
              { title:'Meetings für bereite Leads buchen', text:'Buche für mindestens zwei Gruppe-A-Leads ein Qualifizierungsgespräch über deinen Meeting-Link: Dein Peer bucht in der Lead-Rolle über den Link. Setze die Deal-Phase auf „Termin vereinbart“.' },
            ] },
            { t:'note', text:'Praxis-Tipp: Der Meeting-Link entfernt die größte Hürde im Terminprozess: das Hin- und Her-Mailen. Im echten Vertrieb steigert allein das die Conversion von Antwort zu Termin messbar.' },

            { t:'heading', text:'Bonusaufgabe 4: Gespeicherte Ansicht „Heiße Leads“' },
            { t:'note', text:'20 Minuten' },
            { t:'checklist', items:[
              { title:'Gefilterte Ansicht erstellen', text:'Erstelle in CRM > Kontakte > Filter eine gefilterte Ansicht, z. B.: letzte Aktivität innerhalb von sieben Tagen UND E-Mail beantwortet. Speichere sie als „Heiße Leads – [Monat]“.' },
            ] },

            { t:'heading', text:'Bonusaufgabe 5: A/B-Klon der Sequenz' },
            { t:'note', text:'30 Minuten' },
            { t:'checklist', items:[
              { title:'Sequenz klonen & anpassen', text:'Dupliziere deine Sequenz über „Klonen“ als Outreach_[ICP-Branche]_5Step_V2 und ändere genau einen Parameter (Betreff in Schritt 1, Timing oder CTA im Break-up). Definiere vorab, welche Metrik du nach 14 Tagen vergleichen würdest.' },
            ] },
          ] },

          { eyebrow:'Musterlösung 2.3.8', title:'Sequenzen & Reaktionen: Automatisierten Outreach steuern – Musterlösung', pill:'Musterlösung 2.3.8', blocks:[
            { t:'heading', text:'Aufgabe 1: Deine 5-Steps-Sequenz aufbauen & ausrollen' },
            { t:'checklist', items:[
              { title:'Sequenz-Ziel & Name', text:'Ziel in einem Satz: „Aus kalten Pflege- und Gastro-Leads innerhalb von acht Tagen eine Antwort oder einen 15-Minuten-Ersttermin machen.“ Name: Outreach_Pflege_5Steps.' },
              { title:'Die fünf Schritte', text:'Schritt 1 (Tag 0): Erstkontakt-E-Mail aus der Cold-E-Mail-Lektion. Schritt 2 (Tag 2): Call-Task „Cold Call mit Call-Prep-Playbook durchführen“. Schritt 3 (Tag 4): Follow-up-E-Mail, kurz, neuer Blickwinkel, anderer CTA. Schritt 4 (Tag 6, optional): LinkedIn-Task „Profil ansehen und Bezugspunkt notieren“ oder Vernetzungsanfrage. Schritt 5 (Tag 8): Break-up-E-Mail, respektvoller Abschluss mit konkretem Ausweg.' },
              { title:'Auf Leads ausgerollt', text:'Lead 1: Sabine Vogel, Vitalis Pflegegruppe – ICP-Fit Pflege, vollständige Daten, aktiver Trigger (Forumsbeitrag). Lead 2: Ben Krüger, Pastaria – ICP-Fit Gastro-Mehrbetrieb, Trigger Stellenanzeige, Daten vollständig. Beide über „Kontakte aufnehmen“ eingeschrieben; Regeln geprüft: Bei Antwort pausiert die Sequenz automatisch, bei Opt-out endet sie sofort.' },
            ] },
            { t:'heading', text:'Aufgabe 2: Outreach-Reaktionen systematisch auswerten' },
            { t:'checklist', items:[
              { title:'Drei-Gruppen-Einteilung', text:'S. Vogel (Vitalis): Antwort auf das Follow-up, bittet um die Checkliste → Gruppe A, klares Interesse plus vereinbarter nächster Schritt aus dem Call. B. Krüger (Pastaria): V2 geöffnet und Link geklickt, keine Antwort → Gruppe B, warmes Signal, Sequenz läuft weiter. M. Nowak (Meiser Produktion): Voicemail hinterlassen, Mail ungeöffnet → Gruppe B, noch kein voller Durchlauf, Closed Lost wäre verfrüht. Dr. Peters (Klinikum Ost): Opt-out über den Abmeldelink → Gruppe C, Wunsch gilt sofort und dauerhaft. T. Albrecht (CaféCentral): kompletter Sequenz-Durchlauf inklusive Break-up ohne jede Reaktion → Gruppe C, sauber auslaufen lassen.' },
            ] },
            { t:'heading', text:'Aufgabe 3: Deal-Stages aktualisieren & Meetings buchen' },
            { t:'checklist', items:[
              { title:'Meeting-Link', text:'„Kravio Erstgespräch, 30 Minuten“, Verfügbarkeit Di bis Do 9 bis 12 Uhr. Pflichtfragen im Buchungsformular: „Wie viele Mitarbeitende planen Sie aktuell ein?“ und „Womit erstellen Sie Ihren Dienstplan heute?“ – beide Antworten stehen automatisch am Kontakt.' },
              { title:'Deal-Stages & Meetings', text:'Automatisch passiert beim Buchen: Meeting-Aktivität am Kontakt mit den zwei Pflichtantworten, Kalendereintrag, Bestätigungsmail an den Lead. Beide Deals stehen auf „Termin vereinbart“.' },
            ] },
            { t:'heading', text:'Bonusaufgabe 4: Gespeicherte Ansicht „Heiße Leads“' },
            { t:'checklist', items:[
              { title:'Filter gespeichert', text:'Gespeichert als „Heiße Leads – August“. Ergebnis: zwei Kontakte, deckungsgleich mit Gruppe A. Die Ansicht ersetzt künftig die manuelle Durchsicht.' },
            ] },
            { t:'heading', text:'Bonusaufgabe 5: A/B-Klon der Sequenz' },
            { t:'checklist', items:[
              { title:'Klon & Vergleichsmetrik', text:'Klon Outreach_Pflege_5Steps_V2, geänderter Parameter: Betreff in Schritt 1 (Variante B). Vergleichsmetrik nach 14 Tagen: die Antwortquote, denn sie misst das Sequenz-Ziel direkt; Öffnungsrate allein würde nur den Betreff bewerten, nicht den Erfolg der Strecke.' },
            ] },
          ] },
        ]
      },
      'hub-2.3.9': {
        hero: { eyebrow:'HubSpot · TaskSheets & Musterlösungen', title:'2.3.9 · Das Qualifizierungsgespräch (GCP-TCI-BA)', desc:'Das GCP-TCI-BA-Framework führt dich in drei aufeinander aufbauenden Stufen durch das Qualifizierungsgespräch – vom Verständnis der Kundensituation bis zur Klärung von Budget und Entscheidung.', chips:['Task Sheet','GCP-TCI-BA-Framework','Merkblatt: Sales-Formulierungen'] },
        sections: [
          { eyebrow:'Task Sheet 2.3.9', title:'Das Qualifizierungsgespräch', pill:'Task Sheet 2.3.9', blocks:[
            { t:'heading', text:'Aufgabe 1: Das GCP-TCI-BA-Framework verstehen' },
            { t:'note', text:'45 Minuten' },
            { t:'lead', text:'Ein gutes Qualifizierungsgespräch folgt einer klaren Struktur. Das GCP-TCI-BA-Framework führt dich in drei aufeinander aufbauenden Stufen durch das Gespräch – vom Verständnis der Kundensituation bis zur Klärung von Budget und Entscheidung. In dieser Aufgabe verstehst du das Framework, bevor du es anwendest.' },
            { t:'checklist', items:[
              { title:'Die drei Stufen erklären', text:'Erkläre in eigenen Worten, was hinter den drei Stufen steckt: GCP – Goals, Challenges, Plans (Ziele, Herausforderungen und aktuelle Pläne des Kunden verstehen), TCI – Timeframe, Consequences, Implications (Zeitrahmen, Konsequenzen bei Nichthandeln und weitergehende Auswirkungen), BA – Budget, Authority (finanzieller Rahmen und Entscheidungsbefugnis).' },
              { title:'Reihenfolge begründen', text:'Begründe, warum die Reihenfolge sinnvoll ist – warum du erst Ziele und Herausforderungen (GCP) verstehen solltest, bevor du über Dringlichkeit (TCI) und schließlich über Budget und Entscheider (BA) sprichst.' },
              { title:'Abgrenzung zu BANT', text:'Vergleiche GCP-TCI-BA kurz mit dem klassischen BANT (Budget, Authority, Need, Timing). Worin unterscheidet sich der beratende, gesprächsorientierte Ansatz vom transaktionalen Checklisten-Denken – und warum schafft er oft mehr Vertrauen?' },
            ] },

            { t:'heading', text:'Aufgabe 2: Gesprächsleitfaden erstellen & Deal anlegen' },
            { t:'note', text:'45 Minuten' },
            { t:'lead', text:'Jetzt übersetzt du das Framework in einen konkreten Gesprächsleitfaden und bereitest den Deal vor, an dem du das Gespräch führst.' },
            { t:'checklist', items:[
              { title:'Leitfaden erstellen', text:'Formuliere entlang der drei Stufen je 2–3 offene Fragen – z. B. GCP: „Was möchten Sie in diesem Bereich erreichen?“; TCI: „Was passiert, wenn Sie nichts unternehmen?“; BA: „Wer ist an der Entscheidung beteiligt?“.' },
              { title:'Lead auswählen & Deal anlegen', text:'Wähle einen deiner zu Kursbeginn in HubSpot angelegten Kontakte (Kursteilnehmer oder Tutor) und lege unter CRM > Deals > Deal erstellen einen Deal an, der für dieses Qualifizierungsgespräch steht. Verknüpfe Kontakt und Unternehmen und setze die Deal-Stage auf „Termin vereinbart“.' },
              { title:'Vorbereiten', text:'Lege dir deinen Leitfaden so zurecht, dass du ihn im Gespräch (Aufgabe 3) direkt nutzen kannst.' },
            ] },
            { t:'note', text:'Tipp: Ein Merkblatt mit erfolgreichen Sales-Formulierungen findest du im Abschnitt unten.' },

            { t:'heading', text:'Aufgabe 3: Qualifizierungsgespräch führen & protokollieren' },
            { t:'note', text:'60 Minuten' },
            { t:'checklist', items:[
              { title:'Rollenspiel durchführen', text:'Findet euch zu zweit zusammen. Du qualifizierst, die/der andere TN spielt den Ansprechpartner anhand einer kurzen Rollenkarte (Rolle, Ziel, Herausforderung, Zeitrahmen, Budget, Entscheidungsstruktur). Arbeite dich mit deinem Leitfaden durch die drei Stufen GCP → TCI → BA. Danach tauscht ihr die Rollen.' },
              { title:'Im Deal protokollieren', text:'Öffne den Deal aus Aufgabe 2 und hinterlege eine strukturierte Gesprächsnotiz – gegliedert nach GCP, TCI und BA: Was hast du je Stufe erfahren?' },
              { title:'Deal-Phase anpassen', text:'Bewerte auf Basis des Gesprächs, ob der Lead qualifiziert ist, und aktualisiere die Deal-Stage entsprechend (qualifiziert → weiter Richtung Angebot; nicht qualifiziert → zurück zu „Termin vereinbart“ bzw. „Geschlossen Verloren“ mit Begründung). Setze eine Follow-up-Task für den nächsten Schritt.' },
            ] },

            { t:'heading', text:'Bonusaufgabe: Selbstreflexion zum Gespräch' },
            { t:'note', text:'30 Minuten' },
            { t:'lead', text:'Reflektiere nach dem Rollentausch kurz schriftlich: In welcher Stufe (GCP, TCI oder BA) sind dir die Fragen leicht gefallen, wo bist du ins Stocken geraten? Welche Frage würdest du beim nächsten Mal anders stellen? Diese Reflexion schärft deinen Leitfaden für echte Gespräche.' },
            { t:'note', text:'Musterlösung folgt, sobald verfügbar.' },
          ] },

          { eyebrow:'Merkblatt', title:'Erfolgreiche Sales-Formulierungen', pill:'Merkblatt', blocks:[
            { t:'lead', text:'Dieses Merkblatt dient dazu, euch eine Übersicht über gute Redewendungen für typische Sales-Situationen zu geben. Wir haben es in fünf Situationen unterteilt:' },
            { t:'checklist', items:[
              { title:'1. Zusammenfassen', text:'(Um sicherzustellen, dass du alles richtig verstanden hast und den Kunden abzuholen.) „Wenn ich dich richtig verstehe, dann ist dir besonders wichtig, dass…“ / „Lass mich das kurz zusammenfassen: Du suchst nach einer Lösung, die…“ / „Was ich mitnehme, ist, dass du besonderen Wert auf … legst. Ist das korrekt?“ / „Zusammengefasst geht es dir also darum, dass…“ / „Das heißt, die Prioritäten für dich sind aktuell …, richtig?“' },
              { title:'2. Tiefer nachfragen', text:'(Um den Bedarf des Kunden genauer zu verstehen.) „Kannst du mir ein konkretes Beispiel dafür geben?“ / „Was genau meinst du damit, wenn du sagst …?“ / „Wie wirkt sich das aktuell auf dein Business aus?“ / „Was wäre dir hier besonders wichtig?“ / „Warum ist das gerade jetzt ein Thema für dich?“ / „Angenommen, du findest eine ideale Lösung – wie müsste sie aussehen?“ / „Gibt es noch etwas, das ich wissen sollte, um dich bestmöglich zu unterstützen?“' },
              { title:'3. Einwandsbehandlung', text:'(Um souverän mit Bedenken umzugehen.) „Das verstehe ich absolut. Darf ich kurz erklären, wie wir das angehen?“ / „Ich höre heraus, dass du Bedenken wegen … hast. Was wäre nötig, um diese auszuräumen?“ / „Lass uns das gemeinsam anschauen. Was genau bereitet dir Sorgen?“ / „Viele unserer Kunden hatten ähnliche Fragen, bevor sie sich für uns entschieden haben. Was ihnen geholfen hat, war …“ / „Mal angenommen, wir finden eine Lösung für dieses Problem – wäre unser Angebot dann für dich interessant?“ / „Ich verstehe, dass es eine Investition ist. Hast du schon überlegt, was es kostet, nichts zu verändern?“' },
              { title:'4. Themenwechsel', text:'(Wenn du das Gespräch in eine neue Richtung lenken möchtest.) „Lass uns kurz über etwas anderes sprechen, das auch relevant sein könnte…“ / „Apropos, wie sieht es eigentlich mit … aus?“ / „Ich möchte noch auf einen anderen Punkt eingehen, der für dich spannend sein könnte.“ / „Danke für den Input! Lass uns einen Schritt weitergehen und über … sprechen.“ / „Das bringt mich zu einem anderen wichtigen Thema: …“' },
              { title:'5. Gespräch beenden', text:'(Um das Gespräch elegant und professionell zu einem Abschluss zu bringen.) „Ich denke, wir haben heute viele gute Punkte besprochen. Lass uns festhalten, wie wir weiter vorgehen.“ / „Danke für das Gespräch! Ich fasse nochmal die nächsten Schritte zusammen…“ / „Ich lasse dir alle Infos per Mail zukommen und melde mich am [Tag] nochmal dazu.“ / „Ich freue mich auf dein Feedback und stehe für weitere Fragen gerne bereit.“ / „Das klingt nach einem spannenden Weg. Wann wäre ein guter Zeitpunkt für ein Follow-up?“ / „Danke für deine Zeit! Ich bin gespannt, wie wir gemeinsam eine Lösung finden können.“' },
            ] },
          ] },
        ]
      },
      'hub-2.4.11': {
        hero: { eyebrow:'HubSpot · TaskSheets & Musterlösungen', title:'2.4.11 · Funnel-Analyse & Vertriebsdaten interpretieren', desc:'Du importierst eine bereitgestellte Deal-Liste in HubSpot, wertest Verteilung, Win Rate und Pipeline-Wert aus und findest schriftlich den Engpass im Funnel.', chips:['Task Sheet','Musterlösung','CSV-Import'] },
        sections: [
          { eyebrow:'Task Sheet 2.4.11', title:'Funnel-Analyse & Vertriebsdaten interpretieren', pill:'Task Sheet 2.4.11', blocks:[
            { t:'heading', text:'Aufgabe 1: Deals importieren' },
            { t:'note', text:'45 Minuten' },
            { t:'lead', text:'Bevor du Vertriebsdaten auswerten kannst, brauchst du Daten im System. In dieser Aufgabe importierst du eine bereitgestellte Deal-Liste in HubSpot.' },
            { t:'checklist', items:[
              { title:'Datei sichten', text:'Öffne die bereitgestellte Datei „Deals Import Funnel-Analyse.csv" und verschaffe dir einen Überblick (Spalten: Deal-Name, Deal-Phase, Betrag, Abschlussdatum).' },
              { title:'Import durchführen', text:'Gehe zu CRM > Deals > Importieren, lade die Datei hoch und ordne die Spalten den passenden Deal-Eigenschaften zu (Deal-Name, Deal-Phase, Betrag, Abschlussdatum).' },
              { title:'Import prüfen', text:'Kontrolliere stichprobenartig, dass die Deals korrekt in den jeweiligen Stages gelandet sind.' },
            ] },
            { t:'heading', text:'Aufgabe 2: Deals auswerten' },
            { t:'note', text:'60 Minuten' },
            { t:'lead', text:'Jetzt wertest du die importierten Deals aus. Die Kennzahlen liest du direkt aus HubSpot ab (Deal-Board, Filter, Summen).' },
            { t:'checklist', items:[
              { title:'Verteilung ermitteln', text:'Wie viele Deals stehen in welcher Stage? Halte die Verteilung über alle Phasen fest.' },
              { title:'Win Rate berechnen', text:'Berechne aus den abgeschlossenen Deals die Win Rate: Gewonnen ÷ (Gewonnen + Verloren) × 100.' },
              { title:'Pipeline-Wert ermitteln', text:'Ermittle den Gesamtwert der offenen Deals (Pipeline-Wert).' },
            ] },
            { t:'heading', text:'Aufgabe 3: Interpretieren & Engpass finden' },
            { t:'note', text:'45 Minuten' },
            { t:'lead', text:'Zahlen allein sagen wenig – jetzt liest du heraus, wo es im Funnel klemmt. Diese Aufgabe löst du schriftlich.' },
            { t:'checklist', items:[
              { title:'Engpass identifizieren', text:'In welcher Stage stauen sich die meisten offenen Deals? Das ist ein möglicher Engpass (Bottleneck).' },
              { title:'Ursachen hypothetisieren', text:'Nenne 2–3 mögliche Gründe, warum an dieser Stelle so viele Deals hängen bleiben.' },
              { title:'Maßnahmen ableiten', text:'Formuliere 2–3 konkrete Maßnahmen, um genau diesen Engpass zu lösen.' },
            ] },
            { t:'heading', text:'Bonusaufgabe 4: Nach Wert priorisieren' },
            { t:'note', text:'30 Minuten' },
            { t:'checklist', items:[
              { title:'Offene Deals nach Betrag sortieren', text:'Sortiere bzw. filtere die offenen Deals nach Betrag: Welche drei offenen Deals haben den höchsten Wert? Überlege schriftlich, warum es sinnvoll sein kann, diese priorisiert zu bearbeiten – und wo die Grenze dieser Sichtweise liegt.' },
            ] },
          ] },
          { eyebrow:'Musterlösung 2.4.11', title:'Funnel-Analyse & Vertriebsdaten interpretieren – Musterlösung', pill:'Musterlösung 2.4.11', blocks:[
            { t:'note', text:'Die Zahlen beziehen sich auf die Datei Deals_Import_Funnel-Analyse.csv mit 40 Deals.' },
            { t:'heading', text:'Aufgabe 1: Deals importieren' },
            { t:'checklist', items:[
              { title:'Import & Prüfung', text:'Die Datei enthält 40 Deals mit Deal-Name, Deal-Phase, Betrag und Abschlussdatum in sieben Phasen. Nach dem Import stehen alle 40 Deals im Board, verteilt auf die sieben Phasen – Stichprobe bestätigt korrekte Zuordnung.' },
            ] },
            { t:'heading', text:'Aufgabe 2: Deals auswerten' },
            { t:'table', head:['Deal-Phase','Anzahl Deals','Betrag gesamt'], rows:[
              ['Termin vereinbart','4','110.000 €'],
              ['Für Kauf qualifiziert','8','201.000 €'],
              ['Präsentation vereinbart','3','96.000 €'],
              ['Entscheidungsträger hat zugestimmt','3','100.000 €'],
              ['Vertrag gesendet','2','52.000 €'],
              ['Abgeschlossen und gewonnen','8','172.000 €'],
              ['Abgeschlossen und verloren','12','269.000 €'],
              ['Gesamt','40','1.000.000 €'],
            ] },
            { t:'checklist', items:[
              { title:'Win Rate', text:'Gewonnen = 8, Verloren = 12. Win Rate = 8 ÷ (8 + 12) × 100 = 40 %.' },
              { title:'Pipeline-Wert der offenen Deals', text:'20 offene Deals (alle Stages außer gewonnen/verloren) mit einem Gesamtwert von 559.000 €.' },
            ] },
            { t:'heading', text:'Aufgabe 3: Interpretieren & Engpass finden' },
            { t:'checklist', items:[
              { title:'Engpass', text:'Der Engpass liegt in „Für Kauf qualifiziert": 8 offene Deals im Wert von 201.000 €, mit Abstand die vollste offene Phase – doppelt so viele Deals wie in „Termin vereinbart".' },
              { title:'Mögliche Ursachen', text:'Leads werden zu ungefiltert übergeben (Bedarf/Budget/Entscheider nicht geklärt); kein festes Zeitfenster für die Qualifizierung; zu hohe Auslastung in der Qualifizierungsphase.' },
              { title:'Maßnahmen', text:'Verbindlichen Qualifizierungsleitfaden mit festen Kriterien und Zeitlimit einführen; automatisches Follow-up in HubSpot einrichten (Aufgabe nach z. B. 5 Tagen ohne Aktivität); Verantwortlichkeit für die Qualifizierungsphase klären, ggf. an eine zweite Person übergeben.' },
            ] },
            { t:'heading', text:'Bonusaufgabe 4: Nach Wert priorisieren' },
            { t:'table', head:['Rang','Deal','Betrag','Deal-Phase'], rows:[
              ['1','Bytewerk Software – Projekt','45.000 €','Vertrag gesendet'],
              ['2','Stadtwerk Media – Projekt','43.000 €','Termin vereinbart'],
              ['3','Immo Vester – Projekt','42.000 €','Entscheidungsträger hat zugestimmt'],
              ['3','Druckerei Pfeil – Projekt','42.000 €','Präsentation vereinbart'],
            ] },
            { t:'note', text:'Priorisieren ist sinnvoll, weil die begrenzte Zeit auf die Deals mit dem größten Umsatzhebel gelenkt wird – die vier größten offenen Deals machen fast ein Drittel des gesamten Pipeline-Werts aus. Die Grenze: Der reine Betrag blendet Abschlusswahrscheinlichkeit, Phase und strategischen Wert aus. Wer nur die großen Deals bearbeitet, riskiert zuverlässige, kleinere Kunden zu vernachlässigen.' },
          ] },
        ]
      },
      'hub-2.4.12': {
        hero: { eyebrow:'HubSpot · TaskSheets & Musterlösungen', title:'2.4.12 · Reporting im Vertrieb gezielt einsetzen', desc:'Als Vertriebsanalyst:in beim fiktiven Unternehmen CRM4U wertest du echte Vertriebsdaten aus einer Tabelle aus und baust anschließend eigene Berichte direkt in HubSpot.', chips:['Task Sheet','Musterlösung','CRM4U-Datensatz'] },
        sections: [
          { eyebrow:'Task Sheet 2.4.12', title:'Reporting im Vertrieb gezielt einsetzen', pill:'Task Sheet 2.4.12', blocks:[
            { t:'lead', text:'CRM4U ist ein B2B-Softwareanbieter, der KMU eine CRM-Lösung verkauft. Das fünfköpfige Vertriebsteam möchte datengetrieben wachsen, weg vom Bauchgefühl, hin zu Entscheidungen auf Basis von Berichten. Datengrundlage: CRM4U_Reporting_2026 (Google Sheets).' },
            { t:'heading', text:'Aufgabe 1: Team-Performance analysieren' },
            { t:'note', text:'60 Minuten' },
            { t:'checklist', items:[
              { title:'Überblick verschaffen', text:'Öffne den Reiter „Team-Performance". Sichte je Mitarbeiter:in und Monat: Aktivitäten, Meetings, Angebote, Gewonnen, Verloren, Umsatz und Sales-Cycle.' },
              { title:'Abschlussquote berechnen', text:'Berechne über alle Monate die Abschlussquote = Gewonnen / (Gewonnen + Verloren) × 100 %. Wer schließt am stärksten ab, wer am schwächsten? Halte die Spanne im Team fest.' },
              { title:'Aktivität mit Ergebnis abgleichen', text:'Setze Aktivitäten und Meetings ins Verhältnis zu Gewonnenem und Umsatz. Wer viel Aktivität zeigt, aber wenig abschließt, hat ein Effizienzthema; wer mit wenig Aktivität viel gewinnt, ein starkes Vorgehen.' },
              { title:'Entwicklung über die Zeit', text:'Vergleiche H1 (Dez–Feb) mit H2 (Mrz–Mai): Wie verändern sich Abschlussquote, Deal-Größe und Sales-Cycle? Formuliere 2–3 belegte Befunde mit Zahlen und eine konkrete Maßnahme.' },
            ] },
            { t:'heading', text:'Aufgabe 2: Kundenzufriedenheit & Retention analysieren' },
            { t:'note', text:'60 Minuten' },
            { t:'checklist', items:[
              { title:'Daten prüfen', text:'Öffne den Reiter „Kunden". Verschaffe dir einen Überblick über Segment, MRR, Onboarding, Ø Logins/Monat, offene Tickets, NPS (0–10) und Status. Wie verteilt sich der NPS?' },
              { title:'Kennzahlen berechnen', text:'Bestimme Churn-Rate und durchschnittlichen NPS, jeweils zusätzlich getrennt nach Segment (SMB vs. Mid-Market) – wo ist die Abwanderung höher?' },
              { title:'Zusammenhänge erkennen', text:'Vergleiche gekündigte und aktive Kunden bei Logins, NPS, Onboarding und Tickets. Welche 2–3 Faktoren treiben den Churn am stärksten? Gibt es Risikokunden mit denselben Warnsignalen?' },
              { title:'Handlungsfelder ableiten', text:'Identifiziere 3–5 Risikokunden und schätze das gefährdete MRR ab. Welche konkreten Maßnahmen schlägst du vor?' },
              { title:'Kundenzufriedenheit steigern', text:'Leite eine übergreifende Empfehlung ab, wie sich Zufriedenheit und Bindung systematisch erhöhen ließen.' },
            ] },
            { t:'heading', text:'Aufgabe 3: Einen eigenen Bericht erstellen' },
            { t:'note', text:'30 Minuten' },
            { t:'checklist', items:[
              { title:'Bericht anlegen', text:'Berichterstellung > Berichte > Bericht erstellen, „Von Grund auf neu" als benutzerdefinierten Bericht, Datenquelle: Deals.' },
              { title:'Kennzahl und Aufschlüsselung', text:'Baue einen Bericht, der die Anzahl der Deals je Deal-Phase zeigt.' },
              { title:'Diagrammtyp und Speichern', text:'Wähle eine passende Darstellung (z. B. Balken- oder Säulendiagramm) und speichere den Bericht unter einem sprechenden Namen.' },
            ] },
            { t:'heading', text:'Aufgabe 4: Einen Wert-Bericht mit Filter bauen' },
            { t:'note', text:'30 Minuten' },
            { t:'checklist', items:[
              { title:'Wert-Bericht erstellen', text:'Baue einen zweiten Bericht, der den Gesamtwert (Summe „Betrag") je Deal-Phase zeigt.' },
              { title:'Filter setzen', text:'Filtere so, dass nur offene Deals berücksichtigt werden (ohne „Abgeschlossen und gewonnen" und „Abgeschlossen und verloren").' },
              { title:'Benennen und speichern', text:'Gib dem Bericht einen klaren Namen, z. B. „Pipeline-Wert nach Phase".' },
            ] },
            { t:'heading', text:'Aufgabe 5: Unternehmen mit mehr als 30 Mitarbeitenden anzeigen' },
            { t:'note', text:'30 Minuten' },
            { t:'checklist', items:[
              { title:'Bericht anlegen', text:'Bericht erstellen, „Von Grund auf neu", Datenquelle: Unternehmen.' },
              { title:'Filter setzen', text:'Filtere nach „Anzahl der Mitarbeiter" mit der Bedingung „ist größer als 30".' },
              { title:'Darstellung wählen und speichern', text:'Zeige das Ergebnis als Tabelle (z. B. Unternehmensname, Anzahl der Mitarbeiter), Name z. B. „Unternehmen über 30 Mitarbeitende".' },
            ] },
            { t:'heading', text:'Bonusaufgabe 6: Bericht „Gewonnen und Verloren"' },
            { t:'note', text:'30 Minuten' },
            { t:'checklist', items:[
              { title:'Bericht bauen', text:'Baue einen Bericht, der gewonnene und verlorene Deals gegenüberstellt (Anzahl je Abschluss-Phase) – die Grundlage, um die Win Rate auf einen Blick abzulesen.' },
            ] },
          ] },
          { eyebrow:'Lösungen 2.4.12', title:'Reporting im Vertrieb gezielt einsetzen – Lösungen', pill:'Lösungen 2.4.12', blocks:[
            { t:'heading', text:'Aufgabe 1: Team-Performance analysieren' },
            { t:'table', head:['Mitarbeiter:in','Abschlussquote'], rows:[
              ['Eva Krause','58,7 % (stärkste)'],
              ['Lena Schmidt','46,2 %'],
              ['Jonas Weber','40,7 %'],
              ['Mara Fischer','34,4 %'],
              ['Tom Berger','25,6 % (schwächste)'],
            ] },
            { t:'checklist', items:[
              { title:'Spanne & Team-Durchschnitt', text:'Team-Durchschnitt 38,4 % (106 gewonnen, 170 verloren). Spanne im Team (Max-Min): 33,1 Prozentpunkte – sehr große Unterschiede in der Vorgehensweise.' },
              { title:'Aktivität vs. Ergebnis', text:'Tom Berger: mit Abstand meiste Aktivität (1.103), aber nur 25,6 % Quote und 269 € Umsatz/Aktivität – Effizienzproblem. Eva Krause: 689 Aktivitäten, höchste Quote (58,7 %) und höchster Umsatz/Aktivität (633 €) – qualitätsorientiertes Vorgehen als Best Practice.' },
              { title:'Entwicklung H1 vs. H2', text:'Mara Fischer fällt am stärksten ab (Quote -21,8 Pp, Sales-Cycle +11 Tage) → Coaching nötig. Jonas Weber entwickelt sich am stärksten (+4,4 Pp). Teamweit verlängert sich der Sales-Cycle in H2 durchgehend – deutet auf Prozess- oder Saisonursache hin.' },
            ] },
            { t:'heading', text:'Aufgabe 2: Kundenzufriedenheit & Retention analysieren' },
            { t:'checklist', items:[
              { title:'NPS-Verteilung (72 Kunden)', text:'Promotoren (9–10): 33,3 % · Passive (7–8): 38,9 % · Detraktoren (0–6): 27,8 %.' },
              { title:'Churn nach Segment', text:'Die Churn-Rate ist bei SMB (25,0 %) doppelt so hoch wie bei Mid-Market (12,5 %).' },
              { title:'Top-Treiber für Churn', text:'Ø Logins/Monat (6,0 vs. 16,1 bei aktiven Kunden), Ø NPS (5,19 vs. 7,86), Onboarding-Quote (50 % vs. 84 %).' },
              { title:'Risikokunden & gefährdetes MRR', text:'5 Risikokunden mit denselben Warnsignalen wie gekündigte Kunden identifiziert (kein Onboarding, NPS ≤ 6) – gefährdetes MRR: 8.450 €/Monat (101.400 € ARR). Empfohlene Maßnahmen: proaktives Onboarding + Customer-Success-Call bzw. Schulung, je nach Ursache.' },
              { title:'Übergreifende Empfehlung', text:'Onboarding verbindlich machen, Nutzung aktiv überwachen (Frühwarnsystem bei <6 Logins/Monat), NPS-Feedback aktiv nutzen (Detraktoren → Success-Call), Ticket-Last im Blick behalten.' },
            ] },
            { t:'heading', text:'Aufgabe 3–5: Eigene Berichte' },
            { t:'table', head:['Deal-Phase','Anzahl Deals'], rows:[
              ['Termin vereinbart','14'],
              ['Für Kauf qualifiziert','12'],
              ['Präsentation vereinbart','3'],
              ['Entscheidungsträger hat zugestimmt','3'],
              ['Vertrag gesendet','2'],
              ['Abgeschlossen und gewonnen','9'],
              ['Abgeschlossen und verloren','12'],
            ] },
            { t:'checklist', items:[
              { title:'Pipeline-Wert nach Phase (Aufgabe 4)', text:'Termin vereinbart 226.200 € · Für Kauf qualifiziert 225.500 € · Präsentation vereinbart 96.000 € · Entscheidungsträger hat zugestimmt 100.000 € · Vertrag gesendet 52.000 €. Insgesamt (offene Pipeline): 699.700 €.' },
              { title:'Unternehmen über 30 Mitarbeitende (Aufgabe 5)', text:'Bericht mit Filter „Anzahl der Mitarbeiter" > 30, Darstellung als Tabelle mit Unternehmensname und Mitarbeiterzahl.' },
              { title:'Gewonnen vs. Verloren (Bonus 6)', text:'Bericht stellt gewonnene und verlorene Deals je Abschluss-Phase gegenüber und macht die Win Rate direkt ablesbar.' },
            ] },
          ] },
        ]
      },
      'hub-2.4.13': {
        hero: { eyebrow:'HubSpot · TaskSheets & Musterlösungen', title:'2.4.13 · Sales Dashboards erstellen', desc:'Du klärst schriftlich Zweck und Zielgruppen eines Vertriebs-Dashboards und baust anschließend dein eigenes Dashboard aus deinen HubSpot-Berichten.', chips:['Task Sheet','Lösungen','Dashboards in HubSpot'] },
        sections: [
          { eyebrow:'Task Sheet 2.4.13', title:'Dashboards in HubSpot bauen', pill:'Task Sheet 2.4.13', blocks:[
            { t:'heading', text:'Aufgabe 1: Dashboard-Überlegungen' },
            { t:'note', text:'45 Minuten' },
            { t:'lead', text:'Ein Dashboard bündelt mehrere Berichte zu einem Überblick. Bevor du eins baust, klärst du schriftlich, wofür es überhaupt gut ist.' },
            { t:'checklist', items:[
              { title:'Wofür ist ein Dashboard gut?', text:'Erkläre, welchen Zweck ein Dashboard erfüllt und welchen Vorteil es gegenüber einzelnen, verstreuten Berichten hat.' },
              { title:'Wer nutzt ein Dashboard?', text:'Nenne 2–3 Rollen (z. B. Vertriebsleitung, einzelne Vertriebler, Geschäftsführung) und überlege, welche Informationen sie jeweils brauchen.' },
              { title:'Was sollte drauf sein?', text:'Überlege, welche Kennzahlen bzw. Berichte auf ein gutes Vertriebs-Dashboard gehören – und was eher nicht. Ein Dashboard lebt von Fokus, nicht von Überladung.' },
            ] },
            { t:'heading', text:'Aufgabe 2: Dein Dashboard in HubSpot bauen' },
            { t:'note', text:'60 Minuten' },
            { t:'checklist', items:[
              { title:'Dashboard anlegen', text:'Berichte > Dashboards > Dashboard erstellen, neues leeres Dashboard anlegen (z. B. „Vertriebs-Überblick").' },
              { title:'Berichte hinzufügen', text:'Füge deine bereits erstellten Berichte hinzu – Anzahl der Deals je Phase und Pipeline-Wert je Phase (über „Bericht hinzufügen" > „Aus meinen Berichten").' },
              { title:'Anordnen & benennen', text:'Ordne die Berichte sinnvoll an (wichtigste Kennzahl oben bzw. links) und gib dem Dashboard einen sprechenden Namen.' },
            ] },
            { t:'heading', text:'Aufgabe 3: Das Dashboard weiterdenken' },
            { t:'note', text:'45 Minuten' },
            { t:'checklist', items:[
              { title:'Lücken erkennen', text:'Welche wichtigen Fragen kann dein aktuelles Dashboard noch nicht beantworten?' },
              { title:'Ergänzende Kennzahlen benennen', text:'Nenne 3–4 weitere Kennzahlen, die ein vollständiges Vertriebs-Dashboard braucht (z. B. Win Rate, Umsatz je Monat, durchschnittliche Deal-Dauer, Aktivitäten je Vertriebler, Umsatzprognose).' },
              { title:'Zugriff & Aktualität', text:'Wer sollte Zugriff auf dieses Dashboard haben, und wie oft sollte diese Person draufschauen (täglich, wöchentlich, monatlich)? Begründe kurz.' },
            ] },
            { t:'heading', text:'Bonusaufgabe 4: Dashboard erweitern' },
            { t:'note', text:'30 Minuten' },
            { t:'checklist', items:[
              { title:'Weiteren Bericht ergänzen', text:'Ergänze dein Dashboard um einen weiteren Bericht, z. B. „Gewonnen vs. Verloren" oder Unternehmen mit mehr als 30 Mitarbeitenden – bleib dabei übersichtlich.' },
            ] },
            { t:'heading', text:'Bonusaufgabe 5: Dashboard für eine andere Rolle' },
            { t:'note', text:'30 Minuten' },
            { t:'checklist', items:[
              { title:'Andere Zielgruppe skizzieren', text:'Skizziere schriftlich, wie dein Dashboard für eine andere Zielgruppe aussehen würde, z. B. für die Geschäftsführung statt für einzelne Vertriebler. Welche Berichte kämen dazu, welche fielen weg?' },
            ] },
          ] },
          { eyebrow:'Lösungen 2.4.13', title:'Dashboards in HubSpot bauen – Lösungen', pill:'Lösungen 2.4.13', blocks:[
            { t:'heading', text:'Aufgabe 1: Dashboard-Überlegungen' },
            { t:'checklist', items:[
              { title:'Wofür ist ein Dashboard gut?', text:'Bündelt mehrere Einzelberichte auf einer Fläche, ersetzt Bauchgefühl durch Fakten, macht Probleme früh sichtbar und spart Zeit gegenüber manuellem Zusammentragen – das zentrale Vertriebs-Cockpit.' },
            ] },
            { t:'table', head:['Rolle','Welche Infos braucht sie?'], rows:[
              ['Vertriebsleitung','Pipeline-Wert je Phase, Win Rate, Anzahl offener Deals – steuert das Team, erkennt Engpässe'],
              ['Einzelne Vertriebsmitarbeitende','Eigene Deals, nächste Schritte, eigene Zielerreichung – Fokus Tagesgeschäft'],
              ['Geschäftsführung','MRR-/ARR-Entwicklung, Gewonnen vs. Verloren, Umsatzprognose – strategischer Blick'],
            ] },
            { t:'checklist', items:[
              { title:'Was sollte drauf sein?', text:'Gehört drauf: Pipeline-Wert je Phase, Deals je Phase, Win Rate, neue Leads pro Monat, Gewonnen vs. Verloren. Gehört eher nicht drauf: Vanity Metrics ohne Handlungsbezug, zu granulare Einzelkontakt-Listen, Kennzahlen ohne Ziel oder Vergleichswert. Lieber 5–10 aussagekräftige KPIs als ein Datenfriedhof.' },
            ] },
            { t:'heading', text:'Aufgabe 3: Das Dashboard weiterdenken' },
            { t:'checklist', items:[
              { title:'Lücken', text:'Das Dashboard beantwortet noch nicht: Abschlussquote, real erzielten Umsatz, ob genug neue Leads nachkommen, durchschnittliche Deal-Dauer und die Umsatzentwicklung der nächsten Monate.' },
            ] },
            { t:'table', head:['Kennzahl','Warum relevant'], rows:[
              ['Win Rate','Zeigt die Abschlussstärke; sinkende Werte wären ein Warnsignal'],
              ['Neue Leads pro Monat','Zeigt, ob der Funnel-Eingang gesichert ist'],
              ['Umsatzprognose (Forecast)','Zeigt, ob wir auf das Umsatzziel zusteuern'],
              ['Aktivitäten je Vertriebler','Zeigt frühzeitig, ob genug Anrufe/Meetings stattfinden'],
            ] },
            { t:'table', head:['Rolle','Zugriff','Wie oft'], rows:[
              ['Vertriebsleitung','Vollzugriff','Täglich'],
              ['Einzelne Vertriebsmitarbeitende','Eigene Deals','Täglich'],
              ['Geschäftsführung','Vollzugriff','Wöchentlich'],
            ] },
            { t:'note', text:'Je operativer die Rolle, desto häufiger der Blick aufs Dashboard.' },
            { t:'heading', text:'Bonusaufgaben' },
            { t:'checklist', items:[
              { title:'Dashboard erweitern', text:'„Gewonnen vs. Verloren" und „Unternehmen mit mehr als 30 Mitarbeitenden" ergänzt, Dashboard bleibt übersichtlich.' },
              { title:'Dashboard für die Geschäftsführung', text:'Stärker auf finanzielle Zielerreichung ausrichten. Zusätzlich: MRR-/ARR-Entwicklung im Zeitverlauf, Umsatzprognose vs. Ziel, Gewonnen vs. Verloren über mehrere Monate, Kundenzahl inkl. Churn-Rate. Unnötig: Einzelne Deal-Listen und Tagesaktivitäten pro Person – zu detailliert für die strategische Sicht.' },
            ] },
          ] },
        ]
      },
      'hub-2.4.14': {
        hero: { eyebrow:'HubSpot · TaskSheets & Musterlösungen', title:'2.4.14 · Pipeline Management und Umsatzprognose', desc:'Du vertiefst das Verständnis für eine gesunde Pipeline, saubere Deal-Daten und eine belastbare Umsatzprognose in HubSpot.', chips:['Task Sheet','Lösungen','Forecasting-Methoden'] },
        sections: [
          { eyebrow:'Task Sheet 2.4.14', title:'Pipeline Management und Umsatzprognose', pill:'Task Sheet 2.4.14', blocks:[
            { t:'heading', text:'Aufgabe 1: Eine gesunde Pipeline verstehen' },
            { t:'note', text:'30 Minuten' },
            { t:'checklist', items:[
              { title:'Merkmale beschreiben', text:'Nenne drei Merkmale einer gesunden Pipeline und begründe kurz, warum jedes für eine verlässliche Prognose wichtig ist.' },
              { title:'Warnsignale erkennen', text:'An welchen zwei bis drei Anzeichen erkennst du, dass eine Pipeline nicht gesund ist?' },
              { title:'Deckung einordnen', text:'Was bedeutet Pipeline-Coverage, und warum reicht eine Pipeline in Höhe des Ziels meist nicht aus, um das Ziel auch zu erreichen?' },
            ] },
            { t:'heading', text:'Aufgabe 2: Deal-Daten richtig pflegen' },
            { t:'note', text:'30 Minuten' },
            { t:'checklist', items:[
              { title:'Abschlussdatum pflegen', text:'Wie sollte das Abschlussdatum eines Deals gesetzt und aktuell gehalten werden? Was passiert in der Prognose, wenn es fehlt oder in der Vergangenheit liegt?' },
              { title:'Betrag und Phase', text:'Warum sollten Betrag und Deal-Phase realistisch und aktuell sein, und welchen Effekt hat ein geschönter Betrag auf die gewichtete Prognose?' },
              { title:'Karteileichen und nächste Schritte', text:'Was ist eine Karteileiche, wie solltest du damit umgehen, und warum braucht jeder offene Deal einen nächsten Schritt mit Datum?' },
            ] },
            { t:'heading', text:'Aufgabe 3: Die Umsatzprognose in HubSpot einordnen' },
            { t:'note', text:'30 Minuten' },
            { t:'checklist', items:[
              { title:'Gewichtete Pipeline erklären', text:'Erkläre in eigenen Worten, wie aus Betrag und Abschlusswahrscheinlichkeit je Deal ein erwarteter Umsatz entsteht.' },
              { title:'Voraussetzungen am Deal', text:'Welche Angaben braucht ein Deal, damit er korrekt in die Prognose einfließt?' },
            ] },
            { t:'heading', text:'Aufgabe 4: Forecasting-Methoden einordnen' },
            { t:'note', text:'30 Minuten' },
            { t:'checklist', items:[
              { title:'Methoden erklären', text:'Erkläre kurz die drei Methoden: gewichtete Pipeline, historischer Trend, Bottom-up gegen Top-down.' },
              { title:'Passende Situation', text:'Ordne jeder Situation die passende Methode zu: schnell aus aktuellen Deals eine Zahl; wenige offene Deals, aber viele Vorjahresdaten; Jahresziel der Führung auf Machbarkeit prüfen.' },
              { title:'Grenzen benennen', text:'Nenne für die gewichtete Pipeline und für den historischen Trend je eine wichtige Grenze.' },
            ] },
            { t:'heading', text:'Aufgabe 5: Vom Forecast zur Entscheidung' },
            { t:'note', text:'30 Minuten' },
            { t:'checklist', items:[
              { title:'Nutzen erklären', text:'Warum ist ein Forecast für ein Vertriebsteam wichtig? Nenne zwei konkrete Entscheidungen, die auf einer Prognose aufbauen.' },
              { title:'Forecast-Review', text:'Was passiert in einem Forecast-Review, und warum ist es sinnvoll, die Einschätzung des Teams mit der reinen Rechnung zu vergleichen?' },
              { title:'Lücke zum Ziel', text:'Der Forecast liegt unter dem Monatsziel. Nenne zwei sinnvolle Maßnahmen und eine, die du eher vermeiden solltest.' },
            ] },
            { t:'heading', text:'Bonusaufgabe 6: Deine Prognose ehrlich halten' },
            { t:'note', text:'30 Minuten' },
            { t:'checklist', items:[
              { title:'Prognosen ehrlich halten', text:'Beschreibe, wie du zu niedrig angesetzte und zu optimistische Einschätzungen im Team vermeiden würdest, und nenne zwei konkrete Regeln oder Routinen.' },
            ] },
          ] },
          { eyebrow:'Lösungen 2.4.14', title:'Pipeline Management und Umsatzprognose – Lösungen', pill:'Lösungen 2.4.14', blocks:[
            { t:'heading', text:'Aufgabe 1: Eine gesunde Pipeline verstehen' },
            { t:'checklist', items:[
              { title:'Merkmale', text:'Ausreichende Pipeline-Coverage (Puffer zwischen Ziel und Abschlüssen); aktuelle, realistische Deal-Daten (belastbare Rechenbasis); Bewegung in den Phasen (Deals stecken nicht fest).' },
              { title:'Warnsignale', text:'Viele Deals liegen deutlich länger als üblich in derselben Phase; Abschlussdaten fehlen oder liegen in der Vergangenheit; Beträge wirken geschätzt ohne klare nächste Schritte.' },
              { title:'Pipeline-Coverage', text:'Offener Pipeline-Wert im Verhältnis zum Umsatzziel. Nicht jeder Deal wird gewonnen: Bei 25 % Win Rate braucht man ungefähr das Vierfache des Ziels als Coverage – 1:1 ist kein Puffer, sondern Wunschdenken.' },
            ] },
            { t:'heading', text:'Aufgabe 2: Deal-Daten richtig pflegen' },
            { t:'checklist', items:[
              { title:'Abschlussdatum', text:'Realistisch erwarteter Unterschriftstermin, nicht der Wunschtermin. Fehlt es, fehlt der Deal in der zeitbezogenen Prognose; liegt es in der Vergangenheit, rutscht der Deal aus dem Forecast (klares Hygiene-Signal).' },
              { title:'Betrag und Phase', text:'Beispiel: 20.000 € bei 60 % = 12.000 € Forecast. Wird der Betrag auf 30.000 € geschönt, stehen 18.000 € im Forecast – die Differenz von 6.000 € ist nicht real.' },
              { title:'Karteileichen', text:'Ein Deal ohne echte Aktivität oder realistische Chance, oft mit überfälligem Abschlussdatum. Umgang: requalifizieren oder ehrlich als verloren schließen. Jeder offene Deal braucht einen nächsten Schritt mit Datum, das schafft Verbindlichkeit.' },
            ] },
            { t:'heading', text:'Aufgabe 3: Die Umsatzprognose in HubSpot einordnen' },
            { t:'checklist', items:[
              { title:'Gewichtete Pipeline', text:'HubSpot rechnet pro Deal: Betrag × Abschlusswahrscheinlichkeit der Phase. Beispiel: 10.000 € in einer 60-%-Phase zählt mit 6.000 € zum erwarteten Umsatz.' },
              { title:'Voraussetzungen', text:'Betrag (Ausgangswert), Deal-Phase (liefert die Wahrscheinlichkeit), Abschlussdatum (ordnet den Deal dem richtigen Zeitraum zu) – ein aktueller nächster Schritt macht die Einschätzung zusätzlich prüfbar.' },
            ] },
            { t:'heading', text:'Aufgabe 4: Forecasting-Methoden einordnen' },
            { t:'table', head:['Methode','Stärke','Grenze'], rows:[
              ['Gewichtete Pipeline','Schnell, nah an aktuellen Chancen','Hängt komplett von sauberen Deal-Daten ab'],
              ['Historischer Trend','Hilft bei vielen Vergangenheitsdaten','Erkennt neue Deals oder Saisonalität nicht automatisch'],
              ['Bottom-up / Top-down','Abgleich zeigt Lücken & unrealistische Ziele','Einzeln bleiben beide Sichtweisen unvollständig'],
            ] },
            { t:'checklist', items:[
              { title:'Passende Methode je Situation', text:'Schnelle Zahl aus aktuellen Deals → gewichtete Pipeline. Wenige offene Deals, viele Vorjahresdaten → historischer Trend. Jahresziel auf Machbarkeit prüfen → Top-down mit Bottom-up-Abgleich.' },
            ] },
            { t:'heading', text:'Aufgabe 5: Vom Forecast zur Entscheidung' },
            { t:'checklist', items:[
              { title:'Nutzen', text:'Ressourcen steuern (z. B. mehr Zeit in gefährdete Großdeals) und Budget planen (Kampagnen, Einstellungen, externe Unterstützung).' },
              { title:'Forecast-Review', text:'Fester Termin mit Team und Führung: Deals, Beträge, Phasen, Abschlussdaten und nächste Schritte werden geprüft. Team-Einschätzung gegen Rechnung zu halten verhindert Bauchgefühl, Sandbagging und zu viel Optimismus.' },
              { title:'Forecast unter Monatsziel', text:'Sinnvoll: gefährdete, realistische Deals gezielt voranbringen; neue Pipeline aufbauen. Eher vermeiden: Beträge erhöhen, Abschlussdaten künstlich vorziehen oder Deals ohne Beleg in eine höhere Phase schieben.' },
            ] },
            { t:'heading', text:'Bonusaufgabe 6: Prognose ehrlich halten' },
            { t:'checklist', items:[
              { title:'Vermeidung von Verzerrung', text:'Klare Kriterien pro Deal-Phase festlegen, Forecast auf nachweisbare Kundensignale stützen (Budget bestätigt, Entscheider eingebunden, nächster Termin fixiert), Prognose regelmäßig mit dem Ist vergleichen.' },
              { title:'Zwei Routinen', text:'Wöchentlicher Forecast-Review mit Begründung abweichender Deals; Rückblick pro Monat/Quartal, der Phasen-Wahrscheinlichkeiten an echte Win Rates nachjustiert.' },
            ] },
          ] },
        ]
      },
      'hub-2.7.1': {
        hero: { eyebrow:'HubSpot · TaskSheets & Musterlösungen', title:'2.7.1 · Grundlagen & Bedeutung von KAM', desc:'Als neue KAM-Stelle bei der TechSolutions GmbH analysierst du das Kundenportfolio, rechnest einen Business Case für deine eigene Stelle und grenzt die KAM-Rolle vom klassischen Vertrieb ab.', chips:['Task Sheet','Musterlösung','TechSolutions-Portfolio'] },
        sections: [
          { eyebrow:'Task Sheet 2.7.1', title:'Grundlagen und Bedeutung von KAM', pill:'Task Sheet 2.7.1', blocks:[
            { t:'lead', text:'Die TechSolutions GmbH (85 Mitarbeitende) bietet eine modulare Vertriebssoftware für den Mittelstand an. Du bist die erste dedizierte KAM-Stelle – auf Probe. Geschäftsführer Robert Menge ist skeptisch: „Unsere größten Kunden zahlen doch. Wozu brauchen wir dann noch die extra Betreuung?"' },
            { t:'table', head:['Kunde','ARR (€)','Wachstum','DB-Marge'], rows:[
              ['AutoTech AG','1.240.000','+4 %','31 %'],
              ['BetaLog GmbH','830.000','+18 %','42 %'],
              ['MediCore Kliniken','610.000','+9 %','24 %'],
              ['FinanzPlus AG','480.000','+12 %','9 %'],
              ['Quantum Data GmbH','420.000','+31 %','40 %'],
              ['NordWind Logistik','350.000','+22 %','38 %'],
              ['EcoStart AG','290.000','+65 %','45 %'],
              ['HansaBau AG','260.000','+2 %','15 %'],
              ['StylePoint GmbH','210.000','0 %','55 %'],
              ['GlobalRetail SE','150.000','+8 %','22 %'],
              ['Craftio KG','95.000','+5 %','50 %'],
              ['LocalPrint GmbH','85.000','-6 %','18 %'],
            ] },
            { t:'note', text:'Gesamt-ARR: 5.020.000 €. Alle Zahlen fiktiv, aber realistisch kalibriert.' },
            { t:'heading', text:'Aufgabe 1: Portfolio-Analyse: Wo steckt der Wert wirklich?' },
            { t:'note', text:'60 Minuten' },
            { t:'checklist', items:[
              { title:'Konzentration berechnen', text:'Sortiere die Kunden nach ARR und berechne, wie viel Prozent des Gesamtumsatzes auf die Top 3 bzw. Top 6 Kunden entfallen. Vergleiche mit der 80/20-Regel.' },
              { title:'Absoluten Deckungsbeitrag berechnen', text:'Berechne für jeden Kunden ARR × DB-Marge und erstelle ein zweites Ranking. Welche drei Kunden verändern ihre Position am stärksten?' },
              { title:'Effizienz bewerten', text:'Berechne für die drei auffälligsten Kunden den Deckungsbeitrag pro Betreuungsstunde. Was sagt das über den „teuersten" Kunden im Portfolio?' },
              { title:'Konzentrationsrisiko benennen', text:'Formuliere in 3–4 Sätzen, welches Risiko in der aktuellen Umsatzverteilung steckt.' },
            ] },
            { t:'heading', text:'Aufgabe 2: Business Case: Lohnt sich deine eigene Stelle?' },
            { t:'note', text:'60 Minuten' },
            { t:'lead', text:'Deine KAM-Stelle kostet 95.000 € Vollkosten pro Jahr. Dediziertes KAM senkt laut Branchenstudien den Churn bei Schlüsselkunden um 3–5 Prozentpunkte und erhöht die Upsell-Quote um 10–15 % über zwei Jahre. TechSolutions verliert aktuell 1 von 12 Kunden pro Jahr; zuletzt kündigte ein Kunde mit 380.000 € ARR wegen fehlender Ansprache.' },
            { t:'checklist', items:[
              { title:'Nutzen quantifizieren', text:'Rechne zwei Szenarien (konservativ/optimistisch): Wie viel ARR sichert bzw. gewinnt eine KAM-Stelle pro Jahr, wenn sie die vier wertvollsten Kunden betreut?' },
              { title:'Gegenargumente antizipieren', text:'Formuliere zu den Einwänden „Der Vertrieb macht das doch mit", „Die Großen zahlen doch sowieso" und „95.000 € sind zu teuer" jeweils eine sachliche Entgegnung mit Zahlen.' },
              { title:'Management-Memo schreiben', text:'Verfasse ein Memo an die Geschäftsführung (max. 1 Seite): Kernaussage zuerst, drei Argumente mit Zahlen, dann dein konkreter Vorschlag.' },
            ] },
            { t:'heading', text:'Aufgabe 3: KAM vs. Vertrieb – Rollenkonflikt lösen & CRM aufsetzen' },
            { t:'note', text:'60 Minuten' },
            { t:'lead', text:'Vertriebskollege Timo hat der BetaLog GmbH für einen schnellen Zusatzabschluss zum Quartalsende 18 % Dauerrabatt angeboten, ohne dich einzubinden. Der Deal rettet sein Quartalsziel, drückt aber dauerhaft die Marge deines profitabelsten Wachstumskunden.' },
            { t:'checklist', items:[
              { title:'Interessen analysieren', text:'Stelle Timos Ziele (Abschlussorientierung) und deine KAM-Ziele (Kundenwert, Preisintegrität) gegenüber. Worin besteht der Zielkonflikt?' },
              { title:'Lösungsvorschlag entwickeln', text:'Entwickle einen Vorschlag, der den Abschluss ermöglicht, ohne den Account langfristig zu beschädigen (z. B. befristete Konditionen, Staffelmodell).' },
              { title:'Gespräch vorbereiten', text:'Formuliere die ersten fünf Sätze, mit denen du das Gespräch mit Timo eröffnest.' },
              { title:'HubSpot-Fundament anlegen', text:'Lege die vier umsatzstärksten Kunden als Unternehmen an, ergänze je einen Ansprechpartner und erstelle die Eigenschaft „Account-Tier" (A/B/C).' },
            ] },
            { t:'heading', text:'Bonusaufgabe 4: Kick-off-Pitch vor der Geschäftsführung' },
            { t:'note', text:'90 Minuten' },
            { t:'checklist', items:[
              { title:'Storyline & Pitch', text:'Entwickle aus Aufgabe 1 und 2 eine Argumentationslinie in max. 5 Folien: Wo wir stehen, was auf dem Spiel steht, was KAM verändert, deine ersten 90 Tage, was du brauchst. Visualisiere eine Grafik und trage den Pitch in 5 Minuten laut vor.' },
            ] },
          ] },
          { eyebrow:'Musterlösung 2.7.1', title:'Grundlagen und Bedeutung von KAM – Musterlösung', pill:'Musterlösung 2.7.1', blocks:[
            { t:'heading', text:'Aufgabe 1: Portfolio-Analyse' },
            { t:'table', head:['Gruppe','ARR','Anteil'], rows:[
              ['Top 3 (AutoTech, BetaLog, MediCore)','2.680.000 €','53,4 %'],
              ['Top 6 (+ FinanzPlus, Quantum Data, NordWind)','3.930.000 €','78,3 %'],
              ['Gesamtportfolio','5.020.000 €','100 %'],
            ] },
            { t:'checklist', items:[
              { title:'80/20-Regel trifft nicht zu', text:'Die zwei größten Kunden stellen 41,2 % statt rund 80 %. Selbst die Top 6 erreichen mit 78,3 % knapp die 80-%-Marke, repräsentieren aber die Hälfte des Portfolios.' },
              { title:'Deckungsbeitrag zeigt anderes Bild', text:'FinanzPlus fällt um fünf Plätze (hoher Umsatz, nur 9 % Marge). Craftio steigt um drei Plätze (kleiner Umsatz, 50 % Marge, sehr niedriger Aufwand). HansaBau verliert zwei Plätze.' },
              { title:'Effizienz der auffälligsten Kunden', text:'FinanzPlus: 43.200 € DB bei 492 Jahresstunden = 87,80 €/Stunde – der teuerste Kunde im Portfolio (Rang 4 nach ARR, aber schwache Marge, NPS 4, nur 7 Monate Restlaufzeit). Craftio: 989,58 €/Stunde. HansaBau: 130,00 €/Stunde.' },
              { title:'Konzentrationsrisiko', text:'Top 3 Kunden tragen 53,4 % des ARR; AutoTech allein 24,7 % mit nur 9 Monaten Restlaufzeit. Kundenbindung ist Schutz des bestehenden Geschäfts, nicht Nice-to-have – parallel dürfen margenstarke Wachstumskunden nicht unterbetreut bleiben.' },
            ] },
            { t:'heading', text:'Aufgabe 2: Business Case' },
            { t:'table', head:['Szenario','Churn-Reduktion','Nutzen p.a.','Netto nach Kosten'], rows:[
              ['Konservativ','3 Pp','252.800 €','157.800 €'],
              ['Optimistisch','5 Pp','395.000 €','300.000 €'],
            ] },
            { t:'checklist', items:[
              { title:'Nutzen', text:'Betreute Kunden: AutoTech, BetaLog, MediCore, FinanzPlus (62,9 % des Portfolios). Selbst konservativ übersteigt der Nutzen die Vollkosten der Stelle um das 2,7-Fache; der bereits verlorene Kunde mit 380.000 € ARR hätte die Jahreskosten viermal gedeckt.' },
              { title:'Kernargument im Memo', text:'Vier Accounts stehen für 3,16 Mio. € ARR (62,9 %). Konservativ 94.800 € ARR/Jahr gesichert durch weniger Churn, zusätzlich 158.000–237.000 € Upsell-ARR. Gesamtnutzen 252.800–395.000 € übersteigt die 95.000 € Vollkosten deutlich – Vorschlag: Freigabe der Stelle, verbindliche Mitarbeit der Fachbereiche, monatliches Steering.' },
            ] },
            { t:'heading', text:'Aufgabe 3: KAM und Vertrieb zusammenbringen' },
            { t:'checklist', items:[
              { title:'Zielkonflikt', text:'Timo schützt kurzfristig sein Quartalsziel, KAM schützt Preisintegrität und langfristigen Kundenwert – der Konflikt liegt im Zeithorizont, nicht in schlechter Absicht.' },
              { title:'Tragfähiger Vorschlag', text:'18 % Einführungsrabatt nur für 12 Monate auf das neue Modul, dafür 24 Monate Vertragsverlängerung und ein Staffelmodell (ab Jahr 2 max. 8 % Rabatt). So erhält Timo einen abschließbaren Deal, BetaLog einen kalkulierbaren Einstieg, TechSolutions schützt die Marge langfristig.' },
              { title:'HubSpot-Fundament', text:'Die vier umsatzstärksten Kunden als Unternehmen angelegt, Account-Tier A für AutoTech, BetaLog und FinanzPlus, B für MediCore, jeweils mit Ansprechpartner und Notiz zur wichtigsten Erkenntnis aus Aufgabe 1.' },
            ] },
            { t:'heading', text:'Bonusaufgabe 4: Kick-off-Pitch' },
            { t:'checklist', items:[
              { title:'5-Folien-Storyline', text:'Wo wir stehen (62,9 % ARR an vier Accounts) → Was auf dem Spiel steht (380.000-€-Churn bereits passiert) → Was KAM verändert (252.800–395.000 € Nutzen p. a.) → Erste 90 Tage (Stakeholder-Maps, Account-Pläne, QBRs) → Was ich brauche (Mandat, Teamzugang, monatliches Steering).' },
            ] },
          ] },
        ]
      },
      'hub-2.7.2': {
        hero: { eyebrow:'HubSpot · TaskSheets & Musterlösungen', title:'2.7.2 · KAM-Strategie & Auswahl der Schlüsselkunden', desc:'Du entwickelst ein gewichtetes Scoring-Modell für das TechSolutions-Portfolio, testest seine Belastbarkeit und vertrittst deine Auswahl auch gegen Widerstand von oben.', chips:['Task Sheet','Musterlösung','Scoring-Modell'] },
        sections: [
          { eyebrow:'Task Sheet 2.7.2', title:'KAM Strategie & Auswahl der Schlüsselkunden', pill:'Task Sheet 2.7.2', blocks:[
            { t:'lead', text:'Grundlage ist weiterhin das TechSolutions-Portfolio aus 2.7.1. Zusatzinfo: GlobalRetail SE ist eine bekannte Handelsmarke, die Robert Menge in jedem Kundengespräch erwähnt.' },
            { t:'heading', text:'Aufgabe 1: Gewichtete Scorecard entwickeln und anwenden' },
            { t:'note', text:'60 Minuten' },
            { t:'checklist', items:[
              { title:'Kriterien definieren', text:'Wähle mindestens 5 Kriterien (z. B. ARR, Wachstum, DB-Marge, NPS, Betreuungsaufwand, Restlaufzeit) plus mindestens ein qualitatives Kriterium (Referenzwert, strategischer Fit).' },
              { title:'Gewichtung festlegen', text:'Verteile 100 % auf deine Kriterien. Begründe, warum dein wichtigstes Kriterium das höchste Gewicht bekommt.' },
              { title:'Scoring durchführen', text:'Bewerte alle 12 Kunden je Kriterium auf einer Skala von 1–5 und berechne den gewichteten Gesamtscore. Achtung: hoher Betreuungsaufwand und lange Restlaufzeit sollten invertiert (negativ) bewertet werden.' },
              { title:'Schwelle ziehen', text:'Lege begründet fest, ab welchem Score ein Kunde Key Account wird. Wie viele Key Accounts kann eine KAM-Stelle realistisch betreuen?' },
            ] },
            { t:'heading', text:'Aufgabe 2: Sensitivitätsanalyse & Portfolio-Matrix' },
            { t:'note', text:'60 Minuten' },
            { t:'checklist', items:[
              { title:'Stresstest rechnen', text:'Verändere die Gewichtung in zwei Szenarien: „Wachstum zählt doppelt" und „Profitabilität zählt doppelt". Welche Kunden fallen heraus, welche kommen neu hinein?' },
              { title:'Wackelkandidaten identifizieren', text:'Benenne 1–2 Kunden, deren Einstufung stark von der Gewichtung abhängt, und entscheide dich begründet final.' },
              { title:'Portfolio-Matrix bauen', text:'Erstelle eine 2×2-Matrix mit den Achsen Kundenattraktivität (Score) und Beziehungsstärke (aus NPS und Restlaufzeit). Beschrifte die vier Quadranten mit einer Betreuungsstrategie.' },
            ] },
            { t:'heading', text:'Aufgabe 3: De-Selektion & der Konflikt mit dem Chef' },
            { t:'note', text:'60 Minuten' },
            { t:'lead', text:'Robert Menge schreibt: „GlobalRetail muss auf die Key-Account-Liste – das ist unsere bekannteste Marke. Und FinanzPlus bitte auch, die beschweren sich sonst bei mir persönlich." Dein Scoring sagt bei beiden etwas anderes.' },
            { t:'checklist', items:[
              { title:'De-Selektion begründen', text:'Wähle die zwei Kunden mit dem schwächsten Gesamtbild und definiere ein konkretes Downgrade-Betreuungsmodell. Was sparst du an Stunden pro Monat?' },
              { title:'Antwort an die GF schreiben', text:'Verfasse eine E-Mail an Robert Menge (150–250 Wörter): seinen Punkt ernst nehmen, mit Zahlen begründen, eine Alternative für GlobalRetail anbieten.' },
              { title:'HubSpot pflegen', text:'Setze die Eigenschaft „Account-Tier" für alle 12 Unternehmen und erstelle eine gespeicherte Ansicht „Key Accounts (Tier A)".' },
            ] },
            { t:'heading', text:'Bonusaufgabe 4: Auswahlprozess als wiederverwendbares Playbook' },
            { t:'note', text:'90 Minuten' },
            { t:'checklist', items:[
              { title:'Playbook schreiben', text:'Halte auf 1 Seite fest: benötigte Daten und Quellen, Ablauf des Scorings, Entscheider der finalen Liste, Review-Rhythmus, plus zwei Regeln für Grenzfälle.' },
            ] },
          ] },
          { eyebrow:'Musterlösung 2.7.2', title:'KAM Strategie und Auswahl der Schlüsselkunden – Musterlösung', pill:'Musterlösung 2.7.2', blocks:[
            { t:'heading', text:'Aufgabe 1: Gewichtete Scorecard' },
            { t:'table', head:['Kriterium','Gewicht'], rows:[
              ['ARR','25 %'],
              ['DB-Marge','20 %'],
              ['Wachstum','20 %'],
              ['Beziehung / NPS','15 %'],
              ['Referenz- / Strategiewert','10 %'],
              ['Aufwand (invertiert)','10 %'],
            ] },
            { t:'table', head:['Tier','Regel','Kunden'], rows:[
              ['Tier A','Score ab 3,60','BetaLog, Quantum Data, NordWind, EcoStart'],
              ['Tier B','Score 2,75–3,59','AutoTech, MediCore, StylePoint, GlobalRetail, Craftio'],
              ['Tier C','Score unter 2,75','FinanzPlus, HansaBau, LocalPrint'],
            ] },
            { t:'checklist', items:[
              { title:'Begründung der Gewichtung', text:'ARR erhält mit 25 % das höchste Gewicht, da das Konzentrationsrisiko sichtbar bleiben muss. Marge und Wachstum bekommen zusammen 40 %, damit die Auswahl nicht bloß die Umsatzrangliste kopiert.' },
              { title:'Schwelle & Kapazität', text:'Vier Tier-A-Accounts sind für eine KAM-Stelle realistisch (zusammen 64 Stunden/Monat) und lassen echte Account-Pläne zu. AutoTech erhält trotz 1,24 Mio. € ARR keinen A-Status: 38 Stunden Aufwand, nur 4 % Wachstum und mittlerer NPS rechtfertigen keine automatische Premiumbetreuung.' },
            ] },
            { t:'heading', text:'Aufgabe 2: Sensitivitätsanalyse & Portfolio-Matrix' },
            { t:'checklist', items:[
              { title:'Stresstest-Ergebnis', text:'Die vier A-Kunden bleiben in beiden Stresstests (Wachstum bzw. Profitabilität doppelt gewichtet) auf der Liste – die Auswahl ist robust. NordWind (Score 3,65) und StylePoint sind die Wackelkandidaten, bleiben aber final bei A bzw. B.' },
              { title:'Portfolio-Matrix', text:'Ausbauen (attraktiv & starke Beziehung): BetaLog, Quantum Data, NordWind, EcoStart, StylePoint, Craftio. Verteidigen (attraktiv, Beziehung ausbaufähig): AutoTech, MediCore. Effizient halten (geringe Attraktivität, starke Beziehung): GlobalRetail. Prüfen/abgeben: FinanzPlus, HansaBau, LocalPrint.' },
            ] },
            { t:'heading', text:'Aufgabe 3: De-Selektion & Konflikt mit dem Chef' },
            { t:'checklist', items:[
              { title:'De-Selektionsmodell', text:'HansaBau (25 → 8 Std./Monat, Standard-SLA) und LocalPrint (9 → 3 Std./Monat, Self-Service) sparen zusammen 23 Std./Monat, die in QBR-Vorbereitung und Upsell-Roadmaps für die A-Kunden fließen.' },
              { title:'Antwort an Robert Menge', text:'GlobalRetail bleibt Tier B (Score 2,75) – Referenzwert wird über einen halbjährlichen Executive-Check-in und Nutzung als Branchenlogo genutzt, ohne A-Betreuungskosten. FinanzPlus (Score 2,35: 9 % Marge, NPS 4, 55 Tickets/Quartal) erhält statt A-Status einen 90-Tage-Sanierungsplan mit Ticketanalyse, Margenprüfung und Renewal-Gespräch.' },
            ] },
            { t:'heading', text:'Bonusaufgabe 4: Playbook' },
            { t:'checklist', items:[
              { title:'Prozess in vier Schritten', text:'1) Daten & Score (RevOps/KAM, monatlich/quartalsweise). 2) Stresstest (KAM, Quartalsreview). 3) Entscheidung nach Tier-Schwellen (KAM + Vertriebsleitung). 4) Umsetzung im CRM & Review. Grenzfälle: Neukunden unter 2 Quartalen Historie gelten als Tier B; GF-Wunschkunden erhalten Referenz-/Sponsor-Status statt automatischem A-Status.' },
            ] },
          ] },
        ]
      },
      'hub-2.7.3': {
        hero: { eyebrow:'HubSpot · TaskSheets & Musterlösungen', title:'2.7.3 · Key Account Planning & -Prozesse', desc:'Du erstellst einen vollständigen Account-Plan für AutoTech AG, den wichtigsten Kunden von TechSolutions: 25 % des Umsatzes, Vertragsende in 9 Monaten, ein Wettbewerber bereits im Haus.', chips:['Task Sheet','Musterlösung','Account-Plan AutoTech'] },
        sections: [
          { eyebrow:'Task Sheet 2.7.3', title:'Key Account Planning und -Prozesse', pill:'Task Sheet 2.7.3', blocks:[
            { t:'lead', text:'AutoTech AG: Automobilzulieferer, 2.400 Mitarbeitende, 6 Standorte (DE, PL, CZ). ARR 1.240.000 €, Laufzeit endet in 9 Monaten. InsightHub ist nicht im Einsatz, PL/CZ arbeiten noch mit Excel. Warnsignal: Die Tochter in Posen testet seit 2 Monaten den Wettbewerber SalesOne (41 Tickets/Quartal, NPS 7).' },
            { t:'table', head:['Stakeholder','Rolle'], rows:[
              ['Dr. Simone Weber','Leiterin Einkauf – verhandelt das Renewal, hat den SalesOne-Test angestoßen'],
              ['Markus Riedel','IT-Leiter – cloud-skeptisch, genervt von Support-Tickets'],
              ['Jens Brauner','Vertriebsleiter DE – stärkster Fürsprecher'],
              ['Katrin Alvers','CFO – finale Budgetfreigabe über 500 T€'],
              ['Aylin Kaya','Projektleiterin Digitalisierung – verantwortet IT der Auslandsstandorte'],
              ['Petra Sommer','Assistenz der Geschäftsleitung – koordiniert alle Termine'],
            ] },
            { t:'heading', text:'Aufgabe 1: Account-Ziele setzen und Chancen erkennen' },
            { t:'note', text:'60 Minuten' },
            { t:'checklist', items:[
              { title:'Analyse', text:'Wo stecken aktuell die größten Potenziale oder Risiken? Welche Probleme könnten durch TechSolutions-Lösungen gelöst werden und wie viel Umsatzpotenzial steckt darin?' },
              { title:'Ziele festlegen', text:'Formuliere ein Muss-Ziel (was passiert in 9 Monaten?) und mindestens zwei weitere SMART-Ziele mit messbarer Kennzahl und Frühindikator nach 8 Wochen.' },
              { title:'Prioritäten setzen', text:'Entscheide, welches Feld du zuerst angehst, mit Blick auf das Renewal.' },
            ] },
            { t:'heading', text:'Aufgabe 2: Die richtigen Beziehungen aufbauen' },
            { t:'note', text:'60 Minuten' },
            { t:'checklist', items:[
              { title:'Einfluss-Interesse-Karte erstellen', text:'Beurteile alle sechs Personen nach Einfluss, Interesse und Haltung (Fürsprecher/neutral/kritisch), mit besonderem Fokus auf Dr. Weber und Markus Riedel.' },
              { title:'Beziehungsziele setzen', text:'Lege für jede Person fest: Beziehung heute, Zielzustand in 6 Monaten, erste Maßnahme mit Termin.' },
              { title:'Die Lücke schließen', text:'Katrin Alvers entscheidet über das Budget, kennt euch aber nicht. Überlege einen realistischen Weg zu einem Termin, ohne Dr. Weber zu übergehen.' },
              { title:'Nicht von einer Person abhängig sein', text:'Jens Brauner ist der stärkste Fürsprecher, könnte aber das Unternehmen verlassen. Notiere zwei Maßnahmen, damit die Beziehung nicht nur an ihm hängt.' },
            ] },
            { t:'heading', text:'Aufgabe 3: Maßnahmenplan und Umsetzung in HubSpot' },
            { t:'note', text:'60 Minuten' },
            { t:'checklist', items:[
              { title:'Quartalsplan erstellen', text:'Erstelle einen Maßnahmenplan über 3 Quartale bis zum Renewal: Was – Wer intern – Mit wem beim Kunden – Bis wann – Zielbezug. Mindestens 6 Maßnahmen, u. a. SalesOne-Test in Posen und Ticket-Reduktion.' },
              { title:'Risiken und Frühwarnzeichen', text:'Nenne die drei größten Risiken fürs Muss-Ziel, je mit Frühwarnzeichen und Gegenmaßnahme (Plan B).' },
              { title:'In HubSpot eintragen', text:'Lege einen Deal „AutoTech Renewal" und „AutoTech InsightHub" an, die sechs Personen als Kontakte mit Rollen-Notiz und drei Aufgaben mit Fälligkeit – alles mit dem Unternehmen AutoTech AG verknüpft.' },
              { title:'Plan-Dokument fertigstellen', text:'Fasse alles auf max. 2 Seiten zusammen (Ziele → Personen → Maßnahmen → Risiken) und stelle es im Tutorium in 3 Minuten vor.' },
            ] },
            { t:'heading', text:'Bonusaufgabe 4: Der interne Kick-off' },
            { t:'note', text:'90 Minuten' },
            { t:'checklist', items:[
              { title:'Internes Team briefen', text:'Kläre, wen du intern brauchst (Support-Lead, Produktteam, Geschäftsführung), schreibe eine Briefing-Mail (max. 200 Wörter) und bereite dich auf den Einwand „Wir haben keine Zeit für Sonderbehandlung" vor.' },
            ] },
          ] },
          { eyebrow:'Musterlösung 2.7.3', title:'Key Account Planning und -Prozesse – Musterlösung', pill:'Musterlösung 2.7.3', blocks:[
            { t:'heading', text:'Aufgabe 1: Account-Ziele setzen und Chancen erkennen' },
            { t:'checklist', items:[
              { title:'Potenzial- und Risikoanalyse', text:'Gesamtpotenzial rund 284.500 € zusätzliches ARR (+23 %). Größtes Risiko ist nicht die größte Zahl: Der SalesOne-Pilot in Polen (108.000 € Potenzial) ist eine Verdrängung im laufenden Vertrag, kein Cross-Sell – ungestoppt wirkt er sich auf das komplette DE-Renewal aus. InsightHub DE (90.000 € Potenzial) ist der Umsatzhebel mit dem geringsten Risiko.' },
              { title:'SMART-Ziele', text:'Muss-Ziel: Renewal SalesCore + FieldConnect DE ≥ 1.240.000 € ARR bis 16.06.2027. Weitere Ziele: SalesOne-Pilot in Posen ablösen (mind. 30 Lizenzen bis 15.12.2026), Support-Tickets von 41 auf unter 25/Quartal senken, InsightHub-Pilot mit 2 Vertriebsteams starten (90.000 € ARR Deal).' },
              { title:'Priorisierung', text:'Zuerst Polen (SalesOne stoppen) – größtes Risiko fürs Renewal, nicht der größte Umsatzposten. Danach Support-Tickets senken (entzieht Weber ein Verhandlungsargument). Dann InsightHub-Wachstum als positives Signal für die Verhandlung.' },
            ] },
            { t:'heading', text:'Aufgabe 2: Die richtigen Beziehungen aufbauen' },
            { t:'table', head:['Person','Einfluss','Haltung','Rolle im Renewal'], rows:[
              ['Dr. Simone Weber','Hoch','Kritisch','Führt die Verhandlung'],
              ['Markus Riedel','Hoch','Kritisch','Kann technisches Veto einlegen'],
              ['Katrin Alvers','Sehr hoch','Neutral/unbekannt','Finale Budgetfreigabe'],
              ['Jens Brauner','Mittel','Fürsprecher','Interner Multiplikator'],
              ['Aylin Kaya','Mittel','Neutral, gewinnbar','Schlüssel für PL/CZ-Rollout'],
              ['Petra Sommer','Niedrig (formal)','Neutral','Türöffnerin zu Alvers'],
            ] },
            { t:'checklist', items:[
              { title:'Lücke zu Katrin Alvers', text:'Zugang über Petra Sommer als „Wirtschaftlichkeits-Update zum Renewal" einfädeln, gerahmt im Rahmen eines ohnehin stattfindenden Business-Reviews. Dr. Weber wird vorab aktiv informiert, um nicht übergangen zu wirken.' },
              { title:'Nicht von Brauner abhängig sein', text:'Einen zweiten Kontakt in der DE-Vertriebsorganisation aufbauen (Team Lead/Key User) und den Nutzen dokumentieren statt nur mündlich zu wissen (Nutzungszahlen, Statement für QBR-Unterlagen).' },
            ] },
            { t:'heading', text:'Aufgabe 3: Maßnahmenplan und Umsetzung in HubSpot' },
            { t:'table', head:['Deal','Betrag','Phase'], rows:[
              ['AutoTech Renewal','1.240.000 €','Qualified To Buy'],
              ['AutoTech InsightHub','90.000 €','Appointment Scheduled'],
            ] },
            { t:'checklist', items:[
              { title:'Quartalsplan (Auszug)', text:'Ticketursachen-Workshop mit Markus Riedel (30.09.2026); Kickoff SalesCore-Pilot Posen mit Aylin Kaya (09.10.2026); Termin mit Katrin Alvers über Petra Sommer (30.10.2026); InsightHub-Demo für Jens Brauner (15.11.2026); formales Renewal-Angebot (30.04.2027); Unterschrift bis 16.06.2027.' },
              { title:'Größte Risiken', text:'SalesOne setzt sich in Polen durch (Gegenmaßnahme: Eskalation an Kaya, befristetes Einführungsangebot); Riedel bestärkt Weber durch ungelöste Tickets (Gegenmaßnahme: Sonder-SLA); Alvers entscheidet rein kostenbasiert ohne Kontakt (Gegenmaßnahme: Wirtschaftlichkeits-Onepager vorab über Weber).' },
            ] },
            { t:'heading', text:'Bonusaufgabe 4: Der interne Kick-off' },
            { t:'checklist', items:[
              { title:'Antwort auf den Einwand des Support-Leads', text:'„Ich bitte nicht um Dauer-Sonderbehandlung, sondern um einen einmaligen 60-Minuten-Workshop. AutoTech trägt mit 384.400 € den höchsten Deckungsbeitrag im Portfolio – ein Verlust wegen ungelöster Tickets kostet uns ein Vielfaches der Zeit, die der Workshop jetzt braucht."' },
            ] },
          ] },
        ]
      },
      '1.1.1': {
        hero: { eyebrow:'Kapitel 1.1.1 · Lektion 1', title:'Kick-off: Willkommen im Digital Sales Management', desc:'Der Auftakt deiner Weiterbildung: Was digitaler Vertrieb heute bedeutet, wie der Kurs abläuft, mit welchen Tools du arbeitest – und welches Mindset dich durch die nächsten Monate trägt.', chips:['Modul 1 · Orientierung im digitalen Vertrieb','Batch-Kick-off','8,5 Monate · 100 % Online'] },
        sections: [
          { eyebrow:'Abschnitt 01', title:'Was ist digitaler Vertrieb?', lead:'Warum dieser Beruf gerade jetzt so gefragt ist.', pill:'01 · Digitaler Vertrieb', blocks:[
            { t:'quote', label:'Definition', text:'„Digitaler Vertrieb verbindet persönliche Beratung mit digitalen Tools und Kanälen. Er macht Abläufe einfacher, Entscheidungen schneller – und hilft, Kunden genau dort zu erreichen, wo sie heute kaufen.“', author:'Felix Raupach', role:'Gründer · IDVW' },
            { t:'heading', text:'B2B-Käufer kaufen heute hybrid – oder ganz digital' },
            { t:'cards', cols:4, items:[
              { big:'72 %', text:'der B2B-Entscheider bevorzugen Remote-Interaktion oder digitalen Self-Service gegenüber dem klassischen Außentermin.' },
              { big:'39 %', bigTone:'accent', text:'der Käufer geben heute über 500.000 € pro Order über digitale Kanäle aus (2021: 28 %).' },
              { big:'20 %', text:'sind bereit, Bestellungen über 1 Mio. € rein digital zu platzieren.' },
              { big:'10,2', bigTone:'accent', text:'Kanäle nutzen Entscheider im Schnitt während einer Kaufentscheidung.' },
            ] },
            { t:'note', text:'Quelle: McKinsey & Company B2B Pulse Survey 2024.' },
            { t:'heading', text:'Der digitale Umsatzanteil wächst rasant' },
            { t:'cards', cols:3, items:[
              { big:'33 %', title:'2021', text:'Anteil des B2B-Umsatzes über digitale & Remote-Kanäle.' },
              { big:'46 %', title:'2023', text:'+13 Prozentpunkte in nur zwei Jahren.' },
              { big:'56 %', bigTone:'accent', title:'2025e', text:'Prognose – Tendenz weiter steigend.' },
            ] },
            { t:'heading', text:'Was Vertriebler heute können müssen' },
            { t:'cards', cols:2, items:[
              { eyebrow:'Klassischer Außendienst · vor Ort', text:'Persönliche Kommunikation · Reisebereitschaft · Beziehungsaufbau im Termin · Auftreten & Körpersprache · Netzwerken auf Events & Messen · Verhandlung vor Ort.' },
              { eyebrow:'Digitaler / Remote-Vertrieb · hybrid', tone:'teal', text:'Digitale Kommunikation (Mail, Call, Chat) · Selbstorganisation im Home Office · Beziehungsaufbau über virtuelle Kanäle · Online-Präsentation & Demo · LinkedIn & Social Selling · sicherer Umgang mit CRM & Sales-Tools.' },
            ] },
            { t:'note', text:'Was bleibt: echtes Verständnis für Kunden, Kommunikation und Verhandlungsgeschick. Was dazukommt: digitale Tools, Daten, Prozesse – und Arbeiten in hybriden Teams.' },
          ] },
          { eyebrow:'Abschnitt 02', title:'Kursablauf & Curriculum', lead:'Vier aufeinander aufbauende Module vom Quereinsteiger zum Berufseinsteiger.', pill:'02 · Kursablauf', blocks:[
            { t:'cards', cols:2, items:[
              { num:'1', title:'Einführung Digital Sales', rows:[{label:'Dauer', text:'6 Wochen'},{label:'Inhalte', text:'Orientierung im digitalen Vertrieb · Denkweise, Priorisierung & Zusammenarbeit · Verkaufspsychologie & Kommunikation · MS 365 & Google Workspace.'}] },
              { num:'2', title:'Spezialisierung digitale Sales-Tools', rows:[{label:'Dauer', text:'17 Wochen'},{label:'Inhalte', text:'Digitale Tools & Leadsuche · Erstansprache, Qualifizierung & Lead-Mgmt. · ChatGPT · HubSpot & Salesforce CRM Basics · Account Management & Support.'}] },
              { num:'3', title:'Salesforce & Vertriebssteuerung', rows:[{label:'Dauer', text:'9 Wochen'},{label:'Inhalte', text:'Vertiefung Salesforce Sales Cloud · Sales Enablement & Revenue Operations · Recht & Verträge · Teamführung in virtuellen Teams.'}] },
              { num:'4', title:'Arbeitsmarktvorbereitung', rows:[{label:'Dauer', text:'3 Wochen'},{label:'Inhalte', text:'Selbstsicheres Vorstellungsgespräch · erfolgreiche Jobsuche & Direktansprache · überzeugende Bewerbungsmappe.'}] },
            ] },
            { t:'heading', text:'Der Kurs in Zahlen' },
            { t:'cards', cols:3, items:[
              { big:'4', title:'Module', text:'Aufeinander aufbauend.' },
              { big:'175', title:'Lektionen', text:'Online & live mit Lehrteam.' },
              { big:'8,5', title:'Monate', text:'Vollzeit · 35 h / Woche.' },
            ] },
            { t:'heading', text:'Dein Tagesablauf (Montag–Donnerstag)' },
            { t:'table', head:['Zeit','Format'], rows:[
              ['09:00 – 10:30','Vorlesung (1,5 h)'],
              ['10:30 – 12:00','Praxisarbeit 1 (1,5 h)'],
              ['12:00 – 12:45','Tutorium 1 (45 min)'],
              ['12:45 – 13:15','Pause (30 min)'],
              ['13:15 – 16:15','Praxisarbeit 2 (3 h)'],
              ['16:15 – 17:00','Tutorium 2 (45 min)'],
            ] },
            { t:'note', text:'Freitag = Power Friday: Wiederholung, Reflexion und Gruppenprojekte.' },
          ] },
          { eyebrow:'Abschnitt 03', title:'Tools, Ziele & Mindset', pill:'03 · Tools & Mindset', blocks:[
            { t:'heading', text:'Womit wir täglich arbeiten' },
            { t:'cards', cols:4, items:[
              { eyebrow:'Office-Suite', title:'Google Workspace', text:'Mail · Docs · Sheets · Slides.' },
              { eyebrow:'Messenger', title:'Slack', text:'Tägliche Kommunikation.' },
              { eyebrow:'Videocall', title:'Zoom', text:'Live-Vorlesungen & Tutorien.' },
              { eyebrow:'Lernplattform', title:'Google Classroom', text:'Inhalte, Aufgaben, Abgaben.' },
            ] },
            { t:'heading', text:'Was ist das Ziel der Reise?' },
            { t:'cards', cols:3, items:[
              { num:'01', title:'Experte werden', text:'Experte im digitalen Vertrieb werden – inhaltlich und in der Praxis.' },
              { num:'02', title:'Karriere starten', text:'Eine Karriere im digitalen Vertrieb starten – mit klarem Plan, nicht aus Zufall.' },
              { num:'03', title:'Skills nachweisen', text:'Die notwendigen Fähigkeiten gegenüber Arbeitgebern nachweisen können.' },
            ] },
            { t:'heading', text:'Dein Mindset für die nächsten Monate' },
            { t:'checklist', items:[
              { title:'Selbständigkeit', text:'Bevor du um Hilfe bittest, versuchst du immer zuerst, ein Problem selbst zu lösen – Google, Doku, ChatGPT.' },
              { title:'Deine Chance', text:'Nicht jeder bekommt einen Bildungsgutschein. Nutze diese Chance bewusst.' },
              { title:'Resilienz', text:'Der Quereinstieg ist kein Zuckerschlecken. Sei bereit für einen anspruchsvollen Weg – und gib nicht auf.' },
              { title:'Trust the Process', text:'Bei der IDVW arbeiten ausschließlich Experten im Digital Sales. Vertraue dem Konzept.' },
            ] },
          ] },
          { eyebrow:'Zusammenfassung', title:'Key Takeaways', blocks:[
            { t:'checklist', items:[
              { text:'Wir bieten Wissen und Unterstützung – jeder ist für sich selbst verantwortlich.' },
              { text:'Wissen und Erfahrung sind wichtiger als ein Zertifikat.' },
              { text:'Vergleiche dich nicht mit anderen – schau auf dich selbst.' },
              { text:'Zieh für dich persönlich das Maximale aus diesem Kurs.' },
            ] },
          ] },
        ],
      },

      '1.1.2': {
        hero: { eyebrow:'Kapitel 1.1.2 · Lektion 2', title:'Das Tech-Ökosystem & Software-as-a-Service', desc:'In dieser Lektion lernst du, was Software-as-a-Service ausmacht, warum das Modell den B2B-Softwaremarkt dominiert und welche Vertriebs- und Karrierechancen daraus entstehen.', chips:['Modul 1 · Orientierung im digitalen Vertrieb','≈ 90 Minuten','Task Sheet 02'] },
        sections: [
          { eyebrow:'Abschnitt 01', title:'Grundlagen von SaaS', lead:'Was sich hinter dem Modell verbirgt, welche Vorteile es bietet und wie sich der Markt strukturiert.', pill:'01 · Grundlagen von SaaS', blocks:[
            { t:'heading', text:'Was ist Software-as-a-Service?' },
            { t:'quote', label:'Definition', text:'„Software as a Service (SaaS) ist ein Software-Modell, bei dem Anwendungen zentral gehostet und über das Internet als Service bereitgestellt werden.“' },
            { t:'cards', cols:2, items:[
              { eyebrow:'Traditionelle Software', text:'Die Software läuft lokal auf dem Computer des Benutzers.' },
              { eyebrow:'SaaS-Anwendungen', tone:'teal', text:'Die Anwendungslogik läuft zentral in der Cloud.' },
            ] },
            { t:'cards', cols:1, items:[
              { eyebrow:'Geschäftsmodell', text:'Anbieter hosten und warten die Software. Nutzer abonnieren den Service und zahlen eine monatliche oder jährliche Gebühr für den Zugang.' },
            ] },
            { t:'heading', text:'Warum SaaS? Die Schlüsselvorteile' },
            { t:'cards', cols:3, items:[
              { num:'01', title:'Kostenreduktion', text:'Keine großen Vorabinvestitionen in Hardware und Software – Nutzer zahlen für den Zugang über das Internet.' },
              { num:'02', title:'Zugänglichkeit', text:'Zugriff von überall mit Internetverbindung – das fördert Zusammenarbeit und Produktivität in verteilten Teams.' },
              { num:'03', title:'Skalierbarkeit', text:'Unternehmen skalieren ihre Nutzung je nach Bedarf – ohne sich um die zugrunde liegende Infrastruktur zu kümmern.' },
            ] },
            { t:'heading', text:'Geschäftsmodelle im SaaS-Bereich' },
            { t:'cards', cols:3, items:[
              { big:'0 €', title:'Freemium', text:'Basisfunktionen kostenlos, erweiterte Funktionen gegen Gebühr.' },
              { big:'20 €', unit:'/Monat', tone:'teal', badge:'Basis im B2B', title:'Abo', text:'Kunden zahlen regelmäßig (monatlich oder jährlich) für den Zugang zur Software.' },
              { big:'1 €', unit:'/Credit', title:'Nutzungsbasiert', text:'Kosten basieren auf der tatsächlichen Nutzung der Services.' },
            ] },
            { t:'callout', tone:'accent', title:'Beispiel: Tinder kombiniert intelligent alle drei Modelle', cols:3, items:[
              { title:'Freemium', text:'Kostenlos Profile durchsuchen, matchen und Nachrichten senden – das schafft eine breite Nutzerbasis.' },
              { title:'Abo', text:'Gold & Plus – kostenpflichtige Abonnements mit erweiterten Funktionen.' },
              { title:'Pro Nutzung', text:'Boosts & Super-Likes – einzeln kaufbare Zusatzfunktionen.' },
            ] },
            { t:'heading', text:'B2B-SaaS-Landschaft nach Kategorien' },
            { t:'cards', cols:2, items:[
              { title:'Customer Relationship Management (CRM)', tone:'teal', fokus:true, text:'Kundeninteraktionen, Datenanalyse, Vertriebsmanagement.' },
              { title:'Enterprise Resource Planning (ERP)', text:'Integrierte Systeme, Prozesssteuerung, Geschäftsressourcen.' },
              { title:'HR-Management', text:'Mitarbeiterdaten, Gehaltsabrechnung, Talentmanagement.' },
              { title:'Supply Chain Management (SCM)', text:'Lieferkettenoptimierung, Kostenreduktion, Prozessintegration.' },
              { title:'Marketing Automation', text:'Kampagnenmanagement, Lead-Generierung, Kundenengagement.' },
              { title:'Kommunikation & Kollaboration', text:'Teamarbeit, Videokonferenzen, Echtzeitkommunikation.' },
              { title:'Finanz & Buchhaltung', text:'Automatisierte Rechnungsstellung, Buchführung, Finanzberichte.' },
              { title:'Projektmanagement', text:'Projektplanung, Ressourcenverwaltung, Fristenkontrolle.' },
            ] },
            { t:'heading', text:'SaaS in Aktion – verschiedene Branchen' },
            { t:'cards', cols:3, items:[
              { title:'Gesundheitswesen', text:'SaaS verbessert die Patientendatenverwaltung und ermöglicht Fernüberwachung.' },
              { title:'Bildung', text:'SaaS-Lösungen für virtuelle Klassenzimmer und Online-Lernmanagement.' },
              { title:'Transport', text:'Optimierung von Lieferketten und Flottenmanagement durch SaaS.' },
            ] },
          ] },
          { eyebrow:'Abschnitt 02', title:'Einstieg & Karriere im SaaS-Bereich', lead:'Welche Rollen die Branche bietet – und welche Fähigkeiten du für den Einstieg mitbringen solltest.', pill:'02 · Einstieg & Karriere', blocks:[
            { t:'heading', text:'Karrieremöglichkeiten' },
            { t:'cards', cols:3, items:[
              { title:'Vertrieb', rows:[{label:'Aufgaben', text:'Direkter Kundenkontakt, Produktpräsentation, Umsatzgenerierung.'},{label:'Kompetenzen', text:'Kommunikationsstärke, Überzeugungskraft, Kundenorientierung.'}] },
              { title:'Kundenbetreuung', rows:[{label:'Aufgaben', text:'Unterstützung bei der Produktnutzung, Problemlösung, Kundenzufriedenheit.'},{label:'Kompetenzen', text:'Problemlösungsfähigkeit, Empathie, technisches Verständnis.'}] },
              { title:'Produktmanagement', rows:[{label:'Aufgaben', text:'Produktvision entwickeln, Produktlebenszyklus steuern, Marktanalyse.'},{label:'Kompetenzen', text:'Technisches Verständnis, strategisches Denken, Führungsfähigkeit.'}] },
            ] },
            { t:'heading', text:'Welche Skills brauchst du für einen SaaS-Job?' },
            { t:'cards', cols:3, tone:'dark', items:[
              { bignum:'1', title:'Gute Kommunikationsfähigkeiten' },
              { bignum:'2', title:'Beherrschung digitaler Tools' },
              { bignum:'3', title:'Analytisches Denken' },
            ] },
            { t:'note', text:'→ Alle drei Fähigkeiten werden gezielt im Kurs geschult.' },
          ] },
          { eyebrow:'Abschnitt 03', title:'Marktentwicklung von SaaS', lead:'Von der Diskette zur cloud-basierten Dominanz – und wohin sich der Markt bewegt.', pill:'03 · Marktentwicklung', blocks:[
            { t:'heading', text:'Entwicklung von SaaS seit 1980' },
            { t:'cards', cols:4, items:[
              { era:'1980er', text:'Softwarelizenzen wurden auf physischen Medien wie Disketten verkauft.' },
              { era:'1990er', text:'Erste Software und Dienste über das Internet – die ersten Online-Lösungen entstehen.' },
              { era:'2000er', text:'Durchbruch von SaaS durch bessere Webtechnologien und breitere Internetverfügbarkeit.' },
              { era:'2010er – heute', tone:'dark', text:'Dominanz des SaaS-Modells: Verbreitung in alle Softwarekategorien, Integration von KI.' },
            ] },
            { t:'heading', text:'Wachstum & Zukunft des Marktes' },
            { t:'cards', cols:3, items:[
              { big:'257,90 Mrd €', text:'Umsatz im SaaS-Markt im Jahr 2024.' },
              { big:'+7,41 %', bigTone:'accent', text:'Erwartete jährliche Wachstumsrate.' },
              { big:'343,30 Mrd €', text:'Prognostiziertes Marktvolumen bis 2028.' },
            ] },
            { t:'heading', text:'Technologische Trends' },
            { t:'cards', cols:3, items:[
              { title:'KI-Integration', text:'Künstliche Intelligenz automatisiert und personalisiert SaaS-Lösungen, verbessert die Benutzererfahrung und steigert die Effizienz.' },
              { title:'Internet der Dinge (IoT)', text:'Die Integration von SaaS in IoT-Systeme ermöglicht komplexere Vernetzung und smartere Lösungen.' },
              { title:'Erweiterte Mobilität', text:'Zunehmende Verbreitung auf mobilen Geräten erhöht Zugänglichkeit und Flexibilität weltweit.' },
            ] },
          ] },
          { eyebrow:'Zusammenfassung', title:'Recap zur Lektion', blocks:[
            { t:'cards', cols:2, items:[
              { title:'01 · Was ist SaaS', text:'Ein Software-Modell, bei dem Anwendungen über das Internet als Service bereitgestellt werden.' },
              { title:'02 · Vorteile von SaaS', text:'Kosteneffizient, skalierbar und überall zugänglich – im Vergleich zu traditioneller Software.' },
              { title:'03 · Zukunft mit SaaS', text:'SaaS treibt Innovation und Wachstum in vielen Branchen voran – ein wachsender Markt der Zukunft.' },
              { title:'04 · Skills für den Einstieg', text:'Gute Kommunikation, analytisches Denken und ein sicherer Umgang mit digitalen Tools.' },
            ] },
            { t:'task', label:'Aufgabe · Task Sheet 02', title:'Deine Lernziele', goals:[
              'Grundlagen und Vorteile von SaaS verstehen.',
              'Alltagsbeispiele für SaaS erkennen.',
              'SaaS-Geschäftsmodelle und Branchenanwendungen verstehen.',
              'Einstieg in den SaaS-Vertrieb vorbereiten.',
            ] },
          ] },
        ],
      },

      '1.1.3': {
        hero: { eyebrow:'Kapitel 1.1.3 · Lektion 3', title:'Sales & Sales Development', desc:'Was Vertrieb wirklich bedeutet, der Unterschied zwischen Inbound und Outbound, der Sales-Development-Prozess und die Rolle des Vertriebs als Wachstumsmotor.', chips:['Modul 1 · Orientierung im digitalen Vertrieb','≈ 90 Minuten','Task Sheet 03'] },
        sections: [
          { eyebrow:'Abschnitt 01', title:'Was ist Sales?', pill:'01 · Was ist Sales?', blocks:[
            { t:'quote', label:'Definition', text:'„Verkauf ist mehr als der Austausch von Waren gegen Geld. Er umfasst die Ermittlung des Kundenbedarfs, die Pflege von Beziehungen und die Überzeugung der Kunden.“' },
            { t:'note', text:'Das übergeordnete Ziel: die Bedürfnisse, Probleme und Wünsche des Kunden verstehen – und passende Lösungen anbieten.' },
            { t:'heading', text:'Inbound vs. Outbound Sales' },
            { t:'cards', cols:2, items:[
              { eyebrow:'Outbound Sales', rows:[{label:'Strategie', text:'Direkte Ansprache durch Anrufe, Mailings und persönliche Meetings.'},{label:'Ziel', text:'Schnelles Generieren von Leads und oft direkter Verkaufsabschluss.'}] },
              { eyebrow:'Inbound Sales', tone:'teal', rows:[{label:'Strategie', text:'Blogs, soziale Medien, E-Books und Webinare, um Interessenten anzuziehen.'},{label:'Ziel', text:'Aufbau von Beziehungen & Vertrauen, bevor ein direkter Verkaufsanruf erfolgt.'}] },
            ] },
            { t:'note', text:'In der Praxis werden im Bestfall beide Ansätze parallel genutzt.' },
            { t:'heading', text:'Vergleich im Detail' },
            { t:'table', head:['','Outbound','Inbound'], rows:[
              ['Vorteile','Kontrolle über den Prozess und schnellere Ergebnisse.','Kosteneffizienz und höhere Lead-Qualität, da Kunden selbst Interesse zeigen.'],
              ['Herausforderungen','Hohe Kosten, niedrige Antwortraten bei unaufgeforderten Angeboten.','Längere Sales-Cycles, starke Abhängigkeit von der Content-Qualität.'],
              ['Zielgruppe','Erreicht auch Kunden, die nicht aktiv suchen – größeres Feld.','Zieht Kunden an, die aktiv nach Lösungen suchen und besser informiert sind.'],
              ['Kommunikation','Kaltakquise, E-Mails und Direktwerbung.','Blogs, Videos und soziale Medien.'],
            ] },
          ] },
          { eyebrow:'Abschnitt 02', title:'Der Sales-Development-Prozess', pill:'02 · Sales Development', blocks:[
            { t:'quote', label:'Sales Development', text:'„Sales Development ist ein prozessorientierter Ansatz zur Identifikation und Entwicklung neuer Geschäftschancen.“' },
            { t:'heading', text:'Die 8 Schritte des SD-Prozesses' },
            { t:'phases', groups:[
              { abbr:'SDR', role:'Sales Development Representative', range:'Phase 1–3', tone:'teal', steps:[
                { num:'01', title:'Prospecting', text:'Identifizierung potenzieller Kunden.' },
                { num:'02', title:'Qualification', text:'Bewertung der Passgenauigkeit des Leads.' },
                { num:'03', title:'Discovery', text:'Recherche zu Kundenbedürfnissen.' },
              ] },
              { abbr:'AE', role:'Account Executive', range:'Phase 4–6', tone:'slate', steps:[
                { num:'04', title:'Pitch', text:'Präsentation des Angebots.' },
                { num:'05', title:'Objection Handling', text:'Umgang mit Einwänden.' },
                { num:'06', title:'Closing', text:'Abschluss des Geschäfts.' },
              ] },
              { abbr:'CSM', role:'Customer Success Manager', range:'Phase 7–8', tone:'plum', steps:[
                { num:'07', title:'Follow-up', text:'Nachfassen zur Kundenzufriedenheit.' },
                { num:'08', title:'Check-in', text:'Regelmäßige Beziehungspflege.' },
              ] },
            ] },
            { t:'note', text:'Der Prozess läuft nicht immer linear ab und variiert von Unternehmen zu Unternehmen – die Phasen gehen fließend von SDR über Account Executive bis zum Customer Success Manager über.' },
            { t:'heading', text:'Zusammenarbeit mit anderen Bereichen' },
            { t:'cards', cols:3, items:[
              { title:'Marketing', text:'Schafft Interesse und Bewusstsein für das Produkt, um potenzielle Kunden anzuziehen.' },
              { title:'Sales (Vertrieb)', text:'Verkauft Produkte oder Dienstleistungen und generiert direkte Umsätze.' },
              { title:'Customer Support', text:'Beantwortet Anfragen, löst Probleme und sichert die Kundenzufriedenheit.' },
            ] },
          ] },
          { eyebrow:'Abschnitt 03', title:'Die Relevanz von Sales', pill:'03 · Relevanz', blocks:[
            { t:'heading', text:'Sales: der Motor des Unternehmenserfolgs' },
            { t:'cards', cols:2, mono:true, items:[
              { title:'Umsatzsteigerung', text:'SDRs verkaufen an die richtige Zielgruppe und stehen ständig mit Kunden in Kontakt – das steigert den Umsatz.' },
              { title:'Produkt-/Markt-Fit', text:'Der Umsatz steigt, wenn das richtige Produkt mit der richtigen Marktstrategie kombiniert wird.' },
              { title:'Schnelleres Wachstum', text:'Das Wachstum einer Firma hängt stark vom Erfolg des Vertriebs ab – mehr Verkäufe, mehr Profitabilität.' },
              { title:'Gute Kundenbeziehungen', text:'Gute Verkäufer erhöhen Kundenzufriedenheit und Loyalität.' },
            ] },
          ] },
          { eyebrow:'Zusammenfassung', title:'Recap zur Lektion', blocks:[
            { t:'cards', cols:2, items:[
              { title:'01 · Inbound vs. Outbound', text:'Outbound geht aktiv auf Kunden zu, Inbound gewinnt Interessenten indirekt.' },
              { title:'02 · Zusammenarbeit intern', text:'Der Vertrieb arbeitet eng mit Marketing und Customer Support zusammen.' },
              { title:'03 · Sales Development', text:'Ein Prozess von der Ansprache bis zum Closing, in dem Kunden schrittweise aufgebaut werden.' },
              { title:'04 · Relevanz von Sales', text:'Sales ist der Wachstumsmotor und die direkte Verbindung zum Markt.' },
            ] },
            { t:'task', label:'Aufgabe · Task Sheet 03', title:'Deine Lernziele', goals:[
              'Sales-Methoden verstehen (Inbound vs. Outbound).',
              'Zusammenarbeit von Sales mit anderen Abteilungen kennen.',
              'Den Sales-Development-Prozess kennenlernen.',
              'Die Relevanz von Vertrieb im Unternehmen verstehen.',
            ] },
          ] },
        ],
      },

      '1.1.4': {
        hero: { eyebrow:'Kapitel 1.1.4 · Lektion 4', title:'Aufgaben & Erfolgsfaktoren', desc:'Die sechs Erfolgsfaktoren im digitalen Vertrieb, die Rollen im Sales-Team und wie ein typischer Tag eines SDR aussieht.', chips:['Modul 1 · Orientierung im digitalen Vertrieb','≈ 90 Minuten','Task Sheet 04'] },
        sections: [
          { eyebrow:'Abschnitt 01', title:'6 Erfolgsfaktoren im digitalen Vertrieb', pill:'01 · Erfolgsfaktoren', blocks:[
            { t:'cards', cols:3, whiteCards:true, items:[
              { num:'01', title:'Aufbau von Kundenbeziehungen', text:'Kundenzufriedenheit als Priorität – exzellenter Service, Transparenz und Verlässlichkeit.' },
              { num:'02', title:'Kundenprobleme verstehen', text:'Als SDR durch aktive Gespräche und Fragen die echten Bedürfnisse identifizieren.' },
              { num:'03', title:'Lösungen verkaufen', text:'Lösungen verkaufen statt Produkte erklären – das schafft Bindung und Zufriedenheit.' },
              { num:'04', title:'Einwände professionell behandeln', text:'Typische Einwände souverän und wertschätzend auflösen.' },
              { num:'05', title:'Verkaufschancen erkennen', text:'Kaufsignale in Gesprächen erkennen und gezielt nutzen.' },
              { num:'06', title:'Kommunikation', text:'Durchsetzungsvermögen, Authentizität, Empathie, Klarheit und aktives Zuhören.' },
            ] },
            { t:'heading', text:'Kreislauf der Kundenzufriedenheit' },
            { t:'cycle', tone:'teal', center:'Kundenzufriedenheit', steps:[
              { title:'Kundenzufriedenheit', text:'Hohe Zufriedenheit als Ausgangspunkt.' },
              { title:'Bindung & Loyalität', text:'Zufriedene Kunden bleiben und kaufen erneut.' },
              { title:'Markenreputation', text:'Loyalität stärkt das Ansehen der Marke.' },
              { title:'Weiterempfehlungen', text:'Gute Reputation erzeugt positive Empfehlungen.' },
              { title:'Umsatz & Gewinn', text:'Mehr Empfehlungen steigern Umsatz und Gewinn.' },
            ] },
            { t:'heading', text:'Fragen statt pitchen: Kundenprobleme verstehen' },
            { t:'dialog', turns:[
              { speaker:'Sophie · SDR', tone:'a', text:'Vielen Dank für Ihre Anfrage zu unserer CRM-Software. Können Sie mir mehr über Ihr Unternehmen und Ihre aktuellen Herausforderungen erzählen?' },
              { speaker:'Herr Müller · Kunde', tone:'q', text:'Wir sind ein mittelständisches Handelsunternehmen und haben Schwierigkeiten, den Überblick über unsere Kundeninteraktionen zu behalten. Unser System ist zu kompliziert und ineffizient.' },
            ] },
            { t:'note', text:'Fragen > Pitchen: Wer zuerst versteht, verkauft passgenauer.' },
            { t:'heading', text:'Kommunikation als Erfolgsfaktor' },
            { t:'cards', cols:3, items:[
              { title:'Durchsetzungsvermögen' },
              { title:'Authentizität' },
              { title:'Offenheit' },
              { title:'Empathie' },
              { title:'Klarheit' },
              { title:'Aktives Zuhören' },
            ] },
          ] },
          { eyebrow:'Abschnitt 02', title:'Sales-Team-Strukturen', pill:'02 · Team-Strukturen', blocks:[
            { t:'heading', text:'Rollen im digitalen Sales-Team' },
            { t:'table', head:['Rolle','Aufgaben','Ziel'], rows:[
              ['SDR – Sales Development Rep','Lead-Generierung, Erstkontakt, Qualifizierung von Leads.','Qualifizierte Leads für Account Executives bereitstellen.'],
              ['BDR – Business Development Rep','Identifikation von Geschäftschancen, Marktforschung, Netzwerkaufbau.','Langfristige Beziehungen & strategische Partnerschaften entwickeln.'],
              ['AE – Account Executive','Verhandlungen führen, Verkäufe abschließen, Kundenbetreuung im Verkaufszyklus.','Abschlüsse erzielen und Umsatz generieren.'],
              ['CSM – Customer Success Manager','Nachbetreuung, Kundenzufriedenheit, Up- & Cross-Selling.','Langfristige Kundenbeziehungen und Kundentreue.'],
              ['Sales Team Manager','Überwachung des Teams, strategische Planung, Zielerreichung.','Das Team zur Erreichung der Verkaufsziele führen.'],
            ] },
            { t:'note', text:'SDRs bringen eingehende Leads durch den Prozess, BDRs schaffen strategisch neue Leads. Für jeden Abschluss erhalten sie anteilig Provision.' },
          ] },
          { eyebrow:'Abschnitt 03', title:'Der Alltag eines SDR', pill:'03 · SDR-Alltag', blocks:[
            { t:'heading', text:'Ein typischer Tag' },
            { t:'table', head:['Zeit','Aktivität'], rows:[
              ['08:00','Arbeitsbeginn & Tagesplanung'],
              ['09:00','Prospecting & Lead-Generierung'],
              ['10:30','Follow-ups & Kundenanrufe'],
              ['12:30','Team-Meeting & Status-Updates'],
              ['13:30','Follow-up & Nachverfolgung'],
              ['14:30','Lead-Qualifizierung & CRM-Updates'],
              ['15:30','Strategische Planung & Weiterbildung'],
              ['16:45','Team-Sync & Feedback-Runde'],
              ['17:30','Aufgaben abschließen & nächsten Tag vorbereiten'],
            ] },
            { t:'heading', text:'Erfolgsfaktoren im SDR-Alltag' },
            { t:'cards', cols:3, items:[
              { title:'Struktur & Planung', text:'Ein effektiver Tagesablauf maximiert die Produktivität durch Priorisierung und Zeitmanagement.' },
              { title:'Kundenfokussierung', text:'SDRs agieren als Berater, die Kunden bei der Lösung ihrer Probleme unterstützen.' },
              { title:'Effektive Kommunikation', text:'Gezielte Kommunikation über E-Mail, Telefon und soziale Medien ist entscheidend.' },
            ] },
          ] },
          { eyebrow:'Zusammenfassung', title:'Aufgabe', blocks:[
            { t:'task', label:'Aufgabe · Task Sheet 04', title:'Deine Lernziele', goals:[
              'Die sechs Erfolgsfaktoren im digitalen Vertrieb anwenden.',
              'Rollen im Sales-Team unterscheiden (SDR, BDR, AE, CSM).',
              'Den Alltag und die Erfolgsfaktoren eines SDR nachvollziehen.',
              'Lösungen statt Produkte verkaufen.',
            ] },
          ] },
        ],
      },

      '1.2.1': {
        hero: { eyebrow:'Kapitel 1.2.1 · Lektion 1', title:'Widerstandsfähigkeit & Mindset', desc:'Warum ein Growth Mindset im Vertrieb über Erfolg entscheidet: der Unterschied zu einem Fixed Mindset, wie du Feedback zum Wachstumswerkzeug machst, welche Rolle Grit spielt – und wie Team, Ziele und Mentoren dich tragen.', chips:['Modul 1 · Denkweise & Priorisierung','≈ 90 Minuten','Task Sheet 1.2.1'] },
        sections: [
          { eyebrow:'Abschnitt 01', title:'Grundlagen des Growth Mindsets', lead:'Was Resilienz und Mindset im Vertrieb bedeuten – und warum sich beides trainieren lässt.', pill:'01 · Growth Mindset', blocks:[
            { t:'cards', cols:2, items:[
              { eyebrow:'Resilienz im Vertrieb', tone:'teal', text:'Die Fähigkeit, sich schnell von Rückschlägen zu erholen, Herausforderungen zu meistern und sich an verändernde Umstände anzupassen.' },
              { eyebrow:'Mindset', text:'Ein resilientes Mindset fördert eine positive Einstellung zu Herausforderungen und betrachtet Fehler als Lernmöglichkeit – nicht als Niederlage.' },
            ] },
            { t:'heading', text:'Warum ein Wachstums-Mindset als SDR?' },
            { t:'cards', cols:3, items:[
              { title:'Anpassungsfähigkeit', text:'In einer schnelllebigen Tech-Industrie ständig dazulernen und mitgehen.' },
              { title:'Umgang mit Ablehnung', text:'Ein „Nein“ im Vertriebsalltag nicht persönlich nehmen.' },
              { title:'Lernbereitschaft', text:'Offen bleiben für neue Vertriebstechniken und Produkte.' },
              { title:'Schwierige Situationen', text:'Herausforderungen als Teil des Jobs annehmen.' },
              { title:'Zusammenarbeit', text:'Offene Kommunikation und Teamgeist leben.' },
              { title:'Führung entwickeln', text:'Durch kontinuierliche Selbstverbesserung wachsen.' },
            ] },
            { t:'heading', text:'Growth Mindset vs. Fixed Mindset' },
            { t:'cards', cols:2, items:[
              { eyebrow:'Growth Mindset', tone:'teal', text:'„Ich habe noch nicht alle Fähigkeiten für den Einstieg als SDR – aber ich kann sie lernen.“ Glaube an Entwicklung durch Anstrengung und Herausforderung.' },
              { eyebrow:'Fixed Mindset', text:'„Ich habe nicht alle Fähigkeiten für den Einstieg als SDR – dann ist das nichts für mich.“ Glaube, dass Fähigkeiten statisch und unveränderlich sind.' },
            ] },
            { t:'note', text:'Meist liegt das persönliche Mindset irgendwo dazwischen. Selbstreflexion ist der erste Schritt: Sehe ich Herausforderungen als Bedrohung oder Chance? Reagiere ich auf Kritik defensiv oder als Lerngelegenheit?' },
            { t:'heading', text:'Schlüsseleigenschaften im Vergleich' },
            { t:'table', head:['','Growth Mindset','Fixed Mindset'], rows:[
              ['Fähigkeiten','Entwickelbar durch Anstrengung und Lernen.','Festgelegt und unveränderlich.'],
              ['Herausforderungen','Werden als Chance zu wachsen angenommen.','Werden aus Angst vor Misserfolg gemieden.'],
              ['Fehler','Lernchance und Teil der Entwicklung.','Negative Reflexion der eigenen Fähigkeiten.'],
              ['Feedback','Wird aktiv gesucht und genutzt.','Wird persönlich genommen, defensiv beantwortet.'],
              ['Erfolg anderer','Inspiriert und motiviert.','Wirkt bedrohlich, erzeugt Neid.'],
            ] },
            { t:'heading', text:'Wie ein Fixed Mindset den Erfolg behindert' },
            { t:'cards', cols:3, items:[
              { title:'Widerstand gegen Wandel', text:'Resistenz gegenüber neuen Methoden erschwert die Anpassung an den Markt.' },
              { title:'Fehlende Resilienz', text:'Ablehnung wird als persönliches Versagen gesehen – Motivation und Leistung sinken.' },
              { title:'Begrenztes Wachstum', text:'Wer Fähigkeiten für unveränderlich hält, lernt langsamer.' },
              { title:'Vermeidung', text:'Herausforderungen werden umgangen – wertvolle Lernerfahrungen gehen verloren.' },
              { title:'Feedback-Blockade', text:'Rückmeldungen wirken wie persönliche Kritik statt Chance.' },
              { title:'Negative Teamdynamik', text:'Erfolge der Kollegen bedrohen – Konkurrenz statt Kooperation.' },
            ] },
            { t:'heading', text:'In 8 Schritten zum Growth Mindset' },
            { t:'flow', tone:'teal', cols:4, steps:[
              { num:'01', title:'Herausforderungen annehmen', text:'Als Chance sehen, besser zu werden.' },
              { num:'02', title:'Hartnäckig bleiben', text:'Nicht aufgeben, wenn es schwer wird.' },
              { num:'03', title:'Feedback nutzen', text:'Konstruktiv verwenden, nicht persönlich nehmen.' },
              { num:'04', title:'Lernorientierung', text:'Auf Lernen fokussieren, nicht nur auf Ergebnisse.' },
              { num:'05', title:'Erfolge anderer feiern', text:'Sich inspirieren lassen und daraus lernen.' },
              { num:'06', title:'Reflektieren', text:'Regelmäßig über Erfahrungen nachdenken.' },
              { num:'07', title:'Flexibel denken', text:'In Möglichkeiten statt in Grenzen denken.' },
              { num:'08', title:'Selbstvertrauen stärken', text:'Realistische Ziele setzen, Erfolge wahrnehmen.' },
            ] },
            { t:'quote', label:'Mindset', text:'„Ich fokussiere mich darauf, eine Herausforderung nach der anderen zu meistern. Ständig zu versuchen, mich selbst zu übertreffen.“', author:'Kobe Bryant', role:'NBA-Legende' },
          ] },
          { eyebrow:'Abschnitt 02', title:'Feedback als Werkzeug für Wachstum', lead:'Ein einfacher Kreislauf verwandelt Rückmeldungen in konkrete Verbesserung.', pill:'02 · Feedback & Grit', blocks:[
            { t:'cycle', tone:'teal', center:'Feedback-Kreislauf', steps:[
              { num:'01', title:'Problem erkennen', text:'Selbst oder durch andere.' },
              { num:'02', title:'Analysieren', text:'Ursachen & Konsequenzen verstehen.' },
              { num:'03', title:'Optionen entwickeln', text:'Lösungswege erarbeiten.' },
              { num:'04', title:'Verpflichten', text:'Sich zur Umsetzung committen.' },
              { num:'05', title:'Bewerten', text:'Leistungsverbesserung messen.' },
            ] },
            { t:'heading', text:'Hartnäckigkeit (Grit) im Vertrieb' },
            { t:'quote', label:'Grit', text:'„Hartnäckigkeit im Vertrieb schlägt Talent um Längen.“', author:'', role:'' },
            { t:'note', text:'Beispiele: Ein Vertriebler, der trotz wiederholter Zurückweisung nicht aufgibt und seine Technik verbessert. Ein Team, das nach Misserfolgen eine neue Strategie entwickelt und seine Erfolgsquote verdoppelt.' },
          ] },
          { eyebrow:'Abschnitt 03', title:'Team, Zielsetzung & Mentoren', lead:'Wachstum passiert selten allein – Umfeld, Ziele und Vorbilder machen den Unterschied.', pill:'03 · Team & Ziele', blocks:[
            { t:'quote', label:'Teamwork', text:'„Talent gewinnt Spiele, aber Teamarbeit und Intelligenz gewinnen Meisterschaften.“', author:'Michael Jordan', role:'NBA-Legende' },
            { t:'heading', text:'Unterstützung im Team' },
            { t:'cards', cols:3, items:[
              { title:'Feedback-Sitzungen', text:'Teams, die sich regelmäßig gegenseitig stärken und voneinander lernen.' },
              { title:'Mentorenprogramme', text:'Junge Vertriebler machen durch direkte Anleitung schnellere Fortschritte.' },
              { title:'Buddy-Programme', text:'Neue Mitarbeiter bekommen für die ersten Monate einen Buddy zur Seite.' },
            ] },
            { t:'heading', text:'Mindset & Teamdynamik' },
            { t:'cards', cols:4, items:[
              { big:'+34 %', text:'höhere Wahrscheinlichkeit für ein starkes Zugehörigkeitsgefühl und Engagement.' },
              { big:'+65 %', bigTone:'accent', text:'höhere Wahrscheinlichkeit, dass Risikobereitschaft gefördert wird.' },
              { big:'+47 %', text:'höhere Wahrscheinlichkeit, Kollegen als vertrauenswürdig zu erleben.' },
              { big:'+65 %', bigTone:'accent', text:'höhere Wahrscheinlichkeit, dass Innovation gefördert wird.' },
            ] },
            { t:'heading', text:'Wie Mentoren & Vorbilder Wachstum fördern' },
            { t:'cards', cols:2, items:[
              { title:'Wissenstransfer', text:'Mentoren teilen Fachwissen und Erfahrung.' },
              { title:'Ermutigung', text:'Sie geben Rückhalt und stärken das Selbstvertrauen.' },
              { title:'Netzwerkzugang', text:'Sie stellen Kontakte her und öffnen Türen.' },
              { title:'Richtungsweisung', text:'Regelmäßiges Feedback hilft, den Weg zu finden.' },
            ] },
            { t:'heading', text:'Effektive Zielsetzung' },
            { t:'cards', cols:3, items:[
              { title:'SMART-Ziele', text:'Spezifisch, Messbar, Erreichbar, Relevant, Zeitgebunden.' },
              { title:'Lern- vs. Leistungsziele', text:'Fokus auf den Prozess des Lernens, nicht nur auf das Endergebnis.' },
              { title:'Teamziele', text:'Kollaborative Ziele fördern Teamarbeit und gemeinsamen Erfolg.' },
            ] },
          ] },
          { eyebrow:'Zusammenfassung', title:'Recap & Aufgabe', blocks:[
            { t:'cards', cols:2, items:[
              { title:'01 · Growth Mindset', text:'Die Überzeugung, dass Fähigkeiten durch Lernen und Anstrengung entwickelt werden.' },
              { title:'02 · Mindset entwickeln', text:'Durch Selbstreflexion, Hartnäckigkeit und Feedback aktiv gefördert.' },
              { title:'03 · Support im Team', text:'Gegenseitige Unterstützung ist der Grundstein für Wachstum und Resilienz.' },
              { title:'04 · Zielsetzung', text:'Klare Ziele helfen, Wachstum zu messen und motiviert zu bleiben.' },
            ] },
            { t:'task', label:'Aufgabe · Task Sheet 1.2.1', title:'Deine Lernziele', goals:[
              'Growth Mindset und Fixed Mindset unterscheiden und ihre Bedeutung für SDRs verstehen.',
              'Eigenes Mindset analysieren, SMART-Ziele setzen und Lernziele priorisieren.',
              'Konstruktives Feedback geben und empfangen sowie Grit gezielt stärken.',
              'Mentoren identifizieren und einen Accountability Partner im Kurs finden.',
            ] },
          ] },
        ],
      },

      '1.2.2': {
        hero: { eyebrow:'Kapitel 1.2.2 · Lektion 2', title:'Selbstvertrauen stärken & Feedback geben', desc:'Wie Selbstvertrauen und Optimismus deine Leistung im Vertrieb tragen, wie du Feedback strukturiert in vier Schritten gibst – und wie du Rückmeldungen souverän annimmst und umsetzt.', chips:['Modul 1 · Denkweise & Priorisierung','≈ 90 Minuten','Task Sheet 1.2.2'] },
        sections: [
          { eyebrow:'Abschnitt 01', title:'Selbstvertrauen in der Karriere', lead:'An die eigenen Fähigkeiten glauben – und warum Optimismus messbar produktiver macht.', pill:'01 · Selbstvertrauen', blocks:[
            { t:'quote', label:'Definition', text:'„Selbstvertrauen bedeutet, an die eigenen Fähigkeiten und Urteile zu glauben. Es ermöglicht, neue Herausforderungen anzunehmen und mit Ablehnung umzugehen.“' },
            { t:'heading', text:'Selbstvertrauen & Erfolg' },
            { t:'cards', cols:2, items:[
              { eyebrow:'Selbstwirksamkeit (Bandura)', tone:'teal', text:'Das Vertrauen in die eigenen Fähigkeiten führt zu besserer Leistung und beruflichem Erfolg.' },
              { eyebrow:'Judge & Bono (2001)', tone:'accent', text:'Nachgewiesener positiver Zusammenhang zwischen Selbstvertrauen, Leistung und Arbeitszufriedenheit.' },
            ] },
            { t:'heading', text:'So stärkst du dein Selbstvertrauen' },
            { t:'cards', cols:4, items:[
              { num:'01', title:'Kleine Ziele setzen', text:'Mit erreichbaren Zielen starten und Erfolge aufbauen.' },
              { num:'02', title:'Positiv denken', text:'Negative Gedanken durch positive Selbstgespräche ersetzen.' },
              { num:'03', title:'Achtsamkeit', text:'Selbstreflexion und Ruhepausen nutzen.' },
              { num:'04', title:'Neues wagen', text:'Neue Dinge ausprobieren, um Ängste zu überwinden.' },
            ] },
            { t:'heading', text:'Optimismus in der Karriere' },
            { t:'cards', cols:2, items:[
              { big:'+37 %', bigTone:'accent', title:'Produktivität', text:'Optimistische Sales-Mitarbeiter sind bis zu 37 % produktiver als pessimistische Kollegen (Seligman, 1991).' },
              { title:'Resilienz & Zufriedenheit', tone:'teal', text:'Optimisten bewältigen Stress besser, erholen sich schneller, sind zufriedener und gehen mehr Risiken ein – das steigert Leistung und Innovation.' },
            ] },
            { t:'note', text:'Optimismus ist die Erwartung, dass gute Dinge geschehen und Ziele erreicht werden können – die Tendenz, in jeder Situation das Beste zu sehen.' },
          ] },
          { eyebrow:'Abschnitt 02', title:'Feedback richtig geben', lead:'Gutes Feedback ist kein Zufall, sondern folgt einem klaren Ablauf.', pill:'02 · Feedback geben', blocks:[
            { t:'flow', tone:'teal', cols:4, steps:[
              { num:'01', title:'Vorbereitung', text:'Überblick verschaffen, objektiv sein, Motivation klären und den richtigen Zeitpunkt abwarten.' },
              { num:'02', title:'Durchführung', text:'Privaten Rahmen schaffen, in Ich-Botschaften sprechen, Perspektiven aufzeigen, Kritik auf Wesentliches beschränken.' },
              { num:'03', title:'Interaktion', text:'Rückfragen stellen, Antworten zulassen, offen im Dialog bleiben.' },
              { num:'04', title:'Nachbereitung', text:'Ergebnisse zusammenfassen, protokollieren und Erfolgskontrolle vereinbaren.' },
            ] },
            { t:'heading', text:'Dos & Don\u2019ts beim Feedback geben' },
            { t:'table', head:['Statt …','Besser …'], rows:[
              ['Ärger Luft machen','Zeitpunkt beachten'],
              ['Persönlich werden','Sachlich bleiben'],
              ['Moralisieren („das geht nicht“)','Objektivieren (Fakten statt Emotionen)'],
              ['Allgemein bleiben','Konkrete Beispiele nennen'],
              ['Pauschalurteile fällen','Ich-Botschaften formulieren'],
              ['Nur Fehler kritisieren','Lösungen vorschlagen'],
            ] },
            { t:'heading', text:'4 häufige Feedback-Fehler' },
            { t:'cards', cols:2, items:[
              { title:'Falsches Verhältnis', text:'Positive und negative Rückmeldungen ausgewogen geben – Sandwich-Kritik vermeiden.' },
              { title:'Schlechter Zeitpunkt', text:'Kein Feedback bei schlechter Laune – neutral und objektiv bleiben.' },
              { title:'Ohne Taktgefühl', text:'Ehrlich und spezifisch, aber nicht verletzend – Fingerspitzengefühl zeigen.' },
              { title:'Ohne Bedacht', text:'Verantwortung für das Feedback übernehmen und Konsequenzen bedenken.' },
            ] },
          ] },
          { eyebrow:'Abschnitt 03', title:'Feedback annehmen & nutzen', lead:'Feedback ist ein Prozess – erst richtig empfangen, dann umsetzen.', pill:'03 · Feedback nutzen', blocks:[
            { t:'flow', tone:'teal', cols:4, steps:[
              { num:'01', title:'Zuhören', text:'Aufmerksam und geduldig – nicht sofort verteidigen, die Botschaft wirken lassen.' },
              { num:'02', title:'Prüfen', text:'Die Kritik ehrlich prüfen: Was ist dran? Wenn zutreffend, annehmen.' },
              { num:'03', title:'Nachfragen', text:'Verstehen, wie die andere Person zur Einschätzung kommt.' },
              { num:'04', title:'Zusammenfassen', text:'Bedanken und in eigenen Worten spiegeln, was angekommen ist.' },
            ] },
            { t:'note', text:'Toxisches Feedback erkennst du daran, dass es verletzend formuliert ist, persönlich angreift, verurteilt statt beurteilt und nur eigene Interessen verfolgt.' },
          ] },
          { eyebrow:'Zusammenfassung', title:'Recap & Aufgabe', blocks:[
            { t:'cards', cols:2, items:[
              { title:'01 · Selbstbewusstsein', text:'Vertrauen in die eigenen Fähigkeiten führt zu besserer Leistung und Erfolg.' },
              { title:'02 · Optimismus', text:'Hilft, gelassener zu sein, und steigert Leistung wie Arbeitszufriedenheit.' },
              { title:'03 · Feedback geben', text:'Sorgfältig planen und durchführen – inklusive Interaktion und Zusammenfassung.' },
              { title:'04 · Feedback erhalten', text:'Zuhören, prüfen, nachfragen, zusammenfassen – dann umsetzen.' },
            ] },
            { t:'task', label:'Aufgabe · Task Sheet 1.2.2', title:'Deine Lernziele', goals:[
              'Selbstvertrauen und Selbstwirksamkeit verstehen und anwenden.',
              'Langfristige Ziele setzen und ihren Einfluss erkennen.',
              'Optimismus im Berufsalltag bewusst fördern.',
              'Effektives Feedback geben und empfangen.',
            ] },
          ] },
        ],
      },

      '1.2.3': {
        hero: { eyebrow:'Kapitel 1.2.3 · Lektion 3', title:'Metrik-Orientierung & Energiemuster', desc:'Warum messbare Zahlen deine Leistung sichtbar machen, wie du mit Metriken Ziele steuerst, welche Kern-Metriken für SDRs zählen – und wie du deine Arbeit an persönliche Energiemuster anpasst.', chips:['Modul 1 · Denkweise & Priorisierung','≈ 90 Minuten','Task Sheet 1.2.3'] },
        sections: [
          { eyebrow:'Abschnitt 01', title:'Einführung zu Metriken', lead:'Erfolge und Fortschritte durch messbare Zahlen bewerten und steuern.', pill:'01 · Metrik-Orientierung', blocks:[
            { t:'quote', label:'Definition', text:'„Metrik-Orientierung bedeutet, Erfolge und Fortschritte durch messbare Zahlen zu bewerten und zu steuern – um konkrete Ergebnisse zu erzielen und die eigene Effizienz zu verbessern.“' },
            { t:'heading', text:'Vorteile der Metrik-Orientierung' },
            { t:'cards', cols:2, items:[
              { eyebrow:'Für den Bewerbungsprozess', tone:'teal', text:'Metriken machen Leistungen im Gespräch greifbar und heben den Lebenslauf mit konkreten Erfolgen hervor.' },
              { eyebrow:'Für den Berufsalltag', tone:'accent', text:'Metriken helfen, Ziele präzise zu definieren, ihre Erreichung zu überwachen und die eigene Effizienz objektiv zu bewerten.' },
            ] },
            { t:'heading', text:'Mit Zahlen statt Floskeln – ein Beispiel' },
            { t:'dialog', turns:[
              { speaker:'Ohne Metriken', tone:'bad', text:'„Ich habe hart daran gearbeitet, die Kundenzufriedenheit in meinem letzten Job zu verbessern.“' },
              { speaker:'Mit Metriken', tone:'a', text:'„Durch gezielte Betreuungsstrategien konnte ich die Kundenzufriedenheitsrate innerhalb eines Jahres um 40 % steigern.“' },
            ] },
            { t:'heading', text:'Kernmetriken für SDRs' },
            { t:'cards', cols:4, items:[
              { title:'Anrufe (Aufwand)', text:'Ein guter Indikator für den Einsatz – vom Listenaufbau bis zur Protokollierung.' },
              { title:'Qualitative Kontakte', tone:'teal', fokus:true, text:'Führender Indikator und bester Ansatzpunkt für Coaching und kontinuierliche Verbesserung.' },
              { title:'Qualifizierte Meetings', text:'Abgeschlossene Meetings, die Standards wie „Zugang zu Entscheidern“ und „Bedarf“ erfüllen.' },
              { title:'Generierte Pipeline', text:'Pipeline in Euro, nach Menge oder generiertem Umsatz – besonders bei transaktionalem Verkauf.' },
            ] },
          ] },
          { eyebrow:'Abschnitt 02', title:'Zeitmanagement', lead:'Wer Zeit begrenzt, arbeitet fokussierter – kleine Techniken mit großer Wirkung.', pill:'02 · Zeitmanagement', blocks:[
            { t:'cards', cols:2, items:[
              { eyebrow:'Strategien', tone:'teal', text:'Zeit pro Aufgabe erfassen, um langsame Bereiche zu finden. Zeitlimits setzen, um schneller zu werden.' },
              { eyebrow:'Parkinsons Gesetz', tone:'accent', text:'Je mehr Zeit man hat, desto länger braucht man. Je weniger Zeit bleibt, umso mehr strengt man sich an.' },
            ] },
            { t:'heading', text:'Exkurs: Die Pomodoro-Technik' },
            { t:'cycle', tone:'teal', center:'25 min + 5 min', steps:[
              { num:'01', title:'Aufgabe wählen', text:'Eine konkrete Aufgabe auswählen und kurz notieren, was zu tun ist.' },
              { num:'02', title:'25 Minuten Fokus', text:'Wecker stellen und ohne Ablenkung durcharbeiten.' },
              { num:'03', title:'5 Minuten Pause', text:'Nach dem Klingeln abhaken und kurz erholen.' },
              { num:'04', title:'Wiederholen', text:'Nach 4 Runden eine längere Pause von 30 Minuten machen.' },
            ] },
          ] },
          { eyebrow:'Abschnitt 03', title:'Persönliche Energiemuster', lead:'Deine Leistung schwankt über den Tag – plane Aufgaben nach deiner Energie.', pill:'03 · Energiemuster', blocks:[
            { t:'heading', text:'Erkenne deine Leistungskurve' },
            { t:'cards', cols:3, items:[
              { title:'Hochphasen', cardBg:'#DCEEE8', cardBorder:'1px solid #BFE0D8', text:'Zwischen 8–11 Uhr und 15–17 Uhr wird die meiste Arbeit geleistet.' },
              { title:'Mittagstief', tone:'teal2', text:'Das „Schnitzelkoma“ zwischen 12–14 Uhr ist normal – Produktivität fällt ab.' },
              { title:'Individuell', tone:'teal3', text:'Durch tägliche Notizen über 2–3 Wochen entdeckst du deine eigene Kurve.' },
            ] },
            { t:'heading', text:'Aufgaben nach Energielevel planen' },
            { t:'table', head:['Zeit / Zustand','Aufgabentyp','Beispiele'], rows:[
              ['08:00 · 1. Hochphase','Kreativ & anspruchsvoll','Strategieplanung, Brainstorming'],
              ['09:30 · Vor 2. Hochphase','Vorbereitung & Planung','Tagesagenda, Prioritäten setzen'],
              ['11:00 · 2. Hochphase','Analytisch & komplex','Datenanalyse, Reports'],
              ['13:00 · Schnitzelkoma','Routineaufgaben','E-Mails, Administration'],
              ['16:00 · 3. Hochphase','Entscheidung & Lösung','Meetings, Verhandlungen'],
              ['21:00 · Abschwung','Reflexion & Planung','Tagesrückblick, Vorbereitung'],
            ] },
            { t:'heading', text:'Strategien für mehr Energie' },
            { t:'cards', cols:3, items:[
              { title:'Gesunder Lebensstil', text:'Ernährung, Bewegung und Schlaf haben großen Einfluss.' },
              { title:'Pausengestaltung', text:'Effektive Pausen zur Energieauffrischung nutzen.' },
              { title:'Entspannung', text:'Techniken wie Meditation und Yoga steigern die Energie.' },
            ] },
          ] },
          { eyebrow:'Zusammenfassung', title:'Recap & Aufgabe', blocks:[
            { t:'cards', cols:2, items:[
              { title:'01 · Metrik-Orientierung', text:'Sorgt für klare, messbare Ziele und unterstützt kontinuierliche Optimierung.' },
              { title:'02 · Metriken für SDRs', text:'Anrufzahlen und Kundeninteraktionen definieren Leistungsziele und steigern Umsatz.' },
              { title:'03 · Energiemanagement', text:'Arbeitslast an Energielevel anpassen – Höchstleistung in produktiven Phasen.' },
              { title:'04 · Top-Performer', text:'Nutzen gezielt Metriken und Feedback, um Strategien laufend anzupassen.' },
            ] },
            { t:'task', label:'Aufgabe · Task Sheet 1.2.3', title:'Deine Lernziele', goals:[
              'Die Bedeutung von Metriken verstehen und anwenden.',
              'Effektives Zeitmanagement erlernen.',
              'Persönliche Energiemuster erkennen und nutzen.',
              'SMART-Ziele setzen und verfolgen.',
            ] },
          ] },
        ],
      },

      '1.2.4': {
        hero: { eyebrow:'Kapitel 1.2.4 · Lektion 4', title:'Prioritäten, Energiemanagement & Gewohnheiten', desc:'Mit dem 80:20-Prinzip Wirkung maximieren, mit Eisenhower-Matrix und ABC-Analyse richtig priorisieren, Energie bewusst managen – und Gewohnheiten gezielt aufbauen oder brechen.', chips:['Modul 1 · Denkweise & Priorisierung','≈ 90 Minuten','Task Sheet 1.2.4'] },
        sections: [
          { eyebrow:'Abschnitt 01', title:'Das 80:20-Prinzip', lead:'Wenige Tätigkeiten liefern den größten Teil der Ergebnisse – finde sie.', pill:'01 · 80:20-Prinzip', blocks:[
            { t:'quote', label:'Pareto-Prinzip', text:'„Mit 20 % Aufwand werden oft 80 % des Ergebnisses erreicht. Die restlichen 20 % des Ergebnisses erfordern dann 80 % des gesamten Aufwands.“' },
            { t:'note', text:'Für SDRs heißt das: auf die 20 % der Tätigkeiten konzentrieren, die 80 % der Ergebnisse liefern.' },
            { t:'heading', text:'Beispiele aus dem Alltag' },
            { t:'cards', cols:2, items:[
              { title:'Vertrieb', text:'80 % des Umsatzes entstehen oft mit nur 20 % der Produkte oder Kunden.' },
              { title:'Job', text:'20 % „Jobmüll“ rauben oft 80 % des Spaßes an der Arbeit.' },
              { title:'Netzwerk', text:'Rund 80 % der Telefonate führen wir mit 20 % der Kontakte.' },
              { title:'Alltag', text:'Nur 20 % der Kleidung tragen wir häufig – der Rest bleibt im Schrank.' },
            ] },
            { t:'heading', text:'Kunden-Priorisierung mit der ABC-Analyse' },
            { t:'cards', cols:3, items:[
              { big:'A', bigColor:'#660000', cardBg:'#F3E3E3', cardBorder:'1px solid #E3C4C4', title:'Hohe Priorität', text:'Hoher Umsatzanteil, entscheidend für den Erfolg – z. B. Schlüsselkunden mit großen Aufträgen.' },
              { big:'B', bigColor:'#990000', cardBg:'#F6E7E7', cardBorder:'1px solid #E8CACA', title:'Mittlere Priorität', text:'Wichtig, aber weniger kritisch – z. B. Standardwaren im regulären Verkauf.' },
              { big:'C', bigColor:'#CC6666', cardBg:'#FBF0F0', cardBorder:'1px solid #EFD8D8', title:'Niedrige Priorität', text:'Geringer Einfluss auf den Gesamterfolg – z. B. Produkte mit geringer Nachfrage.' },
            ] },
          ] },
          { eyebrow:'Abschnitt 02', title:'Priorisierung mit der Eisenhower-Matrix', lead:'Vier Quadranten trennen das Wichtige vom bloß Dringenden.', pill:'02 · Eisenhower-Matrix', blocks:[
            { t:'quote', label:'Dwight D. Eisenhower', text:'„I have two kinds of problems, the urgent and the important. The urgent are not important, and the important are never urgent.“' },
            { t:'cards', cols:2, items:[
              { eyebrow:'Wichtig & dringend', tone:'red', flags:{wichtig:true,dringend:true}, title:'Sofort erledigen', text:'Klare Deadline und direkter Einfluss – z. B. die Kundenpräsentation für nächste Woche.' },
              { eyebrow:'Wichtig, nicht dringend', tone:'teal', flags:{wichtig:true,dringend:false}, title:'Terminieren', text:'Wichtig für langfristigen Erfolg – z. B. Strategieplanung fürs nächste Jahr oder täglich 30 Min. Sport.' },
              { eyebrow:'Dringend, nicht wichtig', tone:'amber', flags:{wichtig:false,dringend:true}, title:'Delegieren', text:'Schnelle Reaktion nötig, aber geringer strategischer Wert – z. B. E-Mails checken.' },
              { eyebrow:'Weder noch', tone:'green', flags:{wichtig:false,dringend:false}, title:'Eliminieren', text:'Kaum Einfluss auf die Arbeit – z. B. kaputtes Licht reparieren lassen.' },
            ] },
          ] },
          { eyebrow:'Abschnitt 03', title:'Energie-Management', lead:'Zeit ist konstant, Energie nicht – plane deine Kraft bewusst.', pill:'03 · Energie-Management', blocks:[
            { t:'note', text:'Zeit-Energie-Paradoxon: Wir überschätzen unsere Energie und unterschätzen den Aufwand. Oft ist eine Aufgabe zehnmal so aufwendig wie zunächst gedacht.' },
            { t:'heading', text:'6 Strategien für mehr Energie' },
            { t:'cards', cols:3, items:[
              { num:'01', title:'Schlaf optimieren', text:'7–9 Stunden sind ideal – Schlafmangel senkt Leistung und Konzentration.' },
              { num:'02', title:'Bewegung & Pausen', text:'Nach 90 Min. Arbeit 10–15 Min. Pause, nach mehreren Phasen ein Spaziergang.' },
              { num:'03', title:'Smartphone-Nutzung', text:'Feste „Nicht stören“-Zeiten setzen und Bildschirmzeit vor dem Schlaf vermeiden.' },
              { num:'04', title:'Realistische Ziele', text:'SMART-Ziele setzen, die machbar sind – das steigert Motivation und mindert Stress.' },
              { num:'05', title:'Produktive Routinen', text:'Gute Gewohnheiten automatisieren wiederkehrende Prozesse und sparen Energie.' },
              { num:'06', title:'Intelligente Planung', text:'Time-Blocking, Tagesplanung am Vorabend und Pomodoro kombinieren.' },
            ] },
          ] },
          { eyebrow:'Abschnitt 04', title:'Gewohnheiten im Arbeitsalltag', lead:'Ein Großteil unseres Handelns läuft automatisch – nutze das für dich.', pill:'04 · Gewohnheiten', blocks:[
            { t:'quote', label:'Gerald Zaltman', text:'„Bis zu 95 % der täglichen Entscheidungen werden unbewusst getroffen.“', author:'Gerald Zaltman', role:'Sozialpsychologe' },
            { t:'heading', text:'Der Kreislauf der Routine' },
            { t:'cycle', tone:'teal', center:'Gewohnheits-schleife', steps:[
              { num:'01', title:'Auslöser', text:'Erinnerung zur täglichen Kundenrecherche.' },
              { num:'02', title:'Handlung', text:'Recherche & Kontaktaufnahme mit 20 neuen potenziellen Kunden.' },
              { num:'03', title:'Belohnung', text:'Gefühl der Erfüllung und Anerkennung durch den Teamleiter.' },
              { num:'04', title:'Routine', text:'Die tägliche Recherche wird zur festen Gewohnheit.' },
            ] },
            { t:'heading', text:'Gewohnheiten ändern in 8 Schritten' },
            { t:'flow', tone:'teal', cols:4, steps:[
              { num:'01', title:'Erkennen', text:'Die schlechte Gewohnheit klar benennen.' },
              { num:'02', title:'Trigger finden', text:'Herausfinden, was sie auslöst.' },
              { num:'03', title:'Alternative wählen', text:'Eine gesunde Ersatzhandlung finden.' },
              { num:'04', title:'Ersetzen', text:'Den Freiraum mit der neuen Gewohnheit füllen.' },
              { num:'05', title:'Belohnen', text:'Kleine Erfolge feiern.' },
              { num:'06', title:'Unterstützer suchen', text:'Fortschritte teilen, sozialen Rückhalt nutzen.' },
              { num:'07', title:'Versuchungen meiden', text:'Auslöser für Rückfälle entfernen.' },
              { num:'08', title:'Disziplin üben', text:'Konsequent bleiben, auch wenn es schwerfällt.' },
            ] },
            { t:'note', text:'Eine Gewohnheit bildet sich in 30–90 Tagen. Wer sie 12–18 Monate verfolgt, behält sie vermutlich ein Leben lang.' },
            { t:'heading', text:'Technologische Unterstützung' },
            { t:'cards', cols:3, items:[
              { title:'Google Calendar', text:'Termine und Erinnerungen erleichtern Planung und Zeitverwaltung.' },
              { title:'Habit App', text:'Verfolgt Gewohnheiten und etabliert neue durch klare Ziele und Erinnerungen.' },
              { title:'Forest App', text:'Ein virtueller Baum wächst nur, wenn das Handy liegen bleibt – für längere Fokusphasen.' },
            ] },
          ] },
          { eyebrow:'Zusammenfassung', title:'Recap & Aufgabe', blocks:[
            { t:'cards', cols:2, items:[
              { title:'01 · 80:20-Prinzip', text:'Mit 20 % Aufwand werden oft 80 % des Ergebnisses erreicht.' },
              { title:'02 · Eisenhower & ABC', text:'Helfen, Aufgaben und Kunden effektiv zu priorisieren.' },
              { title:'03 · Energie-Management', text:'Energie schwankt und muss bewusst eingeteilt werden.' },
              { title:'04 · Gewohnheiten', text:'Automatische Verhaltensweisen prägen Handeln und Erfolg stark.' },
            ] },
            { t:'task', label:'Aufgabe · Task Sheet 1.2.4', title:'Deine Lernziele', goals:[
              'Das 80:20-Prinzip im SDR-Alltag anwenden.',
              'Eisenhower-Matrix und ABC-Analyse zur Priorisierung nutzen.',
              'Energie-Management betreiben sowie Gewohnheiten bilden und brechen.',
              'Technologische Unterstützung für Routinen und Zeitmanagement einsetzen.',
            ] },
          ] },
        ],
      },

      '1.3.1': {
        hero: { eyebrow:'Kapitel 1.3.1 · Lektion 1', title:'Der B2B Einkaufsprozess', desc:'Wie Unternehmen anders kaufen als Privatpersonen: vom persönlichen B2C-Kaufprozess über die Involvement-Theorie bis zum sechsstufigen B2B-Kaufprozess nach Gartner und den Rollen im Buying Center.', chips:['Modul 1 · Verkaufspsychologie & Kommunikation','≈ 90 Minuten','Task Sheet 1.3.1'] },
        sections: [
          { eyebrow:'Abschnitt 01', title:'Der B2C-Kaufprozess', lead:'Privatpersonen kaufen entlang eines emotionalen Funnels – das AIDA-Modell beschreibt ihn.', pill:'01 · B2C', blocks:[
            { t:'quote', label:'AIDA-Modell', text:'„Der persönliche Verkaufsprozess führt Konsument:innen in vier Stufen von der ersten Aufmerksamkeit bis zur Kaufhandlung.“' },
            { t:'funnel', tone:'teal', stages:[
              { letter:'A', title:'Aufmerksamkeit (Awareness)', text:'Du siehst eine auffällige Werbeanzeige für ein neues Smartphone im Internet.' },
              { letter:'I', title:'Interesse (Interest)', text:'Du liest weitere Informationen und erfährst von den einzigartigen Funktionen und Vorteilen.' },
              { letter:'D', title:'Entscheidung (Decision / Desire)', text:'Bewertungen und Videos lassen den Wunsch wachsen – das Smartphone entspricht genau deinen Bedürfnissen.' },
              { letter:'A', title:'Aktion (Action)', text:'Du gehst in ein Geschäft oder besuchst eine Webseite, um das Smartphone zu kaufen.' },
            ] },
            { t:'heading', text:'Involvement-Theorie' },
            { t:'note', text:'Je nach Produktart verhalten wir uns unterschiedlich beim Kauf und geben der Entscheidung mehr oder weniger Bedenkzeit.' },
            { t:'cards', cols:2, items:[
              { eyebrow:'Hohes Involvement · großer Markenunterschied', tone:'teal', title:'Komplexes Kaufverhalten', text:'Aufwändige Recherche und Abwägung – z. B. bei einem Auto oder Laptop.' },
              { eyebrow:'Hohes Involvement · geringer Markenunterschied', title:'Zweifelreduzierendes Kaufverhalten', text:'Teure Käufe mit wenig Produktunterschied – die Sorge, „falsch“ zu wählen, dominiert.' },
              { eyebrow:'Niedriges Involvement · großer Markenunterschied', title:'Variantenreiches Kaufverhalten', text:'Häufiges Wechseln aus Abwechslung – z. B. bei Snacks oder Kosmetik.' },
              { eyebrow:'Niedriges Involvement · geringer Markenunterschied', title:'Gewohnheits-Kaufverhalten', text:'Routinekäufe ohne großes Nachdenken – z. B. Grundnahrungsmittel.' },
            ] },
          ] },
          { eyebrow:'Abschnitt 02', title:'B2C vs. B2B Kaufprozess', lead:'Unternehmen kaufen langsamer, rationaler und mit mehr Beteiligten als Privatpersonen.', pill:'02 · B2C vs. B2B', blocks:[
            { t:'table', head:['Merkmal','B2C','B2B'], rows:[
              ['Dauer des Kaufprozesses','Minuten bis Wochen','Tage bis Monate'],
              ['Anzahl der Entscheidungsträger','Einer bis wenige','Wenige bis viele'],
              ['Informationsbedarf','Gering bis mittel','Hoch'],
              ['Fokus der Zielgruppe','Angebote, Unterhaltung','Informationen, Effizienz, Expertise'],
              ['Art der Ansprache','Hauptsächlich emotional','Informativ, sachlich, emotional'],
              ['Fluktuation der Kunden','Mittel bis hoch','Gering'],
              ['Kundenwert & Margen','Gering','Hoch'],
              ['Größe der Zielgruppe','Mittel bis groß','Klein bis mittel'],
              ['Anzahl der Conversions','Mittel bis hoch','Wenig bis mittel'],
            ] },
            { t:'note', text:'Es gibt bedeutende Unterschiede zwischen dem Kaufprozess von Unternehmen und Privatpersonen – B2B-Entscheidungen sind komplexer und länger.' },
          ] },
          { eyebrow:'Abschnitt 03', title:'Der B2B-Kaufprozess nach Gartner', lead:'Sechs Schritte führen vom erkannten Problem bis zur gemeinsam getragenen Entscheidung.', pill:'03 · Gartner-Prozess', blocks:[
            { t:'flow', tone:'teal', cols:3, steps:[
              { num:'01', title:'Problemidentifikation', text:'Ein Problem oder Bedarf wird erkannt, der gelöst werden muss.' },
              { num:'02', title:'Lösungsfindung', text:'Recherche nach möglichen Lösungen und Anbietern.' },
              { num:'03', title:'Anforderungserstellung', text:'Umfassende Liste funktionaler und nicht-funktionaler Anforderungen.' },
              { num:'04', title:'Lieferantenauswahl', text:'Anbieter bewerten und den besten Gesamtwert auswählen.' },
              { num:'05', title:'Validierung', text:'Bestätigen, dass die gewählte Lösung die richtige Wahl ist.' },
              { num:'06', title:'Konsensbildung', text:'Alle Stakeholder unterstützen und tragen die Entscheidung gemeinsam.' },
            ] },
            { t:'heading', text:'Was den B2B-Kaufprozess prägt' },
            { t:'cards', cols:3, items:[
              { title:'Viele Beteiligte', text:'Zahlreiche Stakeholder mit unterschiedlichen Prioritäten und Perspektiven müssen eingebunden werden.' },
              { title:'Komplexe Entscheidungen', text:'Sorgfältige Planung, umfassende Recherche und fundierte Entscheidungen über mehrere Schritte.' },
              { title:'Umfangreiche Anforderungen', text:'Detaillierte, präzise Anforderungen sichern, dass die Lösung alle Bedürfnisse erfüllt.' },
              { title:'Sorgfältige Bewertung', text:'Gründliche Prüfung von Lösungen und Anbietern für die beste Wahl und langfristigen Support.' },
              { title:'Kommunikation & Konsens', text:'Effektive Kommunikation bringt alle Beteiligten auf einen gemeinsamen Nenner.' },
              { title:'Risikominimierung', text:'Validierung und Tests senken das Risiko und stärken das Vertrauen in die Lösung.' },
            ] },
          ] },
          { eyebrow:'Abschnitt 04', title:'Das B2B Buying Center', lead:'Im Unternehmen wirken sechs typische Rollen an einer Kaufentscheidung mit.', pill:'04 · Buying Center', blocks:[
            { t:'cards', cols:3, items:[
              { title:'Initiator', text:'Startet den Kaufprozess, indem er ein Problem oder einen Bedarf erkennt.' },
              { title:'Influencer', text:'Beeinflusst den Prozess durch Meinungen und Empfehlungen.' },
              { title:'Decider', tone:'teal', text:'Trifft die endgültige Kaufentscheidung und darf Verträge unterzeichnen.' },
              { title:'Buyer', text:'Führt den Kauf durch – inklusive Verhandlungen und Vertragsabschluss.' },
              { title:'User', text:'Verwendet das gekaufte Produkt oder die Dienstleistung.' },
              { title:'Gatekeeper', text:'Kontrolliert den Informationsfluss im Kaufprozess.' },
            ] },
          ] },
          { eyebrow:'Zusammenfassung', title:'Recap & Aufgabe', blocks:[
            { t:'cards', cols:2, items:[
              { title:'01 · Entscheidungsträger', text:'Im B2B sind viele Stakeholder beteiligt – das macht den Prozess komplexer und länger als im B2C.' },
              { title:'02 · Grundlage', text:'B2B-Entscheidungen basieren auf gründlicher Recherche und rationalen Überlegungen, nicht nur auf Emotion.' },
              { title:'03 · Budget', text:'B2B-Käufe umfassen größere Investitionen und erfordern detaillierte Verhandlungen.' },
              { title:'04 · Zeithorizont', text:'B2B-Kunden streben langfristige Partnerschaften an, B2C-Interaktionen sind oft kurzfristiger.' },
            ] },
            { t:'task', label:'Aufgabe · Task Sheet 1.3.1', title:'Deine Lernziele', goals:[
              'Die Unterschiede zwischen B2C- und B2B-Kaufentscheidungen verstehen.',
              'Die Komplexität des B2B-Entscheidungsprozesses und die Rolle mehrerer Stakeholder kennen.',
              'Nachvollziehen, wie B2B-Käufe durch Recherche, rationale Überlegungen und Emotionen geprägt sind.',
              'Aktuelle Trends im Kaufverhalten von Unternehmen kennen und bewerten.',
            ] },
          ] },
        ],
      },

      '1.3.2': {
        hero: { eyebrow:'Kapitel 1.3.2 · Lektion 2', title:'Der B2B-Verkaufsprozess', desc:'Wie sich traditioneller und digitaler Vertrieb unterscheiden, wie ein Interessent vom Lead zum Kunden reift und welche acht Phasen der moderne B2B-Verkaufsprozess durchläuft – begleitet vom CRM als zentralem Gehirn.', chips:['Modul 1 · Verkaufspsychologie & Kommunikation','≈ 90 Minuten','Task Sheet 1.3.2'] },
        sections: [
          { eyebrow:'Abschnitt 01', title:'Traditioneller vs. digitaler Vertrieb', lead:'Der moderne Standard verlagert den Verkauf ins Digitale – mit globaler Reichweite.', pill:'01 · Traditionell vs. digital', blocks:[
            { t:'table', head:['','Traditionell','Digital'], rows:[
              ['Zugang zu Kunden','Begrenzt auf Standorte & Netzwerke.','Weltweiter Zugriff über das Internet.'],
              ['Interaktion','Telefon & Meetings vor Ort.','Video-Calls, E-Mail, Social Media.'],
              ['Verkaufsprozess','Länger, inkl. Reisezeit.','Sofort und jederzeit möglich.'],
              ['Reichweite','Lokal oder regional begrenzt.','Ohne örtliche Einschränkungen.'],
            ] },
          ] },
          { eyebrow:'Abschnitt 02', title:'Der moderne B2B-Verkaufsprozess', lead:'Acht Phasen führen vom ersten Kontakt bis zur langfristigen Beziehung.', pill:'02 · 8 Phasen', blocks:[
            { t:'flow', tone:'teal', cols:4, steps:[
              { num:'01', title:'Prospecting', text:'Potenzielle Kunden identifizieren.' },
              { num:'02', title:'Qualification', text:'Passgenauigkeit des Leads bewerten.' },
              { num:'03', title:'Discovery', text:'Kundenbedürfnisse recherchieren.' },
              { num:'04', title:'Pitch', text:'Das Angebot präsentieren.' },
              { num:'05', title:'Objection Handling', text:'Einwände behandeln.' },
              { num:'06', title:'Closing', text:'Das Geschäft abschließen.' },
              { num:'07', title:'Follow-up', text:'Zur Zufriedenheit nachfassen.' },
              { num:'08', title:'Check-in', text:'Beziehung regelmäßig pflegen.' },
            ] },
            { t:'note', text:'CRM-Tools begleiten jede dieser Phasen und dienen als zentrales Gehirn des digitalen Vertriebs.' },
            { t:'heading', text:'Kundenphasen einfach erklärt' },
            { t:'note', text:'Aus Vertriebssicht durchläuft der Kontakt vier Kundenphasen – jede fasst mehrere der acht Prozessschritte zusammen.' },
            { t:'phases', groups:[
              { abbr:'L', role:'Lead', range:'Schritt 1', tone:'sky', steps:[
                { num:'01', title:'Prospecting', text:'Ein potenzieller Kunde hat Interesse gezeigt und wurde erfasst.' },
              ] },
              { abbr:'P', role:'Prospect', range:'Schritt 2', tone:'teal', steps:[
                { num:'02', title:'Qualification', text:'Ein qualifizierter Lead in ersten Bedarfsgesprächen.' },
              ] },
              { abbr:'O', role:'Opportunity', range:'Schritt 3–6', tone:'plum', steps:[
                { num:'03', title:'Discovery', text:'Bedürfnisse vertiefen.' },
                { num:'04', title:'Pitch', text:'Angebot präsentieren.' },
                { num:'05', title:'Objection Handling', text:'Einwände klären.' },
                { num:'06', title:'Closing', text:'Konkrete Verkaufschance abschließen.' },
              ] },
              { abbr:'K', role:'Customer (Kunde)', range:'Schritt 7–8', tone:'slate', steps:[
                { num:'07', title:'Follow-up', text:'Der Kunde hat gekauft und wird nachbetreut.' },
                { num:'08', title:'Check-in', text:'Beziehung pflegen und ausbauen.' },
              ] },
            ] },
          ] },
          { eyebrow:'Abschnitt 03', title:'Ziele & Herausforderungen je Phase', lead:'Jede Phase hat ein eigenes Ziel – und typische Stolpersteine.', pill:'03 · Ziele & Fehler', blocks:[
            { t:'table', head:['Phase','Ziel','Häufigster Fehler'], rows:[
              ['Prospecting','Qualitativ hochwertige Leads finden.','Ungezielte, unpersönliche Ansprache.'],
              ['Qualification','Verkaufschancen richtig bewerten (BANT).','Fehlende Kriterien fürs Lead-Scoring.'],
              ['Discovery','Bedürfnisse durch gezielte Fragen verstehen.','Keine gezielten Fragen, fehlende Doku.'],
              ['Pitch','Nutzen überzeugend präsentieren.','Unklare Argumentation, keine Anpassung.'],
              ['Closing','Den richtigen Zeitpunkt zum Abschluss erkennen.','Falsches Timing, unklare Dokumente.'],
              ['Follow-up','Zufriedenheit sichern, Upsell finden.','Keine festen Pläne, unpersönliche Kontakte.'],
            ] },
          ] },
          { eyebrow:'Zusammenfassung', title:'Recap & Aufgabe', blocks:[
            { t:'cards', cols:2, items:[
              { title:'01 · Kundenphasen', text:'Lead, Prospect, Opportunity oder Kunde – je nach Prozessphase.' },
              { title:'02 · Sales-Prozess', text:'Acht Phasen, in denen die optimale Lösung für den Kunden entsteht.' },
              { title:'03 · Herausforderungen', text:'Jede Phase hat eigene Ziele und typische Fehlerquellen.' },
              { title:'04 · CRM-Tools', text:'Unterstützen jede Phase und bilden das Gehirn des digitalen Vertriebs.' },
            ] },
            { t:'task', label:'Aufgabe · Task Sheet 1.3.2', title:'Deine Lernziele', goals:[
              'Die Ziele jeder Phase des B2B-Verkaufsprozesses verstehen.',
              'Typische Aktivitäten und Fragen je Phase benennen.',
              'Die Bedeutung jeder Phase im Gesamtprozess erklären.',
              'Die Phasen auf ein praktisches Beispiel anwenden.',
            ] },
          ] },
        ],
      },

      '1.3.3': {
        hero: { eyebrow:'Kapitel 1.3.3 · Lektion 3', title:'Einführung B2B-Verkaufspsychologie', desc:'Warum wir immer an Menschen verkaufen: die Grundlagen von NLP, die Rolle von Emotionen und Personas – und die sieben Geheimnisse der Verkaufspsychologie.', chips:['Modul 1 · Verkaufspsychologie & Kommunikation','≈ 90 Minuten','Task Sheet 1.3.3'] },
        sections: [
          { eyebrow:'Abschnitt 01', title:'Psychologie im Verkauf', lead:'Egal was wir verkaufen – wir verkaufen immer an Menschen.', pill:'01 · Psychologie im Sales', blocks:[
            { t:'quote', label:'Grundprinzip', text:'„Beim Verkaufen geht es vor allem um das ‚Wie‘, nicht nur um das ‚Was‘. Egal was wir verkaufen – wir verkaufen immer an Menschen.“' },
          ] },
          { eyebrow:'Abschnitt 02', title:'NLP im Verkauf', lead:'Neurolinguistisches Programmieren: wie wir denken, sprechen und Muster nutzen.', pill:'02 · NLP', blocks:[
            { t:'cards', cols:3, items:[
              { eyebrow:'N · Neuro', title:'Wie du denkst', text:'Gedanken haben Macht – der Gedanke an Pizza lässt das Wasser im Mund zusammenlaufen.' },
              { eyebrow:'L · Linguistik', title:'Wie du sprichst', text:'Worte beeinflussen dich und andere. „Dieser Wagen kostet nur 250.000 €“ senkt den gefühlten Wert.' },
              { eyebrow:'P · Programmierung', title:'Deine Muster', text:'Feste Abläufe – Begrüßung, Bedarfsanalyse, Abschluss – machen konsistent erfolgreich.' },
            ] },
            { t:'heading', text:'Warum NLP im Verkauf wichtig ist' },
            { t:'cards', cols:2, items:[
              { title:'Macht der Sprache', text:'Die Kraft der Worte gezielt nutzen, um Gespräche voranzutreiben.' },
              { title:'Kunst des Fragens', text:'Gezielte Fragen bringen Kunden näher zur Kaufentscheidung.' },
              { title:'Pacing & Leading', text:'In der Sprache des Kunden kommunizieren und ihn im richtigen Moment führen.' },
              { title:'Kaufsignale & Abschluss', text:'Verbale und non-verbale Signale erkennen und Schlusstechniken natürlich einsetzen.' },
            ] },
          ] },
          { eyebrow:'Abschnitt 03', title:'Emotionen & Personas', lead:'Kaufentscheidungen sind stark emotional – und hängen an Rolle und Kontext.', pill:'03 · Emotionen & Personas', blocks:[
            { t:'heading', text:'Der Goldene Kreis (Simon Sinek)' },
            { t:'cards', cols:3, items:[
              { eyebrow:'Why', title:'Warum', tone:'teal', text:'Inspiration: „Think Different“ – Apple will durch Innovation inspirieren.' },
              { eyebrow:'How', title:'Wie', text:'Ständige Innovation, um das Leben der Nutzer zu vereinfachen.' },
              { eyebrow:'What', title:'Was', text:'Produkte: iPhones, iPads, Macs und Apple Watches.' },
            ] },
            { t:'note', text:'Demografie (Alter, Familienstand, Wohnort), Motivation, Hobbys und Kultur prägen das Kaufverhalten – Personas machen diese Typen greifbar.' },
          ] },
          { eyebrow:'Abschnitt 04', title:'7 Geheimnisse der Verkaufspsychologie', lead:'Das Gerüst, das alle Ebenen des Verkaufs abdeckt.', pill:'04 · 7 Geheimnisse', blocks:[
            { t:'cards', cols:4, items:[
              { num:'01', title:'Sinnespräferenzen', text:'Wahrnehmung der Käufer verstehen.' },
              { num:'02', title:'Rapport-Techniken', text:'Sofort Vertrauen aufbauen.' },
              { num:'03', title:'Macht der Sprache', text:'Worte gezielt einsetzen.' },
              { num:'04', title:'Fragetechniken', text:'Effektiv und gezielt fragen.' },
              { num:'05', title:'Verkaufsführung', text:'Das Gespräch lenken.' },
              { num:'06', title:'Derive Sales', text:'Weitere Verkäufe ableiten.' },
              { num:'07', title:'Abschlusstechniken', text:'Sicher zum Abschluss führen.' },
            ] },
          ] },
          { eyebrow:'Zusammenfassung', title:'Recap & Aufgabe', blocks:[
            { t:'cards', cols:2, items:[
              { title:'01 · Psychologie im Sales', text:'Hilft, Verhalten und Bedürfnisse der Kunden zu verstehen.' },
              { title:'02 · Emotionen', text:'Bauen eine tiefere Verbindung auf und beeinflussen Kaufentscheidungen positiv.' },
              { title:'03 · Personas', text:'Machen Kundentypen greifbar und ermöglichen gezielte Ansprache.' },
              { title:'04 · 7 Geheimnisse', text:'Decken alle Ebenen ab, um Kunden gezielt anzusprechen.' },
            ] },
            { t:'task', label:'Aufgabe · Task Sheet 1.3.3', title:'Deine Lernziele', goals:[
              'Psychologische Techniken im B2B-Verkauf verstehen und erklären.',
              'Die Grundlagen von NLP beschreiben und anwenden.',
              'Detaillierte Käuferpersonas erstellen und ihren Einfluss verstehen.',
              'Effektiv in Gruppen praxisnahe Verkaufsaufgaben lösen.',
            ] },
          ] },
        ],
      },

      '1.3.4': {
        hero: { eyebrow:'Kapitel 1.3.4 · Lektion 4', title:'Wahrnehmung des Kunden im Verkauf', desc:'Menschen nehmen Informationen unterschiedlich auf – visuell, auditiv oder kinästhetisch. Wie du diese Präferenzen erkennst, deine Sprache anpasst und Kommunikationsfilter im Gespräch überwindest.', chips:['Modul 1 · Verkaufspsychologie & Kommunikation','≈ 90 Minuten','Task Sheet 1.3.4'] },
        sections: [
          { eyebrow:'Abschnitt 01', title:'Die 3 Sinnespräferenzen (VAK)', lead:'Jeder Mensch bevorzugt einen Kanal, um Informationen zu verarbeiten.', pill:'01 · Sinnespräferenzen', blocks:[
            { t:'cards', cols:3, items:[
              { big:'≈65 %', bigTone:'accent', eyebrow:'Visuell', title:'„Zeig es mir“', text:'Spricht in Bildern, hoher Tonfall, schnelle Sprache, guter Blickkontakt. → Demos und Präsentationen anbieten.' },
              { big:'≈30 %', eyebrow:'Auditiv', title:'„Das klingt gut“', text:'Verarbeitet durch Zuhören, gleichmäßiges Tempo, weiche Stimme. → Gespräche und Telefonate anbieten.' },
              { big:'≈5 %', eyebrow:'Kinästhetisch', title:'„Das fühlt sich gut an“', text:'Lernt durch Bewegung & Berührung, spricht langsam mit Pausen. → Produkt physisch erleben lassen.' },
            ] },
          ] },
          { eyebrow:'Abschnitt 02', title:'Präferenzen erkennen', lead:'Sprachmuster und Augenbewegungen verraten den bevorzugten Kanal.', pill:'02 · Präferenzen erkennen', blocks:[
            { t:'heading', text:'Sprachmuster als Signal' },
            { t:'cards', cols:3, items:[
              { eyebrow:'Visuell', tone:'teal', text:'„Ich sehe, was du meinst“, „Das sieht gut aus.“' },
              { eyebrow:'Auditiv', text:'„Das klingt interessant“, „Ich höre, was du sagst.“' },
              { eyebrow:'Kinästhetisch', text:'„Das fühlt sich richtig an“, „Ich habe ein gutes Gefühl dabei.“' },
            ] },
            { t:'heading', text:'Augenbewegungen & ihre Bedeutung' },
            { t:'cards', cols:3, items:[
              { title:'Oben', text:'Links: visuelle Erinnerung · Rechts: visuelle Konstruktion.' },
              { title:'Seitlich', text:'Links: auditive Erinnerung · Rechts: auditive Konstruktion.' },
              { title:'Unten', text:'Links: innere Selbstgespräche · Rechts: kinästhetische Erinnerung.' },
            ] },
          ] },
          { eyebrow:'Abschnitt 03', title:'Kommunikationsfilter', lead:'Wir filtern Informationen durch drei Mechanismen – erkenne und adressiere sie.', pill:'03 · Kommunikationsfilter', blocks:[
            { t:'cards', cols:3, items:[
              { title:'Löschung', text:'Informationen werden ausgeblendet – der Kunde fokussiert nur den Preis.' },
              { title:'Generalisierung', text:'Erfahrungen werden verallgemeinert – „Alle Produkte dieser Art funktionieren nie.“' },
              { title:'Verzerrung', text:'Informationen werden verfälscht – eine Bewertung gilt als Beweis für schlechten Service.' },
            ] },
            { t:'heading', text:'Umgang mit Filtern' },
            { t:'table', head:['Filter','Strategie'], rows:[
              ['Löschung','Kernbotschaften wiederholt & visuell kommunizieren.'],
              ['Generalisierung','Produkt differenzieren, Erfolgsgeschichten zeigen.'],
              ['Verzerrung','Klar & offen kommunizieren, transparente Lösungen bieten.'],
            ] },
          ] },
          { eyebrow:'Zusammenfassung', title:'Recap & Aufgabe', blocks:[
            { t:'cards', cols:2, items:[
              { title:'01 · Sensorische Präferenzen', text:'Visuell, auditiv oder kinästhetisch – Kommunikation passt sich an.' },
              { title:'02 · Verteilung', text:'Die meisten haben eine dominante Präferenz, oft in Kombination.' },
              { title:'03 · Kommunikationsfilter', text:'Löschung, Generalisierung und Verzerrung prägen die Wahrnehmung.' },
              { title:'04 · Kommunikation', text:'Anpassung an Präferenzen und Filter vermeidet Missverständnisse.' },
            ] },
            { t:'task', label:'Aufgabe · Task Sheet 1.3.4', title:'Deine Lernziele', goals:[
              'Visuelle, auditive und kinästhetische Präferenzen identifizieren.',
              'Löschung, Generalisierung und Verzerrung in Gesprächen erkennen.',
              'Verkaufsstrategien an Präferenzen und Filter anpassen.',
              'Wissen durch Recherche und Videoanalyse vertiefen.',
            ] },
          ] },
        ],
      },

      '1.3.6': {
        hero: { eyebrow:'Kapitel 1.3.6 · Lektion 6', title:'Aufbau von Rapport', desc:'Ohne Rapport kein Vertrauen, ohne Vertrauen kein Verkauf. Wie du durch Spiegeln, aktives Zuhören sowie Geschichten und gemeinsame Interessen eine tragfähige Beziehung zum Kunden aufbaust.', chips:['Modul 1 · Verkaufspsychologie & Kommunikation','≈ 90 Minuten','Task Sheet 1.3.6'] },
        sections: [
          { eyebrow:'Abschnitt 01', title:'Was ist Rapport?', lead:'Eine harmonische, vertrauensvolle Beziehung zwischen zwei Menschen.', pill:'01 · Was ist Rapport', blocks:[
            { t:'quote', label:'Definition', text:'„Rapport bedeutet, eine harmonische und vertrauensvolle Beziehung aufzubauen. Ohne Rapport kein Vertrauen, ohne Vertrauen kein Verkauf.“' },
            { t:'note', text:'Kunden bevorzugen Marken und Verkäufer, zu denen sie eine Beziehung aufgebaut haben – Rapport ist der Schlüssel zum erfolgreichen Verkauf.' },
          ] },
          { eyebrow:'Abschnitt 02', title:'Techniken zum Aufbau von Rapport', lead:'Drei Techniken schaffen schnell eine tragfähige Verbindung.', pill:'02 · Techniken', blocks:[
            { t:'cards', cols:3, items:[
              { title:'Spiegeln & Anpassen', tone:'teal', text:'Körpersprache, Wortwahl und Atemrhythmus des Kunden subtil angleichen – das schafft eine unbewusste Verbindung.' },
              { title:'Aktives Zuhören', text:'Zeigen, dass du zuhörst und verstehst – Gesagtes zurückspiegeln, um Missverständnisse zu vermeiden.' },
              { title:'Gemeinsame Interessen', text:'Gemeinsamkeiten wie Hobbys oder Erfahrungen finden, um eine persönliche Ebene zu öffnen.' },
            ] },
          ] },
          { eyebrow:'Abschnitt 03', title:'Aktives Zuhören', lead:'Eine selten beherrschte Kunst – die meisten Menschen wollen selbst reden.', pill:'03 · Aktives Zuhören', blocks:[
            { t:'heading', text:'4 Typen des Zuhörens' },
            { t:'cards', cols:2, items:[
              { title:'Der Weghörer', text:'Hört nicht wirklich zu, oft introvertiert.' },
              { title:'Der selektive Zuhörer', text:'Hört nur, was ihn interessiert – bleibt oberflächlich.' },
              { title:'Der bewertende Zuhörer', text:'Will Debatten gewinnen, denkt schon an Gegenargumente.' },
              { title:'Der aktive Zuhörer', tone:'teal', text:'Stoppt den inneren Monolog und schenkt volle Aufmerksamkeit.' },
            ] },
            { t:'heading', text:'Regeln des aktiven Zuhörens' },
            { t:'checklist', items:[
              { title:'Ausreden lassen', text:'Halte den Mund und lass den anderen zu Ende sprechen.' },
              { title:'Fragen stellen', text:'Klärende Fragen fördern aktives Zuhören.' },
              { title:'Blickkontakt & Pausen', text:'Achte auf Körpersprache und nutze Pausen zum Verarbeiten.' },
              { title:'80 / 20', text:'Höre 80 % zu, rede nur 20 % – belehre und bewerte nicht.' },
            ] },
          ] },
          { eyebrow:'Abschnitt 04', title:'Geschichten & Neugier', lead:'Geschichten schaffen emotionale Verbindungen und bleiben im Gedächtnis.', pill:'04 · Geschichten', blocks:[
            { t:'cards', cols:2, items:[
              { title:'Storytelling nutzen', text:'Erfolgsgeschichten zufriedener Kunden oder relevante Anekdoten erzählen.' },
              { title:'Echtes Interesse zeigen', text:'Fragen stellen, damit der Kunde von seinen Bedürfnissen und Erfahrungen erzählt.' },
            ] },
          ] },
          { eyebrow:'Zusammenfassung', title:'Recap & Aufgabe', blocks:[
            { t:'cards', cols:2, items:[
              { title:'01 · Was ist Rapport', text:'Die Grundlage für Vertrauen und erfolgreiche Kundenbeziehungen.' },
              { title:'02 · Spiegeln & Anpassen', text:'Angleichen von Verhalten und Sprache schafft schnell Vertrauen.' },
              { title:'03 · Aktives Zuhören', text:'Volle Aufmerksamkeit und echtes Interesse verbessern die Ergebnisse.' },
              { title:'04 · Geschichten & Interesse', text:'Schaffen eine tiefere Verbindung zum Kunden.' },
            ] },
            { t:'task', label:'Aufgabe · Task Sheet 1.3.6', title:'Deine Lernziele', goals:[
              'Den Begriff „Rapport“ definieren und seine Bedeutung erklären.',
              'Spiegeln und Anpassen anwenden und ihre Wirkung analysieren.',
              'Prinzipien des aktiven Zuhörens für bessere Beziehungen nutzen.',
              'Geschichten und Neugier gezielt einsetzen, um Vertrauen zu gewinnen.',
            ] },
          ] },
        ],
      },

      '1.3.7': {
        hero: { eyebrow:'Kapitel 1.3.7 · Lektion 7', title:'Sprache & Fragen richtig nutzen', desc:'Wie beschränkende Wörter Gespräche bremsen, Power-Wörter Vertrauen schaffen, Reframing die Perspektive dreht – und warum gezielte Fragen der eigentliche Schlüssel zum Verkaufserfolg sind.', chips:['Modul 1 · Verkaufspsychologie & Kommunikation','≈ 90 Minuten','Task Sheet 1.3.7'] },
        sections: [
          { eyebrow:'Abschnitt 01', title:'Beschränkende Wörter', lead:'Kleine Wörter mit großer Wirkung – sie steuern, was hängen bleibt.', pill:'01 · Beschränkende Wörter', blocks:[
            { t:'cards', cols:2, items:[
              { eyebrow:'„aber“', text:'Was nach „aber“ kommt, bleibt haften. Ersetze „Ja, aber“ durch „Ja, und“.' },
              { eyebrow:'Problem → Herausforderung', tone:'teal', text:'Probleme machen unsicher, Herausforderungen motivieren und sind lösungsorientiert.' },
              { eyebrow:'muss → möchte', text:'„Muss“ klingt nach Zwang, „möchte“ und „darf“ nach freiwilliger Wahl.' },
              { eyebrow:'Entscheidung → Option', text:'„Entscheiden“ schließt Optionen aus, „Optionen haben“ lässt Möglichkeiten offen.' },
            ] },
          ] },
          { eyebrow:'Abschnitt 02', title:'Power-Wörter', lead:'Bestimmte Wörter haben starke emotionale Wirkung und bleiben im Gedächtnis.', pill:'02 · Power-Wörter', blocks:[
            { t:'cards', cols:4, items:[
              { title:'Entdecken', text:'„Entdecken Sie ein neues Sie.“' },
              { title:'Garantiert', text:'„Garantierte Rückgabe“ – schafft Vertrauen.' },
              { title:'Einfach', text:'„So einfach wie Popcorn kaufen“ – betont Bequemlichkeit.' },
              { title:'Neu', text:'„Neu und verbessert“ – weckt Neugier.' },
              { title:'Sparen', text:'„Sparen Sie 100 Euro“ – betont den Vorteil.' },
              { title:'Sicher', text:'„Sicher und zuverlässig“ – vermittelt Sicherheit.' },
              { title:'Getestet', text:'„Klinisch getestet“ – schafft Sicherheit.' },
              { title:'Gratis', text:'„Kaufen Sie eins, erhalten Sie eins kostenlos.“' },
            ] },
          ] },
          { eyebrow:'Abschnitt 03', title:'Reframing-Techniken', lead:'Dieselbe Situation, ein neuer Rahmen – und plötzlich eine andere Bedeutung.', pill:'03 · Reframing', blocks:[
            { t:'cards', cols:2, items:[
              { title:'Bedeutungsreframing', tone:'teal', text:'Verändert die Bedeutung einer Situation. Absagen werden zur Chance, die eigene Präsentation zu verbessern.' },
              { title:'Kontextreframing', text:'Definiert die Rahmenbedingungen neu. Absagen zeigen, dass die falsche Zielgruppe angesprochen wird.' },
            ] },
          ] },
          { eyebrow:'Abschnitt 04', title:'Fragen sind die Antwort', lead:'Wer fragt, führt – und verkauft passgenauer.', pill:'04 · Fragen', blocks:[
            { t:'quote', label:'Lektion', text:'„Ein Verkäufer erklärt ausführlich die Vorteile einer Windelmarke. Kunde: ‚Ich habe gar kein Kind.‘ – Wer nicht fragt, verschwendet die Zeit beider.“' },
            { t:'cards', cols:3, items:[
              { title:'Bedarf ermitteln', text:'Fragen decken den tatsächlichen Bedarf des Kunden auf.' },
              { title:'Relevanz schaffen', text:'Der Kunde erkennt selbst die Relevanz des Produkts.' },
              { title:'Vertrauen aufbauen', text:'Gezielte Fragen zeigen, dass der Kunde ernst genommen wird.' },
            ] },
          ] },
          { eyebrow:'Zusammenfassung', title:'Recap & Aufgabe', blocks:[
            { t:'cards', cols:2, items:[
              { title:'01 · Beschränkende Wörter', text:'„aber“ oder „Problem“ wecken negative Assoziationen.' },
              { title:'02 · Power-Wörter', text:'„Neu“ oder „Einfach“ schaffen Vertrauen und Attraktivität.' },
              { title:'03 · Reframing', text:'Kontext oder Bedeutung ändern die Perspektive positiv.' },
              { title:'04 · Fragen als Antwort', text:'Fragen decken Bedürfnisse auf und ermöglichen passende Lösungen.' },
            ] },
            { t:'task', label:'Aufgabe · Task Sheet 1.3.7', title:'Deine Lernziele', goals:[
              'Beschränkende Wörter erkennen und ihre Wirkung verstehen.',
              'Power-Wörter gezielt für attraktive Präsentationen nutzen.',
              'Reframing einsetzen, um Probleme positiv zu rahmen.',
              'Gezielte Fragen stellen, um Bedürfnisse zu verstehen.',
            ] },
          ] },
        ],
      },

      '1.3.8': {
        hero: { eyebrow:'Kapitel 1.3.8 · Lektion 8', title:'Gesprächsführung & Closing im Verkauf', desc:'Wie du mit Pacing & Leading das Gespräch lenkst, klassische Einwände souverän behandelst, Kaufsignale erkennst und mit bewährten Abschlusstechniken sicher zum Ziel kommst.', chips:['Modul 1 · Verkaufspsychologie & Kommunikation','≈ 90 Minuten','Task Sheet 1.3.8'] },
        sections: [
          { eyebrow:'Abschnitt 01', title:'Verkaufsführung', lead:'Anpassen, synchronisieren, führen – und dabei fragen statt erzählen.', pill:'01 · Verkaufsführung', blocks:[
            { t:'flow', tone:'teal', cols:4, steps:[
              { num:'01', title:'Pacing', text:'Körperhaltung, Stimm- und Sprachmuster des Kunden aufnehmen (Taktung).' },
              { num:'02', title:'Sync', text:'Rapport und Geschwindigkeit angleichen – eine gemeinsame Ebene entsteht (Anpassung).' },
              { num:'03', title:'Leading', text:'Den Kunden im richtigen Moment führen (Führung, Win-win).' },
              { num:'04', title:'Abschluss', text:'Aus dem geführten Gespräch entsteht der erfolgreiche Abschluss.' },
            ] },
            { t:'note', text:'Pacing führt zu Sync, ermöglicht Leading – und damit einen erfolgreichen Abschluss.' },
            { t:'heading', text:'Push vs. Pull Sales' },
            { t:'cards', cols:2, items:[
              { eyebrow:'Push-Vertrieb', text:'Erzählen, mehr erzählen, überfrachten – Risiko: langweilen, verwirren, abgelehnt werden.' },
              { eyebrow:'Pull-Vertrieb', tone:'teal', text:'Fragen, Interesse wecken, Bedenken klären – und abschließen, wenn das Interesse da ist.' },
            ] },
          ] },
          { eyebrow:'Abschnitt 02', title:'Einwände behandeln', lead:'Einwände sind kein Nein – sie zeigen, wo Wert oder Vertrauen fehlen.', pill:'02 · Einwände', blocks:[
            { t:'table', head:['Einwand','Strategie'], rows:[
              ['Zu teuer','Den Wert und die langfristige Ersparnis aufzeigen.'],
              ['Kein Bedarf','Bedarf durch Fragen erkennen und aufzeigen.'],
              ['Keine Zeit','Wert und Priorität des Produkts betonen.'],
              ['Kein Vertrauen','Vertrauen aufbauen, Beweise & Referenzen liefern.'],
              ['Keine Eile','Dringlichkeit durch begrenzte Angebote schaffen.'],
              ['Risikoangst','Risiko minimieren, Sicherheit und Standards bieten.'],
            ] },
            { t:'heading', text:'Die Feel-Felt-Found-Technik' },
            { t:'cards', cols:3, items:[
              { title:'Feel', tone:'teal', text:'„Ich verstehe, wie Sie sich fühlen.“' },
              { title:'Felt', text:'„Andere Kunden haben sich genauso gefühlt.“' },
              { title:'Found', text:'„Diese Kunden fanden, dass …“' },
            ] },
          ] },
          { eyebrow:'Abschnitt 03', title:'Kaufsignale erkennen', lead:'Wer Signale ignoriert, lässt den Prozess ins Stocken geraten.', pill:'03 · Kaufsignale', blocks:[
            { t:'cards', cols:2, items:[
              { title:'Verbale Signale', tone:'teal', text:'Fragen zu Zahlung, Lieferung oder Zukunft: „Kann ich in Raten zahlen?“, „Bekomme ich in zwei Jahren noch Ersatzteile?“' },
              { title:'Non-verbale Signale', text:'Nicken, Blickkontakt, Vorlehnen oder das Notieren wichtiger Punkte.' },
            ] },
          ] },
          { eyebrow:'Abschnitt 04', title:'Abschlusstechniken', lead:'Methoden, die den Kunden zur endgültigen Entscheidung führen.', pill:'04 · Abschluss', blocks:[
            { t:'cards', cols:3, items:[
              { title:'Welpen-Technik', text:'Viele kleine „Ja“ auf das große „Ja“ vorbereiten.' },
              { title:'Jetzt oder nie', text:'Dringlichkeit durch ein zeitlich begrenztes Angebot schaffen.' },
              { title:'Annahme-Technik', text:'Vom Kauf ausgehen und direkt nach der Zahlungsweise fragen.' },
              { title:'Ben-Franklin', text:'Vor- und Nachteile in zwei Listen gegenüberstellen.' },
              { title:'Alternativen', text:'Zwei Optionen anbieten, die beide zum Abschluss führen.' },
              { title:'„Ich empfehle“', text:'Eine persönliche Empfehlung aus eigener Erfahrung geben.' },
            ] },
          ] },
          { eyebrow:'Zusammenfassung', title:'Recap & Aufgabe', blocks:[
            { t:'cards', cols:2, items:[
              { title:'01 · Verkaufsführung', text:'Den Prozess lenken und gezielt auf den Abschluss hinsteuern.' },
              { title:'02 · Einwände behandeln', text:'Bedenken überwinden und Vertrauen aufbauen.' },
              { title:'03 · Kaufsignale', text:'Verbale und non-verbale Hinweise auf Kaufbereitschaft erkennen.' },
              { title:'04 · Abschlusstechniken', text:'Mit bewährten Methoden zur Kaufentscheidung führen.' },
            ] },
            { t:'task', label:'Aufgabe · Task Sheet 1.3.8', title:'Deine Lernziele', goals:[
              'Pacing & Leading sowie Push vs. Pull anwenden.',
              'Klassische Einwände mit passenden Strategien behandeln.',
              'Verbale und non-verbale Kaufsignale erkennen.',
              'Abschlusstechniken situativ einsetzen.',
            ] },
          ] },
        ],
      },

      '1.3.9': {
        hero: { eyebrow:'Kapitel 1.3.9 · Lektion 9', title:'Fallbeispiel Clarity Flow', desc:'Die Verkaufspsychologie in Aktion: das AIDA-Modell als Funnel, zwei kontrastierende Telefonskripte des SaaS-Anbieters Clarity Flow – und ein Workshop, in dem du ein eigenes Unternehmen aufbaust.', chips:['Modul 1 · Verkaufspsychologie & Kommunikation','Case Study','Task Sheet 1.3.9'] },
        sections: [
          { eyebrow:'Abschnitt 01', title:'Das AIDA-Modell', lead:'Vier Stufen führen den Kunden von der Aufmerksamkeit zur Aktion.', pill:'01 · AIDA', blocks:[
            { t:'funnel', tone:'teal', stages:[
              { letter:'A', title:'Attention', text:'Eine auffällige Anzeige für ein neues Smartphone erregt Aufmerksamkeit.' },
              { letter:'I', title:'Interest', text:'Der Kunde liest über Funktionen und einzigartige Vorteile.' },
              { letter:'D', title:'Desire', text:'Bewertungen und Videos wecken den Wunsch, es zu besitzen.' },
              { letter:'A', title:'Action', text:'Der Kunde kauft im Geschäft oder online.' },
            ] },
          ] },
          { eyebrow:'Abschnitt 02', title:'Zwei Telefonskripte im Vergleich', lead:'Derselbe Anruf, zwei Herangehensweisen – erst zäh, dann souverän.', pill:'02 · Skripte', blocks:[
            { t:'heading', text:'Skript 1 · Klassischer Start' },
            { t:'dialog', turns:[
              { speaker:'Verkäufer', tone:'accent', text:'Guten Tag, hier ist Pedro Zusan von Clarity Flow. Es geht um Ihr Projektmanagement und wie Sie 50 % der Zeit sparen können.' },
              { speaker:'Kunde', tone:'teal', text:'Ich weiß nicht, ob das für uns relevant ist – ich bin gerade auf dem Weg ins Meeting.' },
              { speaker:'Verkäufer', tone:'accent', text:'Wenn es eine Sache gäbe, die Sie an Ihrer aktuellen Lösung verbessern würden – was wäre das?' },
              { speaker:'Kunde', tone:'teal', text:'Die Benutzeroberfläche ist sehr unintuitiv. … Rufen Sie mich morgen um 11 Uhr an.' },
            ] },
            { t:'heading', text:'Skript 2 · Mit Erlaubnis & Fragen' },
            { t:'dialog', turns:[
              { speaker:'Verkäufer', tone:'accent', text:'Hallo Frau Müller, Pedro Suzan von Clarity Flow. Ich möchte Sie als strategischen Kunden gewinnen – aber nur, wenn es für Sie relevant ist. Vorab ein paar Fragen, in Ordnung?' },
              { speaker:'Kundin', tone:'teal', text:'Ja, schießen Sie los.' },
              { speaker:'Verkäufer', tone:'accent', text:'Wir helfen Unternehmen, 50 % der Zeit bei der Projektplanung zu sparen. Was würden Sie mit so viel Extra-Zeit machen?' },
              { speaker:'Kundin', tone:'teal', text:'Das klingt spannend, daran wäre ich interessiert. Montag um 17 Uhr ginge ein Austausch.' },
            ] },
            { t:'note', text:'Skript 2 fragt um Erlaubnis, arbeitet mit offenen Fragen und Feel-Felt-Found – und erhält deshalb den echten Termin.' },
          ] },
        ],
      },

      '1.4.1': {
        hero: { eyebrow:'Kapitel 1.4.1 · Lektion 1', title:'M365 & Cloud Basics', desc:'Die Grundlagen des cloudbasierten Arbeitens: Was Cloud Computing ist, welche Vorteile es im Vertrieb bietet und wie sich die Servicemodelle IaaS, PaaS und SaaS unterscheiden – der Auftakt zur M365-Zertifizierung.', chips:['Modul 1 · MS 365 & Cloud','≈ 90 Minuten','Task Sheet 1.4.1'] },
        sections: [
          { eyebrow:'Abschnitt 01', title:'Cloud-Computing-Grundlagen', lead:'Statt Hardware zu kaufen, mietet man IT-Ressourcen über das Internet.', pill:'01 · Cloud-Grundlagen', blocks:[
            { t:'quote', label:'Definition', text:'„Cloud Computing beschreibt die Nutzung von IT-Ressourcen über das Internet – Miete statt Kauf. Für die meisten Unternehmen ist das günstiger als eigene Anschaffung und Know-how.“' },
            { t:'heading', text:'Generelle Vorteile' },
            { t:'cards', cols:4, items:[
              { title:'Kosteneffizienz', text:'Spart Geld – man zahlt nur für das, was man nutzt.' },
              { title:'Skalierbarkeit', text:'Passt sich automatisch an mehr oder weniger Bedarf an.' },
              { title:'Flexibilität', text:'Zugriff auf Daten und Anwendungen von überall.' },
              { title:'Schnelle Bereitstellung', text:'Neue Dienste starten sofort, Ideen kommen schneller auf den Markt.' },
              { title:'Verfügbarkeit', text:'Dienste bleiben auch bei Störungen erreichbar.' },
              { title:'Sicherheit', text:'Automatische Backups und Schutzmechanismen.' },
              { title:'Innovation', text:'Zugriff auf neueste Technologie wie KI.' },
              { title:'Mobilität', text:'Unterstützt das Arbeiten von unterwegs.' },
            ] },
            { t:'heading', text:'Cloud Computing im Vertrieb' },
            { t:'cards', cols:3, items:[
              { title:'Zentraler Zugriff', text:'Alle im Team sehen jederzeit aktuelle Kundendaten.' },
              { title:'CRM in der Cloud', text:'Integration von Tools wie Salesforce und Echtzeitanalysen.' },
              { title:'Remote Selling', text:'Flexibles Arbeiten und virtuelle Kundenmeetings jederzeit.' },
              { title:'Skalierbarkeit', text:'Cloud-Lösungen passen sich flexibel an dein wachsendes Vertriebsteam an.' },
              { title:'Schnellere Verkäufe', text:'Schnellerer Austausch und kürzere Verkaufszyklen.' },
            ] },
          ] },
          { eyebrow:'Abschnitt 02', title:'Cloud-Service-Modelle', lead:'Vom selbst betriebenen Rechenzentrum bis zur fertigen Anwendung.', pill:'02 · Service-Modelle', blocks:[
            { t:'cards', cols:2, items:[
              { eyebrow:'On-Premises', title:'Pizza selbst machen', tone:'accent', text:'Du verwaltest die gesamte IT-Infrastruktur selbst – Hardware, Betriebssystem und Anwendungen.' },
              { eyebrow:'IaaS', title:'Tiefkühlpizza', tone:'amber', text:'Der Anbieter stellt Infrastruktur bereit (virtuelle Maschinen, Speicher, Netzwerke); du verwaltest Anwendungen und Daten.' },
              { eyebrow:'PaaS', title:'Pizza liefern lassen', tone:'sky', text:'Der Anbieter liefert Plattform, Laufzeitumgebung und Betriebssystem; du konzentrierst dich auf deine Anwendungen.' },
              { eyebrow:'SaaS', title:'Pizza im Restaurant', tone:'teal', text:'Vollständig verwaltete Anwendungen über das Internet, z. B. Microsoft 365 – einfach nutzen, ohne Verantwortung für die Infrastruktur.' },
            ] },
            { t:'note', text:'Die „Pizza as a Service“-Analogie zeigt: Je weiter rechts, desto mehr übernimmt der Anbieter – von selbst gemanaged bis vollständig gemanaged.' },
          ] },
          { eyebrow:'Zusammenfassung', title:'Recap & Aufgabe', blocks:[
            { t:'cards', cols:2, items:[
              { title:'01 · Cloud Computing', text:'Die Nutzung von IT-Ressourcen über das Internet (Miete).' },
              { title:'02 · Service-Modelle', text:'IaaS, PaaS und SaaS bieten unterschiedlich viel Eigenverantwortung.' },
            ] },
            { t:'task', label:'Aufgabe · Task Sheet 1.4.1', title:'Deine Lernziele', goals:[
              'Erklären, wie IT-Ressourcen als Dienstleistung über das Internet bereitgestellt werden.',
              'Zwischen IaaS, PaaS und SaaS unterscheiden.',
              'Passende Cloud-Modelle für Unternehmensbedürfnisse auswählen.',
              'Den Aufbau der M365-Fundamentals-Zertifizierung verstehen.',
            ] },
          ] },
        ],
      },

      '1.4.2': {
        hero: { eyebrow:'Kapitel 1.4.2 · Lektion 2', title:'M365 Cloud-Bereitstellungsmodelle', desc:'Public, Private oder Hybrid Cloud – welches Modell wann passt, was Microsoft 365 umfasst und wie sich Cloud- und Hybridstrategien für Unternehmen unterscheiden.', chips:['Modul 1 · MS 365 & Cloud','≈ 90 Minuten','Task Sheet 1.4.2'] },
        sections: [
          { eyebrow:'Abschnitt 01', title:'Cloud-Bereitstellungsmodelle', lead:'Wem gehören die Ressourcen – und wer hat Zugriff?', pill:'01 · Bereitstellungsmodelle', blocks:[
            { t:'cards', cols:3, items:[
              { title:'Public Cloud', text:'Ressourcen mit vielen geteilt (z. B. Google Drive) – günstig und zugänglich, aber weniger Kontrolle. Bsp.: Webhosting.' },
              { title:'Private Cloud', tone:'teal', text:'Ressourcen nur für dein Unternehmen – teurer, aber sicherer und individuell. Bsp.: Finanzdaten in Banken.' },
              { title:'Hybrid Cloud', text:'Kombination beider Welten – flexibel Daten hin- und herbewegen. Bsp.: große E-Commerce-Plattformen.' },
            ] },
            { t:'heading', text:'Vor- und Nachteile im Überblick' },
            { t:'table', head:['Modell','Vorteil','Nachteil'], rows:[
              ['Public','Kostengünstig, keine Wartung.','Weniger sicher, Anbieter-Abhängigkeit.'],
              ['Private','Höhere Sicherheit & Kontrolle.','Teurer, Wartung selbst, begrenzt skalierbar.'],
              ['Hybrid','Sicherheit + Kosteneffizienz, flexibel.','Komplexe Verwaltung, mehrere Anbieter.'],
            ] },
          ] },
          { eyebrow:'Abschnitt 02', title:'M365 Überblick', lead:'Mehr als Office: eine vollständige, sichere Produktivitätslösung.', pill:'02 · M365 Überblick', blocks:[
            { t:'cards', cols:3, items:[
              { title:'Office 365 Enterprise', text:'Word, Excel, PowerPoint, Outlook plus Onlinedienste für Mail, Speicher und Zusammenarbeit.' },
              { title:'Windows 11 Enterprise', text:'Produktivste und sicherste Windows-Version mit umfassender Verwaltung.' },
              { title:'Mobility & Security', text:'Intune, Azure AD Premium und Rights Management schützen Nutzer, Geräte und Daten.' },
            ] },
            { t:'cards', cols:2, items:[
              { eyebrow:'M365 Business', text:'Für kleine bis mittlere Unternehmen (bis 300 Nutzer) – Office-Apps, Teams, SharePoint, Exchange, Intune.' },
              { eyebrow:'M365 Enterprise', tone:'teal', text:'Für größere Unternehmen (300+ Nutzer) – alle Business-Funktionen plus erweiterten Bedrohungs- und Informationsschutz.' },
            ] },
          ] },
          { eyebrow:'Abschnitt 03', title:'Cloud- vs. Hybridstrategien', lead:'Migration oder Co-Existenz, hybrides oder flexibles Arbeiten.', pill:'03 · Strategien', blocks:[
            { t:'cards', cols:2, items:[
              { title:'Migration', text:'Alles zieht um – z. B. bei Exchange alle Postfächer und Benutzerdaten von On-Premises in die Cloud.' },
              { title:'Co-Existenz', tone:'teal', text:'On-Premises- und Cloud-Dienste arbeiten zusammen, z. B. Active Directory lokal + Azure AD und Exchange Online.' },
            ] },
            { t:'note', text:'Hybrides Arbeiten meint nur den Arbeitsort (Büro + Homeoffice). Flexibles Arbeiten umfasst zusätzlich Arbeitszeiten und ist eine Form des hybriden Arbeitens.' },
          ] },
          { eyebrow:'Zusammenfassung', title:'Recap & Aufgabe', blocks:[
            { t:'cards', cols:2, items:[
              { title:'01 · Bereitstellungsmodelle', text:'Public, Private und Hybrid bieten unterschiedliche Flexibilität.' },
              { title:'02 · M365 Überblick', text:'Vielfältige Tools für Zusammenarbeit, Kommunikation und Produktivität.' },
              { title:'03 · Cloud vs. Hybrid', text:'Die Wahl hängt von Sicherheit, Kosten und Anforderungen ab.' },
              { title:'04 · Strategieauswahl', text:'Hybrid kombiniert lokale und Cloud-Ressourcen, reine Cloud ist vollständig online.' },
            ] },
            { t:'task', label:'Aufgabe · Task Sheet 1.4.2', title:'Deine Lernziele', goals:[
              'Public, Private und Hybrid Cloud unterscheiden und erklären.',
              'Die wichtigsten Funktionen von Microsoft 365 benennen.',
              'Vor- und Nachteile von Cloud- und Hybridlösungen beurteilen.',
              'Die passende Strategie für Unternehmensanforderungen begründen.',
            ] },
          ] },
        ],
      },

      '1.4.3': {
        hero: { eyebrow:'Kapitel 1.4.3 · Lektion 3', title:'MS 365 Apps für den Vertriebsalltag', desc:'Die wichtigsten Office-365-Werkzeuge im Vertrieb – von Outlook und Excel bis Teams und SharePoint – und wie sie Zusammenarbeit, Datenmanagement und Kommunikation verbessern.', chips:['Modul 1 · MS 365 & Cloud','≈ 90 Minuten','Task Sheet 1.4.3'] },
        sections: [
          { eyebrow:'Abschnitt 01', title:'Cloud im Vertriebsalltag', lead:'Microsoft 365 ist eine cloudbasierte Suite von Produktivitäts-Apps.', pill:'01 · Cloud im Alltag', blocks:[
            { t:'cards', cols:4, items:[
              { title:'Flexibilität', text:'Zugriff von überall, jederzeit.' },
              { title:'Skalierbarkeit', text:'Zugänge je nach Bedarf anpassen.' },
              { title:'Speicher', text:'Große Datenmengen sicher speichern.' },
              { title:'Updates', text:'Automatische Verbesserungen.' },
            ] },
            { t:'note', text:'Besonders wichtig für Vertriebsteams, die remote arbeiten und stets Zugriff auf aktuelle Daten brauchen.' },
          ] },
          { eyebrow:'Abschnitt 02', title:'Die wichtigsten Tools', lead:'Jedes Werkzeug hat seine Rolle im Vertriebsprozess.', pill:'02 · Wichtige Tools', blocks:[
            { t:'cards', cols:4, items:[
              { title:'Outlook', text:'E-Mail-Verwaltung und Kalenderintegration.' },
              { title:'Excel', text:'Datenanalyse und Berichterstellung.' },
              { title:'Teams', text:'Zusammenarbeit und Kommunikation in Echtzeit.' },
              { title:'SharePoint', text:'Gemeinsame Verwaltung von Dokumenten.' },
              { title:'Word', text:'Berichte, Angebote und Verträge erstellen.' },
              { title:'PowerPoint', text:'Präsentationen für Kunden und Meetings.' },
              { title:'OneDrive', text:'Sichere Speicherung und Freigabe von Dateien.' },
              { title:'OneNote', text:'Notizen und Informationen organisieren.' },
            ] },
            { t:'heading', text:'Marktanteile & Alternativen' },
            { t:'cards', cols:3, items:[
              { big:'≈50 %', bigTone:'accent', title:'MS Office', text:'Nach wie vor Standard in den meisten größeren Unternehmen (>50 Mitarbeiter).' },
              { big:'≈45 %', title:'Google Workspace', text:'Einfacher in der Anwendung, oft in jüngeren Unternehmen im Einsatz (Drive, Docs, Sheets, Slides).' },
              { big:'≈5 %', title:'Andere', text:'Sonstige Tools wie Slack und Zoom ergänzen den Stack.' },
            ] },
          ] },
          { eyebrow:'Zusammenfassung', title:'Recap & Aufgabe', blocks:[
            { t:'cards', cols:2, items:[
              { title:'01 · Integration', text:'Office 365 verbindet alle Tools nahtlos und erleichtert Teamarbeit.' },
              { title:'02 · Datenmanagement', text:'Excel hilft, Verkaufsdaten zu analysieren und Berichte zu erstellen.' },
              { title:'03 · Zugänglichkeit', text:'OneDrive und SharePoint ermöglichen Zugriff von überall.' },
              { title:'04 · Kommunikation', text:'Outlook und PowerPoint für E-Mails und Präsentationen.' },
            ] },
            { t:'task', label:'Aufgabe · Task Sheet 1.4.3', title:'Deine Lernziele', goals:[
              'E-Mails und Termine mit Outlook effizient verwalten.',
              'Mit Word professionelle Dokumente erstellen und formatieren.',
              'Verkaufsdaten mit Excel analysieren und Berichte erstellen.',
              'Die passenden Tools je Vertriebsaufgabe auswählen.',
            ] },
          ] },
        ],
      },

      '1.4.4': {
        hero: { eyebrow:'Kapitel 1.4.4 · Lektion 4', title:'MS 365 Produktivitätsapps', desc:'Warum cloudbasierte Apps die Produktivität steigern, welche M365-Produktivitäts- und Arbeitsverwaltungstools den Alltag prägen – und wie KI mit Microsoft Copilot in den Vertrieb einzieht.', chips:['Modul 1 · MS 365 & Cloud','≈ 90 Minuten','Task Sheet 1.4.4'] },
        sections: [
          { eyebrow:'Abschnitt 01', title:'Vorteile cloudbasierter Apps', lead:'Der Markt bewegt sich in die Cloud – eine Chance auch für Quereinsteiger.', pill:'01 · Vorteile', blocks:[
            { t:'cards', cols:3, items:[
              { big:'9/10', title:'Unternehmen', text:'nutzen heute schon Cloud-Anwendungen; jedes dritte erhält so Zugang zu KI.' },
              { big:'7,7', unit:'Monate', bigTone:'accent', title:'Vakanz', text:'bleiben IT-Stellen im Schnitt unbesetzt – Fachkräftemangel schafft Chancen.' },
              { title:'Chance für Quereinsteiger', tone:'teal', text:'Gefragt sind technisches Verständnis, Kommunikations- und Verkaufstalent plus kontinuierliches Lernen.' },
            ] },
            { t:'cards', cols:3, items:[
              { title:'Mehrere Geräte', text:'M365-Apps auf bis zu fünf PCs/Macs und fünf Tablets nutzen.' },
              { title:'Immer aktuell', text:'Keine Zeit für Updates – stets die neuesten Features.' },
              { title:'Intelligente Features', text:'PowerPoint Designer, Editor in Word und Recherche beschleunigen die Arbeit.' },
            ] },
          ] },
          { eyebrow:'Abschnitt 02', title:'Produktivitäts- & Arbeitsverwaltungstools', lead:'Von der Zusammenarbeit bis zur Projektsteuerung.', pill:'02 · Tools', blocks:[
            { t:'cards', cols:3, items:[
              { title:'Teams', tone:'teal', text:'Treffen, chatten, telefonieren und zusammenarbeiten an einem Ort.' },
              { title:'Word, Excel, PowerPoint', text:'Inhalte in Echtzeit erstellen – Dokumente, Analysen, Präsentationen.' },
              { title:'Outlook & OneNote', text:'E-Mails, Kalender, Aufgaben und Notizen zentral verwalten.' },
            ] },
            { t:'heading', text:'Arbeitsverwaltung' },
            { t:'cards', cols:4, items:[
              { title:'MS Aufgaben', text:'Persönliche und berufliche Aufgaben priorisieren.' },
              { title:'MS Project', text:'Projektaufgaben und -zeitpläne effizient verfolgen.' },
              { title:'MS Planner', text:'Teamaufgaben visuell und kollaborativ verwalten.' },
              { title:'MS Bookings', text:'Terminbuchungen vereinfachen.' },
            ] },
            { t:'note', text:'Exkurs: Outlook ist der persönliche Client für E-Mail, Kalender und Kontakte – Exchange ist der zentrale Server, der diese Daten für das ganze Unternehmen verwaltet.' },
          ] },
          { eyebrow:'Abschnitt 03', title:'KI in MS 365', lead:'Microsoft Copilot bringt einen KI-Assistenten direkt in die Apps.', pill:'03 · KI & Copilot', blocks:[
            { t:'cards', cols:3, items:[
              { title:'Was ist Copilot?', tone:'teal', text:'Ein intelligenter KI-Assistent, integriert in die Microsoft-365-Apps, der bei Inhalten und Aufgaben unterstützt.' },
              { title:'Chancen erkennen', text:'Verkaufschancen durch Kunden- und Datenanalyse aufdecken.' },
              { title:'Schneller arbeiten', text:'Personalisierte Angebote erstellen und E-Mails schneller beantworten.' },
            ] },
          ] },
          { eyebrow:'Zusammenfassung', title:'Recap & Aufgabe', blocks:[
            { t:'cards', cols:2, items:[
              { title:'01 · Cloudbasierte Apps', text:'Bieten Flexibilität, Skalierbarkeit und ortsunabhängigen Zugriff.' },
              { title:'02 · Produktivitätslösungen', text:'M365 optimiert Zusammenarbeit und Produktivität.' },
              { title:'03 · Arbeitsverwaltung', text:'Leistungsstarke Tools für Abläufe und Projekte.' },
              { title:'04 · KI in M365', text:'Copilot verbessert Automatisierung und Entscheidungen.' },
            ] },
            { t:'task', label:'Aufgabe · Task Sheet 1.4.4', title:'Deine Lernziele', goals:[
              'Verstehen, wie M365-Apps die Produktivität steigern.',
              'Erkennen, welche Apps die Zusammenarbeit im Team verbessern.',
              'Erforschen, wie Microsoft Copilot im Vertriebsalltag hilft.',
              'Passende Arbeitsverwaltungstools auswählen.',
            ] },
          ] },
        ],
      },

      '1.5.1': {
        hero: { eyebrow:'Kapitel 1.5.1 · Lektion 1', title:'LinkedIn als strategisches Vertriebsinstrument', desc:'Warum Social Selling die Kaltakquise ablöst: wie Personal Branding Vertrauen schafft, wie der Algorithmus Reichweite verteilt und wie LinkedIn den gesamten Vertriebs-Funnel abbildet.', chips:['Modul 1 · LinkedIn Deepdive','≈ 90 Minuten','Task Sheet 1.5.1'] },
        sections: [
          { eyebrow:'Abschnitt 01', title:'Social Selling statt Kaltakquise', lead:'Kaltakquise klopft an fremde Türen – LinkedIn ist ein offenes Netzwerk.', pill:'01 · Social Selling', blocks:[
            { t:'cards', cols:3, items:[
              { big:'1 Mrd.+', bigTone:'accent', title:'Nutzer', text:'Ein riesiger digitaler Marktplatz mit hoher Entscheider-Dichte.' },
              { title:'Beziehung zuerst', tone:'teal', text:'Vertrieb vernetzt sich, statt direkt zu verkaufen – Dialog statt Druck.' },
              { title:'Qualifizierte Leads', text:'Kontakte entstehen aus Interesse, nicht aus Zufall.' },
            ] },
            { t:'note', text:'KI-Recherche findet passende Entscheider schneller, personalisierte Nachrichten ersetzen Copy-Paste, und Daten zeigen, welche Inhalte wirken.' },
          ] },
          { eyebrow:'Abschnitt 02', title:'Personal Branding & Sichtbarkeit', lead:'Sichtbarkeit entsteht durch eine klare Marke, nicht durch bloße Existenz.', pill:'02 · Personal Branding', blocks:[
            { t:'cards', cols:3, items:[
              { title:'Digitale Identität', text:'Dein Profil zeigt, wofür du beruflich stehst.' },
              { title:'Klarheit', text:'Menschen müssen sofort verstehen, was du machst.' },
              { title:'Anziehung', text:'Eine klare Marke zieht passende Kontakte an.' },
            ] },
            { t:'note', text:'Dein Profil entscheidet oft vor dem ersten Gespräch: B2B-Entscheider informieren sich zuerst online, Recruiter prüfen Profile vorab. Authentizität schlägt Perfektion.' },
          ] },
          { eyebrow:'Abschnitt 03', title:'Algorithmus & Engagement', lead:'Kommentare sind der Turbo des LinkedIn-Algorithmus.', pill:'03 · Algorithmus', blocks:[
            { t:'cards', cols:3, items:[
              { title:'Likes = Signal', tone:'sky', text:'Zeigen Interesse, aber geringe Reichweitenwirkung.' },
              { title:'Kommentare = Stärke', tone:'teal', text:'Diskussionen erhöhen die Sichtbarkeit stark.' },
              { title:'Interaktion = Boost', tone:'accent', text:'Je mehr Aktivität, desto mehr Reichweite.' },
            ] },
            { t:'note', text:'Mehr Kommentare bekommst du durch offene Fragen statt reiner Information, durch das Einholen von Meinungen und das direkte Ansprechen der Zielgruppe.' },
          ] },
          { eyebrow:'Abschnitt 04', title:'LinkedIn im Funnel', lead:'Eine Plattform, die entlang des gesamten Vertriebsprozesses wirkt.', pill:'04 · Funnel', blocks:[
            { t:'cards', cols:3, items:[
              { num:'01', title:'Awareness', text:'Content erzeugt Aufmerksamkeit.' },
              { num:'02', title:'Vertrauen', text:'Interaktion baut Beziehung auf.' },
              { num:'03', title:'Abschluss', text:'Gespräche entstehen aus warmen Kontakten.' },
            ] },
          ] },
          { eyebrow:'Zusammenfassung', title:'Recap & Aufgabe', blocks:[
            { t:'cards', cols:2, mono:true, items:[
              { title:'01 · Social Selling', text:'Beziehungen schlagen Kaltakquise.' },
              { title:'02 · Personal Brand', text:'Sichtbarkeit schafft Vertrauen.' },
              { title:'03 · Algorithmus', text:'Engagement erzeugt Reichweite.' },
              { title:'04 · Funnel-Denken', text:'LinkedIn wirkt entlang des gesamten Prozesses.' },
            ] },
            { t:'task', label:'Aufgabe · Task Sheet 1.5.1', title:'Deine Lernziele', goals:[
              'LinkedIn als Vertriebs- und Karriere-Tool verstehen.',
              'Erkennen, wie Vertrauen digital entsteht.',
              'Algorithmus, Zielgruppen und Funnel einfach erklären.',
              'Eine erste eigene LinkedIn-Strategie entwickeln.',
            ] },
          ] },
        ],
      },

      '1.5.2': {
        hero: { eyebrow:'Kapitel 1.5.2 · Lektion 2', title:'Professionelles LinkedIn-Profil aufbauen', desc:'Vom austauschbaren zum Expertenprofil: klare Positionierung mit Nutzenversprechen, LinkedIn-SEO mit den richtigen Keywords, Social Proof für Vertrauen – und das Profil als Conversion-Fläche.', chips:['Modul 1 · LinkedIn Deepdive','≈ 90 Minuten','Task Sheet 1.5.2'] },
        sections: [
          { eyebrow:'Abschnitt 01', title:'Positionierung & Mehrwert', lead:'Im Vertrieb gewinnt nicht der Generalist, sondern der erkennbare Spezialist.', pill:'01 · Positionierung', blocks:[
            { t:'cards', cols:3, mono:true, items:[
              { title:'Klare Nische', text:'Statt „Sales Manager" besser „B2B Sales für Streaming-Lösungen".' },
              { title:'Zielgruppenfokus', text:'Zeige konkret, wem du hilfst – nicht alles, was du kannst.' },
              { title:'Expertenwirkung', text:'Spezialisierung signalisiert Kompetenz; Entscheider vertrauen Spezialisten.' },
            ] },
            { t:'quote', label:'Nutzen-Formel', text:'„Formuliere deinen Nutzen in einem Satz: Ich helfe X bei Y durch Z. Aus ‚Kunden betreut‘ wird ‚Kundenbindung um 30 % gesteigert und Deals im Wert von 500K abgeschlossen‘.“' },
          ] },
          { eyebrow:'Abschnitt 02', title:'LinkedIn-SEO & Keywords', lead:'Ohne Keywords bist du für Recruiter fast unsichtbar – egal wie gut dein Profil ist.', pill:'02 · SEO & Keywords', blocks:[
            { t:'cards', cols:3, mono:true, items:[
              { num:'01', title:'Headline', text:'Wichtigster Bereich – zentrale Suchbegriffe gehören hierhin.' },
              { num:'02', title:'About-Sektion', text:'Keywords in natürlicher Sprache mit Nutzen verbinden.' },
              { num:'03', title:'Erfahrung & Skills', text:'Branchenspezifische Fachbegriffe erhöhen die Relevanz.' },
            ] },
            { t:'note', text:'Denke aus Sicht der Suchenden: typische Keywords sind „Digital Sales", „B2B Vertrieb", „SaaS / Cloud", „Neukundengewinnung" und „CRM / Salesforce". Tools wie ChatGPT und Sales Navigator helfen bei Recherche und Formulierung.' },
          ] },
          { eyebrow:'Abschnitt 03', title:'Internationalität & Social Proof', lead:'Vertrauen entscheidet oft schneller als Lebenslaufdetails.', pill:'03 · Social Proof', blocks:[
            { t:'cards', cols:2, items:[
              { title:'Mehrsprachiges Profil', tone:'teal', text:'Viele Recruiter suchen auf Englisch – auch im DACH-Raum. Ein englisches Profil öffnet internationale Märkte.' },
              { title:'Social Proof', text:'Empfehlungen, dokumentierte Projekte und bestätigte Skills wirken stärker als Selbstbeschreibungen.' },
            ] },
            { t:'note', text:'Beweise statt Behauptungen: Kundenempfehlungen („…Conversion Rate um 25 % gesteigert"), Projektnachweise mit Zahlen und sichtbare Zertifikate steigern die wahrgenommene Professionalität.' },
          ] },
          { eyebrow:'Abschnitt 04', title:'Profil als Conversion-Fläche', lead:'Verwandle passive Besucher in aktive Kontakte.', pill:'04 · Conversion', blocks:[
            { t:'cards', cols:3, mono:true, items:[
              { title:'Call-to-Action', text:'„Schreib mir gerne eine Nachricht" senkt die Hemmschwelle.' },
              { title:'Kontaktinfos', text:'E-Mail, Calendly-Link oder Portfolio sichtbar einbinden.' },
              { title:'Banner & About', text:'Wie eine Landingpage nutzen – Angebot, Nutzen, nächster Schritt.' },
            ] },
          ] },
          { eyebrow:'Zusammenfassung', title:'Recap & Aufgabe', blocks:[
            { t:'cards', cols:2, mono:true, items:[
              { title:'01 · Positionierung', text:'Spezialisierung macht dein Profil sichtbar und merkbar.' },
              { title:'02 · Keyword-Strategie', text:'LinkedIn-SEO erhöht deine Auffindbarkeit deutlich.' },
              { title:'03 · Social Proof', text:'Empfehlungen und Nachweise stärken Vertrauen sofort.' },
              { title:'04 · Conversion', text:'CTAs verwandeln Besucher in echte Chancen.' },
            ] },
            { t:'task', label:'Aufgabe · Task Sheet 1.5.2', title:'Deine Lernziele', goals:[
              'Das Profil nutzenorientiert statt allgemein formulieren.',
              'Verstehen, wie die LinkedIn-Suche funktioniert, und Keywords platzieren.',
              'Empfehlungen und Nachweise als Social Proof nutzen.',
              'Das Profil mit klaren CTAs als digitale Visitenkarte gestalten.',
            ] },
          ] },
        ],
      },

      '1.5.3': {
        hero: { eyebrow:'Kapitel 1.5.3 · Lektion 3', title:'Content- & Netzwerkstrategie auf LinkedIn', desc:'Qualität schlägt Quantität: ein zielgerichtetes Netzwerk aufbauen, Content-Formate strategisch einsetzen, den Algorithmus über Interaktion füttern und eine wiedererkennbare Personal Brand formen.', chips:['Modul 1 · LinkedIn Deepdive','≈ 90 Minuten','Task Sheet 1.5.3'] },
        sections: [
          { eyebrow:'Abschnitt 01', title:'Netzwerkstrategie', lead:'Wenige Kontakte mit Mehrwert schlagen viele uninteressante Verbindungen.', pill:'01 · Netzwerk', blocks:[
            { t:'cards', cols:3, items:[
              { title:'Zielkundenliste', text:'Liste relevanter Firmen und Rollen erstellen, die du erreichen willst.' },
              { title:'Suchfilter nutzen', text:'Branche, Ort und Funktion als Suchinstrumente verwenden.' },
              { title:'Von klein nach groß', text:'In Nischen-Communities starten und Verbindungen ausweiten.' },
            ] },
            { t:'note', text:'Beziehungen pflegen statt nur adden: Give-First-Prinzip – biete Wissen und Support, bevor du um etwas bittest, und räume dein Netzwerk regelmäßig auf.' },
          ] },
          { eyebrow:'Abschnitt 02', title:'Content-Strategie', lead:'Mit dem richtigen Content positionierst du dich als kompetenter Ansprechpartner.', pill:'02 · Content', blocks:[
            { t:'cards', cols:3, items:[
              { title:'Fachbeiträge', text:'Tiefe Einblicke und Branchentrends zeigen Expertise.' },
              { title:'Problemanalysen', text:'Herausforderungen der Zielgruppe erklären und lösen.' },
              { title:'Lösungsansätze', text:'Praktische Tipps, Tutorials und Checklisten.' },
              { title:'Meinung & Storytelling', text:'Eigene Erfahrungen und authentische Einsichten teilen.' },
              { title:'Vertrauensaufbau', text:'Über Erfolge und zufriedene Kunden berichten.' },
            ] },
            { t:'heading', text:'Formate & ihre Wirkung' },
            { t:'cards', cols:4, items:[
              { title:'Textbeiträge', text:'Ideal für Diskussionen; mit Bild 1,2–1,6× Reichweite.' },
              { title:'Dokument-Posts', tone:'teal', text:'Checklisten & Anleitungen – bis zu 2,3× mehr Reichweite.' },
              { title:'Umfragen', text:'Hohe Interaktion, wecken Engagement.' },
              { title:'Videos / Live', text:'Sehr großer Algorithmus-Boost, wirken persönlich.' },
            ] },
          ] },
          { eyebrow:'Abschnitt 03', title:'Algorithmus & Dialog', lead:'Dialog ist die Schlüsselwährung auf LinkedIn – nicht nur Reichweite.', pill:'03 · Dialog', blocks:[
            { t:'cards', cols:3, items:[
              { title:'Kommentare zählen', tone:'teal', text:'Beiträge mit hoher Kommentardichte werden verstärkt gezeigt.' },
              { title:'Interaktivität', text:'Umfragen und Fragen animieren zum Mitmachen.' },
              { title:'Netzwerk-Engagement', text:'Fremde Posts regelmäßig kommentieren – so bleibst du sichtbar.' },
            ] },
          ] },
          { eyebrow:'Abschnitt 04', title:'Personal Brand & Konsistenz', lead:'Wiedererkennbarkeit schafft Vertrauen und signalisiert Autorität.', pill:'04 · Personal Brand', blocks:[
            { t:'cards', cols:3, items:[
              { title:'Einheitliche Botschaft', text:'Bei Kern-Themen bleiben (z. B. „Digital Sales").' },
              { title:'Visuelle Wiedererkennung', text:'Konsistente Farben, Design und Profilbild.' },
              { title:'Sprachstil', text:'In der eigenen Art erzählen – humorvoll, sachlich oder motivierend.' },
            ] },
          ] },
          { eyebrow:'Zusammenfassung', title:'Recap & Aufgabe', blocks:[
            { t:'cards', cols:2, items:[
              { title:'01 · Netzwerk mit Strategie', text:'Weniger Kontakte, mehr Relevanz – Qualität vor Quantität.' },
              { title:'02 · Wertvolle Inhalte', text:'Fachwissen, Problemlösungen und persönliche Einblicke teilen.' },
              { title:'03 · Interaktion zuerst', text:'Kommentare und Dialog sind der Schlüssel für Reichweite.' },
              { title:'04 · Konsistenz zählt', text:'Konstante Themen und Stil bauen Vertrauen und Expertise auf.' },
            ] },
            { t:'task', label:'Aufgabe · Task Sheet 1.5.3', title:'Deine Lernziele', goals:[
              'Kontakte systematisch aus passenden Branchen und Rollen finden.',
              'Verschiedene Post-Typen und ihre Wirkung kennen.',
              'Verstehen, warum Diskussionen den Algorithmus füttern.',
              'Einen konsistenten Redaktionsplan und Stil entwickeln.',
            ] },
          ] },
        ],
      },

      '1.5.4': {
        hero: { eyebrow:'Kapitel 1.5.4 · Lektion 4', title:'Intelligente Ansprache auf LinkedIn', desc:'Datenbasierter Vertrieb: Zielkunden systematisch identifizieren, personalisierte Erstnachrichten formulieren, Gespräche vom Small Talk zum Termin führen und den Erfolg mit einfachen Kennzahlen messen.', chips:['Modul 1 · LinkedIn Deepdive','≈ 90 Minuten','Task Sheet 1.5.4'] },
        sections: [
          { eyebrow:'Abschnitt 01', title:'Zielkunden identifizieren', lead:'Qualität im Netzwerk ist wichtiger als eine hohe Kontaktanzahl.', pill:'01 · Zielkunden', blocks:[
            { t:'cards', cols:3, items:[
              { title:'Suchfunktion', text:'Gezielt Begriffe wie „Geschäftsführer" oder „IT-Leiter" eingeben.' },
              { title:'Filter nutzen', tone:'teal', text:'Branche, Standort und Unternehmensgröße grenzen ideale Entscheider ein.' },
              { title:'Zugangspunkte', text:'Gruppen, Events und Beiträge zeigen aktive, interessierte Leads.' },
            ] },
            { t:'note', text:'Ein klar definiertes Ideal Customer Profile (ICP) macht die Suche effizient – z. B. mittelständische Betriebe mit vielen Dokumentenprozessen, Zielrollen wie Office Manager oder IT-Leitung.' },
          ] },
          { eyebrow:'Abschnitt 02', title:'Personalisierte Erstansprache', lead:'Relevanz schlägt Standardtext – erst Beziehung, dann Business.', pill:'02 · Erstansprache', blocks:[
            { t:'cards', cols:3, items:[
              { num:'01', title:'Bezug', text:'„Ich habe gesehen, dass Ihr Unternehmen stark wächst…"' },
              { num:'02', title:'Kontext', text:'„Viele Firmen kämpfen dabei mit Dokumentenprozessen."' },
              { num:'03', title:'Gesprächseinstieg', text:'„Wie lösen Sie das aktuell intern?"' },
            ] },
            { t:'dialog', turns:[
              { speaker:'Schlecht', tone:'bad', text:'„Hallo, ich verkaufe Software. Haben Sie Interesse?"' },
              { speaker:'Gut', tone:'a', text:'„Guten Tag Herr Müller, ich habe gesehen, dass Sie viele Projekte koordinieren. Viele Unternehmen verlieren Zeit durch manuelle Ablagen – wie organisieren Sie das aktuell?"' },
            ] },
          ] },
          { eyebrow:'Abschnitt 03', title:'Gesprächsführung im Chat', lead:'Gute Gespräche entstehen durch Interesse, nicht durch Druck.', pill:'03 · Gesprächsführung', blocks:[
            { t:'cards', cols:3, items:[
              { num:'01', title:'Lockerer Einstieg', text:'Casual Opening mit Bezug zum Profil.' },
              { num:'02', title:'Bedarfsanalyse', text:'Offene Fragen zu den Pain-Points stellen.' },
              { num:'03', title:'Überleitung', text:'Termin mit klarem Mehrwert anbieten.' },
            ] },
            { t:'note', text:'Fragen öffnen Gespräche, Pitches schließen sie zu früh. Beispiel: „Ich könnte Ihnen in 10 Minuten zeigen, wie andere Firmen das digital lösen."' },
          ] },
          { eyebrow:'Abschnitt 04', title:'Systematische Nutzung & Erfolgsmessung', lead:'Vertrieb auf LinkedIn ist ein Marathon, kein Sprint.', pill:'04 · Kennzahlen', blocks:[
            { t:'cards', cols:3, items:[
              { title:'Profilaufrufe', text:'Zeigen, ob deine Aktivitäten Interesse erzeugen.' },
              { title:'Antwortrate', tone:'teal', text:'Wie viele Kontakte auf deine Nachrichten reagieren.' },
              { title:'Gesprächsanzahl', text:'Wie viele Chats zu echten Terminen führen.' },
            ] },
            { t:'note', text:'Der LinkedIn-Funnel: Suche & Vernetzung → Gespräche & Vertrauen → Termine & Leads. Tägliche kleine Aktivitäten sind effektiver als seltene Massenaktionen.' },
          ] },
          { eyebrow:'Zusammenfassung', title:'Recap & Aufgabe', blocks:[
            { t:'cards', cols:2, items:[
              { title:'01 · Smarte Suche', text:'Gezielt relevante Entscheider statt wahlloser Kontakte finden.' },
              { title:'02 · Personalisierte Ansprache', text:'Individuelle Nachrichten erhöhen Vertrauen und Antworten.' },
              { title:'03 · Strukturierte Gespräche', text:'Fragen führen besser zum Termin als Verkaufsversuche.' },
              { title:'04 · Messbarer Vertrieb', text:'Einfache Kennzahlen machen den Fortschritt sichtbar.' },
            ] },
            { t:'task', label:'Aufgabe · Task Sheet 1.5.4', title:'Deine Lernziele', goals:[
              'Passende Entscheider gezielt auf LinkedIn identifizieren.',
              'Personalisierte Erstnachrichten formulieren.',
              'Gespräche vom Small Talk zum Business führen.',
              'Erfolg anhand einfacher Kennzahlen messen.',
            ] },
          ] },
        ],
      },

      '2.1.1': {
        hero: { eyebrow:'Kapitel 2.1.1 · Lektion 1', title:'Inbound vs. Outbound Sales', desc:'Zwei grundlegende Vertriebsansätze: Inbound zieht Kunden über wertvolle Inhalte an, Outbound geht aktiv auf sie zu. Ihre Stärken, Herausforderungen – und warum die Kombination gewinnt.', chips:['Modul 2 · Zielkunden & Strategie','≈ 90 Minuten','Task Sheet 2.1.1'] },
        sections: [
          { eyebrow:'Abschnitt 01', title:'Definitionen', lead:'Wer kommt auf wen zu?', pill:'01 · Definitionen', blocks:[
            { t:'cards', cols:2, items:[
              { eyebrow:'Inbound Sales', tone:'teal', text:'Kunden kommen von selbst auf das Unternehmen zu – angezogen durch Content und Marketing.' },
              { eyebrow:'Outbound Sales', text:'Das Unternehmen geht aktiv auf potenzielle Kunden zu, um sie zu überzeugen.' },
            ] },
          ] },
          { eyebrow:'Abschnitt 02', title:'Inbound Sales', lead:'Als Experte auftreten und mit Inhalten Vertrauen aufbauen.', pill:'02 · Inbound', blocks:[
            { t:'cards', cols:4, items:[
              { title:'Content-Marketing', text:'Nützliche Blogartikel, E-Books und Videos erstellen.' },
              { title:'SEO', text:'Inhalte für Suchmaschinen optimieren.' },
              { title:'Social Media', text:'Über LinkedIn & Co. Inhalte teilen und im Dialog bleiben.' },
              { title:'Webinare', text:'Wissen teilen und Kunden anziehen.' },
            ] },
            { t:'note', text:'70 % der Kaufentscheidung finden heute vor dem ersten Kontakt mit dem Vertrieb statt. Der Inbound-Prozess führt von Fremden über Leads und Chancen bis zum Kunden.' },
          ] },
          { eyebrow:'Abschnitt 03', title:'Outbound Sales', lead:'Proaktiv, direkt und mit voller Kontrolle über den Prozess.', pill:'03 · Outbound', blocks:[
            { t:'cards', cols:4, items:[
              { title:'Kaltakquise', text:'Anrufe bei potenziellen Kunden, um Interesse zu wecken.' },
              { title:'E-Mail-Marketing', text:'Gezielte, personalisierte E-Mails versenden.' },
              { title:'Direktwerbung', text:'Broschüren und Flyer an potenzielle Kunden.' },
              { title:'Messen & Events', text:'Direkter Kontakt auf Branchen­veranstaltungen.' },
            ] },
          ] },
          { eyebrow:'Abschnitt 04', title:'Vergleich der Ansätze', lead:'Zwei Wege mit unterschiedlichen Stärken.', pill:'04 · Vergleich', blocks:[
            { t:'table', head:['','Inbound','Outbound'], rows:[
              ['Vorteile','Kosteneffizient, höhere Lead-Qualität.','Kontrolle über den Prozess, schnellere Ergebnisse.'],
              ['Herausforderungen','Längere Zyklen, abhängig von Content-Qualität.','Hohe Kosten, niedrige Antwortraten.'],
              ['Zielgruppe','Zieht aktiv Suchende an.','Erreicht auch nicht aktiv Suchende.'],
              ['Kommunikation','Blogs, Videos, Social Media.','Kaltakquise, E-Mails, Direktwerbung.'],
            ] },
            { t:'note', text:'In der Praxis gewinnt die Kombination: Inbound für Skalierbarkeit und Vertrauen, Outbound für schnelle, gezielte Ansprache – zusammen eine ganzheitliche Strategie.' },
          ] },
          { eyebrow:'Zusammenfassung', title:'Recap & Aufgabe', blocks:[
            { t:'cards', cols:2, items:[
              { title:'01 · Inbound Sales', text:'Zieht Kunden durch wertvolle Inhalte an – kosteneffizient und vertrauensbildend.' },
              { title:'02 · Outbound-Vorteile', text:'Erreicht Kunden direkt und liefert schnelle Ergebnisse.' },
              { title:'03 · Skalierbarkeit', text:'Inbound skaliert über digitale Inhalte, Outbound braucht mehr Ressourcen.' },
              { title:'04 · Kombinierte Strategie', text:'Beide Methoden ergänzen sich zu einer umfassenden Strategie.' },
            ] },
            { t:'task', label:'Aufgabe · Task Sheet 2.1.1', title:'Deine Lernziele', goals:[
              'Inbound und Outbound Sales definieren und unterscheiden.',
              'Die wichtigsten Bestandteile beider Strategien benennen.',
              'Vor- und Nachteile beider Ansätze bewerten.',
              'Eine kombinierte Vertriebsstrategie skizzieren.',
            ] },
          ] },
        ],
      },

      '2.1.2': {
        hero: { eyebrow:'Kapitel 2.1.2 · Lektion 2', title:'Grundlagen der Vertriebsförderung', desc:'Sales Enablement macht Vertriebsteams schneller und effizienter. Was dazu gehört, warum es angesichts der modernen Customer Journey unverzichtbar ist – und die drei Kernelemente einer Strategie.', chips:['Modul 2 · Zielkunden & Strategie','≈ 90 Minuten','Task Sheet 2.1.2'] },
        sections: [
          { eyebrow:'Abschnitt 01', title:'Was ist Sales Enablement?', lead:'Prozesse, Inhalte und Technologien, die Vertriebsteams effizienter verkaufen lassen.', pill:'01 · Sales Enablement', blocks:[
            { t:'cards', cols:3, items:[
              { title:'Prozesse', text:'Klare Strukturen in Vertrieb & Marketing für effizientere Zusammenarbeit.' },
              { title:'Inhalte', tone:'teal', text:'Relevante Materialien wie Whitepapers und Fallstudien bauen Vertrauen auf.' },
              { title:'Technologien', text:'Moderne Tools automatisieren Routineaufgaben und vereinfachen Prozesse.' },
            ] },
          ] },
          { eyebrow:'Abschnitt 02', title:'Warum es wichtig ist', lead:'Die Customer Journey hat sich verändert – Käufer sind informierter denn je.', pill:'02 · Customer Journey', blocks:[
            { t:'note', text:'70 % der Kaufentscheidung finden vor dem ersten Vertriebskontakt statt. Käufer recherchieren selbst, Verkaufszyklen werden länger – gute Inhalte müssen in jeder Phase verfügbar sein.' },
            { t:'cards', cols:3, items:[
              { title:'Bessere Zusammenarbeit', text:'Marketing und Sales ziehen an einem Strang.' },
              { title:'Effizientere Prozesse', text:'Leads werden schneller und gezielter bearbeitet.' },
              { title:'Umsatzsteigerung', text:'Höhere Erfolgsquote und stärkere Kundenbindung.' },
              { title:'Geschulte Mitarbeiter', text:'Gut ausgestattete Teams verkaufen besser.' },
              { title:'Schnelleres Onboarding', text:'Neue Mitarbeiter werden schneller produktiv.' },
              { title:'Bessere Beziehungen', text:'Eine angenehme Customer Journey erhöht die Kaufwahrscheinlichkeit.' },
            ] },
          ] },
          { eyebrow:'Abschnitt 03', title:'3 Kernelemente einer Strategie', lead:'Ziel, Zielkunde und Content-Strategie greifen ineinander.', pill:'03 · Strategie', blocks:[
            { t:'cards', cols:3, items:[
              { num:'01', title:'Klares Ziel', text:'Eine Vision und daraus abgeleitete SMART-Ziele mit gemeinsamem Umsatzziel.' },
              { num:'02', title:'Zielkunde', text:'Definiert über ICP, Käufer-Personas oder Jobs-to-be-done.' },
              { num:'03', title:'Content-Strategie', text:'Sales liefert Kundennähe, Marketing Reichweite, Produkt technische Tiefe.' },
            ] },
            { t:'note', text:'Der optimale Content-Prozess: Input von Sales & Produkt, Veredelung durch Marketing (Klarheit, Zielgruppensprache, SEO, CTAs) – mit regelmäßigen Feedback-Schleifen.' },
          ] },
          { eyebrow:'Zusammenfassung', title:'Recap & Aufgabe', blocks:[
            { t:'cards', cols:2, items:[
              { title:'01 · Sales Enablement', text:'Unterstützt den Vertrieb mit Ressourcen, Tools und Wissen.' },
              { title:'02 · Warum wichtig', text:'Verbessert Effizienz und Erfolgsquote, fördert Kundenbindung.' },
              { title:'03 · SE-Strategie', text:'Klares Ziel, Zielkunden-Definition und Content-Strategie.' },
              { title:'04 · Zusammenarbeit', text:'Marketing und Vertrieb auf gemeinsame Ziele ausrichten.' },
            ] },
            { t:'task', label:'Aufgabe · Task Sheet 2.1.2', title:'Deine Lernziele', goals:[
              'Sales Enablement und seine Bestandteile erklären.',
              'Die moderne Customer Journey und ihre Bedeutung verstehen.',
              'Die drei Kernelemente einer SE-Strategie anwenden.',
              'Einen gemeinsamen Content-Prozess von Sales, Marketing und Produkt gestalten.',
            ] },
          ] },
        ],
      },

      '2.1.3': {
        hero: { eyebrow:'Kapitel 2.1.3 · Lektion 3', title:'Lead-Qualifizierungs-Systeme', desc:'Nicht jeder Lead ist gleich viel wert. Wie Sales und Marketing die Pipeline aufteilen, wie sich MQLs und SQLs unterscheiden und wie du ein eigenes Lead-Qualifizierungs-Modell aufbaust.', chips:['Modul 2 · Zielkunden & Strategie','≈ 90 Minuten','Task Sheet 2.1.3'] },
        sections: [
          { eyebrow:'Abschnitt 01', title:'Pipeline: Sales & Marketing', lead:'Klare Aufgaben verhindern Reibung an der Übergabe.', pill:'01 · Pipeline', blocks:[
            { t:'cards', cols:2, items:[
              { eyebrow:'Marketing', text:'Lead-Generierung: findet potenzielle Kunden und hält die Kosten pro Lead niedrig.' },
              { eyebrow:'Sales', tone:'teal', text:'Lead-Konvertierung: wandelt die gefundenen Leads in zahlende Kunden um.' },
            ] },
            { t:'note', text:'Ein qualifizierter Lead hat potenziellen Bedarf und Budget. Qualifizierung spart Zeit, schont Ressourcen und erhöht die Abschlussrate.' },
          ] },
          { eyebrow:'Abschnitt 02', title:'MQLs vs. SQLs', lead:'Zwei Stufen der Qualifizierung mit klarer Zuständigkeit.', pill:'02 · MQL vs. SQL', blocks:[
            { t:'cards', cols:2, items:[
              { title:'MQL · Marketing Qualified Lead', text:'Durch Marketing generiert und als interessiert erkannt – etwa durch Whitepaper-Downloads oder Website-Besuche. Zuständigkeit: Marketing.' },
              { title:'SQL · Sales Qualified Lead', tone:'teal', text:'Weiter qualifiziert und bereit für den Verkauf – bewertet nach BANT (Budget, Authority, Need, Timeline). Zuständigkeit: Sales.' },
            ] },
            { t:'heading', text:'Gemeinsames Kundenverständnis' },
            { t:'cards', cols:4, items:[
              { title:'ICP', icon:'target', text:'Ideale Unternehmensmerkmale: Branche, Größe, Standort.' },
              { title:'Käufer-Personas', icon:'user', text:'Profile mit Demografie, Zielen und Herausforderungen.' },
              { title:'Jobs-to-be-done', icon:'puzzle', text:'Die konkrete Aufgabe, die der Kunde erledigen will.' },
              { title:'Hero Statements', icon:'award', text:'Für welchen Käufer man bei welchem „Job" ein Held sein will.' },
            ] },
          ] },
          { eyebrow:'Abschnitt 03', title:'Lead-Qualifizierungs-Modell', lead:'Guter Fit plus Kaufbereitschaft ergibt einen echten Lead.', pill:'03 · Modell', blocks:[
            { t:'cards', cols:2, items:[
              { num:'01', title:'Ideal Customer Profile', text:'Wirtschaftliche, geografische und rechtliche Kriterien festlegen – wer passt am besten?' },
              { num:'02', title:'Kaufbereitschaft ermitteln', text:'Signale wie Demo-Anfragen, Preisanfragen, Webinar-Teilnahme oder Testversionen erkennen.' },
            ] },
            { t:'callout', tone:'accent', title:'Die Formel zum qualifizierten Lead', cols:2, items:[
              { title:'MQL', text:'Erfüllt die Kriterien des Zielkundenprofils + sendet Signale für Kaufbereitschaft.' },
              { title:'SQL', text:'MQL + erfüllt zusätzlich interne Kriterien wie BANT.' },
            ] },
          ] },
          { eyebrow:'Zusammenfassung', title:'Recap & Aufgabe', blocks:[
            { t:'cards', cols:2, items:[
              { title:'01 · Zusammenarbeit', text:'Klare Aufgaben für Sales und Marketing beim Pipeline-Aufbau.' },
              { title:'02 · Lead-Qualität', text:'Effiziente Bewertung und Priorisierung von Leads.' },
              { title:'03 · Prozess', text:'Unterscheidung zwischen MQLs und SQLs.' },
              { title:'04 · Modell', text:'Ein strukturiertes Qualifizierungs-Modell verbessert die Chancen.' },
            ] },
            { t:'task', label:'Aufgabe · Task Sheet 2.1.3', title:'Deine Lernziele', goals:[
              'Die Pipeline-Aufgaben von Sales und Marketing beschreiben.',
              'MQLs und SQLs unterscheiden.',
              'Kaufbereitschafts-Signale erkennen.',
              'Ein eigenes Lead-Qualifizierungs-Modell erstellen.',
            ] },
          ] },
        ],
      },

      '2.1.4': {
        hero: { eyebrow:'Kapitel 2.1.4 · Lektion 4', title:'Zusammenarbeit Sales & Marketing', desc:'„Smarketing" in der Praxis: mit Service Level Agreements verbindliche Absprachen treffen, den nötigen Lead-Bedarf berechnen, mit dem POP-Modell effiziente Meetings strukturieren.', chips:['Modul 2 · Zielkunden & Strategie','≈ 90 Minuten','Task Sheet 2.1.4'] },
        sections: [
          { eyebrow:'Abschnitt 01', title:'Service Level Agreements (SLA)', lead:'Verbindliche Absprachen zwischen Marketing und Sales.', pill:'01 · SLA', blocks:[
            { t:'button', label:'SMARKETING Die perfekte Pipeline', href:'smarketing-infografik-bundled.html', sub:'Interaktive Infografik: Wie Marketing und Sales entlang der Pipeline zusammenspielen.' },
            { t:'quote', label:'Beispiel-SLA', text:'„Jeden Monat übergibt das Marketing X qualifizierte Leads an den Vertrieb, und der Vertrieb kontaktiert jeden Lead innerhalb von Y Stunden nach Erhalt.“' },
            { t:'note', text:'„Speed to lead" zählt: Sobald ein Interessent auf „Senden" klickt, tickt die Uhr – je schneller die Reaktion, desto höher die Abschlusschance.' },
            { t:'heading', text:'Vom Umsatzziel zum Lead-Bedarf' },
            { t:'cards', cols:4, items:[
              { big:'1 Mio €', title:'Umsatzziel', text:'Bei 10.000 € pro Deal.' },
              { big:'100', title:'Abschlüsse', text:'1 Mio € / 10.000 €.' },
              { big:'500', title:'SQLs', text:'100 / 20 % Abschlussrate.' },
              { big:'2.000', bigTone:'accent', title:'MQLs', text:'500 / 25 % Qualifizierungsrate.' },
            ] },
          ] },
          { eyebrow:'Abschnitt 02', title:'SLA in der Praxis', lead:'Was tun, wenn Angebot und Nachfrage an Leads nicht zusammenpassen?', pill:'02 · SLA-Praxis', blocks:[
            { t:'cards', cols:2, items:[
              { title:'Zu wenige Leads', text:'Volumen der Inhalte erhöhen, Content-Erstellung beschleunigen, Konversionsrate verbessern.' },
              { title:'Zu viele Leads', text:'Vertriebsgeschwindigkeit erhöhen – mehr Opportunities, höhere Erfolgsquote, kürzere Zyklen.' },
              { title:'Vertrieb lehnt Leads ab', text:'Neutrales Richter-Team (COO/CEO) prüft, warum Leads abgelehnt oder schlecht übergeben wurden.' },
              { title:'Schlechte Lead-Qualität', text:'Besserer Content mit klarer Botschaft liefert bessere Leads.' },
            ] },
          ] },
          { eyebrow:'Abschnitt 03', title:'Smarketing-Meetings & POP-Modell', lead:'Regelmäßige, strukturierte Meetings lösen Probleme gemeinsam.', pill:'03 · POP-Modell', blocks:[
            { t:'cards', cols:3, items:[
              { num:'P', title:'Purpose (Zweck)', tone:'accent', text:'Warum findet das Meeting statt? – z. B. Verbesserung der Lead-Qualifizierung.' },
              { num:'O', title:'Outcomes (Ergebnisse)', tone:'teal', text:'Welche konkreten, messbaren Ergebnisse sollen erreicht werden?' },
              { num:'P', title:'Process (Prozess)', tone:'sky', text:'Wie läuft das Meeting ab – Struktur und Zeitplan?' },
            ] },
            { t:'note', text:'Meetings richtig planen: max. 10 Personen, alle zwei Wochen, psychologische Sicherheit fördern – so entstehen produktive, lösungsorientierte Runden.' },
          ] },
          { eyebrow:'Zusammenfassung', title:'Recap & Aufgabe', blocks:[
            { t:'cards', cols:2, items:[
              { title:'01 · SLA', text:'Klare Absprachen zwischen Sales und Marketing definieren.' },
              { title:'02 · SLA in der Praxis', text:'SLAs im täglichen Betrieb effektiv nutzen.' },
              { title:'03 · POP-Modell', text:'Strukturierte Meetings mit klarem Zweck, Ergebnis und Prozess.' },
              { title:'04 · Smarketing-Meetings', text:'Regelmäßige Treffen zur Lösung von Problemen.' },
            ] },
            { t:'task', label:'Aufgabe · Task Sheet 2.1.4', title:'Deine Lernziele', goals:[
              'Ein Service Level Agreement zwischen Sales und Marketing erstellen.',
              'Aus einem Umsatzziel den nötigen MQL-Bedarf berechnen.',
              'Praktische SLA-Herausforderungen lösen.',
              'Smarketing-Meetings mit dem POP-Modell strukturieren.',
            ] },
          ] },
        ],
      },

      '2.1.6': {
        hero: { eyebrow:'Kapitel 2.1.6 · Lektion 6', title:'Käufer-Personas', desc:'Zielkunden noch schärfer definieren: Was Käufer-Personas sind, wie sie sich vom ICP unterscheiden, wie eine vollständige Persona am Beispiel „München Max" von BMW aussieht – und wie du eigene Personas datenbasiert mit LinkedIn entwickelst.', chips:['Modul 2 · Zielkunden & Strategie','≈ 90 Minuten','Task Sheet 2.1.6'] },
        sections: [
          { eyebrow:'Abschnitt 01', title:'Käufer-Personas einordnen', lead:'Bevor wir Personas bauen: Warum sich der Fokus auf die richtigen Kunden auszahlt.', pill:'01 · Einordnung', blocks:[
            { t:'heading', text:'Zielkunden bestimmen' },
            { t:'cards', cols:2, items:[
              { eyebrow:'Grundprinzip', tone:'teal', text:'Erhöhe die Zeit, die Vertriebler mit gut qualifizierten Käufern verbringen.' },
              { eyebrow:'Kehrseite', text:'Reduziere die Zeit, die mit schlecht qualifizierten Käufern verbracht wird.' },
            ] },
            { t:'note', text:'Ein alleinstehender Mann wird auch mit dem besten Sales-Prozess höchstwahrscheinlich keine Babyprodukte kaufen – der beste Prozess nützt wenig, wenn die Zielgruppe nicht passt.' },
            { t:'heading', text:'Ein gemeinsames Verständnis für Kunden' },
            { t:'cards', cols:2, items:[
              { eyebrow:'ICP · Zielkundenprofil', icon:'target', tone:'accent', title:'Wer (Unternehmen)', text:'Definiert die idealen Unternehmensmerkmale – z. B. Branche, Firmengröße, Standort.' },
              { eyebrow:'Käufer-Personas', icon:'user', tone:'teal', title:'Wer (Person)', text:'Detaillierte Profile repräsentativer Kunden – z. B. Demografie, Ziele, Herausforderungen.' },
              { eyebrow:'Jobs to Be Done', icon:'puzzle', tone:'sky', title:'Was', text:'Versteht die spezifischen Aufgaben und Bedürfnisse – die konkrete Aufgabe, die der Kunde mit dem Produkt erledigen will.' },
              { eyebrow:'Hero Statements', icon:'award', tone:'amber', title:'Wie', text:'Kombination aus Personas und JTBD: Für welchen Käufer man bei welchem „Job" ein Held sein möchte.' },
            ] },
            { t:'heading', text:'Was sind Käufer-Personas?' },
            { t:'cards', cols:3, items:[
              { title:'Definition', tone:'teal', text:'Semi-fiktive Profile deiner idealen Kunden, basierend auf Daten und Marktforschung.' },
              { title:'Zweck', tone:'accent', text:'Hilft, die Zielgruppe besser zu verstehen und gezielten Content zu erstellen.' },
              { title:'Inhalt', tone:'sky', text:'Alter, Beruf, Interessen, Herausforderungen und Ziele deiner Kunden.' },
            ] },
            { t:'heading', text:'Wie werden Personas genutzt?' },
            { t:'cards', cols:3, items:[
              { num:'01', title:'Gezielte Ansprache', text:'Maßgeschneiderte Marketingbotschaften erstellen.' },
              { num:'02', title:'Bessere Kundenbindung', text:'Bedürfnisse und Probleme der Kunden verstehen.' },
              { num:'03', title:'Effizientere Kampagnen', text:'Marketing- und Vertriebsstrategien optimieren.' },
            ] },
          ] },
          { eyebrow:'Abschnitt 02', title:'Beispiel-Persona: „München Max" (BMW)', lead:'Eine konkrete Persona macht den Zielkunden greifbar.', pill:'02 · Beispiel BMW', blocks:[
            { t:'quote', label:'München Max · 45 Jahre', text:'„München Max, 45, Geschäftsführer bei DataConnect aus München, sucht ein hochwertiges, komfortables und nachhaltiges Auto. BMW erfüllt seine Ansprüche an Qualität, Sicherheit und Umweltfreundlichkeit ideal.“' },
            { t:'cards', cols:2, items:[
              { eyebrow:'Käufer-Persona', tone:'teal', text:'Fokus auf individuelle Merkmale und Bedürfnisse – z. B. München Max.' },
              { eyebrow:'Ideal Customer Profile', text:'Fokus auf Unternehmensmerkmale und allgemeine Kriterien – z. B. DataConnect.' },
            ] },
            { t:'heading', text:'Die Persona im Detail' },
            { t:'cards', cols:3, items:[
              { title:'Demografische Daten', tone:'teal', text:'45 Jahre, männlich, verheiratet mit 2 Kindern, wohnhaft in München.' },
              { title:'Berufliche Daten', tone:'amber', text:'Geschäftsführer eines Mittelständlers, 120.000 € p. a., BWL-Hochschulabschluss.' },
              { title:'Lebensstil', tone:'sky', text:'Interessen: Golf, Luxusreisen, Technologie, Autos. Werte: Qualität, Komfort, Prestige, Nachhaltigkeit, Sicherheit.' },
              { title:'Herausforderungen', tone:'plum', text:'Wenig Freizeit, hoher Arbeitsdruck, viele Geschäftsreisen – Interesse an umweltfreundlichen Alternativen.' },
              { title:'Ziele', tone:'green', text:'Beruflich: Geschäftserfolg & Wachstum. Persönlich: mehr Familienzeit. Fahrzeug: komfortabel, sicher, umweltfreundlich.' },
              { title:'Kaufverhalten', tone:'rose', text:'Recherche über Online-Bewertungen & Autozeitschriften; Kaufmotive: Prestige, Qualität, Technologie, Nachhaltigkeit; bevorzugt BMW, Audi, Mercedes-Benz.' },
            ] },
          ] },
          { eyebrow:'Abschnitt 03', title:'Personas datenbasiert mit LinkedIn entwickeln', lead:'LinkedIn ist eine der besten Quellen für realistische Personas.', pill:'03 · Persona mit LinkedIn', blocks:[
            { t:'cards', cols:3, items:[
              { title:'Umfangreiche Datenbank', tone:'teal', text:'Millionen Profile mit detaillierten Berufsinformationen liefern wertvolle Einblicke.' },
              { title:'Aktuelle Daten', text:'Regelmäßige Updates von Profilen und Stellenanzeigen halten die Infos frisch.' },
              { title:'Berufliche Netzwerke', text:'Zeigt, mit wem deine Zielpersonen vernetzt sind und welche Interessen sie haben.' },
            ] },
            { t:'heading', text:'In 6 Schritten zur Persona' },
            { t:'flow', tone:'teal', cols:3, steps:[
              { num:'01', title:'Daten sammeln', text:'Profile in relevanten Positionen durchsuchen und Stellenanzeigen lesen.' },
              { num:'02', title:'Aufgaben identifizieren', text:'Stellenbeschreibungen studieren, Profile anschauen – tägliche Aufgaben & Ziele verstehen.' },
              { num:'03', title:'Gemeinsamkeiten finden', text:'Demografie, Verhaltensmuster sowie Ziele und Herausforderungen bündeln.' },
              { num:'04', title:'Persona-Profil erstellen', text:'Charakter mit Namen und Gesicht entwickeln, Merkmale und Ziele beschreiben (z. B. Maria Müller, 38, Marketing-Leiterin).' },
              { num:'05', title:'Überprüfen & anpassen', text:'Feedback vom Team einholen und Personas regelmäßig aktualisieren.' },
              { num:'06', title:'Personas nutzen', text:'Kampagnen und Vertriebsstrategien gezielt auf die Personas ausrichten.' },
            ] },
            { t:'heading', text:'Andere Datenquellen für Personas' },
            { t:'cards', cols:3, items:[
              { title:'Direkte Kundeninfos', text:'Kundenbefragungen, Support-Tickets, Anrufprotokolle und Feedback der Vertriebsteams.' },
              { title:'Online-Daten', text:'Website-Analysen (Google Analytics, Heatmaps), Social-Media-Insights und LinkedIn.' },
              { title:'Berichte', text:'CRM-Daten wie Kaufhistorien und Support-Anfragen sowie Marktforschung und Branchenanalysen.' },
            ] },
            { t:'note', text:'Praxis-Tools: Mit dem HubSpot „Make My Persona"-Generator lässt sich eine Persona Schritt für Schritt aufbauen – ausgehend von Zielunternehmen, Zielperson, Demografie, Zuständigkeiten, Verhaltensmustern sowie Zielen und Herausforderungen.' },
          ] },
          { eyebrow:'Zusammenfassung', title:'Recap & Aufgabe', blocks:[
            { t:'cards', cols:2, items:[
              { title:'01 · Käufer-Personas', text:'Detaillierte, semi-fiktive Profile deiner idealen Kunden.' },
              { title:'02 · Beispiel BMW', text:'„München Max" zeigt, wie eine vollständige Persona konkret aussieht.' },
              { title:'03 · LinkedIn nutzen', text:'Profile liefern wertvolle Einblicke für die Persona-Erstellung.' },
              { title:'04 · Praktischer Nutzen', text:'Präzise Personas ermöglichen gezielte Marketing- und Vertriebsstrategien.' },
            ] },
            { t:'task', label:'Aufgabe · Task Sheet 2.1.6', title:'Deine Lernziele', goals:[
              'Käufer-Personas definieren und vom Ideal Customer Profile abgrenzen.',
              'Die wichtigsten Kriterien einer Persona benennen und einordnen.',
              'Eine vollständige Beispiel-Persona analysieren und ihren Nutzen erklären.',
              'Eigene Personas datenbasiert mit LinkedIn und weiteren Quellen entwickeln.',
            ] },
          ] },
        ],
      },

      '2.1.7': {
        hero: { eyebrow:'Kapitel 2.1.7 · Lektion 7', title:'Jobs to be Done', desc:'Kunden „engagieren" ein Produkt, um einen bestimmten Job zu erledigen – nicht, weil sie das Produkt an sich wollen. Wie die Jobs-to-be-Done-Methode hilft, echte Kundenbedürfnisse zu erkennen, Produkte zu optimieren und Wettbewerb neu zu denken.', chips:['Modul 2 · Zielkunden & Strategie','≈ 90 Minuten','Task Sheet 2.1.7'] },
        sections: [
          { eyebrow:'Abschnitt 01', title:'Was ist Jobs to be Done?', lead:'JTBD fragt nicht „Wer ist der Kunde?", sondern „Welchen Job will er erledigen?"', pill:'01 · Grundlagen', blocks:[
            { t:'flow', tone:'teal', cols:4, steps:[
              { num:'Als', title:'Situation', text:'z. B. Vertriebsleiter eines kleinen Unternehmens mit wachsendem, unübersichtlichem Kundenstamm.' },
              { num:'Wenn ich', title:'Auslöser', text:'merke, dass Leads durchrutschen und ich nicht mehr nachvollziehen kann, wer wem was versprochen hat.' },
              { num:'Möchte ich', title:'Ziel', text:'alle Kontakte, Gespräche und offenen Deals an einem Ort sehen und an Follow-ups erinnert werden.' },
              { num:'Damit ich', title:'Nutzen', text:'keine Verkaufschance mehr verliere und mein Team planbar mehr Abschlüsse erzielt.' },
            ] },
            { t:'heading', text:'Beispiel: HubSpot CRM' },
            { t:'cards', cols:2, items:[
              { title:'Produkt', tone:'teal', text:'HubSpot CRM bündelt Kontakte, Deals und Kundenkommunikation an einem Ort. Kleine und mittlere Unternehmen strukturieren damit ihren Vertriebsprozess, ohne eigene IT-Abteilung.' },
              { title:'Job to be Done', tone:'accent', text:'Weniger vergessene Chancen, ein klarer Überblick über die Pipeline und mehr Zeit fürs Verkaufen statt fürs Verwalten.' },
            ] },
            { t:'heading', text:'Käufer-Persona: Sandra Berger, 42' },
            { t:'cards', cols:3, items:[
              { title:'Hauptprobleme', text:'Kundeninfos verteilt in Excel & E-Mails; Angebote werden nicht nachgefasst; hohe Abhängigkeit von Einzelpersonen.' },
              { title:'Kaufmotivationen', text:'Kontrolle und Sicherheit über die Pipeline, planbares Wachstum, Entlastung im Alltag.' },
              { title:'Typische Einwände', text:'„Zu kompliziert", „Keine Zeit zur Einführung", Preisfrage, Datenschutz, Angst vor Anbieterbindung.' },
            ] },
          ] },
          { eyebrow:'Abschnitt 02', title:'Vom Job zur Innovation', lead:'Denselben Job kann man auf ganz unterschiedliche Weise erfüllen – das eröffnet Raum für neue Angebote.', pill:'02 · Anwendung', blocks:[
            { t:'quote', label:'Konzept „Deal Guardian"', text:'„Der Job bleibt exakt derselbe: Überblick behalten, keine Chance verlieren, mehr Abschlüsse. Nur der Lösungsweg ist anders: weg von der Software, die man selbst bedient, hin zu einer Dienstleistung."' },
            { t:'checklist', items:[
              { title:'Fester Ansprechpartner', text:'Pflegt die komplette Pipeline – kein Teammitglied muss mehr etwas eintippen.' },
              { title:'Sprachnachricht statt Eintippen', text:'Der Vertriebler schickt zwei Sätze per Sprachnachricht, der Rest wird erledigt.' },
              { title:'Proaktives Nachfassen', text:'Der Service erinnert nicht nur, er handelt – bereitet Follow-ups vor, hält Termine nach.' },
              { title:'Onboarding in Tagen', text:'Kein monatelanges Software-Projekt.' },
            ] },
            { t:'cards', cols:2, items:[
              { title:'Kein Adoptionsproblem', tone:'teal', text:'Kein CRM scheitert daran, dass niemand es pflegt – hier gibt es niemanden im Team, der pflegen muss.' },
              { title:'Ergebnis statt Werkzeug', tone:'accent', text:'Sandra kauft „saubere Pipeline und erledigtes Nachfassen", nicht „Software, die ich erst bedienen lernen muss".' },
            ] },
          ] },
          { eyebrow:'Zusammenfassung', title:'Recap & Aufgabe', blocks:[
            { t:'cards', cols:2, items:[
              { title:'01 · Kundenbedürfnisse verstehen', text:'JTBD hilft, die wahren Ziele und Bedürfnisse der Kunden zu erkennen.' },
              { title:'02 · Produkte optimieren', text:'Entwickle gezielte Marketingbotschaften, die auf spezifische Kundenaufgaben eingehen.' },
              { title:'03 · Wettbewerb neu definieren', text:'Betrachte Konkurrenz basierend auf den Aufgaben, die Kunden erledigen wollen.' },
              { title:'04 · Effektivere Marketingstrategien', text:'Nutze JTBD, um Produkte passgenau auf Kundenaufgaben abzustimmen.' },
            ] },
            { t:'task', label:'Aufgabe · Task Sheet 2.1.7', title:'Deine Lernziele', goals:[
              'Ein Produkt/eine Dienstleistung mit der Jobs-to-Be-Done-Methode analysieren (Als.../Wenn ich.../Möchte ich.../Damit ich...).',
              'Daraus eine Käufer-Persona mit Problemen, Kaufmotivationen und Einwänden erstellen.',
              'Eine alternative Produkt- oder Serviceidee entwickeln, die denselben Job innovativ erfüllt.',
              'Bonus: eine JTBD-basierte Marketingstrategie inkl. Werbebotschaft entwerfen.',
            ] },
          ] },
        ],
      },

      '2.1.8': {
        hero: { eyebrow:'Kapitel 2.1.8 · Lektion 8', title:'Hero Statements', desc:'Kurze, kraftvolle Sätze, die zeigen, wie ein Produkt den wichtigsten Bedarf der Zielgruppe erfüllt – indem sie Personas und Jobs to Be Done kombinieren. Wer der Held sein will, muss auch akzeptieren, für wen er es nicht ist.', chips:['Modul 2 · Zielkunden & Strategie','≈ 90 Minuten','Task Sheet 2.1.8'] },
        sections: [
          { eyebrow:'Abschnitt 01', title:'Hero Statements einordnen', lead:'Die minimale Anforderung für ein gemeinsames Verständnis von Sales, Marketing und Produkt.', pill:'01 · Einordnung', blocks:[
            { t:'cards', cols:2, items:[
              { eyebrow:'Schritt 1 · Sales / Marketing', icon:'target', tone:'accent', title:'Zielkundenprofil (ICP)', text:'Wer: definiert die idealen Unternehmensmerkmale – z. B. Branche, Firmengröße, Standort.' },
              { eyebrow:'Schritt 2 · Sales / Marketing / Produkt', icon:'user', tone:'teal', title:'Käufer-Personas', text:'Wer: detaillierte Profile repräsentativer Kunden – z. B. Demografie, Ziele, Herausforderungen.' },
              { eyebrow:'Schritt 2 · Sales / Marketing / Produkt', icon:'puzzle', tone:'sky', title:'Jobs to Be Done (JTBD)', text:'Was: die spezifischen Aufgaben, die der Kunde mit dem Produkt erledigen möchte.' },
              { eyebrow:'Schritt 3 · Sales / Marketing', icon:'award', tone:'amber', title:'Hero Statements', text:'Wie: Kombination aus Personas und JTBD, um die richtigen Aufgaben zu fokussieren.' },
            ] },
          ] },
          { eyebrow:'Abschnitt 02', title:'Was sind Hero Statements?', lead:'Hero Statements sind kurze, kraftvolle Sätze, die zeigen, wie dein Produkt den wichtigsten Bedarf deiner Zielgruppe erfüllt.', pill:'02 · Definition', blocks:[
            { t:'cards', cols:3, items:[
              { title:'Fokus', icon:'target', text:'Konzentriert sich auf die wichtigsten Jobs-to-be-Done & Personas.' },
              { title:'Kombination', icon:'puzzle', text:'Vereint Personas und JTBD, um Prioritäten zu setzen.' },
              { title:'Kommunikation', icon:'chat', text:'Vermittelt die Vorteile einfach und überzeugend.' },
            ] },
            { t:'heading', text:'Die Formel' },
            { t:'flow', tone:'amber', cols:4, steps:[
              { num:'Für', title:'Persona', text:'vielbeschäftigte Geschäftsführer wie Max Mustermann' },
              { num:'Die', title:'Job to Be Done', text:'eine schnelle und nahrhafte Mahlzeit brauchen' },
              { num:'Bieten wir', title:'Produkt', text:'YFood' },
              { num:'Damit', title:'Nutzen', text:'sie den ganzen Tag über Energie haben' },
            ] },
          ] },
          { eyebrow:'Abschnitt 03', title:'Held sein oder nicht sein', lead:'Nicht für jeden Kunden ein Held sein zu können, ist kein Makel – es ist Fokus.', pill:'03 · Fallbeispiel', blocks:[
            { t:'quote', label:'Hero Statement', text:'„Wir sind die Helden für kleine und mittelständische Unternehmen, die ihre Umsätze in den nächsten drei Jahren verdoppeln wollen, indem wir ihnen umfassende digitale Marketinglösungen bieten."' },
            { t:'cards', cols:2, items:[
              { eyebrow:'Held für', tone:'teal', title:'Maria Müller', text:'Geschäftsführerin eines mittelständischen Unternehmens (50–100 Mitarbeiter, 5–10 Mio. € Umsatz), Ziel: Umsatz in drei Jahren verdoppeln – sucht digitale Marketinglösungen.' },
              { eyebrow:'Nicht Held für', tone:'accent', title:'Hans Schmidt', text:'IT-Leiter eines großen Unternehmens (500+ Mitarbeiter), sucht IT-Sicherheitslösungen und Infrastrukturunterstützung – nicht digitales Marketing.' },
            ] },
            { t:'heading', text:'Warum Fokussierung wichtig ist' },
            { t:'cards', cols:3, items:[
              { title:'Zielgerichtete Ansprache', icon:'target', text:'Klare Definition der Zielkunden – effektiveres Marketing, weniger Streuverluste.' },
              { title:'Ressourcen schonen', icon:'shield', text:'Nicht alle Kunden bedienen – Qualität statt Quantität.' },
              { title:'Höhere Erfolgsquote', icon:'trending', text:'Maßgeschneiderte Lösungen und bessere Kundenbindung.' },
              { title:'Stärke als Held', icon:'crown', text:'Expertise für eine spezifische Zielgruppe stärkt das Markenimage.' },
              { title:'Gefahren der Verzettelung', icon:'alert', tone:'accent', text:'Wer für alle da sein will, riskiert Qualitätsverlust und unzufriedene Kunden.' },
            ] },
          ] },
          { eyebrow:'Abschnitt 04', title:'Praktische Anwendung: Miele Waschmaschine', lead:'Zwei Personas, zwei Jobs to be Done, zwei Hero Statements – für dasselbe Produkt.', pill:'04 · Case Study', blocks:[
            { t:'cards', cols:2, items:[
              { eyebrow:'Persona 1', tone:'teal', title:'Lisa Müller · berufstätige Mutter', text:'35, verheiratet, zwei Kinder, Vollzeitjob im Büro. Herausforderung: Zeitmangel durch Beruf und Kinderbetreuung.' },
              { eyebrow:'Persona 2', tone:'amber', title:'Karl Schmidt · Single & vielbeschäftigt', text:'30, ledig, beruflich viel unterwegs. Herausforderung: hektischer Lebensstil, wenig Zeit für Haushaltspflichten.' },
            ] },
            { t:'cards', cols:2, items:[
              { title:'Job to Be Done · Lisa', tone:'teal', text:'Wäsche schnell und gründlich waschen, ohne zusätzlichen Stress – trotz Zeitmangel.' },
              { title:'Job to Be Done · Karl', tone:'amber', text:'Zeit und Energie sparen bei der Wäschepflege – pflegeleicht und energieeffizient.' },
            ] },
            { t:'quote', label:'Hero Statement · Lisa Müller', text:'„Für berufstätige Mütter wie Lisa Müller, die eine effiziente und zuverlässige Waschmaschine benötigen, bieten wir die Miele Waschmaschine, damit sie ihre Wäsche schnell und gründlich waschen kann, ohne Stress."' },
            { t:'quote', label:'Hero Statement · Karl Schmidt', text:'„Für Singles wie Karl Schmidt, die eine pflegeleichte und energieeffiziente Waschmaschine brauchen, bieten wir die Miele Waschmaschine, damit er Zeit und Energie spart und trotzdem saubere Kleidung hat."' },
          ] },
          { eyebrow:'Zusammenfassung', title:'Recap & Aufgabe', blocks:[
            { t:'cards', cols:2, items:[
              { title:'01 · Klare Zielgruppenansprache', text:'Hero Statements definieren präzise, wer deine Zielkunden sind.' },
              { title:'02 · Fokussierte Botschaften', text:'Hero Statements treffen genau die Bedürfnisse deiner Zielgruppe.' },
              { title:'03 · Wettbewerbsvorteil', text:'Differenziere dich durch maßgeschneiderte Lösungen für deine Zielgruppe.' },
              { title:'04 · Fokus', text:'Es ist wichtig, nicht für jeden ein Held sein zu können, um sich zu fokussieren.' },
            ] },
            { t:'task', label:'Aufgabe · Task Sheet 2.1.8', title:'Deine Lernziele', goals:[
              'Die Merkmale eines effektiven Hero Statements recherchieren und vom klassischen Elevator Pitch abgrenzen.',
              'Ein eigenes Hero Statement nach der Struktur Für/Die/Bieten wir/Damit erstellen.',
              'Das Hero Statement im Vertriebskontext anwenden (Video oder Social-Media-Post).',
              'Bonus: zwei Versionen des Hero Statements per A/B-Test vergleichen.',
            ] },
          ] },
        ],
      },

      '2.1.9': {
        hero: { eyebrow:'Kapitel 2.1.9 · Lektion 9', title:'Content im Vertriebsprozess', desc:'Guter Content bildet und überzeugt, statt nur zu verkaufen – und hält Vertriebsprozesse in jeder Phase in Bewegung. Von Blogartikeln bis Case Studies: wie Content Leads qualifiziert und stockende Gespräche wieder in Gang bringt.', chips:['Modul 2 · Zielkunden & Strategie','≈ 90 Minuten','Task Sheet 2.1.9'] },
        sections: [
          { eyebrow:'Abschnitt 01', title:'Content Basics', lead:'Content ist Inhalt, der erstellt und geteilt wird, um zu informieren, zu unterhalten oder zu inspirieren.', pill:'01 · Grundlagen', blocks:[
            { t:'note', text:'Beispiele: Instagram Posts, Blog-Artikel, LinkedIn-Beiträge, Podcasts u. v. m.' },
            { t:'heading', text:'Was ist guter Content?' },
            { t:'cards', cols:2, items:[
              { title:'Gute Lehre & Kommunikation', icon:'book', text:'Verständliche und unterstützende Inhalte.' },
              { title:'Nutzerzentriert', icon:'user', text:'Relevanter Content, abgestimmt auf Personen und Situationen.' },
              { title:'Verkaufsfördernd', icon:'trending', text:'Ziel ist es, den Verkauf zu unterstützen und Kunden zum Kauf zu bewegen.' },
              { title:'Phasenabhängig', icon:'flow', text:'Unterschiedliche Inhalte für verschiedene Phasen der Kundenreise.' },
            ] },
            { t:'quote', text:'„Wenn sich dein Marketing-Team nicht darauf konzentriert, Menschen zum Kauf deines Produkts zu bewegen, dann ist es Zeit für sie, ihre Prioritäten neu zu überdenken."' },
          ] },
          { eyebrow:'Abschnitt 02', title:'Inbound Sales Content', lead:'Content zieht potenzielle Kunden an und führt sie durch den Verkaufsprozess.', pill:'02 · Funktion & Formate', blocks:[
            { t:'cards', cols:2, items:[
              { title:'Aufmerksamkeit gewinnen', icon:'search', text:'Content zieht potenzielle Kunden an.' },
              { title:'Verkaufsprozess', icon:'flow', text:'Content hilft, Kunden durch den Verkaufsprozess zu führen.' },
            ] },
            { t:'quote', label:'Praxisbeispiel · Anna', text:'„Anna, Marketing-Managerin, liest einen HubSpot-Blogartikel und vereinbart danach ein Gespräch mit einem Vertriebsmitarbeiter. Weil sie die Software schon kennt, klärt sie im Gespräch direkt ihre Fragen – vorinformiert, vertrauensvoll und gut vorbereitet."' },
            { t:'cards', cols:3, items:[
              { title:'Qualifizierte Leads', text:'Blog-Artikel ziehen qualifizierte Leads an.' },
              { title:'Effektivere Gespräche', text:'Vorinformierte Leads ermöglichen effektive Verkaufsgespräche.' },
              { title:'Mehr Vertrauen', text:'Vertrauen in das Unternehmen und die Produkte wird gestärkt.' },
            ] },
            { t:'heading', text:'Beliebte Inbound-Content-Formate' },
            { t:'table', head:['Format','Wirkung','Zielgruppe','Beispiel'], rows:[
              ['Whitepapers','Hohe Autorität und Tiefe','Fachkräfte, Entscheider','Detaillierte Berichte zu Trends'],
              ['E-Books','Umfassende Wissensvermittlung','Fachkräfte, Entscheider','Umfassende Guides'],
              ['Webinare','Hohe Interaktivität','Breite Zielgruppe','Live-Online-Seminare'],
              ['Case Studies','Glaubwürdigkeit durch Beispiele','Potenzielle Kunden','Erfolgsgeschichten von Kunden'],
              ['Blog-Posts','Regelmäßige Aufmerksamkeit','Breite Zielgruppe','Artikel zu Branchenthemen'],
              ['Newsletter','Kontinuierliche Kundenbindung','Bestehende & potenzielle Kunden','Regelmäßige Updates'],
              ['How-To Videos','Anschauliche Darstellung','Breite Zielgruppe','Anleitungs- & Erklärvideos'],
              ['Social Media Posts','Weite Verbreitung','Breite Zielgruppe','Kurze, ansprechende Inhalte'],
            ] },
          ] },
          { eyebrow:'Abschnitt 03', title:'Content im Verkaufsprozess nutzen', lead:'Content muss leicht auffindbar, sofort einsatzbereit und Teil des Verkaufsprozesses sein.', pill:'03 · Einsatz', blocks:[
            { t:'cards', cols:3, items:[
              { title:'Zugänglichkeit', icon:'search', text:'Das Vertriebsteam muss leicht auf Content zugreifen können.' },
              { title:'Technologie nutzen', icon:'gear', text:'E-Mail-Vorlagen mit Content-Links erleichtern den Austausch.' },
              { title:'Relevanz', icon:'target', text:'Content muss Teil des Verkaufsprozesses sein.' },
            ] },
            { t:'note', text:'Bildung statt Verkauf: Der moderne Verkaufsansatz fokussiert sich mehr auf die Bildung der Kunden als auf den direkten Verkauf.' },
            { t:'quote', label:'Praxisbeispiel · Tom & Sarah', text:'„Tom bekommt seit einem Monat keine Antwort auf sein Angebot. Statt nur nachzufragen, schickt er Sarah einen Blog-Artikel über die Vorteile von CRM-Software. Sarah liest ihn, ihr Interesse ist neu geweckt – sie antwortet und vereinbart einen neuen Gesprächstermin."' },
            { t:'cards', cols:3, items:[
              { title:'Interesse neu entfachen', text:'Nützlicher Content kann das Interesse bei potenziellen Kunden neu wecken.' },
              { title:'Mehrwert bieten', text:'Blog-Artikel bieten zusätzliche Informationen und Mehrwert.' },
              { title:'Prozess wieder in Gang', text:'Der Vertriebsprozess wird wieder in Gang gebracht, die Abschlusschance steigt.' },
            ] },
            { t:'heading', text:'Wichtige Punkte für effektiven Content' },
            { t:'cards', cols:3, items:[
              { title:'Zusammenarbeit', icon:'users', text:'Die Zusammenarbeit mit dem Vertriebsteam hilft, problematische Stellen im Verkaufsprozess zu identifizieren.' },
              { title:'Brainstorming', icon:'bulb', text:'Gemeinsames Brainstorming entwickelt Content, der blockierte Stellen löst.' },
              { title:'Zielgerichtet', icon:'target', text:'Content sollte den spezifischen Bedürfnissen der Zielkunden entsprechen.' },
            ] },
          ] },
          { eyebrow:'Zusammenfassung', title:'Recap & Aufgabe', blocks:[
            { t:'cards', cols:2, items:[
              { title:'01 · Content stärkt den Verkaufsprozess', text:'Gut platzierter Content unterstützt und beschleunigt den Vertriebszyklus.' },
              { title:'02 · Content bildet und begeistert', text:'Hochwertiger, gut recherchierter Content überzeugt und baut Vertrauen auf.' },
              { title:'03 · Content hält den Fluss', text:'Relevanter Content hilft, Vertriebsprozesse im Gang zu halten und Leads zu pflegen.' },
              { title:'04 · Qualität vor Quantität', text:'Informative Inhalte ziehen potenzielle Kunden an und wecken Interesse.' },
            ] },
            { t:'task', label:'Aufgabe · Task Sheet 2.1.9', title:'Deine Lernziele', goals:[
              'Eine Content-Strategie für ein B2B-Produkt entwickeln (Zielgruppe + passende Formate).',
              'Ein konkretes Content-Stück erstellen (Social-Media-Post, Blogartikel oder Newsletter-Skript).',
              'Einen Distributions- und Promotion-Plan über passende Kanäle entwerfen.',
              'Bonus: zwei Headline-Versionen per A/B-Test vergleichen.',
            ] },
          ] },
        ],
      },

      '2.1.11': {
        hero: { eyebrow:'Kapitel 2.1.11 · Lektion 11', title:'Content-Erstellung im Unternehmen', desc:'Guter Content entsteht nicht in einer Abteilung allein: Wie Marketing und Vertrieb gemeinsam Inhalte schaffen, wer die Verantwortung übernimmt – und warum Video-Content heute den Unterschied macht.', chips:['Modul 2 · Zielkunden & Strategie','≈ 90 Minuten','Task Sheet 2.1.11'] },
        sections: [
          { eyebrow:'Abschnitt 01', title:'Content: Eine gemeinsame Verantwortung', lead:'Der größte Fehler: Marketing und Vertrieb als getrennte Abteilungen zu behandeln.', pill:'01 · Zusammenarbeit', blocks:[
            { t:'cards', cols:3, items:[
              { big:'80 %', text:'vermuten, dass Marketing den meisten Content erstellt – ein weit verbreiteter Irrtum.' },
              { big:'40 %', bigTone:'accent', text:'des Contents erstellt tatsächlich der Vertrieb selbst – mehr als jede andere Gruppe.' },
              { big:'30 % / 30 %', text:'entfallen auf Marketing bzw. andere Quellen – die Aufteilung ist deutlich ausgeglichener als gedacht.' },
            ] },
            { t:'heading', text:'Nutzungsstatistiken zeigen die Kluft' },
            { t:'cards', cols:2, items:[
              { title:'Nur 9 % Wiederverwendung', tone:'accent', text:'So wenige Marketinginhalte wurden mehr als fünfmal vom Vertrieb angesehen.' },
              { title:'57 % Wiederverwendung', tone:'teal', text:'So viele vom Vertrieb selbst erstellte Inhalte wurden mehrfach von Kolleg:innen genutzt.' },
            ] },
            { t:'note', text:'Vertriebsmitarbeiter geben die Richtung für Inhalte vor, die bei Interessenten wirklich Anklang finden – eine nahtlose Beziehung zwischen Marketing und Vertrieb ist entscheidend für den Unternehmenserfolg.' },
          ] },
          { eyebrow:'Abschnitt 02', title:'Jemand muss den Content verantworten', lead:'Ohne klare Verantwortung entsteht kein durchgängig hochwertiger Content.', pill:'02 · Verantwortung', blocks:[
            { t:'quote', label:'Zitat', text:'„Ohne volle Verantwortung wird keine großartige Arbeit geleistet.“', author:'Marcus Sheridan', role:'Autor, „They Ask, You Answer“' },
            { t:'cards', cols:2, items:[
              { title:'Neueinstellung oder bestehende Person', text:'Zwei Optionen, jemanden mit voller Verantwortung für Content einzusetzen.' },
              { title:'Journalistischer Hintergrund', text:'Exzellente Schreib- und Recherchefähigkeiten sind die wichtigste Voraussetzung – Freelancer, Studierende oder Festangestellte kommen infrage.' },
            ] },
          ] },
          { eyebrow:'Abschnitt 03', title:'Vertrieb in die Content-Erstellung einbinden', lead:'Sales-Teams erstellen jeden Tag Content – er muss nur sichtbar gemacht werden.', pill:'03 · Vertrieb einbinden', blocks:[
            { t:'cards', cols:3, items:[
              { title:'E-Mails mit Kundenfragen', text:'Häufige Fragen aus dem Postfach liefern direkten Content-Stoff.' },
              { title:'Sales Calls mit Erklärungen', text:'Aufgezeichnete Anrufe zeigen, welche Erklärungen wirklich verfangen.' },
              { title:'Vertriebspräsentationen', text:'Bestehende Foliensätze lassen sich leicht zu Artikeln oder Videos weiterverarbeiten.' },
            ] },
            { t:'heading', text:'Praktische Ansätze für mehr Content' },
            { t:'checklist', items:[
              { title:'BCC-Marketing', text:'Vertrieb setzt Marketing bei relevanten Kunden-E-Mails auf BCC, um Themen zu teilen.' },
              { title:'Gesprächsaufzeichnungen nutzen', text:'Vertriebsanrufe aufzeichnen und für die Inhaltserstellung auswerten.' },
              { title:'Blog-Artikel zuweisen', text:'Marketing schreibt Entwürfe zu Vertriebsthemen, der Vertrieb passt sie an und veröffentlicht unter eigenem Namen.' },
              { title:'Die Problemfrage stellen', text:'„Was hindert dich am Verkaufen?“ – direkte Ansprache von Vertriebsproblemen als Content-Quelle.' },
              { title:'Von „Inhalten“ zu „Einblicken“', text:'Content als wertvolle Einblicke verstehen, die der Vertrieb aktiv nutzen kann.' },
            ] },
            { t:'heading', text:'Tipps für unternehmensweiten Content' },
            { t:'cards', cols:2, items:[
              { title:'Content-Manager als Leiter', text:'Übernimmt die Führung bei der Einbindung aller Mitarbeiter:innen.' },
              { title:'Interne Ressourcen nutzen', text:'Kolleg:innen aus Vertrieb, Technik und Kundenservice aktiv einbinden.' },
              { title:'Journalistische Fähigkeiten', text:'Ein Content-Manager mit journalistischem Hintergrund kann Interviews führen und Inhalte souverän erstellen.' },
              { title:'Kultur der „Insight“-Erstellung', text:'Eine Unternehmenskultur fördern, in der jede Person zur Inhaltserstellung beitragen kann.' },
            ] },
          ] },
          { eyebrow:'Abschnitt 04', title:'Video Content', lead:'Bewegtbild dominiert die Aufmerksamkeit im Netz.', pill:'04 · Video', blocks:[
            { t:'quote', label:'Kennzahl', text:'82,5 % des globalen Internetverkehrs entfallen bereits auf Videoinhalte.' },
            { t:'note', text:'Wer heute Content plant, sollte Video von Anfang an mitdenken – nicht als Nachgedanke.' },
          ] },
          { eyebrow:'Zusammenfassung', title:'Recap & Aufgabe', blocks:[
            { t:'cards', cols:2, items:[
              { title:'01 · Content ist Teamarbeit', text:'Vertrieb erstellt tatsächlich mehr Content als vermutet – Zusammenarbeit statt Silodenken.' },
              { title:'02 · Klare Verantwortung', text:'Jemand muss die Content-Erstellung als Hauptaufgabe übernehmen.' },
              { title:'03 · Alltag als Content-Quelle', text:'E-Mails, Calls und Präsentationen liefern täglich verwertbaren Stoff.' },
              { title:'04 · Video zuerst denken', text:'82,5 % des Internetverkehrs sind bereits Videoinhalte.' },
            ] },
            { t:'task', label:'Aufgabe · Task Sheet 2.1.11', title:'Kick-off: Dein Unternehmensprojekt', goals:[
              'Branche & Problem identifizieren: 3–5 interessante B2B-Branchen notieren und je 1–2 mögliche Herausforderungen von Unternehmen dort festhalten.',
              'Mindestens drei Lösungsideen für das gewählte Problem entwickeln und die vielversprechendste Geschäftsidee auswählen.',
              'Die Idee mit drei Prüffragen testen: Löst sie ein echtes Problem? Zahlt jemand dafür? Gibt es bereits ähnliche Lösungen?',
              'Eine Value Proposition nach der Formel „Wir helfen [Zielkunde], [Problem] zu lösen, indem wir [Lösung] anbieten, sodass [Nutzen]“ formulieren.',
            ] },
            { t:'note', text:'Dieses Kick-off ist der Startschuss für das Unternehmensprojekt, das dich durch das ganze Modul begleitet. Wie aus diesen Schritten das Beispielunternehmen LeadPilot entstanden ist – inklusive Buyer Persona, Hero Statement, Business Model Canvas und Geschäftsbericht – ist im eigenen Projektbereich dokumentiert.' },
            { t:'golink', to:'projekt', label:'Zum Projektbereich: Meine Geschäftsidee (LeadPilot)', sub:'Die vollständige Entstehung des Beispielunternehmens Schritt für Schritt.' },
          ] },
        ],
      },

      '2.1.12': {
        hero: { eyebrow:'Kapitel 2.1.12 · Lektion 12', title:'Strategischen Content erstellen', desc:'Vom leeren Blatt zum überzeugenden Text: wie Recherche, Struktur und Schreibhandwerk zusammenspielen – und zehn einfache Kniffe, die jeden Content sofort wirksamer machen.', chips:['Modul 2 · Zielkunden & Strategie','≈ 90 Minuten','Task Sheet 2.1.12'] },
        sections: [
          { eyebrow:'Abschnitt 01', title:'Warum Schreiben im Job zählt', lead:'Guter Content beginnt lange vor dem ersten Satz – mit Recherche, Substanz und der richtigen Denkweise.', pill:'01 · Recherche', blocks:[
            { t:'cards', cols:2, items:[
              { title:'Präsentation & Überzeugung', text:'Schreiben hilft, Ideen klar zu präsentieren und Menschen zu überzeugen.' },
              { title:'Denken & Klären', text:'Schreiben unterstützt dabei, Gedanken zu strukturieren und klarer zu denken.' },
            ] },
            { t:'heading', text:'Der Prozess des Schreibens ist nicht linear' },
            { t:'flow', tone:'teal', cols:3, steps:[
              { num:'01', title:'Recherche', text:'Ideen entwickeln, gliedern und genug recherchieren, um anzufangen.' },
              { num:'02', title:'Schreiben', text:'Entwurf erstellen – und beim Schreiben neue Ideen entwickeln.' },
              { num:'03', title:'Bearbeiten', text:'Selbst- und Fremdbearbeitung, fehlende Teile durch weitere Recherche ergänzen.' },
            ] },
            { t:'cards', cols:3, items:[
              { big:'40 %', bigTone:'accent', text:'mehr Social-Media-Shares erhalten gut recherchierte Artikel im Schnitt.' },
              { big:'70 %', text:'der akademischen Forscher nutzen Google Scholar als Hauptquelle.' },
              { big:'85 %', text:'der Leser vertrauen Artikeln mit zitierten Quellen mehr.' },
            ] },
            { t:'note', text:'Substanz statt Meinung: In einem Meer von Meinungen ist recherchierter Content wie ein Leuchtturm der Wahrheit – Experten sind wie Leuchttürme, die dir den Weg zeigen.' },
          ] },
          { eyebrow:'Abschnitt 02', title:'Der erste Entwurf ist der schwerste', lead:'Der Anfang ist für fast jeden Autor die größte Hürde – aber es gibt bewährte Strategien.', pill:'02 · Erster Entwurf', blocks:[
            { t:'quote', label:'Empfehlung', text:'„Schreibe einfach weiter – aber verfeinere zwischendurch.“ Ein Mix aus beiden Ansätzen funktioniert für die meisten am besten.', author:'Dan Pink', role:'Autor' },
            { t:'checklist', items:[
              { title:'Einfach weiterschreiben', text:'Manche Autoren schreiben ohne anzuhalten, um im Fluss zu bleiben.' },
              { title:'Ständiges Verfeinern', text:'Andere verfeinern ihre Arbeit fortlaufend, bevor sie weiterschreiben.' },
              { title:'Der Mittelweg', text:'Eine Mischung aus beidem – weiterschreiben und zwischendurch verfeinern.' },
            ] },
            { t:'note', text:'Flexibilität in der Recherche: Lass neue Erkenntnisse die Richtung deiner Arbeit beeinflussen, statt starr am ursprünglichen Plan festzuhalten.' },
          ] },
          { eyebrow:'Abschnitt 03', title:'Der Aufbau von Content', lead:'Jeder gute Beitrag folgt derselben Dramaturgie: Einleitung, Hauptteil, Schlussfolgerung.', pill:'03 · Struktur', blocks:[
            { t:'cards', cols:3, items:[
              { title:'Einleitung', text:'Leser fesseln: starker erster Satz, Vorschau auf die Hauptpunkte, Neugier durch Fragen oder Fakten wecken.' },
              { title:'Hauptteil', text:'Ideen ausführlich darlegen: logische Struktur, Fakten & Belege, Unterüberschriften, Visuals.' },
              { title:'Schlussfolgerung', text:'Zusammenfassen, zum Handeln auffordern (Call-to-Action) und mit einem einprägsamen Satz abschließen.' },
            ] },
            { t:'heading', text:'Zusätzliche Tipps für Überschrift, Stil & Formatierung' },
            { t:'cards', cols:3, items:[
              { title:'Überschrift', icon:'zap', text:'Prägnant und klar formulieren, starke Wörter nutzen und relevante Keywords für die Suchmaschinenoptimierung integrieren.' },
              { title:'Schreibstil', icon:'chat', text:'Aktive Stimme, einfache statt fachjargonlastige Sprache, variierte Satzlängen für einen dynamischen Text.' },
              { title:'Formatierung', icon:'flow', text:'Kurze Absätze und Listen zur Strukturierung, Fett und Kursiv sparsam für wichtige Punkte einsetzen.' },
            ] },
          ] },
          { eyebrow:'Abschnitt 04', title:'10 Tipps für besseren Content', lead:'Kleine Textkniffe mit großer Wirkung – vom ersten Satz bis zum Call-to-Action.', pill:'04 · Schreibkniffe', blocks:[
            { t:'checklist', items:[
              { title:'01 · Fragen, die zum „Ja“ führen', text:'„Hast du dir schon gewünscht, dass dein Alltag einfacher wird?“ statt reiner Behauptungen.' },
              { title:'02 · Absätze für Lesbarkeit', text:'Kurze Absätze schaffen visuelle Pausen und verhindern, dass Leser das Interesse verlieren.' },
              { title:'03 · Vorteile fett hervorheben', text:'Wichtige Aussagen optisch markieren, damit sie beim Überfliegen nicht untergehen.' },
              { title:'04 · Aufzählungspunkte isolieren', text:'Mehrere Informationen als Liste statt als verschachtelten Satz präsentieren.' },
              { title:'05 · „Stell dir vor“ / „Erinnere dich“', text:'Sätze mit diesen Einstiegen aktivieren die Vorstellungskraft des Lesers.' },
              { title:'06 · Das Wort „weil“ einfügen', text:'Eine Begründung macht Aussagen unmittelbar überzeugender.' },
              { title:'07 · Aktive Stimme', text:'„Wir pflegen den Garten“ statt „Der Garten wird von uns gepflegt.“' },
              { title:'08 · Zweite Person ansprechen', text:'„Du“ statt „man“ schafft direkte, persönliche Nähe.' },
              { title:'09 · Adverbien halbieren', text:'Konkrete Verben statt Adverbien – „sprintete“ statt „rannte sehr schnell“.' },
              { title:'10 · Call-to-Action mit Vision', text:'„Entdecke, wie du dein Leben verändern kannst“ statt einer nüchternen Aufforderung.' },
            ] },
          ] },
          { eyebrow:'Zusammenfassung', title:'Recap & Aufgabe', blocks:[
            { t:'cards', cols:2, items:[
              { title:'01 · Prozess ist nicht linear', text:'Recherche, Schreiben und Bearbeiten greifen iterativ ineinander.' },
              { title:'02 · Meinungen einholen', text:'Feedback von Kolleg:innen bringt mehrere Perspektiven auf den Entwurf.' },
              { title:'03 · Tipps beachten', text:'Bewährte Techniken verbessern jeden Text spürbar.' },
              { title:'04 · Beispiele analysieren', text:'Erfolgreiche Content-Beispiele studieren und daraus lernen.' },
            ] },
            { t:'task', label:'Aufgabe · Task Sheet 2.1.12', title:'Buyer Persona & Hero Statement', goals:[
              'Buyer Persona recherchieren: eine Zielkunden-Gruppe auswählen, ihr einen Namen geben und Eigenschaften, Ziele sowie Herausforderungen recherchieren.',
              'Persona-Profil dokumentieren: ein strukturiertes Profil mit Demografie, Berufsrolle, Zielen und Schmerzpunkten erstellen (z. B. mit HubSpots „Make My Persona“-Tool).',
              'Hero Statement formulieren: nach dem Muster „[Unternehmen] ist ein Held für [Persona], die/der [Ziel] erreichen möchte“ ein prägnantes Statement schreiben und verfeinern.',
              'Bonus: eine Empathy Map (Sagt, Denkt, Fühlt, Tut) für die Persona erstellen, um noch tiefer in ihre Perspektive einzutauchen.',
            ] },
          ] },
        ],
      },

      '2.1.13': {
        hero: { eyebrow:'Kapitel 2.1.13 · Lektion 13', title:'Kundenbetreuung nach Verkaufsabschluss', desc:'Der Abschluss ist erst der Anfang: warum Customer Enablement über den Customer Lifetime Value entscheidet, wie du Kunden beim Wechsel zu einer neuen Lösung begleitest – und warum Kundenbindung günstiger ist als Neukundengewinnung.', chips:['Modul 2 · Zielkunden & Strategie','≈ 90 Minuten','Task Sheet 2.1.13'] },
        sections: [
          { eyebrow:'Abschnitt 01', title:'Kundenbetreuung nach dem Verkauf', lead:'Der Wert eines Kunden entsteht meist erst nach dem ersten Abschluss.', pill:'01 · Customer Enablement', blocks:[
            { t:'quote', label:'Definition', text:'„Customer Enablement bedeutet, Kunden kontinuierlich zu unterstützen und ihnen die notwendigen Werkzeuge und Informationen bereitzustellen, um den größtmöglichen Nutzen aus einem Produkt oder einer Dienstleistung zu ziehen.“' },
            { t:'cards', cols:3, items:[
              { title:'Monatliche Abonnements', text:'Besonders bei SaaS-Unternehmen entsteht der größte Wert erst nach dem ersten Abschluss.' },
              { title:'Höherer Customer Lifetime Value', tone:'teal', text:'Fortlaufende Betreuung erhöht den Customer Lifetime Value erheblich.' },
              { title:'Up-Sell & Cross-Sell', text:'Kunden kaufen über die Zeit mehr Leistung und zusätzliche Produkte.' },
            ] },
            { t:'heading', text:'Deal Value vs. Customer Lifetime Value' },
            { t:'cards', cols:2, items:[
              { title:'Deal Value (DV)', text:'Wert eines Vertrags mit fester Laufzeit. Beispiel: 100 € × 12 Monate = 1.200 €.' },
              { title:'Customer Lifetime Value (CLV)', tone:'accent', text:'Gesamtumsatz über die Kundenbeziehung inkl. Zusatzkäufe. Beispiel: (100 € × 24 Monate) + 600 € = 3.000 €.' },
            ] },
            { t:'note', text:'Customer Enablement sorgt dafür, dass Kunden länger bleiben und mehr kaufen, wodurch der Gesamtumsatz steigt.' },
          ] },
          { eyebrow:'Abschnitt 02', title:'Zahlen zur Kundenbindung & Customer Lifecycle', lead:'Zahlen, die zeigen, warum sich Kundenbindung auszahlt.', pill:'02 · Statistiken', blocks:[
            { t:'cards', cols:2, items:[
              { big:'5x teurer', bigTone:'accent', text:'ist es, einen neuen Kunden zu gewinnen, als einen bestehenden zu halten.' },
              { big:'25–95 %', text:'mehr Gewinn schon bei nur 5 % höherer Kundenbindung.' },
            ] },
            { t:'cards', cols:2, items:[
              { big:'60–70 %', tone:'teal', text:'Wahrscheinlichkeit, an einen bestehenden Kunden zu verkaufen – gegenüber 5–20 % bei Neukunden.' },
              { big:'65 %', text:'des Umsatzes eines Unternehmens stammen von bestehenden Kunden.' },
            ] },
            { t:'heading', text:'Die 5 Phasen des Customer Lifecycles' },
            { t:'flow', tone:'sky', cols:5, steps:[
              { num:'01', title:'Bewusstsein', text:'Kunden erfahren zum ersten Mal von Produkt oder Dienstleistung.' },
              { num:'02', title:'Erwägung', text:'Potenzielle Kunden zeigen Interesse und informieren sich.' },
              { num:'03', title:'Kauf', text:'Interessenten werden zu zahlenden Kunden.' },
              { num:'04', title:'Bindung', text:'Maßnahmen, um Kunden zu halten und Loyalität zu stärken.' },
              { num:'05', title:'Fürsprache', text:'Zufriedene Kunden empfehlen die Marke weiter.' },
            ] },
          ] },
          { eyebrow:'Abschnitt 03', title:'Kunden beim Wechsel alter Lösungen unterstützen', lead:'Ein Wechsel fühlt sich für Kunden oft riskant an – gute Begleitung nimmt die Angst.', pill:'03 · Ablösung', blocks:[
            { t:'checklist', items:[
              { title:'Schwierigkeit beim Wechsel', text:'Kunden zögern, Altes aufzugeben → klare, einfache Wechsel-Anleitungen bereitstellen.' },
              { title:'Komplexität des Übergangs', text:'Der Wechsel ist zeitaufwendig → Unterstützung wie kostenlosen Abholservice anbieten.' },
              { title:'Alte Gewohnheiten', text:'Bestehende Routinen sind schwer zu ändern → Inhalte zur schrittweisen Gewohnheitsänderung erstellen.' },
              { title:'Fehlende Unterstützung', text:'Nach dem Kauf fehlt oft Anleitung → umfassende Support- und Ressourcendienste bereitstellen.' },
              { title:'Angst vor dem Unbekannten', text:'Unsicherheit über Nutzen & Anwendung → Vorteile und Anwendung transparent kommunizieren.' },
            ] },
            { t:'heading', text:'Zwei Praxisbeispiele' },
            { t:'cards', cols:2, items:[
              { title:'Matratzenkauf', text:'Herausforderung: alte Matratzen sind schwer zu entsorgen. Lösung: klare Anleitungen und kostenloser Abholservice.' },
              { title:'CRM-System-Wechsel', text:'Herausforderung: Datenmigration ist komplex. Lösung: kostenloser Migrationsservice und Onboarding durch Experten.' },
            ] },
          ] },
          { eyebrow:'Abschnitt 04', title:'Erneute Kaufanreize & Job-Theorie', lead:'Wer den „Job“ versteht, den Kunden erledigen wollen, verkauft immer wieder.', pill:'04 · Kaufanreize', blocks:[
            { t:'quote', label:'Beispiel · Das Blumenerlebnis', text:'Eine Kundin sucht Blumen für den Geburtstag ihrer Frau, ist sich aber unsicher. Die Verkäuferin fragt gezielt nach Lieblingsfarbe und gewünschtem Gefühl – und bietet an, sie künftig an Geburtstage und Muttertag zu erinnern. Ergebnis: regelmäßige Käufe zu wiederkehrenden Anlässen.' },
            { t:'checklist', items:[
              { title:'Job-Theorie im Einsatz', text:'Kunden kaufen eine Lösung für ein Problem, kein Produkt.' },
              { title:'Personalisierte Beratung', text:'Erfragt den „Job“, den das Produkt erledigen soll, z. B. Freude am Geburtstag.' },
              { title:'Erinnerungsservice', text:'Hilft Kunden, den Job jedes Jahr zur gleichen Zeit zu erledigen.' },
              { title:'Langfristige Beziehung', text:'Stärkt die Bindung, weil der Anbieter die Aufgaben des Kunden versteht.' },
            ] },
            { t:'heading', text:'Methoden für neue Kaufanreize' },
            { t:'cards', cols:3, items:[
              { title:'Personalisierte Beratung', icon:'chat', text:'Verstehen, welche Aufgabe der Kunde erledigen möchte, und gezielt empfehlen.' },
              { title:'Sonderangebote & Rabatte', icon:'zap', text:'Aktionen, die direkt mit den Aufgaben des Kunden verknüpft sind.' },
              { title:'Treueprogramme', icon:'user', text:'Belohnungen für häufigen, erfolgreichen Produkteinsatz.' },
              { title:'E-Mail-Marketing', icon:'share', text:'Relevante Inhalte und Angebote, die bei der Aufgabe unterstützen.' },
              { title:'Follow-Up-Kommunikation', icon:'check', text:'Nachfassen, ob das Produkt die gewünschte Aufgabe erfüllt.' },
              { title:'Upselling & Cross-Selling', icon:'flow', text:'Höherwertige oder ergänzende Produkte für mehr Effizienz empfehlen.' },
            ] },
          ] },
          { eyebrow:'Abschnitt 05', title:'Kundengewinnung vs. Kundenbindung', lead:'Zwei Strategien, ein Ziel – aber sehr unterschiedliche Kosten.', pill:'05 · Gewinnung vs. Bindung', blocks:[
            { t:'cards', cols:2, items:[
              { title:'Neukundenakquise', text:'Höhere Kosten und Ressourcen, Fokus auf Bekanntheit, zeitintensiv und teuer.' },
              { title:'Kundenbindung', tone:'teal', text:'Geringere Kosten, Fokus auf Engagement und Wiederholungskäufe, höhere Rendite bei geringeren Investitionen.' },
            ] },
            { t:'note', text:'Kundenbindung ist kostengünstiger und effektiver als Neukundengewinnung – der Fokus liegt auf dem Aufbau einer loyalen Kundenbasis durch gezielte Unterstützung und relevanten Content.' },
          ] },
          { eyebrow:'Zusammenfassung', title:'Recap & Aufgabe', blocks:[
            { t:'cards', cols:2, items:[
              { title:'01 · Kundenbetreuung', text:'Stetige Unterstützung sichert langfristige Kundenzufriedenheit.' },
              { title:'02 · Ablösung alter Lösungen', text:'Kunden beim Wechsel zu neuen Lösungen aktiv unterstützen.' },
              { title:'03 · Kaufanreize schaffen', text:'Strategien entwickeln, um Wiederholungskäufe zu fördern.' },
              { title:'04 · Gewinnung vs. Bindung', text:'Fokus auf kosteneffiziente Kundenbindung statt reiner Neukundengewinnung.' },
            ] },
            { t:'task', label:'Aufgabe · Task Sheet 2.1.13', title:'Content-Strategie für dein Unternehmensprojekt', goals:[
              'Content-Themen brainstormen: mindestens 3 Themen aus den Problemen deiner Buyer Persona ableiten und passende Content-Ideen dazu sammeln (Blogartikel, Videos, Checklisten).',
              'Die 3–5 vielversprechendsten Ideen auswählen, die zu Persona und Angebot passen.',
              'Einen einfachen Content-Plan erstellen: Formate festlegen, Themen auf 4 Wochen verteilen und in Tabelle oder Kalender dokumentieren.',
              'Einen ersten Content-Entwurf schreiben: ein Thema gliedern (Einleitung – Problem – Lösung – Call-to-Action) und ausformulieren.',
              'Bonus: mit Canva ein visuelles Element (Social-Media-Grafik oder Blog-Header) zum Content erstellen.',
            ] },
          ] },
        ],
      },

      '2.1.14': {
        hero: { eyebrow:'Kapitel 2.1.14 · Lektion 14', title:'Digitale Tools im Vertrieb', desc:'Vom Produktivitäts-Duo Google Workspace und Microsoft 365 über Workflow-Automatisierung bis zu Sales Intelligence: der digitale Werkzeugkasten, der den Vertriebsalltag schneller, vernetzter und datenbasierter macht.', chips:['Modul 2 · Zielkunden & Strategie','≈ 90 Minuten','Task Sheet 2.1.14'] },
        sections: [
          { eyebrow:'Abschnitt 01', title:'Was sind digitale Tools im Vertrieb?', lead:'Digitale Werkzeuge, die einzelne Schritte im Verkaufsprozess übernehmen oder erleichtern.', pill:'01 · Digitale Tools', blocks:[
            { t:'quote', label:'Definition', text:'„Digitale Werkzeuge, die einzelne Schritte im Verkaufsprozess übernehmen oder erleichtern. Sie helfen dabei, den Verkaufszyklus zu optimieren, die Produktivität zu steigern und die Kundenbeziehungen zu pflegen.“' },
            { t:'heading', text:'Warum sie wichtig sind' },
            { t:'cards', cols:3, items:[
              { title:'Effizienzsteigerung', tone:'teal', text:'Automatisieren manuelle Aufgaben, beschleunigen die Bearbeitung von Anfragen und schaffen mehr aktive Verkaufszeit.' },
              { title:'Verbesserte Kundenbetreuung', tone:'accent', text:'Besseres Verständnis der Kundenbedürfnisse durch personalisierte Kommunikation und Angebote.' },
              { title:'Kollaboration & Teamarbeit', tone:'sky', text:'Fördern die Zusammenarbeit im Team durch Echtzeit-Kommunikation und Informationsaustausch.' },
            ] },
            { t:'heading', text:'Einfluss von Tools auf den Vertrieb' },
            { t:'cards', cols:4, items:[
              { big:'15 %', title:'Umsatz', text:'höhere Chance auf Umsatzsteigerung bei Einsatz eines CRM-Tools.' },
              { big:'50 %', bigTone:'accent', title:'Verkaufsabschlüsse', text:'mehr Abschlüsse durch den Einsatz von KI (HubSpot Blog).' },
              { big:'73 %', title:'Social Selling', text:'der mittelständischen Unternehmen nutzen Social Media zur Kundengewinnung – 15 % mehr Leads (Pipedrive).' },
              { big:'20 %', bigTone:'accent', title:'Produktivität', text:'mehr Produktivität der Vertriebsmitarbeiter durch digitale Vertriebstools (Pipedrive).' },
            ] },
            { t:'cards', cols:3, items:[
              { big:'70–80 %', title:'Digitale Kanäle', text:'der B2B-Kunden bevorzugen virtuelle Verkaufskanäle – 17 % mehr Abschlüsse (SpringerLink).' },
              { big:'90,6 %', bigTone:'accent', title:'Virtuelle Meetings', text:'aller Vertriebsmeetings fanden 2022 bereits virtuell statt – Vertriebsziele um 103 % übertroffen (Pipedrive).' },
              { big:'46 %', title:'Remote-Produktivität', text:'der Vertriebsmitarbeiter berichten von höherer Produktivität im Home Office (Pipedrive).' },
            ] },
          ] },
          { eyebrow:'Abschnitt 02', title:'Google Workspace vs. Office 365', lead:'Zwei Produktivitäts-Suiten dominieren den digitalen Arbeitsalltag im Vertrieb.', pill:'02 · Produktivitäts-Suiten', blocks:[
            { t:'heading', text:'Drei Kategorien digitaler Tools' },
            { t:'cards', cols:3, items:[
              { eyebrow:'Bereits bekannt', tone:'teal', title:'Produktivität & Zusammenarbeit', text:'Google Workspace · Office 365 · Slack / Teams.' },
              { eyebrow:'Fokus dieser Lektion', tone:'accent', title:'Leadsuche & -management', text:'Salesforce · HubSpot · LinkedIn Sales Navigator.' },
              { eyebrow:'Fokus dieser Lektion', tone:'sky', title:'Kommunikation, Planung & andere', text:'Gmail · Aircall · Zoom · DocuSign · ChatGPT.' },
            ] },
            { t:'heading', text:'Google Workspace vs. Microsoft 365' },
            { t:'cards', cols:2, items:[
              { eyebrow:'Google Workspace', tone:'teal', big:'3 Mrd.', title:'Aktive Nutzer weltweit', text:'Bezahlt & kostenfrei, davon 8 Mio. zahlende Abos. Einfach zu bedienen, stark in Echtzeit-Zusammenarbeit – ideal für kleine bis mittelgroße Unternehmen und Bildungseinrichtungen.' },
              { eyebrow:'Microsoft 365', big:'270 Mio.', title:'Zahlende Nutzer', text:'Umfangreiche Funktionen, leistungsstarke Desktop- & Offline-Apps, erweiterte Sicherheit & Compliance – ideal für große Unternehmen. Von uns genutzt.' },
            ] },
            { t:'heading', text:'Slack statt Teams für Google-Nutzer' },
            { t:'checklist', items:[
              { title:'Bekannte Oberfläche', text:'Fokus auf Channels und Direktnachrichten.' },
              { title:'Anpassungsoptionen', text:'Eigene Emojis und App-Integrationen.' },
              { title:'Intuitive Suche', text:'Nachrichten und Dateien schnell wiederfinden.' },
            ] },
            { t:'note', text:'Slack gehört zu Salesforce – von uns genutzt.' },
            { t:'heading', text:'Google Meet vs. Teams vs. Zoom' },
            { t:'table', head:['Tool','Am besten für'], rows:[
              ['Google Meet','Einfache, benutzerfreundliche Plattform für Teams, die stark in die Google-Umgebung integriert sind. Von uns genutzt.'],
              ['Microsoft Teams','Unternehmen, die tief in die Microsoft-365-Suite integriert sind und umfangreiche Funktionen für große Meetings & Zusammenarbeit brauchen.'],
              ['Zoom','Große Meetings und Webinare – intuitive Oberfläche mit zusätzlichen Funktionen für viele Anwendungsfälle.'],
            ] },
          ] },
          { eyebrow:'Abschnitt 03', title:'Workflow-Automatisierungstools', lead:'Verbinden Anwendungen miteinander und übernehmen wiederkehrende Aufgaben – ganz ohne Programmierkenntnisse.', pill:'03 · Automatisierung', blocks:[
            { t:'quote', label:'Beispiel · CloudFlow', text:'„Ein neuer Kontakt füllt das Formular aus – die Automatisierung prüft die Regel und reagiert – E-Mail und Kalendereintrag entstehen automatisch.“' },
            { t:'note', text:'CloudFlow-Kunden sparen durch automatisierte Abläufe im Schnitt 8–12 Stunden pro Woche.' },
            { t:'heading', text:'Die vier Bausteine von Automatisierungstools' },
            { t:'flow', tone:'teal', cols:4, steps:[
              { num:'01', title:'Auslöser (Trigger)', text:'Startet z. B. bei einer neuen E-Mail oder einem neuen Formular-Eintrag.' },
              { num:'02', title:'Aktionen', text:'Verschickt automatisch eine E-Mail, trägt Daten in ein anderes Tool ein oder erstellt eine Aufgabe.' },
              { num:'03', title:'Verkettung mehrerer Schritte', text:'Mehrschritt-Workflows ohne Programmierung, Wenn-Dann-Bedingungen, zeitversetzte Abläufe.' },
              { num:'04', title:'App-Verbindungen', text:'Verbindet E-Mail, Tabellen, CRM und Chat-Tools – über tausende Apps, ohne Programmierkenntnisse.' },
            ] },
            { t:'heading', text:'Zapier vs. Make vs. Power Automate' },
            { t:'cards', cols:3, items:[
              { title:'Zapier', tone:'teal', text:'Die bekannteste und einfachste Lösung für Einsteiger, mit der größten Auswahl an unterstützten Apps.' },
              { title:'Make', tone:'accent', text:'Eignet sich für komplexere Workflows mit mehreren Verzweigungen und Bedingungen, visuell dargestellt (früher Integromat).' },
              { title:'Power Automate', tone:'sky', text:'Ideal für Unternehmen, die bereits tief in die Microsoft-365-Suite integriert sind.' },
            ] },
          ] },
          { eyebrow:'Abschnitt 04', title:'Andere wichtige Tools', lead:'Spezialisierte Einzeltools decken jeweils eine Aufgabe ab – anders als ein CRM, das viele Aufgaben bündelt.', pill:'04 · Einzeltools', blocks:[
            { t:'cards', cols:3, items:[
              { eyebrow:'Lead- & Kontaktsuche', tone:'teal', text:'z. B. Apollo.io, Lusha, ZoomInfo – finden neue Kontakte, die zum Zielkundenprofil passen.' },
              { eyebrow:'Produktivität', tone:'accent', text:'z. B. PandaDoc, Calendly, Aircall – erleichtern Angebote, Terminplanung und Telefonie.' },
              { eyebrow:'Sales Intelligence', tone:'sky', text:'z. B. Outreach – sammeln und analysieren Daten über potenzielle Kunden.' },
            ] },
            { t:'heading', text:'Sales Intelligence: Beispiel Outreach' },
            { t:'cards', cols:2, items:[
              { title:'Sales Intelligence', tone:'teal', text:'Datenanalyse großer Mengen an Kundeninformationen · Lead-Scoring nach Kaufwahrscheinlichkeit · KI-Vorhersagen zukünftiger Verkaufschancen.' },
              { title:'Conversation Intelligence', tone:'accent', text:'Gesprächsaufzeichnung von Anrufen & Meetings · Sprachanalyse von Inhalt und Stimmung · konkrete Feedback-Tipps für Verkäufer.' },
            ] },
          ] },
          { eyebrow:'Zusammenfassung', title:'Recap & Aufgabe', blocks:[
            { t:'cards', cols:2, items:[
              { title:'01 · Digitale Tools im Vertrieb', text:'Optimieren den Vertriebsprozess, steigern Effizienz und ermöglichen datenbasierte Entscheidungen.' },
              { title:'02 · Google Workspace vs. Office 365', text:'Bieten jeweils eigene Stärken für Zusammenarbeit und Produktivität.' },
              { title:'03 · Workflow-Tools', text:'Verbinden Apps automatisch und übernehmen wiederkehrende Aufgaben ganz ohne Programmierkenntnisse.' },
              { title:'04 · Andere digitale Tools', text:'Trello, Slack, Zoom & Co. unterstützen Projektmanagement, Kommunikation und virtuelle Meetings.' },
            ] },
            { t:'task', label:'Aufgabe · Task Sheet 2.1.14', title:'Deine Lernziele', goals:[
              'Digitale Tools den drei Kategorien zuordnen und ihren Nutzen erklären.',
              'Erklären, wie Workflow-Automatisierungstools funktionieren, und Beispiele dafür nennen.',
              'Produktivitäts-Suiten und Automatisierungstools begründet gegenüberstellen.',
              'Für ein Vertriebsproblem das passende Tool auswählen und die Wahl belegen.',
            ] },
          ] },
        ],
      },

      '2.2.2': {
        hero: { eyebrow:'Kapitel 2.2.2 · Lektion 2', title:'Bedarfsanalyse im Cold Calling', desc:'Praxisorientierte Erfolgsstrategien für Sales-Profis: warum die Bedarfsanalyse über Erfolg oder Scheitern am Telefon entscheidet, wie ein flexibler Leitfaden dich durch jeden Call trägt und welche Fragetechniken die echten Bedürfnisse unter der Oberfläche freilegen.', chips:['Modul 2 · Kaltakquise & Gesprächsführung','≈ 90 Minuten','Task Sheet 2.2.2'] },
        sections: [
          { eyebrow:'Abschnitt 01', title:'Warum Bedarfsanalyse entscheidet', lead:'Wer den Bedarf nicht versteht, verkauft am Kunden vorbei – die Zahlen sprechen dafür sich, genau hinzuhören.', pill:'01 · Warum es zählt', blocks:[
            { t:'cards', cols:3, items:[
              { eyebrow:'HubSpot', tone:'accent', title:'70 % scheitern', text:'So viele Verkäufer scheitern, weil sie den tatsächlichen Kundenbedarf nicht richtig verstehen oder ignorieren.' },
              { title:'Höhere Abschlussrate', tone:'teal', text:'Professionelle Bedarfsanalyse erhöht die Abschlusschancen signifikant durch passgenaue, individuelle Angebote.' },
              { title:'Effizienz steigern', tone:'sky', text:'Zeitverschwendung vermeiden und die Kundenzufriedenheit durch zielgerichtete Gespräche nachhaltig steigern.' },
            ] },
            { t:'heading', text:'Tipps zur Gesprächsführung und Haltung' },
            { t:'cards', cols:4, items:[
              { title:'Selbstbewusst & empathisch', icon:'user', text:'Tritt souverän auf und zeige gleichzeitig echtes Interesse an der Situation deines Gesprächspartners.' },
              { title:'Aktives Zuhören', icon:'chat', text:'Fasse regelmäßig zusammen und bestätige das Gehörte, um Verständnis zu demonstrieren.' },
              { title:'Flexibler Leitfaden', icon:'flow', text:'Nutze flexible Gesprächsleitfäden statt starrer Skripte – passe dich dem Gesprächsverlauf an.' },
              { title:'Positive Einstellung', icon:'zap', text:'Bewahre eine optimistische Haltung, auch bei Ablehnung – jedes „Nein" bringt dich näher zum „Ja".' },
            ] },
            { t:'note', text:'Empfehlungen von Dale Carnegie Training. Ein gut durchdachter Leitfaden bietet Struktur und Sicherheit, ohne starr zu wirken – er ist eine Landkarte für dein Gespräch, keine Checkliste zum Abhaken.' },
          ] },
          { eyebrow:'Abschnitt 02', title:'Die 5 Phasen eines erfolgreichen Cold Calls', lead:'Ein strukturierter Ansatz führt zum Erfolg – diese bewährte Methodik von Close.com hilft dir, jeden Call professionell zu gestalten.', pill:'02 · Die 5 Phasen', blocks:[
            { t:'flow', tone:'teal', cols:5, steps:[
              { num:'01', title:'Einführung', text:'Rapport aufbauen und einen relevanten Kontext für das Gespräch schaffen.' },
              { num:'02', title:'Bedarfs-\nermittlung', text:'Gezielte, offene Fragen stellen und aktiv zuhören, um den echten Bedarf zu verstehen.' },
              { num:'03', title:'Nutzenar-\ngumentation', text:'Die eigene Lösung präzise auf den ermittelten Bedarf des Gesprächspartners zuschneiden.' },
              { num:'04', title:'Einwand-\nbehandlung', text:'Vorwände und echte Einwände verstehen, um sie professionell zu entkräften.' },
              { num:'05', title:'Abschluss', text:'Die nächsten Schritte klar vereinbaren und eine konkrete Zusage sichern.' },
            ] },
          ] },
          { eyebrow:'Abschnitt 03', title:'Fragetechniken & aktives Zuhören', lead:'Gezielte Fragen sind der Schlüssel zur echten Gesprächstiefe – aktives Zuhören holt die Antworten darauf ans Licht.', pill:'03 · Fragetechniken', blocks:[
            { t:'cards', cols:3, items:[
              { title:'Offene Fragen', tone:'teal', text:'„Welche Herausforderungen sehen Sie aktuell in Ihrem Vertriebsprozess?" Fördern ausführliche Antworten und echten Dialog.' },
              { title:'Skalierungsfragen', tone:'sky', text:'„Wie wichtig ist Ihnen die Effizienzsteigerung auf einer Skala von 1 bis 10?" Quantifizieren Prioritäten und Dringlichkeit.' },
              { title:'Problemorientierte Fragen', tone:'plum', text:'„Was passiert konkret, wenn dieses Problem ungelöst bleibt?" Verstärken das Problembewusstsein.' },
              { title:'Suggestivfragen', tone:'amber', text:'„Stellen Sie sich vor, Sie hätten diese Herausforderung gelöst – wie würde das Ihr Geschäft verändern?" Lenken den Fokus auf positive Szenarien.' },
              { title:'Alternativfragen', tone:'rose', text:'„Bevorzugen Sie eine schnelle Implementierung oder eine schrittweise Einführung?" Bieten Wahlmöglichkeiten an.' },
              { title:'Hypothetische Fragen', tone:'teal', text:'„Was würde passieren, wenn wir dieses Problem in den nächsten 3 Monaten lösen könnten?" Öffnen neue Perspektiven.' },
            ] },
            { t:'heading', text:'Aktives Zuhören: der Schlüssel zur Bedarfsanalyse' },
            { t:'cards', cols:4, items:[
              { title:'Volle Aufmerksamkeit', icon:'ear', text:'Konzentriere dich vollständig auf den Gesprächspartner, ohne Ablenkungen oder Unterbrechungen.' },
              { title:'Paraphrasieren', icon:'chat', text:'Fasse das Gehörte in eigenen Worten zusammen: „Wenn ich das richtig verstanden habe …"' },
              { title:'Bestätigungsfragen', icon:'check', text:'Hake nach: „Bedeutet das, dass …?" oder „Habe ich das korrekt erfasst?"' },
              { title:'Nonverbale Signale', icon:'user', text:'Nicken, Augenkontakt und offene Körpersprache zeigen echtes Interesse.' },
            ] },
            { t:'heading', text:'Das Eisbergprinzip: Nur 1/8 ist sichtbar' },
            { t:'checklist', items:[
              { title:'Sichtbar · gesprochene Einwände', text:'Was der Kunde offen sagt – oft nur ein Symptom, nicht der eigentliche Grund.' },
              { title:'Oberflächliche Bedürfnisse', text:'Der erste, naheliegende Wunsch hinter der Aussage.' },
              { title:'Echte emotionale Bedürfnisse', text:'Was den Kunden wirklich bewegt – meist unausgesprochen.' },
              { title:'Persönliche Ziele', text:'Was der Kunde für sich selbst erreichen will.' },
              { title:'Sicherheitsbedürfnisse', text:'Die tiefste Ebene – Risiko vermeiden, Kontrolle behalten.' },
            ] },
            { t:'note', text:'Nur etwa 1/8 des Eisbergs ist sichtbar – genau wie nur die oberflächlichen Einwände. Die echten Bedürfnisse liegen verborgen. Durch tiefere Fragen (Warum? Wie? Was bedeutet das für Sie?) gräbst du unter die Oberfläche – erst dann kannst du wirklich passende Lösungen anbieten.' },
          ] },
          { eyebrow:'Abschnitt 04', title:'Einwände, Gatekeeper & die 10 Ja\'s', lead:'Souverän mit Widerstand umgehen und Schritt für Schritt Vertrauen aufbauen, bis der Gesprächspartner zur Handlung bereit ist.', pill:'04 · Einwände & Überzeugung', blocks:[
            { t:'cards', cols:3, items:[
              { title:'„Kein Budget"', tone:'accent', text:'ROI aufzeigen und flexible Lösungen anbieten.' },
              { title:'„Kein Interesse"', tone:'accent', text:'Höflich hinterfragen und versteckte Bedürfnisse aufdecken.' },
              { title:'„Später anrufen"', tone:'accent', text:'Einen konkreten Termin vereinbaren statt vager Zusagen.' },
            ] },
            { t:'note', text:'Bewährte Taktiken: Verständnis zeigen und Empathie kommunizieren, den Nutzen aus einer neuen Perspektive formulieren, konkrete Alternativen und Optionen anbieten.' },
            { t:'heading', text:'Gatekeeper überwinden' },
            { t:'cards', cols:2, items:[
              { title:'Respektvoller Umgang', icon:'users', text:'Behandle Assistenzen als wichtige Partner, nicht als Hindernis.' },
              { title:'Kreative Zugangswege', icon:'share', text:'Nutze LinkedIn, Events oder Empfehlungen als Alternative zum Direktanruf.' },
            ] },
            { t:'heading', text:'Die 10 Ja\'s des Aristoteles' },
            { t:'flow', tone:'sky', cols:5, noMirror:true, steps:[
              { num:'01', title:'Aufmerk-\nsamkeit', text:'Der Gesprächspartner hört dir zu und konzentriert sich auf dich.' },
              { num:'02', title:'Relevanz', text:'Deine Botschaft ist für ihn relevant und interessant.' },
              { num:'03', title:'Glaubwür-\ndigkeit', text:'Der Gesprächspartner vertraut dir und deinen Aussagen.' },
              { num:'04', title:'Verständ-\nlichkeit', text:'Deine Botschaft ist klar und verständlich formuliert.' },
              { num:'05', title:'Emotionale Verbindung', text:'Du schaffst eine emotionale Bindung zum Gesprächspartner.' },
              { num:'06', title:'Dringlichkeit', text:'Er erkennt die Notwendigkeit zu handeln.' },
              { num:'07', title:'Machbarkeit', text:'Er glaubt, dass die Lösung umsetzbar ist.' },
              { num:'08', title:'Vorteil-\nhaftigkeit', text:'Er sieht den klaren Nutzen für sich.' },
              { num:'09', title:'Vertrauens-\nwürdigkeit', text:'Du wirkst seriös und zuverlässig.' },
              { num:'10', title:'Handlung', text:'Der Gesprächspartner ist bereit, den nächsten Schritt zu gehen.' },
            ] },
          ] },
          { eyebrow:'Zusammenfassung', title:'Recap & Aufgabe', blocks:[
            { t:'cards', cols:2, items:[
              { title:'01 · Bedarfsanalyse ist fundamental', text:'Systematische Bedarfsanalyse legt die echten Bedürfnisse unter der Oberfläche frei – wie beim Eisbergprinzip.' },
              { title:'02 · Aktives Zuhören praktizieren', text:'Volle Aufmerksamkeit, Paraphrasieren und Emotionserkennung schaffen Vertrauen.' },
              { title:'03 · Fragetechniken meistern', text:'Offene, Skalierungs-, Problem- und Suggestivfragen graben gezielt tiefer in die Bedürfnisse.' },
              { title:'04 · Die 10 Ja\'s als Kompass', text:'Von Aufmerksamkeit bis Handlungsbereitschaft führen sie dich zum erfolgreichen Abschluss.' },
            ] },
            { t:'task', label:'Aufgabe · Task Sheet 2.2.2', title:'Deine Lernziele', goals:[
              'Für jede der fünf Fragetechniken (offen, Skalierung, problemorientiert, hypothetisch, Bestätigung) mindestens zwei Beispielfragen zu deinem Produkt formulieren.',
              'Analysieren, warum geschlossene Ja/Nein-Fragen die Bedarfsanalyse konsequent schwächen.',
              'Die ersten zwei Phasen deines persönlichen Call Canvas entwickeln: drei Einstiegsvarianten plus ein strukturierter Fragenpool zur Bedarfsermittlung.',
              'Im Partner-Rollenspiel mit KI-generierter Kundenrolle den Einstieg und die Bedarfsanalyse üben und Feedback zum aktiven Zuhören einholen.',
            ] },
          ] },
        ],
      },

      '2.2.3': {
        hero: { eyebrow:'Kapitel 2.2.3 · Lektion 3', title:'Nutzenargumentation im Sales', desc:'Mehr Abschlüsse durch echten Kundennutzen: warum reine Produktmerkmale nicht überzeugen, wie die Nutzenbrücke Produkt und Kundenbedarf verbindet – und wie rationale wie emotionale Kaufmotive gezielt angesprochen werden.', chips:['Modul 2 · Kaltakquise & Gesprächsführung','≈ 90 Minuten','Task Sheet 2.2.3'] },
        sections: [
          { eyebrow:'Abschnitt 01', title:'Warum Nutzenargumentation entscheidet', lead:'Eine Studie von Huthwaite hat Tausende Verkaufsgespräche analysiert – mit einem klaren Schwellenwert.', pill:'01 · Warum es zählt', blocks:[
            { t:'cards', cols:2, items:[
              { big:'9 %', tone:'teal', text:'Mindestanteil an Nutzenargumenten bei den erfolgreichsten Verkäufer:innen.' },
              { big:'< 4 %', bigTone:'accent', text:'Nutzenanteil führt in der Studie signifikant häufiger zum Auftragsverlust.' },
            ] },
            { t:'note', text:'Nutzenargumente überzeugen besonders in komplexen Verkaufsprozessen kurz vor der Kaufentscheidung, wenn rationale und emotionale Faktoren zusammenkommen.' },
          ] },
          { eyebrow:'Abschnitt 02', title:'Merkmal, Vorteil, Nutzen: Der entscheidende Unterschied', lead:'Nur der Nutzen ist wirklich kundenorientiert und löst Kaufentscheidungen aus.', pill:'02 · Der Unterschied', blocks:[
            { t:'cards', cols:3, items:[
              { title:'Merkmal', text:'Objektive Produkteigenschaft – z. B. „50 mm dicke Reifen“. Ein technisches Fakt ohne emotionale Wirkung.' },
              { title:'Vorteil', tone:'sky', text:'Was das Merkmal technisch bewirkt – z. B. „bessere Dämpfung, weniger Wartung“.' },
              { title:'Nutzen', tone:'teal', text:'Wie der Vorteil den Kundenwunsch erfüllt – „Sie sparen Zeit und Geld durch geringeren Wartungsaufwand“.' },
            ] },
            { t:'heading', text:'Die Nutzenbrücke am Beispiel Trekkingrad' },
            { t:'flow', tone:'teal', cols:3, steps:[
              { num:'01', title:'Merkmal benennen', text:'„Weil das Rad eine starre Gabel hat …“' },
              { num:'02', title:'Vorteil aufzeigen', text:'„… fahren Sie wartungsarm …“' },
              { num:'03', title:'Nutzen formulieren', text:'„… das bedeutet für Sie weniger Aufwand und mehr Zeit fürs Abenteuer.“' },
            ] },
            { t:'note', text:'Nutzen entsteht nur, wenn der Kundenbedarf vorher klar ermittelt wurde – Nutzenargumentation ist immer individuell und bedarfsorientiert.' },
          ] },
          { eyebrow:'Abschnitt 03', title:'Bedarfsanalyse als Fundament', lead:'Nur wer den Bedarf kennt, kann den Nutzen präzise formulieren.', pill:'03 · Bedarfsanalyse', blocks:[
            { t:'cards', cols:2, items:[
              { title:'Die richtigen Fragen stellen', text:'„Was ist Ihnen besonders wichtig?“ oder „Weshalb legen Sie Wert darauf?“ decken echte Prioritäten auf.' },
              { title:'Bedarf präzise ermitteln', text:'Aktives Zuhören und gezielte Nachfragen sind hier entscheidend.' },
            ] },
            { t:'note', text:'Nutzenorientierte Kommunikation reduziert Preisgespräche deutlich und erhöht die Abschlusschancen, weil der Wert im Vordergrund steht.' },
          ] },
          { eyebrow:'Abschnitt 04', title:'Emotionale Nutzen: Kaufmotive verstehen', lead:'Menschen treffen Kaufentscheidungen nicht nur rational.', pill:'04 · Kaufmotive', blocks:[
            { t:'cards', cols:3, items:[
              { title:'Zeitersparnis', text:'„Die Automatisierung spart Ihnen bis zu 10 Stunden pro Woche für Ihr Kerngeschäft.“' },
              { title:'Sicherheit', text:'„Mit unserem Produkt fühlen Sie sich sicherer und entspannter im Alltag.“' },
              { title:'Status', text:'Anerkennung und Prestige als starkes, oft unausgesprochenes Kaufmotiv.' },
            ] },
            { t:'note', text:'Nutzenargumente müssen emotionale Werte transportieren, nicht nur rationale Fakten.' },
          ] },
          { eyebrow:'Abschnitt 05', title:'Nutzenargumentation in der Verkaufspräsentation', lead:'Häufige Fehler kosten Abschlüsse – und lassen sich gezielt vermeiden.', pill:'05 · In der Praxis', blocks:[
            { t:'flow', tone:'sky', cols:3, steps:[
              { num:'01', title:'Problem identifizieren', text:'Mit der konkreten Herausforderung des Kunden beginnen.' },
              { num:'02', title:'Lösung präsentieren', text:'Zeigen, wie das Angebot das Problem adressiert.' },
              { num:'03', title:'Nutzen verdeutlichen', text:'Den Mehrwert messbar und erlebbar machen.' },
            ] },
            { t:'checklist', items:[
              { title:'Fehler: Merkmals-Overload', text:'Zu viel Fokus auf technische Details ohne Nutzenbezug → für jedes Merkmal die Nutzenbrücke bauen.' },
              { title:'Fehler: Einheitslösung', text:'Standard-Argumente wirken unpersönlich → jeden Nutzen auf den ermittelten Bedarf abstimmen.' },
              { title:'Fehler: Keine Bedarfsanalyse', text:'Argumentation ins Blaue hinein → immer zuerst zuhören, dann argumentieren.' },
            ] },
          ] },
          { eyebrow:'Zusammenfassung', title:'Recap & Aufgabe', blocks:[
            { t:'cards', cols:2, items:[
              { title:'01 · Nutzen statt Merkmal', text:'Nur Nutzenargumente sind kundenorientiert und lösen Kaufentscheidungen aus.' },
              { title:'02 · Die Nutzenbrücke bauen', text:'Merkmal → Vorteil → Nutzen, immer auf den ermittelten Bedarf zugeschnitten.' },
              { title:'03 · Bedarf zuerst', text:'Ohne Bedarfsanalyse keine treffende Nutzenargumentation.' },
              { title:'04 · Emotional & rational', text:'Starke Nutzenargumente sprechen beide Ebenen an.' },
            ] },
            { t:'task', label:'Aufgabe · Task Sheet 2.2.3', title:'Deine Lernziele', goals:[
              'Für dein Produkt drei Nutzenbrücken (Merkmal → Vorteil → Nutzen) entwickeln und schriftlich festhalten.',
              'Je ein rationales und ein emotionales Nutzenargument für deine Zielgruppe formulieren.',
              'Phase 3 deines Call Canvas ausarbeiten: die stärksten Nutzenargumente auf den zuvor ermittelten Bedarf zuschneiden.',
              'Im Partner-Rollenspiel die Nutzenargumentation üben und Feedback einholen, ob der Nutzen klar und kundenorientiert klang.',
            ] },
          ] },
        ],
      },

      '2.2.4': {
        hero: { eyebrow:'Kapitel 2.2.4 · Lektion 4', title:'Einwandbehandlung: Erfolgreich auf Kundenbedenken reagieren', desc:'Kundeneinwände in Verkaufschancen verwandeln: der Unterschied zwischen Vorwand und Einwand, das 5-Phasen-Modell der Einwandbehandlung – und zwei bewährte Techniken, um souverän zum Abschluss zu führen.', chips:['Modul 2 · Kaltakquise & Gesprächsführung','≈ 90 Minuten','Task Sheet 2.2.4'] },
        sections: [
          { eyebrow:'Abschnitt 01', title:'Vorwand vs. Einwand: Der entscheidende Unterschied', lead:'Echte Bedenken verdienen eine andere Antwort als vorgeschobene Gründe.', pill:'01 · Vorwand vs. Einwand', blocks:[
            { t:'cards', cols:2, items:[
              { title:'Einwand', tone:'teal', text:'Echte Bedenken oder Fragen, offen geäußert: authentische Sorgen, Informationsbedarf, Klärungswunsch. Beispiel: „Das Produkt ist zu teuer für unser Budget.“' },
              { title:'Vorwand', tone:'accent', text:'Vorgeschobene Gründe, um Interesse oder Entscheidung zu vermeiden: Ausweichmanöver, versteckte Absichten. Beispiel: „Ich muss erst meinen Chef fragen.“' },
            ] },
            { t:'note', text:'Einwände ernst nehmen und als Gesprächschance nutzen. Vorwände erkennen und geschickt hinterfragen, um zum echten Anliegen vorzudringen.' },
          ] },
          { eyebrow:'Abschnitt 02', title:'Das 5-Phasen-Modell der Einwandbehandlung', lead:'Ein bewährter Prozess schafft Vertrauen und führt systematisch zum Abschluss.', pill:'02 · 5 Phasen', blocks:[
            { t:'flow', tone:'teal', cols:5, steps:[
              { num:'01', title:'Anerkennen', text:'Verständnis und Wertschätzung für die Bedenken zeigen.' },
              { num:'02', title:'Aktiv zuhören', text:'Den Kunden ausreden lassen und den Einwand genau verstehen.' },
              { num:'03', title:'Nachfragen', text:'Durch gezielte Fragen die wahre Ursache klären.' },
              { num:'04', title:'Argumentieren', text:'Den Einwand mit passenden Argumenten und Lösungen entkräften.' },
              { num:'05', title:'Zum Abschluss führen', text:'Das Gespräch systematisch zurück zur Kaufentscheidung lenken.' },
            ] },
          ] },
          { eyebrow:'Abschnitt 03', title:'Methode 1: Die Offene Gegenfrage', lead:'Ergründet den genauen Hintergrund eines Einwands und vermeidet Missverständnisse.', pill:'03 · Offene Gegenfrage', blocks:[
            { t:'quote', label:'Praxisbeispiel', text:'Kunde: „Das ist zu teuer.“ – Gegenfrage: „Was genau meinen Sie mit ‚zu teuer‘? Geht es um den Gesamtpreis oder das Preis-Leistungs-Verhältnis?“' },
            { t:'checklist', items:[
              { title:'Verhindert Missverständnisse', text:'Klärt, was der Kunde wirklich meint.' },
              { title:'Zeigt echtes Interesse', text:'Signalisiert dem Kunden, dass seine Bedenken ernst genommen werden.' },
              { title:'Gibt wertvolle Bedenkzeit', text:'Verschafft Raum, die passende Antwort zu formulieren.' },
              { title:'Öffnet den Dialog', text:'Funktioniert universell in jeder Phase des Verkaufsgesprächs.' },
            ] },
          ] },
          { eyebrow:'Abschnitt 04', title:'Methode 2: Die Bumerang-Methode', lead:'Verwandelt Einwände geschickt in überzeugende Verkaufsargumente.', pill:'04 · Bumerang-Methode', blocks:[
            { t:'flow', tone:'sky', cols:3, steps:[
              { num:'01', title:'Einwand erkennen', text:'Der Kunde äußert ein Bedenken oder eine Sorge.' },
              { num:'02', title:'Aufnehmen', text:'Den Einwand ernst nehmen und aufgreifen.' },
              { num:'03', title:'Umwandeln', text:'Den Einwand in ein positives Verkaufsargument drehen.' },
            ] },
            { t:'quote', label:'Konkrete Anwendung', text:'Kunde: „Das Produkt ist zu teuer.“ – Verkäufer: „Genau weil es hochwertig ist, spart es Ihnen langfristig Kosten durch längere Lebensdauer und geringere Wartung.“' },
            { t:'note', text:'Wichtig: authentisch bleiben. Übertreibung wirkt unglaubwürdig und schadet dem Vertrauen.' },
          ] },
          { eyebrow:'Abschnitt 05', title:'Praxisbeispiele aus dem Alltag', pill:'05 · Praxis', blocks:[
            { t:'cards', cols:2, items:[
              { title:'Einwand „Keine Zeit“', text:'Offene Gegenfrage: „Was hindert Sie aktuell, sich intensiver damit zu beschäftigen?“ Bumerang: „Gerade weil Sie wenig Zeit haben, automatisiert unsere Lösung Prozesse und beschleunigt Ihre Arbeitsabläufe.“' },
              { title:'Einwand „Ich muss erst überlegen“', text:'Offene Gegenfrage: „Welche Punkte sind für Ihre Entscheidung noch unklar?“ Bumerang: „Das zeigt mir, dass Ihnen eine fundierte Entscheidung wichtig ist – deshalb bieten wir umfassende Beratung und Transparenz.“' },
            ] },
          ] },
          { eyebrow:'Abschnitt 06', title:'Tipps für erfolgreiche Einwandbehandlung', pill:'06 · Haltung', blocks:[
            { t:'cards', cols:3, items:[
              { title:'Ruhe bewahren', text:'Einwände nie persönlich nehmen – sie gehören zum Verkaufsprozess.' },
              { title:'Aktiv zuhören', text:'Den Kunden immer vollständig ausreden lassen, auch bei bekannter Antwort.' },
              { title:'Chancen erkennen', text:'Einwände als Möglichkeit für Dialog und echten Mehrwert nutzen.' },
              { title:'Gut vorbereitet sein', text:'Typische Einwände der eigenen Branche kennen erhöht die Souveränität.' },
              { title:'Authentisch bleiben', text:'Kunden spüren Unaufrichtigkeit – sie zerstört Vertrauen nachhaltig.' },
            ] },
          ] },
          { eyebrow:'Zusammenfassung', title:'Recap & Aufgabe', blocks:[
            { t:'cards', cols:2, items:[
              { title:'01 · Vorwand vs. Einwand', text:'Echte Bedenken erkennen und vorgeschobene Gründe geschickt hinterfragen.' },
              { title:'02 · Das 5-Phasen-Modell', text:'Anerkennen, Zuhören, Nachfragen, Argumentieren, Abschließen.' },
              { title:'03 · Zwei starke Werkzeuge', text:'Die Offene Gegenfrage und die Bumerang-Methode als Hauptinstrumente.' },
              { title:'04 · Übung macht den Meister', text:'Einwandbehandlung regelmäßig mit echten Szenarien trainieren.' },
            ] },
            { t:'task', label:'Aufgabe · Task Sheet 2.2.4', title:'Deine Lernziele', goals:[
              'Die drei häufigsten Einwände deiner Zielgruppe sammeln und in Vorwand oder echten Einwand einordnen.',
              'Für jeden Einwand eine Offene Gegenfrage und eine Bumerang-Antwort schriftlich vorbereiten.',
              'Phase 4 deines Call Canvas ergänzen: dein persönliches Vorgehen zur Einwandbehandlung festhalten.',
              'Im Partner-Rollenspiel die Einwandbehandlung durchspielen und Feedback einholen, ob Ruhe und Authentizität spürbar waren.',
            ] },
          ] },
        ],
      },

      '2.2.5': {
        hero: { eyebrow:'Kapitel 2.2.5 · Lektion 5', title:'Abschlusstechnik im Sales: Kaufsignale erkennen und nutzen', desc:'Der erfolgreiche Verkaufsabschluss ist kein Zufall: Kaufsignale richtig deuten, mit der Ja-Kette und dem Nutzen-Recap Vertrauen aufbauen, Verbindlichkeit herstellen – und im perfekten Moment zum Abschluss führen.', chips:['Modul 2 · Kaltakquise & Gesprächsführung','≈ 90 Minuten','Task Sheet 2.2.5'] },
        sections: [
          { eyebrow:'Abschnitt 01', title:'Kaufsignale erkennen', lead:'Nur wer Kaufsignale richtig deutet, kann den Abschluss gezielt steuern.', pill:'01 · Kaufsignale', blocks:[
            { t:'cards', cols:2, items:[
              { title:'Verbale Signale', tone:'teal', text:'Fragen zu Preis und Konditionen, Interesse an Lieferzeiten, Detailfragen zum Produkt, „Wie würde das bei uns aussehen?“' },
              { title:'Non-verbale Signale', tone:'sky', text:'Zustimmendes Nicken, Körper zum Verkäufer gedreht, Notizen während des Gesprächs, längerer Blickkontakt.' },
            ] },
          ] },
          { eyebrow:'Abschnitt 02', title:'Ja-Kette absichern', lead:'Kleine Zusagen führen Schritt für Schritt zum großen Abschluss.', pill:'02 · Ja-Kette', blocks:[
            { t:'flow', tone:'teal', cols:4, steps:[
              { num:'01', title:'Einstiegsfrage', text:'„Sind Ihnen diese Funktionen wichtig?“' },
              { num:'02', title:'Bestätigungsfrage', text:'„Passt das zu Ihren Anforderungen?“' },
              { num:'03', title:'Konkretisierung', text:'„Möchten Sie die Lieferung nächste Woche?“' },
              { num:'04', title:'Finaler Abschluss', text:'„Dann machen wir das so?“' },
            ] },
            { t:'note', text:'Mehrere kleine „Ja“ im Gespräch schaffen psychologisches Commitment und Vertrauen – ohne dass der Kunde Druck verspürt.' },
          ] },
          { eyebrow:'Abschnitt 03', title:'Nutzen-Recap schafft Klarheit', lead:'Ein gezieltes Nutzen-Recap beseitigt letzte Zweifel.', pill:'03 · Nutzen-Recap', blocks:[
            { t:'cards', cols:2, items:[
              { title:'Alle Vorteile auflisten', text:'Die wichtigsten Nutzenargumente prägnant zusammenfassen.' },
              { title:'Emotionale Ansprache', text:'Zeigen, wie das Angebot konkrete Probleme löst, und den Mehrwert persönlich betonen.' },
            ] },
            { t:'quote', text:'„Sie profitieren von schneller Lieferung innerhalb 48 Stunden, unserem persönlichen Premium-Service und einem fairen Preis-Leistungs-Verhältnis, das in dieser Form einzigartig ist.“' },
          ] },
          { eyebrow:'Abschnitt 04', title:'Verbindlichkeit & Alternativabschluss', lead:'Konkrete Fragen statt vager Zusagen führen zur Entscheidung.', pill:'04 · Verbindlichkeit', blocks:[
            { t:'cards', cols:3, items:[
              { title:'Verbindliche Fragen', text:'„Können wir den Auftrag heute festmachen?“ „Wann starten wir gemeinsam?“' },
              { title:'Produktvarianten', text:'„Bevorzugen Sie das Standard- oder das Premium-Paket?“' },
              { title:'Terminvereinbarung', text:'„Passt Ihnen Montag oder Mittwoch besser?“' },
            ] },
            { t:'note', text:'Statt der Ja-Nein-Frage „Kaufen Sie?“ konkrete Alternativen anbieten – das reduziert Entscheidungsstress und lenkt den Fokus auf die Umsetzung. Wichtig: Druck vermeiden, respektvoll und authentisch bleiben.' },
          ] },
          { eyebrow:'Abschnitt 05', title:'Zeitpunktgefühl & Stille aushalten', lead:'Timing und bewusstes Schweigen entscheiden über den Abschlussmoment.', pill:'05 · Timing & Stille', blocks:[
            { t:'cards', cols:3, items:[
              { title:'Zu früh', text:'Der Kunde ist noch nicht überzeugt und fühlt sich unter Druck gesetzt.' },
              { title:'Perfektes Timing', tone:'teal', text:'Mehrere Kaufsignale, konkrete Fragen, positive Körpersprache, natürlicher Gesprächsfluss.' },
              { title:'Zu spät', text:'Das Momentum ist verloren, Zweifel kehren zurück.' },
            ] },
            { t:'note', text:'Goldene Regel: Nach der Abschlussfrage bewusst Stille zulassen. Der Kunde, der zuerst spricht, gibt oft wertvolle Informationen preis oder entscheidet sich schneller.' },
          ] },
          { eyebrow:'Abschnitt 06', title:'Nächste Schritte klar formulieren', lead:'Klare Folgeaktionen sichern die Entscheidung sofort ab.', pill:'06 · Next Steps', blocks:[
            { t:'checklist', items:[
              { title:'Vertrag zusenden', text:'„Ich sende Ihnen heute noch den Vertrag per E-Mail zu.“' },
              { title:'Termin vereinbaren', text:'„Ich trage den Installationstermin für nächsten Dienstag ein.“' },
              { title:'Lieferung koordinieren', text:'„Die Lieferung erfolgt am Freitag zwischen 9 und 12 Uhr.“' },
              { title:'Unterschrift abholen', text:'„Wir unterschreiben dann gemeinsam nächste Woche.“' },
            ] },
            { t:'note', text:'Alle Vereinbarungen schriftlich dokumentieren und dem Kunden zeitnah bestätigen.' },
          ] },
          { eyebrow:'Zusammenfassung', title:'Recap & Aufgabe', blocks:[
            { t:'cards', cols:2, items:[
              { title:'01 · Kaufsignale deuten', text:'Verbale und non-verbale Hinweise gezielt erkennen.' },
              { title:'02 · Perfektes Timing', text:'Den richtigen Moment für den Abschluss nutzen, ohne Druck.' },
              { title:'03 · Ja-Kette & Nutzen-Recap', text:'Kleine Zusagen und ein klares Recap sichern die Entscheidung ab.' },
              { title:'04 · Stille als Werkzeug', text:'Nach der Abschlussfrage bewusst schweigen und beobachten.' },
            ] },
            { t:'task', label:'Aufgabe · Task Sheet 2.2.5', title:'Deine Lernziele', goals:[
              'Ein konkretes Abschlussszenario zu deinem Produktbeispiel entwickeln – mit Ja-Kette, Zusammenfassung, Alternativ-Abschluss und Call-to-Action.',
              'Phase 5 deines Call Canvas vervollständigen: drei Bestätigungsfragen, eine Kaufsignal-Checkliste und drei verbindliche Next Steps.',
              'Im Partner-Rollenspiel den kompletten Call (Phase 1–5) durchspielen und gezielt auf Kaufsignale sowie den richtigen Abschlussmoment achten.',
              'Feedback einholen: Wurden die Kaufsignale erkannt? Wurde der Abschluss durch Stille oder zu viel Reden beeinflusst?',
            ] },
          ] },
        ],
      },

      '2.3.1': {
        hero: { eyebrow:'Kapitel 2.3.1 · Lektion 1', title:'Einführung Inbound Sales', desc:'Der Käufer hat die Macht übernommen: warum Vertrauen in den Sales-Beruf so knapp ist, wie die 4 Phasen des Inbound Sales funktionieren – und wie du die Buyer\'s Journey als Guide statt als Verkäufer begleitest.', chips:['Modul 2 · Inbound Sales: Digitaler Vertriebsprozess','≈ 90 Minuten','Task Sheet 2.3.1'] },
        sections: [
          { eyebrow:'Abschnitt 01', title:'Was bedeutet Inbound Sales?', lead:'Der erste menschliche Kontaktpunkt entscheidet, wie ein Kunde das ganze Unternehmen erlebt.', pill:'01 · Inbound Sales', blocks:[
            { t:'quote', label:'Definition', text:'„Inbound bedeutet, eine hilfreiche, menschliche und ganzheitliche Erfahrung für jeden zu bieten, der in irgendeiner Weise mit dem Unternehmen in Kontakt tritt.“' },
            { t:'note', text:'Als Verkäufer geht es für dich mehr um den Kunden als für jeden anderen im Unternehmen – gleichzeitig bist du der erste menschliche Kontaktpunkt und setzt den Grundton für den gesamten Eindruck.' },
            { t:'cards', cols:2, items:[
              { big:'8 %', bigTone:'accent', text:'der Befragten empfinden den Vertriebsberuf als vertrauenswürdig.' },
              { big:'78 %', tone:'teal', text:'so hoch ist der Vertrauenswert bei Krankenschwestern zum Vergleich.' },
            ] },
            { t:'heading', text:'Warum das Vertrauen fehlt' },
            { t:'checklist', items:[
              { title:'Mangel an Transparenz', text:'Oft unklare oder irreführende Informationen.' },
              { title:'Aufdringliche Taktiken', text:'Zu viel Verkaufsdruck schreckt ab.' },
              { title:'Schlechte Erfahrungen', text:'Negative Erlebnisse in der Vergangenheit prägen den Ruf des Berufs.' },
            ] },
          ] },
          { eyebrow:'Abschnitt 02', title:'Verkaufen vor und nach dem Internet', lead:'Das Internet hat die Macht im Kaufprozess vom Verkäufer zum Käufer verschoben.', pill:'02 · Machtverschiebung', blocks:[
            { t:'cards', cols:2, items:[
              { title:'Früher', text:'Verkäufer waren die exklusive Informationsquelle, die einzige Preisauskunft und halfen beim Wettbewerbsvergleich.' },
              { title:'Heute', tone:'teal', text:'Käufer recherchieren unbegrenzt online, vergleichen Preise in Echtzeit und lesen Bewertungen anderer Kunden.' },
            ] },
            { t:'note', text:'Käufer erkundigen sich im Internet über dein Unternehmen. Erkundigst du dich auch online über deine potenziellen Käufer?' },
            { t:'heading', text:'Passe dich an oder verliere den Anschluss' },
            { t:'checklist', items:[
              { title:'Warte nicht bis zum Verkaufsanruf', text:'Wenn du erst dann aktiv wirst, ist es oft zu spät.' },
              { title:'Sei schneller als die Konkurrenz', text:'Engagiere dich frühzeitig, sonst ist der Kunde weg.' },
              { title:'Werde zum Berater', text:'Hilf deinen Käufern, ihre Ziele zu erreichen, statt um Kontrolle zu kämpfen.' },
              { title:'Käufer im Mittelpunkt', text:'Inbound Sales bedeutet, die gesamte Verkaufserfahrung auf den Käufer zuzuschneiden.' },
            ] },
          ] },
          { eyebrow:'Abschnitt 03', title:'Die 4 Phasen von Inbound Sales', lead:'Vier klare Schritte führen vom ersten Kontakt zur passenden Lösung.', pill:'03 · Die 4 Phasen', blocks:[
            { t:'flow', tone:'teal', cols:4, steps:[
              { num:'01', title:'Identifizieren', text:'Finde potenzielle Kunden, die ein Problem haben, das deine Lösung beheben kann.' },
              { num:'02', title:'Kontakt', text:'Baue eine Verbindung auf, um herauszufinden, ob sie bereit sind, ihr Problem anzugehen.' },
              { num:'03', title:'Erkunden', text:'Erforsche die spezifischen Bedürfnisse und Herausforderungen des Kunden.' },
              { num:'04', title:'Beraten', text:'Zeige, wie dein Produkt die Herausforderung lösen kann.' },
            ] },
            { t:'heading', text:'Beispiel: Softwareunternehmen für Projektmanagement' },
            { t:'checklist', items:[
              { title:'Identifizieren', text:'Analysiert die Zielgruppe und findet Unternehmen mit Projektmanagement-Problemen.' },
              { title:'Kontakt', text:'Kontaktiert ein Bauunternehmen, das über genau dieses Problem geschrieben hat.' },
              { title:'Erkunden', text:'Bespricht die spezifischen Herausforderungen und Ziele des Bauunternehmens.' },
              { title:'Beraten', text:'Zeigt, wie die Software speziell auf die Bauindustrie zugeschnitten ist.' },
            ] },
          ] },
          { eyebrow:'Abschnitt 04', title:'Die Käufer-Reise (Buyer\'s Journey)', lead:'Erfolgreiche Verkäufe beginnen mit dem Verständnis der Käuferreise, nicht mit dem Verkaufsprozess.', pill:'04 · Buyer\'s Journey', blocks:[
            { t:'flow', tone:'sky', cols:3, steps:[
              { num:'01', title:'Bewusstsein', text:'Käufer erkennt ein Problem und informiert sich darüber, nicht sofort über Lösungen.' },
              { num:'02', title:'Überlegung', text:'Käufer vergleicht verschiedene Ansätze, um das Problem zu lösen.' },
              { num:'03', title:'Entscheidung', text:'Käufer wählt ein konkretes Angebot und prüft, ob es den Bedarf erfüllt.' },
            ] },
            { t:'heading', text:'Leitfragen je Phase' },
            { t:'cards', cols:3, items:[
              { title:'Bewusstsein', text:'Wie beschreiben Käufer ihre Herausforderung? Was sind die Folgen der Untätigkeit?' },
              { title:'Überlegung', text:'Welche Lösungskategorien werden geprüft? Wie werden Vor- und Nachteile abgewogen?' },
              { title:'Entscheidung', text:'Nach welchen Kriterien wird bewertet? Wer ist an der Entscheidung beteiligt?' },
            ] },
            { t:'note', text:'Sei ein Guide, kein Verkäufer: Begleite Käufer durch den gesamten Prozess und setze ihre Reise an erste Stelle.' },
          ] },
          { eyebrow:'Zusammenfassung', title:'Recap & Aufgabe', blocks:[
            { t:'cards', cols:2, items:[
              { title:'01 · Inbound Sales erklärt', text:'Inbound stellt den Käufer statt den Verkaufsprozess in den Mittelpunkt.' },
              { title:'02 · Käufer im Fokus', text:'Ziel ist echter Mehrwert für den Käufer, nicht reines Verkaufen.' },
              { title:'03 · Vier Phasen lernen', text:'Identifizieren, Kontakt, Erkunden und Beraten strukturieren den Prozess.' },
              { title:'04 · Wert für Käufer schaffen', text:'Verkäufer werden zum Berater durch die gesamte Buyer\'s Journey.' },
            ] },
            { t:'task', label:'Aufgabe · Task Sheet 2.3.1', title:'Inbound-Leads identifizieren & ansprechen', goals:[
              'Inbound-Leads identifizieren: einen Buyer-Persona-Check durchführen und mindestens drei reale Leads recherchieren, die zum Profil passen – inklusive vermuteter Probleme.',
              'Kontaktaufnahme entwerfen: eine erste Nachricht schreiben und verfeinern – kürzer, ohne Entschuldigung, mit einer offenen statt geschlossenen Frage.',
              'Für jeden Lead individuell personalisieren und die Kontaktaufnahme dokumentieren.',
              'Bedürfnisse erkunden: offene Fragen fürs Erstgespräch, Kernbotschaften und Antworten auf mögliche Einwände vorbereiten.',
            ] },
          ] },
        ],
      },

      '2.3.2': {
        hero: { eyebrow:'Kapitel 2.3.2 · Lektion 2', title:'Inbound Lead Strategie & Datenerfassung', desc:'Warum klassische Kaltakquise beim modernen Käufer nicht mehr zieht, wie du Leads nach Interessen kategorisierst und personalisierte Inhalte vorschlägst – und wie Leads aus Formular, Import oder Handarbeit sauber im CRM landen.', chips:['Modul 2 · Inbound Sales: Digitaler Vertriebsprozess','≈ 90 Minuten','Task Sheet 2.3.2'] },
        sections: [
          { eyebrow:'Abschnitt 01', title:'Die Inbound-Philosophie', lead:'Veraltete Kaltakquise trifft auf einen Käufer, der längst selbst recherchiert.', pill:'01 · Inbound-Philosophie', blocks:[
            { t:'cards', cols:2, items:[
              { title:'Veraltete Methoden', text:'Kalte, unpersönliche E-Mails und unerwünschte Voicemails führen zu desinteressierten Leads.' },
              { title:'Verhalten moderner Käufer', tone:'teal', text:'Bevorzugen Online-Recherche, ignorieren Kaltakquiseanrufe und löschen unerwünschte Nachrichten.' },
            ] },
            { t:'note', text:'Traditionelle Kaltakquise ist zunehmend ineffektiv – neue Strategien sind notwendig.' },
            { t:'heading', text:'Der persönliche Ansatz von Inbound Sales' },
            { t:'checklist', items:[
              { title:'Personalisierte Ansprache', text:'Beginne mit einer Nachricht, die auf den Kontext des Käufers abgestimmt ist.' },
              { title:'Angebot passend zur Awareness-Phase', text:'Mache ein Angebot, das zur aktuellen Phase der Käuferreise passt.' },
              { title:'Verständnis für den Käufer entwickeln', text:'Höre aktiv zu und biete Hilfe an, wo du kannst.' },
            ] },
            { t:'cards', cols:3, items:[
              { title:'Menschlich sein', text:'Ein empathischer und persönlicher Geschäftsansatz.' },
              { title:'Hilfreich sein', tone:'teal', text:'Insights und Orientierung in jeder Phase der Käuferreise bieten.' },
              { title:'Ganzheitlich denken', text:'Konsistenter Service für Unbekannte, Interessenten und Kunden.' },
            ] },
          ] },
          { eyebrow:'Abschnitt 02', title:'Leads nach Interessen kategorisieren', lead:'Ein Inbound Lead kommt aktiv auf dein Unternehmen zu – die Kanäle dafür sind vielfältig.', pill:'02 · Leads kategorisieren', blocks:[
            { t:'quote', label:'Definition', text:'„Ein Inbound Lead ist ein Kontakt, der aktiv auf das Unternehmen zukommt, auf Inbound-Marketing-Maßnahmen reagiert und freiwillig seine Kontaktdaten angibt.“' },
            { t:'heading', text:'Klassische Inbound-Lead-Kanäle' },
            { t:'cards', cols:4, items:[
              { big:'55 %', text:'der Marketer sehen die eigene Website als effektivsten Kanal für Lead-Generierung.' },
              { big:'67 %', bigTone:'accent', text:'mehr Leads pro Monat generieren Unternehmen mit Blog gegenüber solchen ohne.' },
              { big:'7x', text:'mehr Leads bei 30+ Landing Pages gegenüber nur 1–5.' },
              { big:'61 %', text:'der Marketer setzen SEO als oberste Priorität für Inbound Marketing.' },
            ] },
            { t:'cards', cols:4, items:[
              { title:'Webinare', text:'73 % der B2B-Marketer sehen sie als beste Methode für hochwertige Leads.' },
              { title:'Content-Downloads', text:'80 % der B2B-Käufer lesen White Papers für ihre Kaufentscheidung.' },
              { title:'Chatbots & Live-Chat', text:'40 % höhere Konversionsrate durch Live-Chat auf der Website.' },
              { title:'Analytische Tools', text:'42 % der Unternehmen nutzen CRM-Systeme für Lead-Management.' },
            ] },
            { t:'note', text:'Käuferinteressen verstehen: Kategorien definieren, Probleme auflisten, Website-Inhalte verknüpfen, Käuferaktionen beobachten – und interessenspezifische Inhalte für den Outreach nutzen.' },
          ] },
          { eyebrow:'Abschnitt 03', title:'Inbound Lead Strategie nach Interessen', lead:'Am Beispiel von FitLife: fünf Schritte von der Problemliste zum personalisierten Angebot.', pill:'03 · Strategie nach Interessen', blocks:[
            { t:'flow', tone:'teal', cols:5, noMirror:true, steps:[
              { num:'01', title:'Probleme auflisten', text:'Die Hauptprobleme identifizieren, die dein Unternehmen für Kunden löst.' },
              { num:'02', title:'Interessenskategorien definieren', text:'Käuferinteressen in klare Kategorien einteilen.' },
              { num:'03', title:'Website-Inhalte verknüpfen', text:'Inhalte auf der Website mit den Problemen der Kunden verbinden.' },
              { num:'04', title:'Käuferaktionen zuordnen', text:'Beobachten, welche Aktion zu welchem Interesse gehört.' },
              { num:'05', title:'Inhalte vorschlagen', text:'Interessenspezifische Inhalte für den nächsten Kontakt entwickeln.' },
            ] },
            { t:'heading', text:'FitLife: personalisierte Fitness- und Ernährungsprodukte' },
            { t:'cards', cols:2, items:[
              { title:'Probleme, die FitLife löst', text:'Individuelle Ernährungsbedürfnisse, Mangel an Motivation, Zeitmangel, fehlende Fachkenntnis.' },
              { title:'Interessenskategorien', tone:'teal', text:'Fitnessziele, Ernährung und Diät, Motivation und Coaching, Zeitmanagement.' },
            ] },
            { t:'cards', cols:4, items:[
              { title:'Fitnessziele', text:'Trainingspläne passend zu den Zielen der Kunden.' },
              { title:'Ernährung', text:'Rezepte, Ernährungstipps und Rabattangebote für Supplements.' },
              { title:'Motivation', text:'Erfolgsgeschichten und Coaching-Angebote.' },
              { title:'Zeitmanagement', text:'15-minütige Workouts und gesunde Snacks für unterwegs.' },
            ] },
          ] },
          { eyebrow:'Abschnitt 04', title:'Vom Kanal ins CRM: Daten erfassen & importieren', lead:'Fünf Wege führen Leads und ihre Daten ins CRM.', pill:'04 · Daten erfassen', blocks:[
            { t:'cards', cols:5, items:[
              { title:'Manuelle Erfassung', text:'Einzeln von Hand erfasst – auch mobil.' },
              { title:'Bulk-Import', text:'Viele Datensätze auf einmal per CSV oder Excel.' },
              { title:'Formulare', text:'Besucher tragen sich selbst ein.' },
              { title:'Kommunikationskanäle', text:'E-Mail, Chat, Meeting-Links.' },
              { title:'Technische Wege', text:'Tracking, Ads, API und Anreicherung.' },
            ] },
            { t:'table', head:['Vorname','Nachname','E-Mail','Firma'], rows:[
              ['Heike','Müller','h.mueller@fresko.de','Fresko Markt'],
              ['Gerd','Sommer','g.sommer@fresko.de','Fresko Markt'],
            ] },
            { t:'note', text:'Eine Zeile pro Datensatz, eindeutige Spaltenüberschriften – und die E-Mail-Adresse als Schlüssel: An ihr erkennt HubSpot Duplikate.' },
            { t:'checklist', items:[
              { title:'Kontakt manuell anlegen', text:'CRM > Kontakte öffnen, „Kontakt erstellen“, Kernfelder ausfüllen – E-Mail als eindeutiger Schlüssel – speichern und mit dem Unternehmen verknüpfen.' },
              { title:'Import starten', text:'Datei vorbereiten, Import starten, Spalten auf Eigenschaften mappen, prüfen und abschließen – Duplikate werden über die E-Mail erkannt.' },
              { title:'Formular einrichten', text:'Formularfelder werden automatisch zu Eigenschaften, Quelle und Formular werden vermerkt – sofort sichtbar und bearbeitbar.' },
            ] },
          ] },
          { eyebrow:'Zusammenfassung', title:'Recap & Aufgabe', blocks:[
            { t:'cards', cols:4, items:[
              { title:'01 · Inbound-Philosophie', text:'Inbound zieht Kunden mit wertvollen Inhalten an, statt sie durch Werbung zu stören.' },
              { title:'02 · Leads kategorisieren', text:'Segmentiere Leads nach Interessen, um gezielter auf ihre Bedürfnisse einzugehen.' },
              { title:'03 · Personalisierte Strategie', text:'Angepasste Inhalte steigern die Relevanz und sprechen die Bedürfnisse der Leads direkt an.' },
              { title:'04 · Daten erfassen & importieren', text:'Fünf Wege bringen Leads und ihre Daten zuverlässig ins CRM.' },
            ] },
            { t:'task', label:'Aufgabe · Task Sheet 2.3.2', title:'Datenerfassung, Import & Formulare in HubSpot', goals:[
              'Datenerfassung recherchieren: die fünf Wege vergleichen, wie Leads und Daten ins CRM gelangen.',
              'Kontakte & Unternehmen importieren: eine Beispiel-Importdatei vorbereiten und den Import durchführen.',
              'Formular bauen & Leads gewinnen: ein Formular mit Kernfeldern anlegen, das Leads automatisch als Kontakt anlegt.',
            ] },
          ] },
        ],
      },

      '2.3.3': {
        hero: { eyebrow:'Kapitel 2.3.3 · Lektion 3', title:'Zielkunden definieren', desc:'Wie du aus einem riesigen Zielmarkt die richtigen Leads herausfilterst: ideale Kundenprofile aufbauen, Käufer-Personas ableiten – und beides am Beispiel Tech4Kids in der Praxis anwenden.', chips:['Modul 2 · Inbound Sales: Digitaler Vertriebsprozess','≈ 90 Minuten','Task Sheet 2.3.3'] },
        sections: [
          { eyebrow:'Abschnitt 01', title:'Zielkunden identifizieren', lead:'Die meisten Verkäufer finden ihren Zielmarkt leicht – die guten Leads darin zu finden, ist die eigentliche Herausforderung.', pill:'01 · Zielkunden', blocks:[
            { t:'quote', text:'„Denke an die Kunden, die am meisten von deinem Angebot profitiert haben. Wie waren sie davor? Das sind die Menschen, die du identifizieren möchtest.“' },
            { t:'heading', text:'Herausforderung bei der Leadsuche' },
            { t:'cards', cols:3, items:[
              { title:'Schlechte Lead-Suche', text:'Verkäufer sammeln oft wahllos Kontakte, kaufen Listen oder suchen breit auf LinkedIn.' },
              { title:'Fehlende Organisation', tone:'teal', text:'Sie springen vorschnell in die Kontaktphase mit einer generischen Lösung für alle.' },
              { title:'Planloses Ansprechen', text:'Leads werden ohne Strategie kontaktiert – oft einfach alphabetisch.' },
            ] },
            { t:'note', text:'Inbound Sales fokussiert sich auf Personen, die bereits Interesse haben, dein Produkt zu kaufen.' },
            { t:'checklist', items:[
              { title:'Frühe Recherche', text:'Käufer beginnen ihre Lösungssuche lange vor dem Kontakt mit Verkäufern.' },
              { title:'Käufer verstehen', text:'Finde heraus, was sie bereits wissen und wo sie Hilfe benötigen.' },
              { title:'Systematisch vorgehen', text:'Identifiziere gezielt Käufer, die bereits recherchieren, und engagiere dich frühzeitig.' },
            ] },
          ] },
          { eyebrow:'Abschnitt 02', title:'Ideale Kundenprofile', lead:'Ein Ideal Customer Profile ist der erste Schritt, bevor daraus Personas entstehen.', pill:'02 · Kundenprofile', blocks:[
            { t:'table', head:['Frage','B2B','B2C'], rows:[
              ['Wirtschaftliche Faktoren','Jahresumsatz, Mitarbeiteranzahl, Kundenanzahl','Einkommen, Bildung, Haushaltsgröße'],
              ['Zeitlicher Rahmen','Phasen der Unternehmensentwicklung','Lebensphasen der Verbraucher'],
              ['Marktsegmente','Branche oder vertikale Märkte','Beruf, Interessen, Lebensstil'],
              ['Geografie','Bestimmte Regionen oder Sprachen','Bestimmte Regionen oder Sprachen'],
              ['Rechtliche Anforderungen','Standards, die Käufer ausschließen können','Standards, die Käufer ausschließen können'],
            ] },
            { t:'note', text:'Halte es einfach: Wähle zunächst 2–3 Schlüsselmerkmale, beginne mit einem Basisprofil und verfeinere es kontinuierlich.' },
            { t:'heading', text:'Übung: Zielkundenprofil für Tech4Kids' },
            { t:'cards', cols:2, items:[
              { title:'Eltern als Zielgruppe', text:'Eltern von Kindern zwischen 6 und 12 Jahren, die sichere, leicht bedienbare Lern-Tablets suchen – budgetbewusst, aber bereit, in Qualität zu investieren.' },
              { title:'Bildungseinrichtungen', tone:'teal', text:'Grundschulen, die moderne, benutzerfreundliche Lernwerkzeuge suchen, um den Unterricht zu digitalisieren.' },
            ] },
          ] },
          { eyebrow:'Abschnitt 03', title:'Käufer-Personas definieren', lead:'Ein Zielkundenprofil, viele Personas – realistische Figuren machen die Zielgruppe greifbar.', pill:'03 · Käufer-Personas', blocks:[
            { t:'quote', label:'Definition', text:'„Eine Käufer-Persona ist eine halb-fiktive Darstellung deines idealen Kunden, basierend auf realen Daten zu Demografie, Verhaltensmustern, Motivationen und Zielen.“' },
            { t:'cards', cols:2, items:[
              { title:'Marco, 40 Jahre · Alleinerziehender Vater', text:'Sucht ein erschwingliches, pädagogisch wertvolles Lern-Tablet, das einfach in den Alltag passt.' },
              { title:'Lisa, 36 Jahre · Elternteil', tone:'teal', text:'Berufstätige Mutter zweier Kinder – sucht ein sicheres Tablet, das ihre Kinder selbstständig nutzen können.' },
            ] },
            { t:'checklist', items:[
              { title:'Starte einfach', text:'Beginne mit nur 1–2 Hauptmerkmalen und erstelle zunächst nur eine Persona.' },
              { title:'Verfeinere nach und nach', text:'Arbeite mit Kollegen zusammen, füge Details hinzu und definiere das Profil vollständig.' },
              { title:'Erweitere bei Bedarf', text:'Füge weitere Personas erst hinzu, wenn es wirklich nötig ist – zu viele auf einmal helfen nicht.' },
            ] },
            { t:'note', text:'Ideales Kundenprofil beschreibt deinen Zielmarkt allgemein – Käufer-Personas definieren die spezifischen Menschen darin.' },
          ] },
          { eyebrow:'Zusammenfassung', title:'Recap & Aufgabe', blocks:[
            { t:'cards', cols:4, items:[
              { title:'01 · Zielkunden identifizieren', text:'Finde die Kunden, die am meisten von deinem Produkt profitieren.' },
              { title:'02 · Ideale Kundenprofile erstellen', text:'Definiere klare Merkmale deines idealen Kunden für gezieltere Strategien.' },
              { title:'03 · Käufer-Personas nutzen', text:'Erstelle realistische Personas, um Bedürfnisse und Verhalten besser zu verstehen.' },
              { title:'04 · Strategische Ausrichtung', text:'Richte Marketing & Vertrieb gezielt auf dein Zielpublikum aus.' },
            ] },
            { t:'task', label:'Aufgabe · Task Sheet 2.3.3', title:'Zielkundenprofil in die Prospect-Recherche übersetzen', goals:[
              'ICP in Suchkriterien übersetzen: dein ideales Kundenprofil in konkrete Filterkriterien für die Leadsuche umwandeln.',
              'Prospects recherchieren & im CRM anlegen: passende Unternehmen finden und als Kontakte erfassen.',
              'Trigger Events recherchieren: aktuelle Ereignisse bei deinen Prospects identifizieren, die auf Bedarf hindeuten.',
              'Priorisieren & nächste Schritte anlegen: die Prospects nach Passgenauigkeit ordnen und die nächsten Aufgaben festlegen.',
            ] },
          ] },
        ],
      },

      '2.3.4': {
        hero: { eyebrow:'Kapitel 2.3.4 · Lektion 4', title:'Kontaktaufnahme mit Inbound Leads', desc:'Vom vollständigen CRM-Datensatz zum ersten Gespräch: Deals und Pipeline verstehen, mit Inbound-Leads richtig umgehen, warum Geschwindigkeit über den Erfolg entscheidet – und wie Trigger-Events und ein sauberes Follow-up-System mehr Termine bringen.', chips:['Modul 2 · Inbound Sales: Digitaler Vertriebsprozess','≈ 90 Minuten','Task Sheet 2.3.4'] },
        sections: [
          { eyebrow:'Abschnitt 01', title:'Deals & Pipeline im CRM', lead:'Ein Deal ist eine konkrete Verkaufschance – erst wenn Kontakt, Unternehmen und Deal verknüpft sind, laufen alle Aktivitäten an einem Ort zusammen.', pill:'01 · Deals & Pipeline', blocks:[
            { t:'quote', text:'„Ein Deal ist eine konkrete Verkaufschance: ein mögliches Geschäft mit einem Kontakt und seinem Unternehmen – mit eigenem Wert und eigenem Fortschritt.“' },
            { t:'flow', tone:'teal', cols:4, steps:[
              { num:'01', title:'Name vergeben', text:'Konvention „[Unternehmen] – Erstkontakt“ – sofort erkennbar, worum es geht.' },
              { num:'02', title:'Kontakt & Unternehmen zuordnen', text:'Beide Verknüpfungen direkt beim Anlegen setzen.' },
              { num:'03', title:'Betrag schätzen', text:'Ein realistischer erster Wert reicht – er wird später präzisiert.' },
              { num:'04', title:'Stage setzen', text:'Pipeline wählen und mit „Termin vereinbart“ starten.' },
            ] },
            { t:'note', text:'Die Lifecycle-Phase hängt am Kontakt (Lead → Marketing Qualified → Sales Qualified → Opportunity → Kunde), die Deal-Stage hängt am Deal – beide laufen parallel, aber unabhängig.' },
            { t:'checklist', items:[
              { title:'Zuständigkeiten klären', text:'„Für Deal zuständiger Mitarbeiter“ und „Für Unternehmen zuständiger Mitarbeiter“ sollten zusammenpassen – nach Region, Branche oder Auslastung.' },
            ] },
          ] },
          { eyebrow:'Abschnitt 02', title:'Arbeiten mit Inbound Leads', lead:'Der Lead hat sich gemeldet – dein Bezugspunkt ist seine Aktion, deine Aufgabe ist Geschwindigkeit.', pill:'02 · Inbound Leads', blocks:[
            { t:'dialog', turns:[
              { speaker:'Max · Vertrieb', tone:'accent', text:'Hallo Sabine, hier ist Max von Müller Recruiting. Du hast heute unser E-Book heruntergeladen: „Tipps zur Rekrutierung von Ingenieurtalenten.“' },
              { speaker:'Sabine · Lead', tone:'teal', text:'Stimmt, ich erinnere mich.' },
              { speaker:'Max · Vertrieb', tone:'accent', text:'Was genau wolltest du dazu wissen?' },
            ] },
            { t:'note', text:'Stelle offene Fragen, um den Bedarf zu ermitteln, und biete hilfreiche Unterstützung an.' },
            { t:'cards', cols:2, items:[
              { title:'E-Mail-Antworten', text:'Antwortet ein Lead auf deine Mail, zeigt das echtes Interesse – vereinbare direkt ein Gespräch.' },
              { title:'Telefonantworten', tone:'teal', text:'Ruft ein Lead auf deine Voicemail zurück, nutze das, um direkt in den Gesprächsprozess einzusteigen.' },
            ] },
          ] },
          { eyebrow:'Abschnitt 03', title:'Der Einfluss von Antwortzeiten', lead:'Timing ist alles: Wer zuerst reagiert, gewinnt oft den Lead.', pill:'03 · Antwortzeiten', blocks:[
            { t:'cards', cols:3, items:[
              { big:'42 Std.', text:'durchschnittliche B2B-Reaktionszeit auf Inbound Leads.' },
              { big:'38 %', bigTone:'accent', text:'der qualifizierten Leads antworten nie.' },
              { big:'4,3 Tage', text:'dauert im Schnitt die Terminvereinbarung.' },
            ] },
            { t:'note', text:'Stellt euch vor, ihr geht in einen Apple Store und werdet erst gebeten, ein Formular auszufüllen, statt Hilfe zu bekommen. So behandeln viele B2B-Unternehmen ihre Leads.' },
            { t:'cards', cols:2, items:[
              { big:'100x', title:'wahrscheinlicher, eine Verbindung herzustellen', text:'wenn du in unter 5 Minuten antwortest, statt eine Stunde zu warten.' },
              { big:'21x', title:'wahrscheinlicher, zu qualifizieren', tone:'teal', text:'wenn du in unter 5 Minuten antwortest und den Lead in eine Gelegenheit umwandelst.' },
            ] },
          ] },
          { eyebrow:'Abschnitt 04', title:'Trigger, Verbindungen & Follow-ups', lead:'Wenn kein Formular vorliegt: Trigger-Events und gemeinsame Kontakte liefern den Aufhänger, ein System hält das Nachfassen am Laufen.', pill:'04 · Trigger & Follow-up', blocks:[
            { t:'cards', cols:2, items:[
              { title:'Trigger Events', text:'Neue Stellenangebote, Pressemitteilungen, Übernahmen, Expansion – Anzeichen, dass du sofortigen Mehrwert bieten kannst.' },
              { title:'Gemeinsame Verbindungen', tone:'teal', text:'Eine Person, die du und dein Lead beide kennt, hebt dich vom Fremden zum Bekannten.' },
            ] },
            { t:'table', head:['Tag','Kanal'], rows:[
              ['1','Anruf + E-Mail'],['3','E-Mail'],['5','LinkedIn'],['7','E-Mail'],['10','Anruf + E-Mail'],['14','LinkedIn'],['21','E-Mail'],['28','Anruf + E-Mail'],
            ] },
            { t:'note', text:'Mindestens 7 Touchpoints, über mehrere Kanäle, mit wechselndem Inhalt: Geschäftswert zeigen, Einblicke bieten, bilden statt pitchen, Nachrichten teilen.' },
          ] },
          { eyebrow:'Zusammenfassung', title:'Recap & Aufgabe', blocks:[
            { t:'cards', cols:4, items:[
              { title:'01 · Antwortzeiten', text:'Schnelle Reaktion auf Leads erhöht die Erfolgschancen erheblich.' },
              { title:'02 · Deals & Pipelines im CRM', text:'Jeder Lead wird als Deal geführt – die Deal-Stage zeigt den Fortschritt, die Lifecycle-Phase die Beziehung.' },
              { title:'03 · Trigger & Verbindungen', text:'Trigger-Events und gemeinsame Kontakte machen die Ansprache persönlich und relevant.' },
              { title:'04 · Follow-up-System', text:'Touchpoints planen, Kanäle variieren, Inhalte anpassen und beharrlich bleiben.' },
            ] },
            { t:'task', label:'Aufgabe · Task Sheet 2.3.4', title:'Vom Formular-Lead zum ersten Termin', goals:[
              'Formular-Leads sichten, vervollständigen und mit dem passenden Unternehmen verknüpfen.',
              'Deals anlegen, mit Kontakt und Unternehmen verbinden und in der richtigen Pipeline-Stufe verorten.',
              'Den Unterschied zwischen Lifecycle-Phase und Deal-Stage verstehen und beide Werte sicher anwenden.',
              'Eine persönliche Erstansprache mit Bezug auf die Formular-Aktion formulieren und in HubSpot protokollieren.',
            ] },
          ] },
        ],
      },

      '2.3.6': {
        hero: { eyebrow:'Kapitel 2.3.6 · Lektion 6', title:'Cold E-Mail & Erstkontakt aus HubSpot', desc:'Von der Prospect-Liste zur ersten Cold E-Mail: die Anatomie einer Mail, die eine Antwort statt einen Verkauf sucht – und wie Templates, Token und Snippets in HubSpot die Umsetzung beschleunigen.', chips:['Modul 2 · Inbound Sales: Digitaler Vertriebsprozess','≈ 90 Minuten','Task Sheet 2.3.6'] },
        sections: [
          { eyebrow:'Abschnitt 01', title:'Vom Inbound-Kontakt zum Cold Outreach', lead:'Beim Inbound antwortest du auf eine Aktion, beim Cold Outreach lieferst du den Bezugspunkt selbst.', pill:'01 · Cold Outreach', blocks:[
            { t:'cards', cols:2, items:[
              { title:'Inbound (Woche 1)', text:'Der Lead hat sich gemeldet. Dein Bezugspunkt ist seine Aktion, deine Aufgabe ist Geschwindigkeit.' },
              { title:'Cold Outreach (diese Woche)', tone:'teal', text:'Du meldest dich zuerst. Deinen Bezugspunkt lieferst du selbst – aus Recherche, Trigger-Events und Persona.' },
            ] },
            { t:'note', text:'In beiden Fällen willst du kein Geschäft abschließen, sondern ein Gespräch beginnen.' },
            { t:'checklist', items:[
              { title:'Berechtigtes Interesse', text:'Je passender dein Angebot zum Geschäft des Empfängers, desto vertretbarer die Ansprache.' },
              { title:'Klare Absenderkennung', text:'Echter Name, echtes Unternehmen, echte Signatur – keine gekauften Massenlisten.' },
              { title:'Abmeldung respektieren', text:'Ein Opt-out oder ein klares Nein gilt sofort und dauerhaft.' },
              { title:'Qualität schlägt Masse', text:'Zehn recherchierte Mails schlagen tausend kopierte – rechtlich und in der Antwortquote.' },
            ] },
          ] },
          { eyebrow:'Abschnitt 02', title:'Anatomie der Cold E-Mail', lead:'Vier Bausteine, maximal 120 Wörter – das Ziel ist eine Antwort, kein Pitch.', pill:'02 · Anatomie', blocks:[
            { t:'cards', cols:4, items:[
              { title:'Betreff', text:'3 bis 5 Wörter, Mehrwert zuerst – keine Clickbait-Floskeln.' },
              { title:'Öffner', text:'Ein konkreter Bezugspunkt zeigt: keine Massenmail.' },
              { title:'Mehrwert', text:'Genau eine Idee oder Ressource, die sofort hilft – kein Produktpitch.' },
              { title:'CTA', text:'Genau eine Frage, die das Gespräch startet.' },
            ] },
            { t:'quote', label:'Kravio-Beispiel', text:'„Hallo Frau Vogel, Ihr Beitrag im PDL-Forum zum Ausfallmanagement hat mich zum Nachdenken gebracht. Dazu habe ich eine 2-Seiten-Checkliste. Lohnt ein kurzer Austausch, Mittwoch oder Donnerstag?“' },
            { t:'checklist', items:[
              { title:'Käufer im Fokus', text:'Erwähne den Empfänger doppelt so oft wie dich selbst – „Sie“ schlägt „wir“.' },
              { title:'Mit einer Frage enden', text:'Jede Mail endet mit genau einer gezielten Frage.' },
              { title:'Persönlicher Stil', text:'Schreib wie ein Mensch, nicht wie eine Broschüre.' },
            ] },
            { t:'note', text:'Merksatz: Hook, Relevanz, Wert, CTA – in dieser Reihenfolge, ohne Umwege.' },
          ] },
          { eyebrow:'Abschnitt 03', title:'Umsetzung in HubSpot', lead:'Templates, Token und Snippets sparen Tipparbeit – persönlich wird es durch dich.', pill:'03 · HubSpot-Werkzeuge', blocks:[
            { t:'cards', cols:3, items:[
              { title:'Nachrichtenvorlagen', text:'Deine beste Mail wird zur Vorlage unter CRM > Nachrichtenvorlagen – Zeit bleibt für Personalisierung.' },
              { title:'Token', tone:'teal', text:'Platzhalter wie {{contact.firstname}} füllt HubSpot automatisch – den echten Bezugspunkt lieferst nur du.' },
              { title:'Snippets', text:'Bewährte Textbausteine per Hashtag abrufen – auch in Notizen, Tasks und Tickets.' },
            ] },
            { t:'note', text:'Die Leere-Token-Falle: Fehlt der Wert im Datensatz, bleibt die Lücke sichtbar – vor dem Senden immer die Vorschau prüfen.' },
            { t:'checklist', items:[
              { title:'Senden aus dem Kontakt', text:'Im Aktivitätsfeed „E-Mail senden“, Vorlage wählen, personalisieren, senden – die Timeline protokolliert automatisch.' },
            ] },
          ] },
          { eyebrow:'Abschnitt 04', title:'Testen, Messen & Nachfassen', lead:'Eine Variable pro Version, dann vergleichen.', pill:'04 · Testen & Nachfassen', blocks:[
            { t:'cards', cols:3, items:[
              { title:'Niedrige Öffnungsrate', text:'→ Betreff testen.' },
              { title:'Geöffnet, keine Antwort', tone:'teal', text:'→ Mehrwert und CTA schärfen.' },
              { title:'Keine Klicks', text:'→ Angebot und Link prüfen.' },
            ] },
            { t:'note', text:'Regel: Eine Variable ändern, eine Runde abwarten, Erkenntnis in die Vorlage zurückschreiben.' },
            { t:'checklist', items:[
              { title:'Follow-up als Task', text:'Direkt nach dem Senden: Fälligkeit plus 5 Tage, Typ E-Mail, Ziel in der Beschreibung – nie „nur nachfragen“.' },
            ] },
          ] },
          { eyebrow:'Zusammenfassung', title:'Recap & Aufgabe', blocks:[
            { t:'cards', cols:4, items:[
              { title:'01 · Cold ist nicht kalt im Ton', text:'Du meldest dich zuerst, mit echtem Bezugspunkt, klarer Absenderkennung und Respekt vor dem Nein.' },
              { title:'02 · Anatomie sitzt', text:'Betreff, Öffner, Mehrwert, eine CTA-Frage – maximal 120 Wörter.' },
              { title:'03 · HubSpot-Werkzeuge', text:'Templates sparen Tipparbeit, Token füllen Felder, Snippets liefern Bausteine.' },
              { title:'04 · Testen & Nachfassen', text:'Eine Variable pro Version, Follow-up als Task mit neuem Mehrwert.' },
            ] },
            { t:'task', label:'Aufgabe · Task Sheet 2.3.6', title:'Cold E-Mail bauen, testen & nachfassen', goals:[
              'Erstelle deine Cold E-Mail als Template mit mindestens drei Token und versende sie aus dem Kontakt.',
              'Bewerte die Mail aus Empfängersicht und lege eine V2 mit genau einer geänderten Variable an.',
              'Baue eine Snippet-Bibliothek auf und setze sie am zweiten Lead ein.',
              'Lege Follow-up-Tasks an und nutze die Timeline: Alles landet im CRM.',
            ] },
          ] },
        ],
      },

      '2.3.7': {
        hero: { eyebrow:'Kapitel 2.3.7 · Lektion 7', title:'Cold Calling: Vorbereitung & Durchführung mit HubSpot', desc:'Das Telefon als direktester Kanal: die ersten 20 Sekunden, ein Pitch unter 30 Sekunden, der Umgang mit Einwänden und Voicemail – und wie jeder Call sauber im CRM landet.', chips:['Modul 2 · Inbound Sales: Digitaler Vertriebsprozess','≈ 90 Minuten','Task Sheet 2.3.7'] },
        sections: [
          { eyebrow:'Abschnitt 01', title:'Warum das Telefon?', lead:'Sofortiges Feedback und echter Dialog – das kann keine Mail.', pill:'01 · Warum das Telefon', blocks:[
            { t:'cards', cols:2, items:[
              { title:'Sofortiges Feedback', text:'Am Telefon hörst du in Sekunden, ob dein Thema trifft.' },
              { title:'Echter Dialog', tone:'teal', text:'Du kannst nachfragen, präzisieren und Einwände direkt behandeln.' },
            ] },
            { t:'note', text:'Ein Cold Call dauert maximal 5 Minuten. Erfolg heißt: ein vereinbarter nächster Schritt, nicht der Verkauf.' },
            { t:'checklist', items:[
              { title:'Zuhören schlägt reden', text:'Du prüfst, ob ein Problem da ist, das du lösen kannst.' },
              { title:'Auch ein Nein ist ein Ergebnis', text:'Sauber dokumentiert spart es dir und dem Lead Zeit.' },
            ] },
          ] },
          { eyebrow:'Abschnitt 02', title:'Die ersten 20 Sekunden & dein Pitch', lead:'Klarer Absender, Erlaubnisfrage, Bezugspunkt – dann ein Pitch unter 30 Sekunden.', pill:'02 · Die ersten 20 Sekunden', blocks:[
            { t:'flow', tone:'teal', cols:3, steps:[
              { num:'01', title:'Klar sagen, wer dran ist', text:'Name und Unternehmen ohne Umwege.' },
              { num:'02', title:'Erlaubnis holen', text:'Eine geschlossene Frage verwandelt Störung in Gespräch.' },
              { num:'03', title:'Bezugspunkt nennen', text:'Deine Mail, ein Trigger-Event oder ein Forumsbeitrag.' },
            ] },
            { t:'quote', label:'Elevator-Pitch-Formel', text:'„Ich helfe [Zielgruppe], die [Problem] hat, [Ergebnis] zu erreichen – mit [Angebot].“ Höchstens 30 Sekunden, keine Fachbegriffe, ein konkretes Ergebnis.' },
            { t:'dialog', turns:[
              { speaker:'Jonas · Kravio', tone:'accent', text:'Guten Tag Frau Vogel, Jonas Weber von Kravio. Passt es gerade ganz kurz? Ich hatte Ihnen gestern zum Ausfallmanagement geschrieben. Wir helfen Pflegegruppen, Dienstpläne in Minuten statt Stunden zu bauen.' },
              { speaker:'Einstiegsfrage', tone:'teal', text:'Wie lösen Sie kurzfristige Ausfälle heute?' },
            ] },
          ] },
          { eyebrow:'Abschnitt 03', title:'Einwände & Voicemail', lead:'Ein Einwand ist kein Angriff, sondern Interesse mit Bedenken.', pill:'03 · Einwände & Voicemail', blocks:[
            { t:'checklist', items:[
              { title:'Ruhig bleiben', text:'Ein Einwand ist Interesse mit Bedenken, kein Angriff.' },
              { title:'Verständnis zeigen', text:'„Verstehe ich gut, gerade deshalb rufe ich an …“ öffnet – „Ja, aber …“ macht zu.' },
              { title:'Offen nachfragen', text:'„Woran liegt es genau?“ hält den Dialog am Leben.' },
            ] },
            { t:'cards', cols:3, items:[
              { title:'„Keine Zeit“', text:'Wie viel Zeit kostet Sie die Dienstplanung pro Woche? Wenn es mehr als eine Stunde ist, lohnt ein 15-Minuten-Termin.' },
              { title:'„Kein Bedarf“', tone:'teal', text:'Darf ich fragen, wie Sie kurzfristige Ausfälle heute lösen?' },
              { title:'„Schicken Sie Unterlagen“', text:'Damit ich das Passende schicke: der Ablauf oder ein Praxisbeispiel? Und wann darf ich nachfassen?' },
            ] },
            { t:'note', text:'Voicemail unter 20 Sekunden: Name, ein Satz Relevanz, Rückrufnummer, konkreter nächster Schritt – sonst nichts.' },
          ] },
          { eyebrow:'Abschnitt 04', title:'Protokollieren in HubSpot', lead:'Die Timeline ist das Gedächtnis deines Vertriebs.', pill:'04 · Protokollieren', blocks:[
            { t:'cards', cols:2, items:[
              { title:'Anruf protokollieren', text:'Richtung, Datum und Uhrzeit, Ergebnis, Notiz – zu finden im Aktivitätsfeed jedes Kontakts.' },
              { title:'Follow-up & Selbstreflexion', tone:'teal', text:'Follow-up-Task mit Fälligkeit anlegen, dann zwei Sätze: Was lief gut, was mache ich beim nächsten Call anders?' },
            ] },
            { t:'checklist', items:[
              { title:'Best Practices für den Call', text:'Leitfaden bereitlegen, aufstehen, lächeln – man hört es wirklich am Telefon.' },
            ] },
          ] },
          { eyebrow:'Zusammenfassung', title:'Recap & Aufgabe', blocks:[
            { t:'cards', cols:4, items:[
              { title:'01 · Termin statt Verkauf', text:'Maximal 5 Minuten, Ziel ist der nächste Schritt.' },
              { title:'02 · Die ersten 20 Sekunden', text:'Klarer Absender, Erlaubnisfrage, Bezugspunkt, dann Pitch und offene Frage.' },
              { title:'03 · Einwände & Voicemail', text:'Verständnis, offene Rückfrage, nächster Schritt – Voicemail unter 20 Sekunden.' },
              { title:'04 · Alles ins CRM', text:'Anruf protokollieren mit Ergebnis-Label, Notiz und Follow-up-Task.' },
            ] },
            { t:'task', label:'Aufgabe · Task Sheet 2.3.7', title:'Call-Prep-Playbook & echter Cold Call', goals:[
              'Baue dein Call-Prep-Playbook mit Pitch, Fragen und Einwand-Antworten.',
              'Führe einen vollständigen Cold Call mit Peer-Lead durch und zeichne ihn auf.',
              'Protokolliere den Call im CRM: Ergebnis-Label, Notiz, Follow-up-Task.',
              'Reflektiere deine Aufnahme: Was mache ich beim nächsten Call anders?',
            ] },
          ] },
        ],
      },

      '2.3.8': {
        hero: { eyebrow:'Kapitel 2.3.8 · Lektion 8', title:'Sequenzen & Reaktionen', desc:'Warum Handarbeit beim Nachfassen scheitert, wie eine Sequenz aus fünf Bausteinen in HubSpot den Rhythmus übernimmt – und wie du jeden der sechs Antworttypen richtig behandelst, bis der Termin zum Deal wird.', chips:['Modul 2 · Inbound Sales: Digitaler Vertriebsprozess','≈ 90 Minuten','Task Sheet 2.3.8'] },
        sections: [
          { eyebrow:'Abschnitt 01', title:'Warum Sequenzen?', lead:'Leads versanden nicht am Interesse, sondern an fehlender Systematik.', pill:'01 · Warum Sequenzen', blocks:[
            { t:'cards', cols:4, items:[
              { title:'Kopf als Kalender', text:'Wer Follow-ups im Kopf behalten muss, vergisst sie – spätestens bei 30 offenen Leads.' },
              { title:'Inkonsistenz', text:'Mal Tag 2, mal Tag 9, mal gar nicht – der geplante Rhythmus zerfällt.' },
              { title:'Zeitfresser', text:'Jede Mail neu zu tippen kostet Minuten, die für Gespräche fehlen.' },
              { title:'Ergebnis', tone:'accent', text:'Leads versanden nicht am Interesse, sondern an fehlender Systematik.' },
            ] },
            { t:'note', text:'Die meisten Erstgespräche entstehen erst nach fünf und mehr Berührungspunkten – und die Antwortwahrscheinlichkeit sinkt mit jedem Tag Verzögerung.' },
          ] },
          { eyebrow:'Abschnitt 02', title:'Anatomie & Aufbau in HubSpot', lead:'Fünf Bausteine mit eingebautem Stopp – automatisiert wird der Takt, nie die Beziehung.', pill:'02 · Aufbau in HubSpot', blocks:[
            { t:'cards', cols:5, items:[
              { title:'Auto-E-Mail', text:'Läuft von selbst.' },
              { title:'Manuelle E-Mail', text:'Erinnert an stark personalisierte Nachrichten.' },
              { title:'Anruf-Aufgabe', text:'Landet in der Aufgabenliste.' },
              { title:'To-do', text:'Z. B. eine LinkedIn-Aktion.' },
              { title:'Wartezeit', text:'Hält den Rhythmus.' },
            ] },
            { t:'flow', tone:'teal', cols:5, noMirror:true, steps:[
              { num:'Tag 0', title:'Cold E-Mail', text:'Der erste Kontakt.' },
              { num:'Tag 2', title:'Call-Task', text:'Anruf-Aufgabe.' },
              { num:'Tag 4', title:'Follow-up', text:'Mit neuem Praxisbeispiel.' },
              { num:'Tag 6', title:'LinkedIn', text:'Kommentar oder Like.' },
              { num:'Tag 8', title:'Break-up', text:'Lässt die Tür offen.' },
            ] },
            { t:'note', text:'Antwortet der Lead oder bucht ein Meeting, endet die Sequenz automatisch – keine Auto-Mail nach dem „Ja, gern!“.' },
          ] },
          { eyebrow:'Abschnitt 03', title:'Reaktionen: Die sechs Antworttypen', lead:'Jeder Typ hat eine beste Reaktion – schnell, durchdacht und immer von Hand.', pill:'03 · Sechs Antworttypen', blocks:[
            { t:'cards', cols:3, items:[
              { title:'Interessiert', text:'Kurz bedanken, eine Zusatzinfo – und sofort den Termin anbieten.' },
              { title:'Frage / Einwand', tone:'teal', text:'Kurz und ehrlich beantworten, dann die Gegenfrage stellen und den Termin anbieten.' },
              { title:'„Melden Sie sich später“', text:'Wiedervorlage konkret machen und sofort eine Aufgabe mit Datum anlegen.' },
              { title:'Nicht zuständig', text:'Bedanken, richtigen Kontakt erfragen, neuen Kontakt mit Empfehlungs-Bezug anschreiben.' },
              { title:'Nein / Abmeldung', tone:'teal', text:'Respektvoll akzeptieren und den Kontakt sauber austragen.' },
              { title:'Keine Antwort / Bounce', text:'Die Sequenz arbeitet bis zum Break-up weiter – Bounces sofort prüfen.' },
            ] },
            { t:'note', text:'Eine Antwort ist ein offenes Zeitfenster: Antworte am selben Arbeitstag, aber lieber 30 Minuten später durchdacht als sofort schlampig.' },
          ] },
          { eyebrow:'Abschnitt 04', title:'Vom Reply zum Deal & CRM-Disziplin', lead:'Termin steht = Deal anlegen. Nicht früher, nicht später.', pill:'04 · Reply zu Deal', blocks:[
            { t:'checklist', items:[
              { title:'Termin wasserdicht machen', text:'Zwei Optionen oder Meeting-Link, Kalendereinladung sofort, Erinnerung am Vortag.' },
              { title:'Deal anlegen', text:'Termin steht = Deal anlegen, in der Phase „Termin vereinbart“ – der ersten Stufe der Pipeline.' },
              { title:'Lead-Status pflegen', text:'Neu → Kontaktversuch → Verbunden → Termin geplant – nach jeder Reaktion aktualisieren.' },
            ] },
            { t:'cards', cols:2, items:[
              { title:'Häufige Fehler', text:'Alles automatisieren, Enrollment ohne Recherche, zu spät auf Antworten reagiert, Termin ohne Deal.' },
              { title:'Prioritäten', tone:'teal', text:'Gebuchte Termine absichern, warme Signale verwerten, Pipeline nachfüllen.' },
            ] },
          ] },
          { eyebrow:'Zusammenfassung', title:'Recap & Aufgabe', blocks:[
            { t:'cards', cols:4, items:[
              { title:'01 · Sequenz-System', text:'Fünf Bausteine mit Auto-Stopp machen deinen Kontaktplan zum verlässlichen System.' },
              { title:'02 · Sechs Antworttypen', text:'Jeder Antworttyp hat eine beste Reaktion – schnell und immer von Hand.' },
              { title:'03 · Reply zu Deal & Disziplin', text:'Der Termin wird zum Deal in „Termin vereinbart“ – Protokolle und Aufgaben halten alles sichtbar.' },
              { title:'04 · Messen & Optimieren', text:'Öffnungs-, Antwort- und Meeting-Rate zeigen den Hebel: eine Variable ändern, eine Runde abwarten, lernen.' },
            ] },
            { t:'task', label:'Aufgabe · Task Sheet 2.3.8', title:'Sequenz aufbauen, Reaktionen auswerten', goals:[
              'Baue deine 5-Steps-Sequenz mit E-Mails, Call- und LinkedIn-Task in HubSpot und rolle sie auf zwei Leads aus.',
              'Werte die Reaktionen über die Kontakt-Timeline aus und teile die Kontakte begründet in drei Gruppen ein.',
              'Richte deinen Meeting-Link mit zwei Pflichtfragen ein und halte die Deal-Stages deiner Pipeline aktuell.',
              'Buche Qualifizierungsgespräche für bereite Leads und setze die Deal-Phase auf „Termin vereinbart“.',
            ] },
          ] },
        ],
      },

      '2.3.9': {
        hero: { eyebrow:'Kapitel 2.3.9 · Lektion 9', title:'Das Qualifizierungsgespräch (GCP-TCI-BA)', desc:'Ein Framework für die Phase Erkunden: Herausforderungen, Ziele und Pläne des Kunden verstehen, Zeitplan und Konsequenzen klären – und am Ende wissen, ob Budget und Entscheidungsbefugnis für einen Abschluss vorhanden sind.', chips:['Modul 2 · Inbound Sales: Digitaler Vertriebsprozess','≈ 90 Minuten','Task Sheet 2.3.9'] },
        sections: [
          { eyebrow:'Abschnitt 01', title:'Qualifizierungs-Frameworks', lead:'Strukturierte Methoden zur Bewertung von Leads – für eine einheitliche Sprache im Vertriebsteam.', pill:'01 · Frameworks', blocks:[
            { t:'note', text:'Frameworks helfen bei der Priorisierung von Verkaufschancen: effizientere Ressourcennutzung, höhere Abschlussquoten, bessere Vorhersagbarkeit.' },
            { t:'table', head:['Framework','Fokus','Stärke'], rows:[
              ['GCP-TCI-BA','Umfassende Kundenanalyse','Tiefes Verständnis der Kundensituation'],
              ['BANT','Schnelle Lead-Qualifizierung (Budget, Authority, Need, Timeline)','Einfachheit und Effizienz'],
              ['FORD','Small Talk und Beziehungsaufbau (Family, Occupation, Recreation, Dreams)','Universelle Gesprächsthemen'],
            ] },
            { t:'heading', text:'Das GCP-TCI-BA-Framework im Überblick' },
            { t:'cards', cols:4, items:[
              { title:'Challenge & Goal', text:'Welche Herausforderung will der Kunde überwinden, welches Ziel erreichen?' },
              { title:'Plan', tone:'teal', text:'Wie plant der Kunde, seine Herausforderung zu überwinden?' },
              { title:'Timeline, Consequences, Implications', text:'Bis wann, was passiert bei Nichthandeln, was bei Erfolg?' },
              { title:'Budget & Authority', text:'Was ist der Kunde bereit zu investieren, und wer entscheidet?' },
            ] },
          ] },
          { eyebrow:'Abschnitt 02', title:'Herausforderungen, Ziele & Pläne (CGP)', lead:'Am Beispiel Netflix: von der Herausforderung zum erfolgreichen Plan.', pill:'02 · CGP', blocks:[
            { t:'flow', tone:'teal', cols:4, steps:[
              { num:'01', title:'Herausforderung', text:'Begrenzte Verfügbarkeit und physische Ausleihe in Videotheken.' },
              { num:'02', title:'Ziel', text:'Flexibles Filmangebot ohne physische Einschränkungen.' },
              { num:'03', title:'Plan', text:'Einführung von Online-DVD-Verleih und später Streaming.' },
              { num:'04', title:'Erfolg', text:'Revolution des Heimkinos – heute einer der größten Streaming-Anbieter weltweit.' },
            ] },
            { t:'checklist', items:[
              { title:'Herausforderungen finden', text:'Offene Fragen stellen: „Welche Schwierigkeiten begegnen Ihnen bei …?“' },
              { title:'Ziele aufdecken', text:'„Was möchten Sie in einem Jahr erreicht haben? Wie sieht Erfolg für Sie aus?“' },
              { title:'Pläne verstehen', text:'Zeigen die Denkweise des Kunden und offenbaren mögliche Lücken – Ansatzpunkte für deine Lösung.' },
            ] },
            { t:'cards', cols:3, items:[
              { title:'Mehr Geld verdienen', text:'Umsatzsteigerung, Marktanteil vergrößern.' },
              { title:'Geld sparen', tone:'teal', text:'Kostenreduzierung, Effizienzsteigerung.' },
              { title:'Risiken vermeiden', text:'Compliance sicherstellen, Reputationsschutz.' },
            ] },
          ] },
          { eyebrow:'Abschnitt 03', title:'Zeitplan, Konsequenzen & Implikationen (TCI)', lead:'Ein klarer Zeitplan beschleunigt Entscheidungen – zeige die Kosten des Wartens und den Wert des Handelns.', pill:'03 · TCI', blocks:[
            { t:'quote', text:'„Ein klarer Zeitrahmen hilft, den Entscheidungsprozess zu strukturieren und beschleunigt den Abschluss.“' },
            { t:'cards', cols:2, items:[
              { title:'Negative Konsequenzen', text:'49 % der Verkäufer verlieren Deals aufgrund von verzögerten Entscheidungen.' },
              { title:'Positive Implikationen', tone:'teal', text:'Schnellere Zielerreichung, Wettbewerbsvorteil und langfristiger Erfolg.' },
            ] },
            { t:'checklist', items:[
              { title:'Dringlichkeit aufzeigen', text:'„Was passiert, wenn das Problem in 3 Monaten noch besteht?“' },
              { title:'Zeitplan erstellen', text:'Klare Fristen setzen und den Prozess in Etappen mit festen Zielen teilen.' },
              { title:'Regelmäßige Follow-ups', text:'Wöchentliche Check-ins halten den Prozess am Laufen.' },
            ] },
          ] },
          { eyebrow:'Abschnitt 04', title:'Budget & Entscheidungsbefugnis (BA)', lead:'Ohne Budget und die richtige Ansprechperson wird aus dem besten Gespräch kein Abschluss.', pill:'04 · Budget & Authority', blocks:[
            { t:'cards', cols:3, items:[
              { title:'Budget', text:'Die finanziellen Mittel, die einem potenziellen Kunden zur Verfügung stehen.' },
              { title:'Budgetfreundliche Angebote', tone:'teal', text:'Modulare, skalierbare Lösungen mit klarem ROI, wenn das Budget begrenzt ist.' },
              { title:'Entscheidungsbefugnis', text:'Wer trifft die endgültige Kaufentscheidung – und wer beeinflusst sie nur?' },
            ] },
            { t:'table', head:['Rolle im Buying Center','Funktion'], rows:[
              ['Initiator','Startet den Kaufprozess, indem er einen Bedarf erkennt.'],
              ['Influencer','Beeinflusst den Kaufprozess durch Meinungen und Empfehlungen.'],
              ['Decider','Trifft die endgültige Kaufentscheidung.'],
              ['Buyer','Führt den Kauf durch, inklusive Verhandlung und Vertrag.'],
              ['User','Verwendet das gekaufte Produkt oder die Dienstleistung.'],
              ['Gatekeeper','Kontrolliert den Informationsfluss im Kaufprozess.'],
            ] },
            { t:'note', text:'Schlüsselfragen: Wer hat die Budgetverantwortung? Wer nutzt das Produkt? Gibt es mehrere Entscheidungsträger?' },
          ] },
          { eyebrow:'Zusammenfassung', title:'Recap & Aufgabe', blocks:[
            { t:'cards', cols:4, items:[
              { title:'01 · Qualifizierungs-Framework', text:'GCP-TCI-BA gibt deinem Gespräch Struktur und liefert ein vollständiges Bild deines Kunden.' },
              { title:'02 · Herausforderungen, Ziele & Pläne', text:'Verstehe erst die Probleme, Ziele und Pläne deines Kunden, bevor du eine Lösung anbietest.' },
              { title:'03 · Zeitplan & Konsequenzen', text:'Kläre, bis wann dein Kunde handeln muss und was ihn das Zögern kostet.' },
              { title:'04 · Budget & Entscheidungsbefugnis', text:'Ohne Budget und die richtige Ansprechperson wird aus dem besten Gespräch kein Abschluss.' },
            ] },
            { t:'task', label:'Aufgabe · Task Sheet 2.3.9', title:'Qualifizierungsgespräch mit GCP-TCI-BA führen', goals:[
              'Das GCP-TCI-BA-Framework verstehen und auf einen eigenen Lead anwenden.',
              'Einen Gesprächsleitfaden erstellen und den passenden Deal anlegen.',
              'Ein Qualifizierungsgespräch führen und im CRM protokollieren.',
              'Das Gespräch reflektieren: Was lief gut, was würdest du beim nächsten Mal anders machen?',
            ] },
          ] },
        ],
      },

      '2.3.11': {
        hero: { eyebrow:'Kapitel 2.3.11 · Lektion 11', title:'Solution Selling – Lösungsverkauf (Recap)', desc:'Ein „Power Freitag" zum Auffrischen: Warum die Frage „Wie kann ich helfen?" mehr verkauft als die Frage „Was kann ich verkaufen?" – und wie du das in der Praxis anwendest.', chips:['Modul 2 · Inbound Sales: Digitaler Vertriebsprozess','≈ 60 Minuten','Recap · Woche 3'] },
        sections: [
          { eyebrow:'Abschnitt 01', title:'Was ist Solution Selling?', lead:'Nicht das Produkt steht im Mittelpunkt, sondern die Lösung für das Problem des Kunden.', pill:'01 · Definition', blocks:[
            { t:'note', text:'Ziel heute: das Wissen der letzten zwei Wochen wiederholen und festigen.' },
            { t:'quote', text:'„Frag nicht: Was kann ich verkaufen? Sondern: Wie kann ich helfen?"' },
            { t:'cards', cols:2, items:[
              { title:'Klassisches Verkaufen', text:'Ausgangspunkt ist das Produkt – der Verkäufer präsentiert Funktionen und sucht passende Kunden dafür.' },
              { title:'Solution Selling', tone:'teal', text:'Ausgangspunkt ist das Problem des Kunden – das Produkt ist nur ein Baustein der Lösung.' },
            ] },
            { t:'note', text:'Denk nicht in Produkten – denk in Ergebnissen für den Kunden.' },
          ] },
          { eyebrow:'Abschnitt 02', title:'Solution Selling anwenden', lead:'Am Beispiel eines Kunden, der noch mit Excel arbeitet, wird der Ansatz konkret.', pill:'02 · Anwendung', blocks:[
            { t:'note', text:'Beispiel: Das Unternehmen nutzt noch Excel, macht viele Fehler und verliert Zeit. Es wünscht sich eine einfache Lösung mit Automatisierung. Aufgabe: Du willst Solution Selling anwenden – nicht einfach „HubSpot zeigen". Wie würdest du das Gespräch beginnen? Welche Fragen stellst du zuerst?' },
            { t:'checklist', items:[
              { title:'Recherche vor dem Gespräch', text:'LinkedIn, Unternehmenswebseiten und Tools wie ChatGPT liefern Hintergrundwissen zu Branche, Projekten und Herausforderungen.' },
              { title:'Bedarf vor Lösung', text:'Erst die konkrete Herausforderung verstehen, dann erst zeigen, wie dein Produkt sie löst.' },
            ] },
          ] },
          { eyebrow:'Abschnitt 03', title:'Vom Gespräch zum Abschluss', lead:'Wer aufmerksam zuhört, erkennt Kaufsignale – und leitet ruhig in den Abschluss über.', pill:'03 · Abschluss', blocks:[
            { t:'cards', cols:2, items:[
              { title:'Nutzen zusammenfassen', text:'Erinnerung an den konkreten Mehrwert: „Sie sparen 5 Stunden pro Woche – Ihre Kommunikation läuft flüssiger."' },
              { title:'Kaufsignale erkennen', tone:'teal', text:'Fragen wie „Wie lange dauert die Einführung?" zeigen Interesse – jetzt sanft in den Abschluss überleiten.' },
            ] },
            { t:'note', text:'Der Abschluss ist kein „Hard Sell", sondern der logische, entspannte nächste Schritt, wenn alles passt: „Sollen wir gleich die nächsten Schritte festhalten?"' },
          ] },
          { eyebrow:'Zusammenfassung', title:'Recap & Aufgabe', blocks:[
            { t:'cards', cols:4, items:[
              { title:'01 · Frag nach dem Problem', text:'Solution Selling beginnt mit der Frage „Wie kann ich helfen?", nicht mit dem Produkt.' },
              { title:'02 · Recherche zahlt sich aus', text:'LinkedIn, Webseite und KI-Tools liefern das Hintergrundwissen für ein zielgerichtetes Gespräch.' },
              { title:'03 · Ergebnisse statt Features', text:'Zeig dem Kunden, was er am Ende davon hat – nicht, was das Produkt alles kann.' },
              { title:'04 · Kaufsignale nutzen', text:'Konkrete Nachfragen sind die Einladung, ruhig in den Abschluss überzuleiten.' },
            ] },
            { t:'task', label:'Aufgabe · Übung', title:'Solution Selling am Excel-Kunden anwenden', goals:[
              'Überlege, mit welcher Frage du das Gespräch mit dem Excel-Kunden eröffnest.',
              'Formuliere drei Fragen, die seine eigentliche Herausforderung sichtbar machen.',
              'Leite daraus ab, welchen konkreten Nutzen du in Zahlen zusammenfassen würdest.',
            ] },
          ] },
        ],
      },

      '2.3.12': {
        hero: { eyebrow:'Kapitel 2.3.12 · Lektion 12', title:'Personalisierte Verkaufspräsentationen', desc:'Käufer erwarten heute maßgeschneiderte Ansprache statt Standardfolien. Wie du mit CRM-Daten, einer klaren Struktur und ein paar Handlungstipps jede Präsentation persönlich machst.', chips:['Modul 2 · Inbound Sales: Digitaler Vertriebsprozess','≈ 60 Minuten'] },
        sections: [
          { eyebrow:'Abschnitt 01', title:'Warum Personalisierung zählt', lead:'Zahlen zeigen: Käufer erwarten heute, dass Unternehmen auf sie eingehen.', pill:'01 · Ausgangslage', blocks:[
            { t:'note', text:'71 % der Käufer möchten, dass Unternehmen personalisierte Interaktionen bieten – z. B. auf sie zugeschnittene Inhalte (wisernotify.com).' },
            { t:'note', text:'Agenda: Tools zur Personalisierung (CRM, Canva, HubSpot & Co.), Best Practices & Beispiele erfolgreicher Präsentationen sowie Daten & Trends zum digitalen Kaufverhalten.' },
          ] },
          { eyebrow:'Abschnitt 02', title:'Personalisierung mit CRM-Systemen', lead:'Das CRM ist der Dreh- und Angelpunkt jeder individuellen Präsentation.', pill:'02 · CRM als Basis', blocks:[
            { t:'note', text:'Ein CRM speichert alle wichtigen Kundeninfos zentral – von der Branche über die letzten Gespräche bis zu den Zielen des Kunden.' },
            { t:'note', text:'Praxisbeispiel: Zalando, Europas größter Online-Modehändler, sucht eine bessere Kundenmanagement-Lösung, um Kundendaten zentral zu bündeln und die Kundenbindung durch persönlichere Kommunikation zu verbessern. Aufgabe: Was muss die Präsentation für Zalando auf jeden Fall berücksichtigen? Wie würdest du sie aufbauen?' },
          ] },
          { eyebrow:'Abschnitt 03', title:'Handlungstipps für Vorbereitung & Durchführung', lead:'Mit der SCQA-Methode und ein paar festen Gewohnheiten wird jede Präsentation persönlicher.', pill:'03 · In der Praxis', blocks:[
            { t:'checklist', items:[
              { title:'Kunden-Check', text:'Vor jedem Termin die wichtigsten Punkte zum Ansprechpartner checken: Website-News, LinkedIn-Profil, CRM-Notizen.' },
              { title:'Agenda mit Kundenfokus', text:'Präsentationsstruktur entlang der SCQA-Methode planen: Situation, Complication (Problem), Question, Answer.' },
              { title:'Personalisierungs-Bausteine', text:'Folien-Elemente vorbereiten, die sich leicht anpassen lassen: Kundenlogo und -name, Platzhalter für eine branchenspezifische Statistik.' },
            ] },
            { t:'cards', cols:3, items:[
              { title:'Dialog halten', text:'Zwischendurch nach der Sicht des Kunden fragen („Trifft das Ihren Bedarf?") und spontan anpassen.' },
              { title:'Auf den Punkt', tone:'teal', text:'Maximal drei Kernpunkte pro Folie, keine Textlawinen – stattdessen Beispiele und Storytelling des Kunden nutzen.' },
              { title:'Call-to-Action anpassen', text:'Konkrete, zum Kunden passende nächste Schritte statt eines generischen „Demo anfordern".' },
            ] },
          ] },
          { eyebrow:'Zusammenfassung', title:'Recap & Aufgabe', blocks:[
            { t:'cards', cols:4, items:[
              { title:'01 · Käufer erwarten Personalisierung', text:'71 % der Käufer wünschen sich zugeschnittene Interaktionen – Standardfolien reichen nicht mehr.' },
              { title:'02 · Das CRM liefert die Basis', text:'Alle Kundeninfos zentral im CRM sind die Grundlage jeder individuellen Präsentation.' },
              { title:'03 · SCQA gibt Struktur', text:'Situation, Complication, Question, Answer führt konsequent zur Perspektive des Kunden.' },
              { title:'04 · Wenig, aber gezielt', text:'Drei Kernpunkte pro Folie und ein maßgeschneiderter Call-to-Action wirken mehr als jede Textlawine.' },
            ] },
            { t:'task', label:'Aufgabe · Übung', title:'Präsentation für Zalando skizzieren', goals:[
              'Recherchiere fiktiv, welche Informationen zu Zalando in eine personalisierte Präsentation gehören.',
              'Baue die Agenda nach der SCQA-Methode auf.',
              'Formuliere einen Call-to-Action, der zum konkreten Anliegen von Zalando passt.',
            ] },
          ] },
        ],
      },

      '2.3.13': {
        hero: { eyebrow:'Kapitel 2.3.13 · Lektion 13', title:'Erfolgreiche Abschlüsse herbeiführen', desc:'Abschlusstechniken sind kein Druckmittel, sondern der Moment, in dem du den Kunden aktiv zur Entscheidung führst – mit dem richtigen Timing statt mit Druck.', chips:['Modul 2 · Inbound Sales: Digitaler Vertriebsprozess','≈ 60 Minuten'] },
        sections: [
          { eyebrow:'Abschnitt 01', title:'Was sind Abschlusstechniken?', lead:'Eine gezielte Frage am richtigen Moment entscheidet, ob ein gutes Gespräch auch zum Abschluss führt.', pill:'01 · Definition', blocks:[
            { t:'note', text:'Definition: eine gezielte Frage oder Aussage, die den Kunden aktiv zur Kaufentscheidung führt – z. B. „Sollen wir den Vertrag aufsetzen?"' },
            { t:'cards', cols:2, items:[
              { title:'Kein Druckmittel', text:'Abschlusstechniken sind keine Manipulation – der richtige Moment und gutes Timing sind entscheidend.' },
              { title:'Warum wichtig?', tone:'teal', text:'Ohne Abschlussversuch endet ein gutes Gespräch oft im Nichts – Techniken helfen, den Deal sicher und positiv abzuschließen.' },
            ] },
            { t:'quote', text:'„Top-Verkäufer überzeugen nicht – sie begleiten Entscheidungen."' },
          ] },
          { eyebrow:'Abschnitt 02', title:'Kaufsignale erkennen', lead:'Bevor du abschließt, brauchst du das richtige Signal – Körpersprache und konkrete Nachfragen zeigen es.', pill:'02 · Signale', blocks:[
            { t:'checklist', items:[
              { title:'Kaufsignale erkennen', text:'Achte auf Körpersprache und konkrete Nachfragen, z. B. „Wie schnell können Sie liefern?"' },
              { title:'Einwände sind Wegweiser', text:'Einwände sind keine Absagen, sondern Hinweise, die nach Klärung verlangen und oft selbst ein Kaufsignal sind.' },
            ] },
            { t:'note', text:'Ein wirksames Werkzeug ist die „Ja-Kette": Mehrere kleine Zusagen im Gesprächsverlauf schaffen ein psychologisches Commitment und erleichtern das finale „Ja".' },
          ] },
          { eyebrow:'Abschnitt 03', title:'Praxisfälle', lead:'Zwei typische Situationen zum Üben: der zögernde Software-Interessent und der unentschlossene Versicherungskunde.', pill:'03 · Übung', blocks:[
            { t:'cards', cols:2, items:[
              { title:'Software per Videocall', text:'Der Interessent ist grundsätzlich interessiert und hat den Preis akzeptiert, zögert aber noch. Welche Abschlusstechnik würdest du wählen?' },
              { title:'Versicherungsberatung', tone:'teal', text:'Ein junger Familienvater braucht eigentlich eine Absicherung, zögert aber weiter. Was gibt ihm die Sicherheit, jetzt zuzustimmen?' },
            ] },
            { t:'note', text:'Nach der Abschlussfrage gilt: Stille aushalten. Sie ist ein einfaches, aber wirksames psychologisches Werkzeug.' },
          ] },
          { eyebrow:'Zusammenfassung', title:'Recap & Aufgabe', blocks:[
            { t:'cards', cols:4, items:[
              { title:'01 · Keine Manipulation', text:'Abschlusstechniken sind Timing, kein Druck – sie begleiten eine Entscheidung, die der Kunde ohnehin trifft.' },
              { title:'02 · Signale lesen', text:'Körpersprache und konkrete Nachfragen zeigen, wann der richtige Moment für den Abschluss ist.' },
              { title:'03 · Die Ja-Kette', text:'Kleine Zusagen im Gesprächsverlauf machen das finale „Ja" leichter.' },
              { title:'04 · Stille aushalten', text:'Nach der Abschlussfrage nicht selbst die Stille füllen – sie gehört dem Kunden.' },
            ] },
            { t:'task', label:'Aufgabe · Übung', title:'Abschlusstechniken auf beide Praxisfälle anwenden', goals:[
              'Wähle für den zögernden Software-Interessenten eine passende Abschlusstechnik und formuliere die Frage.',
              'Wähle für den Versicherungskunden eine andere Technik und begründe, warum sie hier besser passt.',
              'Überlege, welches Kaufsignal in beiden Fällen jeweils den Anstoß zum Abschluss gibt.',
            ] },
          ] },
        ],
      },

      '2.3.14': {
        hero: { eyebrow:'Exkurs 2.3.14 · Kapitel 2.3', title:'KI-Tools im digitalen Vertrieb anwenden', desc:'Von ChatGPT über Gamma bis zu HubSpot Breeze: ein praktischer Überblick, welche KI-Tools im Vertriebsalltag helfen, wie gutes Prompting funktioniert – und wo KI an ihre Grenzen stößt.', chips:['Modul 2 · Inbound Sales: Digitaler Vertriebsprozess','≈ 60 Minuten','Exkurs'] },
        sections: [
          { eyebrow:'Abschnitt 01', title:'Praktische KI-Tools im Überblick', lead:'Für jede Aufgabe im Vertriebsalltag gibt es inzwischen ein passendes KI-Werkzeug.', pill:'01 · Werkzeugkasten', blocks:[
            { t:'cards', cols:2, items:[
              { title:'ChatGPT, Copilot, Claude', text:'Texte schreiben, recherchieren, Entwürfe für Mails oder Fragen erstellen.' },
              { title:'Gamma', tone:'teal', text:'Aus einem kurzen Prompt eine Präsentation oder ein Pitch-Deck erzeugen.' },
              { title:'Apollo & Clay', text:'Kontaktdatenbank, Prospecting und Datenanreicherung über viele Quellen.' },
              { title:'Fireflies, Fathom & HubSpot Breeze', tone:'teal', text:'Gespräche mitschreiben und KI direkt im CRM für Texte, Recherche und Datenpflege nutzen.' },
            ] },
          ] },
          { eyebrow:'Abschnitt 02', title:'Prompting: So sprichst du mit KI', lead:'Ein schwacher Prompt liefert einen schwachen Text – ein konkreter Prompt liefert einen brauchbaren.', pill:'02 · Prompting', blocks:[
            { t:'table', head:['Schwach','Stark'], rows:[
              ['„Schreib eine Mail."','„Du bist Vertriebler. Schreib eine kurze Erstansprache an einen Fertigungsleiter, mit offener Frage am Ende."'],
            ] },
            { t:'checklist', items:[
              { title:'Recherche', text:'„Fasse Website und LinkedIn von [Firma] in fünf Punkten zusammen."' },
              { title:'Erstansprache', text:'„Schreib eine kurze, persönliche Mail an [Rolle] bei [Firma] zu [Thema], mit offener Frage am Ende."' },
            ] },
          ] },
          { eyebrow:'Abschnitt 03', title:'KI in HubSpot mit Breeze', lead:'Seit 2024 bündelt HubSpot seine KI-Funktionen unter dem Namen Breeze – direkt an den eigenen CRM-Daten.', pill:'03 · Breeze', blocks:[
            { t:'cards', cols:3, items:[
              { title:'Breeze Assistant', text:'Der eingebaute Assistent schreibt Texte, recherchiert Kontakte und fasst Datensätze zusammen.' },
              { title:'Breeze Agents', tone:'teal', text:'Eigenständige Agenten recherchieren Leads, entwerfen Ansprache und pflegen Daten.' },
              { title:'Breeze Intelligence', text:'Datenanreicherung, Lead Scoring, Kaufabsicht und Forecasting.' },
            ] },
            { t:'note', text:'Praxisbeispiel: Der Assistant fasst den Verlauf eines Kontakts auf Wunsch in drei Sätzen zusammen.' },
          ] },
          { eyebrow:'Abschnitt 04', title:'Wo KI an Grenzen stößt', lead:'KI ist ein Werkzeug, kein Ersatz für Beziehungsarbeit – drei Grenzen solltest du kennen.', pill:'04 · Grenzen', blocks:[
            { t:'checklist', items:[
              { title:'Halluzinationen', text:'KI erfindet manchmal plausibel klingende Fakten – immer prüfen.' },
              { title:'Kein echtes Verstehen', text:'KI kennt deinen Kunden nicht so wie du. Die Beziehung bleibt deine Aufgabe.' },
              { title:'Nur so gut wie die Daten', text:'Schlechte Daten führen zu schlechten Ergebnissen.' },
            ] },
          ] },
          { eyebrow:'Zusammenfassung', title:'Recap & Aufgabe', blocks:[
            { t:'cards', cols:4, items:[
              { title:'01 · Für jede Aufgabe ein Tool', text:'Von Recherche über Präsentationen bis zur Gesprächsnotiz gibt es passende KI-Werkzeuge.' },
              { title:'02 · Konkret prompten', text:'Rolle, Aufgabe und Kontext im Prompt liefern deutlich brauchbarere Ergebnisse.' },
              { title:'03 · Breeze arbeitet an deinen Daten', text:'HubSpots KI ist direkt im CRM verankert – von Recherche bis Nachbereitung.' },
              { title:'04 · Immer prüfen', text:'Halluzinationen, fehlendes Verständnis und schlechte Daten bleiben reale Grenzen.' },
            ] },
            { t:'task', label:'Aufgabe · Reflexion', title:'KI im eigenen Vertriebsalltag einsetzen', goals:[
              'Wähle eine Aufgabe aus deinem Vertriebsalltag, die dich am meisten Zeit kostet.',
              'Formuliere dafür einen konkreten Prompt nach dem Muster Rolle – Aufgabe – Kontext.',
              'Überlege, welches Ergebnis du in jedem Fall noch selbst prüfen würdest.',
            ] },
          ] },
        ],
      },

      '2.4.1': {
        hero: { eyebrow:'Kapitel 2.4.1 · Lektion 1', title:'Einführung in das Lead Management', desc:'Ein Lead ist wie ein neugieriger Messebesucher: interessiert, aber noch nicht überzeugt. Lead Management sorgt mit klaren Phasen dafür, dass daraus ein zahlender Kunde wird – und keine Chance verloren geht.', chips:['Modul 2 · Lead Management & -reporting','≈ 60 Minuten'] },
        sections: [
          { eyebrow:'Abschnitt 01', title:'Was ist ein Lead – und warum Lead Management?', lead:'Ohne Struktur gehen Chancen verloren. Lead Management bringt den Weg vom ersten Kontakt zum Abschluss in eine klare Reihenfolge.', pill:'01 · Grundlagen', blocks:[
            { t:'note', text:'Bildlich gesprochen: Ein Lead ist wie ein neugieriger Messebesucher, der an deinem Stand stehen bleibt – interessiert, aber noch nicht überzeugt.' },
            { t:'cards', cols:2, items:[
              { title:'Was ist Lead Management?', text:'Ein strukturierter Prozess, der den Weg vom ersten Kontakt bis zum Kauf steuert.' },
              { title:'Warum wichtig?', tone:'teal', text:'Ohne Struktur gehen Chancen verloren, der Vertrieb arbeitet ineffizient oder doppelt.' },
            ] },
            { t:'note', text:'Denk an einen Staffellauf: Der Lead ist der Staffelstab – du führst ihn gezielt durch jede Station bis ins Ziel, den Abschluss. Das Funnel-Prinzip gilt dabei immer: oben viele Kontakte, unten zahlende Kund:innen.' },
          ] },
          { eyebrow:'Abschnitt 02', title:'Die sechs Phasen des Lead Managements', lead:'Vom ersten Kontakt bis zum Abschluss durchläuft jeder Lead die gleichen Stationen.', pill:'02 · Prozess', blocks:[
            { t:'flow', tone:'teal', cols:3, steps:[
              { num:'01', title:'Lead-Generierung', text:'Wie beim Angeln: mit dem richtigen Köder (Mehrwert) ziehst du die passenden Leads an.' },
              { num:'02', title:'Qualifizierung & Segmentierung', text:'Wie Goldwaschen: die vielversprechenden „Goldnuggets" aus der Masse herausfiltern.' },
              { num:'03', title:'Lead Nurturing (Pflege)', text:'Wie Pflanzen gießen: regelmäßig pflegen, bis der Lead „reif für den Kauf" ist.' },
              { num:'04', title:'Lead Scoring (Bewertung)', text:'Leads objektiv nach Profil und Verhalten bewerten und priorisieren.' },
              { num:'05', title:'Routing & Übergabe an Sales', text:'Wie beim Staffellauf: Marketing übergibt den Lead als Staffelstab an Sales für den Endspurt.' },
              { num:'06', title:'Verkaufsabschluss (Conversion)', text:'Der qualifizierte Lead wird zum zahlenden Kunden – und übergibt an Customer Success.' },
            ] },
          ] },
          { eyebrow:'Abschnitt 03', title:'Praxisbeispiel: ACME Cloud', lead:'Der Unterschied zwischen chaotischem und strukturiertem Lead Management an einem Beispiel.', pill:'03 · Praxis', blocks:[
            { t:'cards', cols:2, items:[
              { title:'Vorher', text:'Frust im Team – Erfolge blieben aus, Leads gingen ohne System verloren.' },
              { title:'Nachher', tone:'teal', text:'Mit strukturiertem Lead Management und HubSpot: klare Phasen und Zuständigkeiten im CRM. Jeder Lead wird zentral erfasst, automatisch bewertet (Lead Scoring) und schnellstmöglich weiterbetreut.' },
            ] },
          ] },
          { eyebrow:'Zusammenfassung', title:'Recap & Aufgabe', blocks:[
            { t:'cards', cols:4, items:[
              { title:'01 · Struktur statt Zufall', text:'Lead Management verhindert, dass Leads „einfach verschwinden" – jeder Schritt hat einen Zweck.' },
              { title:'02 · Qualität vor Tempo', text:'Nicht jeder Lead braucht sofort einen Anruf – Priorisierung entscheidet über den Erfolg.' },
              { title:'03 · Marketing & Sales abstimmen', text:'Eine gemeinsame Lead-Definition vermeidet Reibungsverluste zwischen den Teams.' },
              { title:'04 · Dranbleiben', text:'Lead Management ist ein laufender Prozess – Inhalte, Prozesse und Tools regelmäßig prüfen und anpassen.' },
            ] },
            { t:'task', label:'Aufgabe · Reflexion', title:'Lead Management für dein eigenes Projekt', goals:[
              'Denke an dein eigenes Unternehmen bzw. Projekt: Wie könntest du Lead Management dort einführen?',
              'Welche ein bis zwei Phasen würdest du als Erstes angehen (z. B. Lead-Qualifizierungskriterien definieren oder ein E-Mail-Nurturing aufsetzen)?',
              'Was ist die größte Herausforderung dabei – und wo bräuchtest du eventuell Unterstützung?',
            ] },
          ] },
        ],
      },

      '2.4.2': {
        hero: { eyebrow:'Kapitel 2.4.2 · Lektion 2', title:'Übergabe und Qualifizierung von Leads', desc:'Zwischen Marketing und Vertrieb knirscht es oft, wenn niemand definiert hat, was ein „guter Lead" ist. Ein Service Level Agreement schafft gemeinsame Sprache, klare Zuständigkeiten und messbare Erwartungen.', chips:['Modul 2 · Lead Management & -reporting','≈ 75 Minuten'] },
        sections: [
          { eyebrow:'Abschnitt 01', title:'Marketing & Vertrieb – wer macht was?', lead:'Ohne gemeinsame Spielregeln wird aus zwei Richtungen schnell ein Gegeneinander statt ein gemeinsamer Sprint zum Kunden.', pill:'01 · Das Problem', blocks:[
            { t:'note', text:'Gemeinsames Ziel: Marketing und Vertrieb arbeiten zusammen für mehr Umsatz. Zentrale Frage: Wie wird aus zwei Richtungen ein gemeinsamer Sprint zum Kunden?' },
          ] },
          { eyebrow:'Abschnitt 02', title:'Die Lösung: Service Level Agreement (SLA)', lead:'Ein SLA ist eine schriftliche Vereinbarung zwischen Marketing und Vertrieb – wer liefert was, wann und wie.', pill:'02 · SLA', blocks:[
            { t:'cards', cols:3, items:[
              { title:'Gemeinsame Sprache & Ziele', text:'Begriffe wie „qualifizierter Lead" werden gemeinsam definiert, z. B. über BANT-Kriterien.' },
              { title:'Klare Zuständigkeiten', tone:'teal', text:'Marketing liefert z. B. 100 MQLs im Monat, Vertrieb verpflichtet sich zum Follow-up innerhalb von 24 Stunden.' },
              { title:'Messbare Erwartungen', text:'Statt „Ihr arbeitet die Leads nicht nach" gilt: 90 % der MQLs werden innerhalb eines Tages kontaktiert.' },
            ] },
          ] },
          { eyebrow:'Abschnitt 03', title:'Was gehört in ein SLA?', lead:'Drei Bausteine – Marketing-, Vertriebs-Verpflichtungen und der Übergabe-Prozess – machen die Vereinbarung konkret.', pill:'03 · Bausteine', blocks:[
            { t:'table', head:['Baustein','Inhalt'], rows:[
              ['Marketing-Verpflichtungen','Lead-Volumen und -Qualität nach definierten Kriterien, Nurturing noch nicht vertriebsreifer Leads, vollständige CRM-Dokumentation, monatliches Reporting.'],
              ['Vertriebs-Verpflichtungen','Reaktion innerhalb von 1 Werktag, mindestens 3 Kontaktversuche in der ersten Woche, Qualifizierung & Rückmeldung als SQL oder mit Absage-Grund.'],
              ['Übergabe & Feedback','Automatischer Lead-Handoff im CRM ab definiertem Score, klare Zuständigkeit, Feedback-Schleife zu abgelehnten Leads zurück ans Marketing.'],
            ] },
            { t:'note', text:'Eine Wartezeit von mehr als einem Tag senkt die Erfolgschance eines Kontaktversuchs um das bis zu 400-Fache.' },
          ] },
          { eyebrow:'Abschnitt 04', title:'Praxisbeispiel & Segmentierung', lead:'Ein B2B-SaaS-Anbieter zeigt, wie ein SLA konkret aussieht – ergänzt um die Sprache der Lifecycle-Stages.', pill:'04 · Praxis', blocks:[
            { t:'note', text:'Beispiel: Ein B2B-SaaS-Anbieter für Projektmanagement-Software liefert 100 MQLs pro Monat via HubSpot CRM, mit wöchentlichem Sync-Meeting freitags. Gemeinsames Ziel: 20 % SQL-Rate und 5 Neukunden pro Monat.' },
            { t:'checklist', items:[
              { title:'MQL', text:'Marketing Qualified Lead – passt zur Zielgruppe und hat Interaktion mit Marketing-Inhalten gezeigt.' },
              { title:'SQL', text:'Sales Qualified Lead – vom Vertrieb geprüft und für den aktiven Verkaufsprozess bereit.' },
              { title:'Lifecycle-Stages', text:'Lead → MQL → SQL → Opportunity zeigen im CRM den Reifegrad im Kaufprozess.' },
            ] },
          ] },
          { eyebrow:'Zusammenfassung', title:'Recap & Aufgabe', blocks:[
            { t:'cards', cols:4, items:[
              { title:'01 · SLA schafft Klarheit', text:'Eine schriftliche Vereinbarung beendet den Streit darüber, was ein „guter Lead" ist.' },
              { title:'02 · Beide Seiten liefern', text:'Marketing verpflichtet sich zu Menge & Qualität, Vertrieb zu Reaktionszeit & Rückmeldung.' },
              { title:'03 · Tempo entscheidet', text:'Je schneller der Kontakt nach dem MQL-Status, desto höher die Erfolgschance.' },
              { title:'04 · Ein CRM, ein Datensatz', text:'Gemeinsame Dashboards und automatisierte Übergaben halten beide Teams auf demselben Stand.' },
            ] },
            { t:'task', label:'Aufgabe · Reflexion', title:'Ein SLA für dein eigenes Projekt entwerfen', goals:[
              'Definiere gemeinsam, was in deinem Projekt einen „qualifizierten Lead" ausmacht.',
              'Lege eine Marketing-Verpflichtung (Volumen/Qualität) und eine Vertriebs-Verpflichtung (Reaktionszeit) fest.',
              'Beschreibe den Übergabe-Prozess: Wann und wie wandert ein Lead von Marketing zu Vertrieb?',
            ] },
          ] },
        ],
      },

      '2.4.3': {
        hero: { eyebrow:'Kapitel 2.4.3 · Lektion 3', title:'Lead Nurturing & segmentbezogene Inhalte', desc:'Nicht jeder Lead ist sofort kaufbereit. Lead Nurturing begleitet ihn mit den richtigen Inhalten zur richtigen Zeit durch die Buyer’s Journey – von „interessiert" zu „kaufbereit".', chips:['Modul 2 · Lead Management & -reporting','≈ 60 Minuten'] },
        sections: [
          { eyebrow:'Abschnitt 01', title:'Warum Lead Nurturing?', lead:'Wer Leads nicht pflegt, verschenkt Potenzial – wer sie systematisch begleitet, holt später den Abschluss.', pill:'01 · Definition', blocks:[
            { t:'note', text:'Definition: Leads werden systematisch an die Kaufentscheidung herangeführt und gepflegt – bis aus „interessiert" „kaufbereit" wird.' },
            { t:'cards', cols:2, items:[
              { title:'MQL vs. SQL', text:'MQL: interessiert und passend, aber noch nicht bereit. SQL: vertriebsreif und gesprächsbereit.' },
              { title:'Rolle des Nurturing', tone:'teal', text:'Führt MQLs durch gezielte Inhalte zu SQLs – statt zu früh zu verkaufen, wird erst Vertrauen aufgebaut.' },
            ] },
            { t:'note', text:'Jeder Touchpoint bringt Punkte. Ab dem Schwellenwert kippt der Lead von der Nurturing-Zone in den Status „Sales-ready" und wird übergeben.' },
          ] },
          { eyebrow:'Abschnitt 02', title:'Die Buyer’s Journey', lead:'Leads bewegen sich dynamisch durch drei Phasen – und jede Phase braucht ihre eigenen Inhalte.', pill:'02 · Phasen', blocks:[
            { t:'flow', tone:'teal', cols:3, steps:[
              { num:'01', title:'Awareness', text:'Der Lead erkennt ein Problem und sucht allgemeine Informationen. Inhalt: Blogartikel, Infografiken, Whitepaper.' },
              { num:'02', title:'Consideration', text:'Das Problem ist klar, der Lead vergleicht Lösungen und Anbieter. Inhalt: Webinare, Checklisten, Fallbeispiele.' },
              { num:'03', title:'Decision', text:'Der Lead ist fast kaufbereit und sucht letzte Argumente. Inhalt: Case Studies, Demos, Testimonials.' },
            ] },
            { t:'note', text:'Merke: Frühe Phase heißt neutral helfen, späte Phase heißt gezielt überzeugen – dieselbe Persona braucht in jeder Phase einen anderen Inhalt.' },
          ] },
          { eyebrow:'Abschnitt 03', title:'Praxisbeispiel: Persona „Teamleiter Tim"', lead:'Ein fiktives PM-Tool für KMU zeigt, wie ein Content-Plan entlang der drei Phasen aussieht.', pill:'03 · Praxis', blocks:[
            { t:'note', text:'Teamleiter Tim, 42, leitet ein zehnköpfiges Projektteam und kämpft täglich mit E-Mail-Chaos und einem Wirrwarr verschiedener Tools. In der Awareness-Phase erkennt er sein Problem gerade erst.' },
            { t:'table', head:['Phase','Content für Tim'], rows:[
              ['Awareness','Blogartikel „10 typische Projektfallen und wie man sie vermeidet" – spricht Tims Ineffizienzen an, ohne ein Produkt zu pitchen.'],
              ['Consideration','Webinar „Projektmanagement-Tools im Vergleich – welches passt zu meinem Team?"'],
              ['Decision','Case Study „Wie Firma Y die Projektlaufzeiten um 20 % verkürzte" plus Angebot einer kostenlosen 30-Tage-Testphase.'],
            ] },
          ] },
          { eyebrow:'Abschnitt 04', title:'Vertrauensaufbau, Do’s & Risiken', lead:'Nurturing lebt von Mehrwert und Konsequenz – ohne beides drohen Lead-Verlust und schwindendes Vertrauen.', pill:'04 · Umsetzung', blocks:[
            { t:'checklist', items:[
              { title:'Expertise zeigen', text:'Hilfreiche Inhalte statt Verkaufsdruck – du wirst als Berater auf Augenhöhe wahrgenommen.' },
              { title:'Konsistenz & Personalisierung', text:'Regelmäßiger Kontakt und auf Branche/Bedürfnisse zugeschnittene Inhalte schaffen Vertrauen.' },
              { title:'Mehrwert vor Werbung', text:'80 % hilfreicher Content, maximal 20 % Promotion.' },
            ] },
            { t:'note', text:'Risiko ohne Nurturing: Bis zu 80 % der Leads konvertieren nie, wenn keine weitere Betreuung erfolgt – ein großer Verlust an Potenzial.' },
          ] },
          { eyebrow:'Zusammenfassung', title:'Recap & Aufgabe', blocks:[
            { t:'cards', cols:4, items:[
              { title:'01 · Beziehung vor Verkauf', text:'Lead Nurturing pflegt Leads mit Mehrwert-Inhalten, bis sie kaufbereit sind.' },
              { title:'02 · Drei Phasen, drei Inhalte', text:'Awareness, Consideration und Decision brauchen jeweils einen anderen Content-Typ.' },
              { title:'03 · Segmentieren statt streuen', text:'Content pro Persona und Phase planen – eine Content-Matrix hilft dabei.' },
              { title:'04 · Ohne Pflege verliert man', text:'Bis zu 80 % der Leads gehen ohne Nurturing verloren.' },
            ] },
            { t:'task', label:'Aufgabe · Reflexion', title:'Content-Plan für eine eigene Persona', goals:[
              'Beschreibe eine Persona aus deinem eigenen Projekt in ein bis zwei Sätzen.',
              'Ordne ihr je einen Inhalt für Awareness, Consideration und Decision zu.',
              'Prüfe: Überwiegt in deinem Plan der Mehrwert klar gegenüber der Werbung?',
            ] },
          ] },
        ],
      },

      '2.4.4': {
        hero: { eyebrow:'Kapitel 2.4.4 · Lektion 4', title:'Lead Scoring in HubSpot', desc:'100 neue Leads, aber Zeit für nur 10 Anrufe – wie wählst du aus? Lead Scoring bewertet Leads objektiv nach Profil und Verhalten, statt aus dem Bauch heraus zu entscheiden.', chips:['Modul 2 · Lead Management & -reporting','≈ 60 Minuten'] },
        sections: [
          { eyebrow:'Abschnitt 01', title:'Warum Lead Scoring?', lead:'Ein objektives Punktesystem sagt dir, welche Leads wirklich Priorität haben.', pill:'01 · Idee', blocks:[
            { t:'note', text:'Lead Scoring ist eine Methode, Leads objektiv zu bewerten – basierend auf Profil und Verhalten. Wie ein Netflix-Ranking zeigt es dir automatisch die vielversprechendsten Kontakte.' },
            { t:'note', text:'Unternehmen mit Lead Scoring erzielen im Schnitt 77 % mehr ROI bei der Lead-Generierung.' },
          ] },
          { eyebrow:'Abschnitt 02', title:'Kriterien finden & Scoring-Modell bauen', lead:'Demografische Merkmale und Verhalten liefern die Bausteine für ein eigenes Punktesystem.', pill:'02 · Kriterien', blocks:[
            { t:'cards', cols:2, items:[
              { title:'Demografische Merkmale', text:'Region, Branche, Unternehmensgröße oder Rolle – passt der Lead zur Zielpersona?' },
              { title:'Verhalten & Engagement', tone:'teal', text:'Besuchte Seiten, E-Mail-Interaktionen, Events oder Formulare zeigen echtes Interesse.' },
            ] },
            { t:'table', head:['Kriterium','Punkte'], rows:[
              ['Jobtitel = CEO','+10'],
              ['Unternehmensgröße 51–200','+5'],
              ['Hat Preisseite besucht','positiv'],
              ['Land außerhalb DACH','–5'],
              ['Jobtitel = Student','–10'],
              ['Keine Website-Aktivität seit 6 Monaten','–10'],
            ] },
            { t:'note', text:'Beispiel TerminFix, Anbieter von B2B-Software für Online-Terminbuchungen: Zielkunden sind mittlere Dienstleistungsunternehmen mit 50–200 Mitarbeitenden.' },
          ] },
          { eyebrow:'Abschnitt 03', title:'Score nutzen', lead:'Ein Schwellenwert entscheidet, wann ein Lead „Sales-ready" ist – klassisch oder prädiktiv.', pill:'03 · Anwendung', blocks:[
            { t:'checklist', items:[
              { title:'Schwellenwert definieren', text:'Lege fest, ab welchem Score ein Lead „Sales-ready" ist, z. B. 75+ Punkte.' },
              { title:'Aktive Top-Leads-Liste', text:'Eine automatisch aktualisierte Liste in HubSpot hält den Sales-Fokus auf den heißesten Kontakten.' },
            ] },
            { t:'cards', cols:2, items:[
              { title:'Prädiktives Scoring (HubSpot Enterprise)', text:'Ein Modell analysiert historische Daten und bewertet Leads automatisch nach Abschlusswahrscheinlichkeit („Likelihood to Close").' },
              { title:'Ohne Tool (Free/Starter)', tone:'teal', text:'Kein automatisches Scoring verfügbar – Workaround über aktive Listen und Filter, z. B. „3+ Seitenbesuche & Branche X".' },
            ] },
          ] },
          { eyebrow:'Zusammenfassung', title:'Recap & Aufgabe', blocks:[
            { t:'cards', cols:4, items:[
              { title:'01 · Objektiv statt Bauchgefühl', text:'Ein Punktesystem ersetzt Bauchentscheidungen und schafft Transparenz im Team.' },
              { title:'02 · Heiß vor kalt', text:'Fokussiere dich auf die Leads mit den höchsten Abschlusschancen.' },
              { title:'03 · Kriterien klar definieren', text:'Demografie und Verhalten zusammen ergeben ein belastbares Scoring-Modell.' },
              { title:'04 · Auch ohne Enterprise-Tool', text:'Aktive Listen und Filter simulieren Scoring in HubSpot Free/Starter.' },
            ] },
            { t:'task', label:'Aufgabe · Übung', title:'Scoring-Modell für TerminFix anwenden', goals:[
              'Berechne für mehrere Beispiel-Leads den Gesamt-Score aus positiven und negativen Kriterien.',
              'Lege einen Schwellenwert fest (z. B. 15 Punkte = heißer Lead) und sortiere die Leads danach.',
              'Prüfe: Hättest du die Leads ohne Punktevergabe genauso eingeschätzt?',
            ] },
          ] },
        ],
      },

      '2.4.6': {
        hero: { eyebrow:'Kapitel 2.4.6 · Lektion 6', title:'Lead Routing in HubSpot', desc:'Die Pipeline ist voll – und trotzdem bleiben Leads liegen. Lead Routing verteilt eingehende Anfragen automatisch nach festen Regeln, sodass jeder Lead sofort einen Zuständigen und eine Frist bekommt.', chips:['Modul 2 · Lead Management & -reporting','≈ 60 Minuten'] },
        sections: [
          { eyebrow:'Abschnitt 01', title:'Wenn die Pipeline überläuft', lead:'Viele Leads zu haben ist gut – ohne System werden sie zum Problem.', pill:'01 · Ausgangslage', blocks:[
            { t:'cards', cols:3, items:[
              { title:'Volle Pipeline', text:'Marketing war erfolgreich, Leads strömen ins CRM. Klingt gut – oder?' },
              { title:'Überforderung im Team', tone:'teal', text:'Ohne klares Routing entsteht Chaos: Manche Leads werden kontaktiert, andere gehen verloren.' },
              { title:'Zeit = Risiko', text:'Je länger die Zuteilung dauert, desto wahrscheinlicher springt der Lead ab.' },
            ] },
            { t:'note', text:'Unklare Prozesse kosten Deals: Statt zu verkaufen, diskutiert das Team intern, wer wen kontaktiert – und Leads versickern im System.' },
          ] },
          { eyebrow:'Abschnitt 02', title:'Was Lead Routing ist', lead:'Eingehende Leads werden automatisch nach festen Regeln an Sales-Kollegen verteilt – wie ein Gepäckband, das jedes Stück zum richtigen Ziel bringt.', pill:'02 · Definition', blocks:[
            { t:'note', text:'Definition: Lead Routing verteilt neue Leads regelbasiert an zuständige Personen – kein Rätselraten, kein Rumtelefonieren. Leads werden sofort bearbeitet, kein Kontakt bleibt liegen.' },
            { t:'table', head:['Begriff','Funktion'], rows:[
              ['Lead Scoring','Qualität messen: Punkte nach Verhalten und Profil zeigen, wie heiß ein Lead ist.'],
              ['Lead Segmentierung','Leads gruppieren: Einteilung nach Branche, Firmengröße oder Persona für gezielte Ansprache.'],
              ['Lead Routing','Leads zuteilen: Wer übernimmt welchen Lead? Nutzt Score und Segment als Grundlage, z. B. „alle Leads mit Score > 60 gehen ans Sales-Team".'],
            ] },
          ] },
          { eyebrow:'Abschnitt 03', title:'Wer zuerst kommt, verkauft', lead:'Reaktionszeit ist der stärkste Hebel im gesamten Routing.', pill:'03 · Geschwindigkeit', blocks:[
            { t:'cards', cols:3, items:[
              { title:'Reaktionszeit = Conversion', text:'Leads, die innerhalb einer Stunde kontaktiert werden, führen bis zu 7× häufiger zu einem Gespräch – 60× häufiger als bei 24 Stunden Verzögerung.' },
              { title:'First come, first serve', tone:'teal', text:'78 % der Käufer entscheiden sich für den Anbieter, der zuerst reagiert – Schnelligkeit schlägt sogar den Preis.' },
              { title:'Automatisierung macht es möglich', text:'Routing benachrichtigt und weist sofort zu – auch wenn niemand aktiv wartet.' },
            ] },
          ] },
          { eyebrow:'Abschnitt 04', title:'Wann, wer und wie verteilt wird', lead:'Bevor Technik hilft, müssen „Wann" und „Wer" glasklar definiert sein.', pill:'04 · Regeln', blocks:[
            { t:'cards', cols:2, items:[
              { title:'Round Robin', text:'Leads werden fair und gleichmäßig reihum verteilt – ideal für kleine Teams ohne Spezialisierung.' },
              { title:'Verteilung nach Kriterien', tone:'teal', text:'Leads gehen gezielt an Spezialisten – nach Region, Branche oder Produktinteresse. Oft ist eine Kombination beider Methoden sinnvoll.' },
            ] },
            { t:'checklist', items:[
              { title:'Wann ist ein Lead reif?', text:'Übergabekriterien festlegen – z. B. ab Lead-Score X oder nach Demo-Anfrage geht es an Sales.' },
              { title:'Wer bekommt welchen Lead?', text:'Klare Zuständigkeiten nach Region, Unternehmensgröße oder Produktbereich.' },
              { title:'Alles dokumentieren', text:'Routing-Regeln schriftlich festhalten und teamweit abstimmen – das schafft Klarheit und Verlässlichkeit.' },
            ] },
          ] },
          { eyebrow:'Abschnitt 05', title:'Umsetzung in HubSpot', lead:'Saubere Daten, klare Teams und ein getesteter Workflow machen aus der Regel einen Autopiloten.', pill:'05 · HubSpot', blocks:[
            { t:'cards', cols:3, items:[
              { title:'Relevante Felder abfragen', text:'Formulare inkl. Hidden Fields erfassen Land, Firmengröße und Interessen direkt im Datensatz.' },
              { title:'Aktive Listen & Filter', tone:'teal', text:'Dynamische Listen nach Kriterien (z. B. Branche + Score > 50) dienen als Trigger für Workflows.' },
              { title:'Teams & Owner setzen', text:'Teams nach Region oder Produkt; das Eigentümer-Feld weist den zuständigen Mitarbeitenden zu – inklusive Benachrichtigung.' },
            ] },
            { t:'note', text:'Workflow als Routing-Autopilot: Der Ablauf startet z. B. bei SQL-Status oder Listenbeitritt. Die Aktion „Datensatz rotieren zu Besitzer" verteilt Leads fair im Team. Vor dem Aktivieren alle Pfade mit der Testfunktion prüfen.' },
          ] },
          { eyebrow:'Abschnitt 06', title:'Zuweisung ist noch keine Bearbeitung', lead:'Erst eine Aufgabe mit Frist und eine Eskalationsregel sorgen dafür, dass ein liegengebliebener Lead auffällt.', pill:'06 · Eskalation', blocks:[
            { t:'cards', cols:4, items:[
              { title:'Owner-Feld wird gesetzt', text:'Der Kontakt trägt ab sofort einen Namen als Zuständigen, sichtbar für alle im Team.' },
              { title:'Aufgabe wird erstellt', text:'Mit Fälligkeit, zum Beispiel „Erstkontakt innerhalb von 4 Stunden".' },
              { title:'Benachrichtigung in HubSpot', text:'Der Rep sieht die Zuweisung sofort, ohne im CRM danach zu suchen.' },
              { title:'E-Mail an den Rep', text:'Für den Fall, dass HubSpot gerade nicht offen ist.' },
            ] },
            { t:'flow', tone:'teal', cols:4, steps:[
              { num:'0 Std.', title:'Lead zugewiesen', text:'Owner gesetzt, Aufgabe mit Frist erstellt, Benachrichtigung raus.' },
              { num:'4 Std.', title:'Erinnerung', text:'Aufgabe noch offen: HubSpot erinnert den Owner automatisch.' },
              { num:'24 Std.', title:'Teamleitung informiert', text:'Der Lead erscheint im Report „überfällig", die Leitung schaut nach.' },
              { num:'48 Std.', title:'Zurück in den Pool', text:'Der Lead wird neu zugewiesen, damit die Chance nicht ganz verfällt.' },
            ] },
            { t:'note', text:'Die Zeiten sind eure Entscheidung, nicht HubSpots. Sie kommen direkt aus eurem SLA: Steht dort „Erstkontakt in 24 Stunden", eskaliert die Regel entsprechend früher. Wer regelmäßig eskaliert, hat kein Motivationsproblem im Team, sondern ein Kapazitätsproblem – die Eskalation macht es sichtbar, bevor Umsatz verloren geht.' },
          ] },
          { eyebrow:'Abschnitt 07', title:'Bestandskunden und Einzelkämpfer', lead:'Zwei Sonderfälle, die jede Routing-Matrix mitdenken muss.', pill:'07 · Sonderfälle', blocks:[
            { t:'cards', cols:2, items:[
              { title:'Bestandskunde → Account Manager / CSM', text:'Kennt die Historie und den bisherigen Vertrag, die Ansprache dreht sich um Ausbau statt Erstverkauf – und kein Neukunden-Rabatt an jemanden, der schon zahlt.' },
              { title:'Neuer Kontakt → Neugeschäft', tone:'teal', text:'Qualifizierung und Erstgespräch wie gewohnt, Owner nach Region, Größe und Produkt.' },
            ] },
            { t:'note', text:'In HubSpot genügt dafür eine Bedingung: Ist der Kontakt mit einem Unternehmen verknüpft, dessen Lifecycle-Phase „Kunde" lautet, greift die Bestandskunden-Regel zuerst.' },
            { t:'note', text:'Als Einzelkämpfer ist die Frage nicht „wer", sondern „wann" und „in welcher Reihenfolge": Statt Verteilung brauchst du eine Priorisierung – heiße Leads zuerst, und die Aufgabe mit Frist ersetzt die Benachrichtigung an Kollegen. Ein Prozess, den du nur im Kopf hast, funktioniert genau so lange, wie du allein bist.' },
          ] },
          { eyebrow:'Abschnitt 08', title:'Woran du erkennst, dass es funktioniert', lead:'Vier Kennzahlen zeigen, ob dein Routing trägt.', pill:'08 · Messen', blocks:[
            { t:'table', head:['Kennzahl','Frage','Ziel'], rows:[
              ['Zeit bis zum Erstkontakt','Wie lange dauert es von der Zuweisung bis zum ersten Anruf oder zur ersten Mail?','unter der SLA-Frist'],
              ['Leads ohne Owner','Wie viele Kontakte liegen ohne Zuständigkeit im CRM?','dauerhaft nahe null'],
              ['Verteilung pro Rep','Bekommen alle etwa gleich viele Leads, oder läuft die Rotation schief?','Warnsignal: starke Ausreißer'],
              ['Conversion je Zuständigkeit','Welcher Rep macht aus seinen Leads Abschlüsse, und wo hakt es?','zeigt, ob die Zuordnung passt'],
            ] },
            { t:'note', text:'Die wichtigste Zahl ist die erste. Alles andere im Routing dient nur dazu, die Zeit bis zum Erstkontakt kurz zu halten. In HubSpot genügt dafür ein Kontakt-Bericht, gruppiert nach Zuständigem, plus eine gespeicherte Ansicht „Kontakte ohne Zuständigen".' },
          ] },
          { eyebrow:'Zusammenfassung', title:'Recap & Aufgabe', blocks:[
            { t:'cards', cols:4, items:[
              { title:'01 · Schnelligkeit gewinnt', text:'Lead Routing sorgt für schnelle Reaktion – das erhöht die Abschlusschancen.' },
              { title:'02 · Klare Zuständigkeit', text:'Jeder Lead bekommt genau einen Ansprechpartner – nichts geht verloren.' },
              { title:'03 · Weniger Aufwand, mehr Fokus', text:'Automatisierung spart Zeit und verhindert Fehler – Sales kann sich aufs Verkaufen konzentrieren.' },
              { title:'04 · Besseres Teamplay', text:'Marketing und Sales arbeiten reibungslos zusammen – Leads kommen genau da an, wo sie hingehören.' },
            ] },
            { t:'task', label:'Aufgabe · Praxisfall PeopleWorks', title:'Drei Leads richtig zuteilen', goals:[
              'Das Sales-Team: Kollege A betreut die DACH-Region, Kollegin B internationale Leads, Kollege C Enterprise-Accounts über 1.000 Mitarbeitende.',
              'Lead 1: Müller Maschinenbau AG, Fertigung, München, ca. 300 Mitarbeitende, Interesse an der Bewerbermanagement-Plattform.',
              'Lead 2: Bright Marketing Ltd, Agentur, London, rund 200 Mitarbeitende, Interesse an der Lohnabrechnungs-Software.',
              'Lead 3: GlobalTech Inc, IT-Konzern, New York, ca. 1.500 Mitarbeitende weltweit, Interesse an einer konzernweiten HR-Lösung.',
              'Entscheide je Lead, wer übernimmt – und begründe die Zuteilung anhand der Routing-Kriterien.',
            ] },
          ] },
        ],
      },

      '2.4.7': {
        hero: { eyebrow:'Kapitel 2.4.7 · Lektion 7', title:'Datenqualität & Datenpflege im CRM', desc:'Scoring, Routing und Reporting bleiben wirkungslos, wenn die Felder leer sind, auf denen sie aufbauen. Diese Lektion zeigt, wie saubere Daten entstehen – und wie sie sauber bleiben.', chips:['Modul 2 · Lead Management & -reporting','≈ 60 Minuten'] },
        sections: [
          { eyebrow:'Abschnitt 01', title:'Der Report, den niemand glaubt', lead:'Vier Personen, vier Zahlen, eine Frage – und ab diesem Moment vertraut niemand mehr den Daten.', pill:'01 · Warum es zählt', blocks:[
            { t:'note', text:'„Wir haben letzten Monat 240 Leads gewonnen, davon 60 Prozent aus der Gastronomie." – „Bei mir sieht das anders aus, ich zähle 190." – „Und Gastronomie stimmt nicht, die Hälfte sind Caterer." – „Auf welche Zahl soll ich mich jetzt verlassen?"' },
            { t:'note', text:'Das eigentliche Problem ist nicht der Report. Er rechnet völlig richtig. Er rechnet nur mit Daten, die nie jemand definiert und gepflegt hat – und jede Entscheidung wird wieder aus dem Bauch getroffen.' },
            { t:'cards', cols:4, items:[
              { title:'Verlorene Zeit', text:'Vertrieb sucht statt zu verkaufen. Jede unklare Zuordnung kostet Minuten, jeden Tag, bei jedem im Team.' },
              { title:'Falsche Entscheidungen', tone:'teal', text:'Wer auf Basis lückenhafter Zahlen plant, investiert in den falschen Kanal und merkt es erst Monate später.' },
              { title:'Kaputte Automatik', text:'Scoring, Routing und Workflows greifen nur, wenn die Felder gefüllt sind. Sonst laufen sie stillschweigend ins Leere.' },
              { title:'Peinliche Momente', text:'Zwei Anrufe beim selben Kunden, eine Mail mit falschem Namen oder ein Angebot an jemanden, der längst gekündigt hat.' },
            ] },
          ] },
          { eyebrow:'Abschnitt 02', title:'Merkmale guter Daten', lead:'Sechs Kriterien – aber nur für die Felder, auf denen wirklich etwas aufbaut.', pill:'02 · Qualität', blocks:[
            { t:'table', head:['Merkmal','Prüffrage'], rows:[
              ['Vollständig','Sind die Felder gefüllt, die du für Scoring, Routing und Reporting brauchst?'],
              ['Korrekt','Stimmt der Wert mit der Wirklichkeit überein, oder ist er nur irgendwann einmal eingetragen worden?'],
              ['Einheitlich','Steht überall derselbe Wert für dieselbe Sache, oder gibt es vier Schreibweisen?'],
              ['Eindeutig','Existiert jeder Kunde genau einmal, oder liegt er dreimal im System?'],
              ['Aktuell','Wie alt ist die Information? Eine Rolle von vor zwei Jahren stimmt oft nicht mehr.'],
              ['Verknüpft','Hängt der Kontakt am richtigen Unternehmen und am richtigen Deal?'],
            ] },
            { t:'note', text:'Perfekte Daten gibt es nicht. Es geht darum, die Felder sauber zu halten, auf denen tatsächlich etwas aufbaut. Alles andere darf lückenhaft bleiben.' },
          ] },
          { eyebrow:'Abschnitt 03', title:'Woran Datenqualität scheitert', lead:'Vier Fehlerquellen – und wie sie entstehen.', pill:'03 · Fehlerquellen', blocks:[
            { t:'cards', cols:4, items:[
              { title:'Dubletten', text:'Derselbe Kunde liegt mehrfach im System, oft mit unterschiedlichen Informationen.' },
              { title:'Uneinheitliche Werte', tone:'teal', text:'Derselbe Wert steht in vier Schreibweisen da und ist damit nicht auswertbar.' },
              { title:'Datenverfall', text:'Die Angabe war einmal richtig. Menschen wechseln Jobs, Firmen ziehen um.' },
              { title:'Lücken', text:'Das Feld, das die Automatik braucht, ist bei der Hälfte der Datensätze leer.' },
            ] },
            { t:'table', head:['Datensatz','Quelle','Angelegt','Enthält'], rows:[
              ['Müller Maschinenbau AG','Messe-Liste, importiert','März','Telefon, Adresse'],
              ['Müller Maschinenbau','Formular Website','Juli','E-Mail, Rolle'],
              ['Mueller Maschinenbau AG','Visitenkarte, manuell','September','Handynummer'],
            ] },
            { t:'note', text:'Die Folge: Drei Kolleginnen rufen dieselbe Firma an, der Report zählt drei Unternehmen statt einem, und die vollständige Information gibt es nirgends. Was hilft: Import immer gegen E-Mail und Domain abgleichen, das Dubletten-Werkzeug regelmäßig laufen lassen und vor dem manuellen Anlegen erst suchen.' },
            { t:'note', text:'Filter „Branche ist Gastronomie" findet bei den Werten „Gastronomie", „gastro", „Systemgastro GmbH", „Gastro/Catering" und „gastronomie " nur einen von fünf Kontakten. Die Lösung ist kein besseres Aufräumen, sondern ein anderer Feldtyp: Ein Dropdown lässt gar nicht erst fünf Varianten zu.' },
            { t:'table', head:['Feld','Füllgrad','Was dadurch ausfällt'], rows:[
              ['Branche','92 %','kaum Auswirkung, gut gepflegt'],
              ['Anzahl Mitarbeitende','64 %','ein Drittel der Leads bekommt keine Größen-Punkte im Scoring'],
              ['Lead-Quelle','41 %','Analyse über die Lead-Quellen'],
              ['Rolle der Ansprechperson','38 %','Routing nach Entscheider greift bei zwei Dritteln nicht'],
            ] },
            { t:'note', text:'Nicht jede Lücke ist gleich schlimm. Entscheidend ist, ob eine Automatik oder ein Bericht auf dem Feld aufbaut. Genau diese Felder sind deine Pflichtfelder, der Rest darf leer bleiben.' },
          ] },
          { eyebrow:'Abschnitt 04', title:'Das Datenmodell in HubSpot', lead:'Vier Objekte, klare Zuordnung – und die Verknüpfung als eigentlicher Wert.', pill:'04 · Datenmodell', blocks:[
            { t:'flow', tone:'teal', cols:4, steps:[
              { num:'01', title:'Unternehmen', text:'Die Firma als Ganzes: Branche, Größe, Region, Domain, Umsatz.' },
              { num:'02', title:'Kontakt', text:'Die einzelne Person: Name, E-Mail, Rolle, Telefon, Verhalten.' },
              { num:'03', title:'Deal', text:'Die konkrete Verkaufschance: Wert, Phase, Abschlussdatum, Produkt.' },
              { num:'04', title:'Ticket', text:'Die Serviceanfrage nach dem Kauf: Anliegen, Status, Priorität.' },
            ] },
            { t:'note', text:'Erst wenn der Kontakt am richtigen Unternehmen hängt, kann dein Scoring Firmendaten nutzen und dein Routing nach Branche verteilen. In HubSpot passiert das oft automatisch über die E-Mail-Domain – bei Freemail-Adressen wie gmail.com funktioniert das nicht, und genau dort entstehen die losen Kontakte ohne Firma.' },
            { t:'table', head:['Feldtyp','Beispiel','Auswertbar?','Wofür geeignet'], rows:[
              ['Dropdown','Branche, Region, Rolle','ja, sehr gut','Scoring, Routing, Segmentierung'],
              ['Zahl','Anzahl Mitarbeitende','ja, mit Größer/Kleiner','Schwellenwerte, Größenklassen'],
              ['Datum','Zuletzt kontaktiert','ja, mit Zeitfenstern','Score Decay, Reaktivierung'],
              ['Ja/Nein','Demo angefragt','ja, eindeutig','einfache Trigger'],
              ['Freitext','Notiz zum Gespräch','praktisch nicht','Kontext für Menschen, nicht für Automatik'],
            ] },
            { t:'note', text:'Die Testfrage zur Zuordnung: Gilt die Information für die ganze Firma, gehört sie ans Unternehmen. Gilt sie nur für diese eine Person, gehört sie an den Kontakt. Der klassische Fehler ist die Branche am Kontakt – bei fünf Ansprechpartnern steht sie dann fünfmal da, wird viermal vergessen und einmal anders geschrieben.' },
          ] },
          { eyebrow:'Abschnitt 05', title:'Saubere Daten ins CRM bekommen', lead:'Die meisten Qualitätsprobleme lassen sich technisch verhindern, bevor jemand etwas Falsches eintippen kann.', pill:'05 · Erfassen', blocks:[
            { t:'checklist', items:[
              { title:'Auswahllisten pflegen', text:'Ein Dropdown mit sechs sinnvollen Werten schlägt jedes Freitextfeld. Halte die Liste kurz und ergänze bewusst.' },
              { title:'Richtige Feldtypen', text:'Zahlen als Zahlenfeld, Daten als Datumsfeld – nur so kannst du später mit Größer, Kleiner und Zeitfenstern arbeiten.' },
              { title:'Validierung nutzen', text:'Geschäftliche E-Mail erzwingen, Zahlenbereiche begrenzen, Formate vorgeben. Was das System nicht zulässt, muss niemand korrigieren.' },
              { title:'Gemeinsames Verständnis', text:'Auch das beste Dropdown hilft nicht, wenn zwei Leute „Gastronomie" unterschiedlich verstehen. Haltet schriftlich fest, was jeder Wert bedeutet.' },
            ] },
            { t:'table', head:['Deal-Phase','Ab hier Pflicht','Warum genau hier'], rows:[
              ['Termin vereinbart','Ansprechperson und Rolle','Ohne Rolle weißt du nicht, ob du mit einem Entscheider sprichst'],
              ['Für Kauf qualifiziert','Branche und Größe','Ab hier greifen Scoring und Routing, die Felder müssen stehen'],
              ['Vertrag gesendet','Budget und Abschlussdatum','Eine Prognose ohne Wert und Datum ist keine Prognose'],
              ['Abgeschlossen verloren','Verlustgrund','Ohne Grund lernt das Marketing nichts aus verlorenen Deals'],
            ] },
            { t:'note', text:'Bedingte Pflichtfelder statt Pflicht von Anfang an: So wird niemand beim schnellen Anlegen ausgebremst, und trotzdem ist die Angabe da, sobald sie zählt. Technik verhindert Tippfehler, Absprachen verhindern Denkfehler – für gute Daten brauchst du beides.' },
          ] },
          { eyebrow:'Abschnitt 06', title:'Sauber halten statt einmal aufräumen', lead:'Kleine, feste Rhythmen wirken besser als eine große Aufräumaktion im Jahr.', pill:'06 · Routine', blocks:[
            { t:'table', head:['Rhythmus','Was passiert','Dauer'], rows:[
              ['Täglich','Sammelbecken ohne Zuständigen sichten, offensichtliche Dubletten melden','5 Minuten'],
              ['Wöchentlich','Neue Kontakte der Woche stichprobenartig prüfen, Bounces bearbeiten','15 Minuten'],
              ['Monatlich','Dubletten-Werkzeug laufen lassen, Füllgrad der Pflichtfelder ansehen','30 Minuten'],
              ['Quartalsweise','Auswahllisten aufräumen, ungenutzte Felder löschen, Definitionen prüfen','1 Stunde im Team'],
            ] },
            { t:'cards', cols:3, items:[
              { title:'Jede erfassende Person', text:'Wer Kontakte oder Deals anlegt, trägt sauber ein: Auswahlfelder nutzen, vor dem Anlegen suchen, Pflichtfelder ernst nehmen.' },
              { title:'Die datenverantwortliche Person', tone:'teal', text:'Ein benannter Name pflegt das Modell: legt Felder an und löscht sie, kuratiert die Auswahllisten, fährt die Routine.' },
              { title:'Die Führung', text:'Die Vertriebsleitung setzt die Regeln durch und macht Datenqualität zum festen Punkt im Meeting. Was die Führung nie anschaut, pflegt auf Dauer niemand.' },
            ] },
            { t:'note', text:'Dubletten in HubSpot: Unter Einstellungen > Datenmanagement > Daten-Qualitätsbefehlszentrale schlägt HubSpot mögliche Dubletten vor. Vor dem Zusammenführen beide Datensätze vergleichen – nicht jeder Vorschlag ist eine Dublette, etwa bei Vater und Sohn in derselben Firma. Ein Zusammenführen lässt sich nicht rückgängig machen.' },
            { t:'table', head:['Kennzahl','Frage','Ziel'], rows:[
              ['Füllgrad je Pflichtfeld','Wie viel Prozent der Kontakte haben Branche, Größe und Rolle gefüllt?','über 90 Prozent'],
              ['Offene Dubletten','Wie viele Vorschläge stehen im Dubletten-Werkzeug?','nahe null'],
              ['Datensätze ohne Zuständigen','Wie viele Kontakte liegen ohne Owner im System?','dauerhaft nahe null'],
              ['Bounce-Quote','Wie viele E-Mails kommen zurück? Ein Frühwarnsignal für veraltete Daten.','unter 2 Prozent'],
            ] },
          ] },
          { eyebrow:'Abschnitt 07', title:'Fallbeispiel: Warum funktioniert das Scoring nicht?', lead:'Ein Team baut ein Scoring mit Schwellenwert 60 – nach drei Monaten haben 12 von 800 Kontakten diesen Status erreicht.', pill:'07 · Fallbeispiel', blocks:[
            { t:'note', text:'Der Vertrieb sagt: „Euer Scoring funktioniert nicht." Das Marketing sagt: „Die Leads sind halt nicht gut genug." Beide sehen dieselbe Zahl und ziehen unterschiedliche Schlüsse. Das Scoring-Modell selbst ist in Ordnung.' },
            { t:'table', head:['Kriterium im Scoring','Füllgrad','Folge'], rows:[
              ['Branche passt (+15)','31 %','Zwei Drittel bekommen die Punkte nie'],
              ['Größe 50 bis 250 (+10)','48 %','Die Hälfte fällt heraus'],
              ['Rolle Entscheider (+15)','22 %','Fast alle verlieren diese Punkte'],
              ['Demo angefragt (+20)','100 %','funktioniert, wird aber automatisch gefüllt'],
            ] },
            { t:'note', text:'Maximal erreichbar waren für die meisten Kontakte 20 Punkte statt 60 – nicht weil sie schlechte Leads waren, sondern weil die Felder leer waren. Was nicht hilft: die Schwelle auf 20 senken oder das Scoring für gescheitert erklären. Was hilft: das Formular um zwei Auswahlfelder ergänzen und die Rolle im Erstgespräch pflichtmäßig erfassen.' },
          ] },
          { eyebrow:'Abschnitt 08', title:'Ein CRM sanieren', lead:'Fünf Schritte in dieser Reihenfolge – sonst pflegst du dieselbe Firma dreifach.', pill:'08 · Sanierung', blocks:[
            { t:'flow', cols:5, steps:[
              { num:'01', title:'Bestandsaufnahme', text:'Wie viele Datensätze, welche Felder sind gefüllt, wo häufen sich Dubletten?' },
              { num:'02', title:'Kritische Felder zuerst', text:'Nur die Felder, auf denen Scoring, Routing und Reporting aufbauen. Alles andere wartet.' },
              { num:'03', title:'Dubletten zusammenführen', text:'Mehrfachdatensätze bereinigen, bevor du Werte pflegst.' },
              { num:'04', title:'Vereinheitlichen und füllen', text:'Schreibweisen angleichen und die wichtigsten Lücken schließen, nicht jedes Feld auf einmal.' },
              { num:'05', title:'Regeln setzen', text:'Pflichtfelder, Auswahllisten und Workflows, damit das Chaos nicht zurückkommt.' },
            ] },
            { t:'note', text:'Datenqualität und Datenschutz verstärken sich: Datenminimierung heißt nur erheben, was du brauchst – weniger Felder heißt weniger Lücken. Löschfristen halten die Datenbank aktuell, und das Recht auf Berichtigung liegt ohnehin in deinem Interesse. Das ist eine Einordnung, keine Rechtsberatung.' },
          ] },
          { eyebrow:'Zusammenfassung', title:'Recap & Aufgabe', blocks:[
            { t:'cards', cols:5, items:[
              { title:'01 · Nur sinnvolle Felder anlegen', text:'Kein Feld ohne strukturierten Nutzen im CRM.' },
              { title:'02 · Auswahlfelder statt Freitext', text:'Was gefiltert oder bewertet wird, gehört in kein Freitextfeld.' },
              { title:'03 · Pflichtfelder, wenn sie zählen', text:'Bedingte Pflicht je Deal-Phase sichert Qualität, ohne zu bremsen.' },
              { title:'04 · Datenqualität messen', text:'Füllgrad, Dubletten und Bounces regelmäßig auswerten.' },
              { title:'05 · Regeln an der Tür', text:'Jede Regel bei Import und Formular spart ein Vielfaches an Korrektur im Bestand.' },
            ] },
            { t:'task', label:'Aufgabe · Übung', title:'Wohin gehört welches Feld?', goals:[
              'Ordne zu – Unternehmen oder Kontakt: Anzahl Standorte, Newsletter abonniert, Vertragslaufzeit, Schichtbetrieb ja/nein, bevorzugte Kontaktzeit, erwarteter Auftragswert, Tarifbindung, Direktdurchwahl.',
              'Zwei davon sind Streitfälle: „Bevorzugte Kontaktzeit" hängt an der Person, „Schichtbetrieb ja/nein" gilt für den ganzen Betrieb und gehört ans Unternehmen.',
              'Lege für jedes Feld zusätzlich den Feldtyp fest und begründe, ob du darauf filtern oder scoren willst.',
            ] },
          ] },
        ],
      },

      '2.4.8': {
        hero: { eyebrow:'Kapitel 2.4.8 · Lektion 8', title:'Leads reaktivieren', desc:'Jeder Kontakt im CRM hat einmal Zeit und Geld gekostet. Reaktivierung macht aus eingeschlafenen Leads und verlorenen Deals neuen Umsatz – günstiger als jede Neugewinnung.', chips:['Modul 2 · Lead Management & -reporting','≈ 60 Minuten'] },
        sections: [
          { eyebrow:'Abschnitt 01', title:'Deine Datenbank ist ein Vermögenswert', lead:'Ungenutzt verfällt dieser Wert, statt zu arbeiten.', pill:'01 · Warum', blocks:[
            { t:'cards', cols:2, items:[
              { title:'Die Datenbank als Friedhof', text:'Alte Leads liegen unberührt im System, verlorene Deals werden geschlossen und vergessen, der Aufwand für die Gewinnung ist verpufft – und niemand fühlt sich zuständig.' },
              { title:'Die Datenbank als Goldmine', tone:'teal', text:'Bekannte Kontakte kennen dich schon, ihr Bedarf ist dokumentiert, ein guter Anlass genügt für den Neustart – aus totem Bestand werden echte Chancen.' },
            ] },
            { t:'cards', cols:4, items:[
              { title:'Die Beziehung besteht', text:'Der Kontakt kennt euch bereits. Du startest nicht bei der Frage, wer ihr überhaupt seid.' },
              { title:'Der Bedarf ist bekannt', text:'Aus dem früheren Kontakt weißt du, worum es ging und woran es lag. Das spart die halbe Qualifizierung.' },
              { title:'Schneller am Ziel', text:'Weniger Überzeugungsarbeit, kürzere Wege. Reaktivierte Kontakte schließen oft schneller ab.' },
              { title:'Weniger Streuverlust', text:'Du sprichst gezielt Menschen mit nachgewiesenem Interesse an, nicht eine kalte Masse.' },
            ] },
            { t:'note', text:'Voraussetzung ist die Datenqualität aus der letzten Lektion: Reaktivieren kannst du nur, was sauber und auffindbar im CRM liegt.' },
          ] },
          { eyebrow:'Abschnitt 02', title:'Reaktivierung ist nicht Nurturing', lead:'Beide pflegen Kontakte, setzen aber an unterschiedlichen Punkten an.', pill:'02 · Abgrenzung', blocks:[
            { t:'table', head:['','Nurturing','Reaktivierung'], rows:[
              ['Zielgruppe','Neue, noch warme Interessenten','Kontakte, die schon abgekühlt oder abgesprungen sind'],
              ['Ziel','Interesse langsam aufbauen','Eine eingeschlafene Beziehung neu beleben'],
              ['Auslöser','Der Lead ist frisch hereingekommen','Ein neuer Anlass oder eine Veränderung'],
            ] },
            { t:'note', text:'Kurz gesagt: Nurturing begleitet den ersten Weg zum Kauf. Reaktivierung holt jemanden zurück, der diesen Weg schon einmal begonnen und dann verlassen hat.' },
          ] },
          { eyebrow:'Abschnitt 03', title:'Wen du reaktivierst', lead:'Zwei Gruppen, zwei Ausgangslagen – und eine Priorisierung nach Eignung und Wert.', pill:'03 · Auswahl', blocks:[
            { t:'cards', cols:2, items:[
              { title:'Kalte Leads', text:'Waren interessiert, aber es kam nie zum Angebot. Der Kontakt ist irgendwann eingeschlafen, oft eine Frage von Timing oder Prioritäten. Die Bewertung war nie abgeschlossen.' },
              { title:'Verlorene Deals', tone:'teal', text:'Es gab ein Angebot, aber keinen Abschluss. Der Grund ist im CRM dokumentiert, häufig Preis, Timing oder ein Wettbewerber. Die Bewertung war da, das Ergebnis negativ.' },
            ] },
            { t:'cards', cols:4, items:[
              { title:'Falsches Timing', text:'Das Thema war gerade nicht dran, ein anderes Projekt hatte Vorrang.' },
              { title:'Kein Budget', text:'Zum damaligen Zeitpunkt war kein Geld frei – das kann sich längst geändert haben.' },
              { title:'Prioritäten verschoben', text:'Andere Aufgaben drängten sich vor, der Kontakt geriet aus dem Blick.' },
              { title:'Ansprechpartner weg', text:'Die Person hat gewechselt, und mit ihr ging der Faden verloren.' },
            ] },
            { t:'checklist', items:[
              { title:'Passung zum ICP', text:'Passt das Unternehmen überhaupt noch zu eurem Zielkundenprofil? Wenn nicht, lass es liegen.' },
              { title:'Möglicher Wert', text:'Größere Chancen zuerst. Ein Deal mit hohem Potenzial rechtfertigt mehr Aufwand.' },
              { title:'Frühere Nähe', text:'Wie weit war der Kontakt schon? Ein fast abgeschlossener Deal ist wärmer als eine alte Anfrage.' },
              { title:'Guter Zeitpunkt', text:'Gibt es gerade einen Anlass? Ein passendes Ereignis hebt die Priorität.' },
            ] },
            { t:'note', text:'Reaktivierung ist gezielte Arbeit, keine Massen-E-Mail. Wer wahllos alte Kontakte anschreibt, wirkt verzweifelt und landet schneller im Spam.' },
          ] },
          { eyebrow:'Abschnitt 04', title:'Wie du reaktivierst', lead:'Ein echter Anlass, eine persönliche Ansprache und der richtige Moment müssen zusammenspielen.', pill:'04 · Ansprache', blocks:[
            { t:'cards', cols:4, items:[
              { title:'Neues Feature', text:'Genau die Funktion, die früher gefehlt hat, gibt es jetzt.' },
              { title:'Preisänderung', tone:'teal', text:'Ein neues, schlankeres Paket oder eine Aktion senkt die frühere Hürde beim Preis.' },
              { title:'Event oder Fallstudie', text:'Eine Einladung oder ein passendes Kundenbeispiel liefert einen natürlichen Aufhänger.' },
              { title:'Ereignis beim Kunden', text:'Wachstum, ein Personalwechsel oder eine Neuausrichtung machen euer Angebot wieder relevant.' },
            ] },
            { t:'cards', cols:4, items:[
              { title:'Mehrwert schicken', text:'Zuerst geben, nicht fordern. Ein nützlicher Inhalt öffnet die Tür ohne Verkaufsdruck.' },
              { title:'Über Neues informieren', text:'Konkret auf das eingehen, was sich seit dem letzten Kontakt geändert hat.' },
              { title:'Die Break-up-Mail', text:'Eine letzte, ehrliche Nachricht, ob noch Interesse besteht. Sie räumt auf und bringt oft überraschend Antworten.' },
              { title:'Der persönliche Griff', text:'Bei wertvollen Kontakten der direkte Anruf, der ans frühere Gespräch anknüpft.' },
            ] },
            { t:'table', head:['Verlustgrund','Rückkehr?','Warum'], rows:[
              ['Zu teuer oder Budget','gut','Der Blocker ist oft nur zeitlich oder über ein Angebot lösbar'],
              ['Ansprechpartner weg','gut','Mit einer neuen Person startet die Bewertung von vorn'],
              ['Timing, dieses Jahr kein Budget','mittel','Zum neuen Budgetjahr wird das Thema wieder relevant'],
              ['Kein Bedarf oder kein Fit','gering','Ein Passungsproblem löst sich selten von allein'],
            ] },
            { t:'note', text:'Der größte Fehler ist, so zu tun, als sei nie etwas gewesen. „Wir hatten vor einem Jahr über X gesprochen, jetzt gibt es Y" ist stärker als jede anonyme Werbebotschaft. Halte die Nachricht kurz: ein Anlass, ein Bezug, eine Frage. Ziel ist nicht der Abschluss, sondern die Antwort.' },
            { t:'flow', tone:'teal', cols:4, steps:[
              { num:'01', title:'Am Ereignis andocken', text:'Direkt dann, wenn der Anlass frisch ist, etwa kurz nach einer Preisänderung.' },
              { num:'02', title:'Budgetzyklen nutzen', text:'Zum Jahresbeginn oder vor der Planungsphase ist eher Budget frei als mitten im Jahr.' },
              { num:'03', title:'Nicht zu früh, nicht zu spät', text:'Kurz nach dem verlorenen Deal wirkt es aufdringlich, nach Jahren ist der Faden gerissen.' },
              { num:'04', title:'Dranbleiben mit Maß', text:'Ein zweiter Versuch ist in Ordnung, mit Abstand und neuem Aufhänger.' },
            ] },
          ] },
          { eyebrow:'Abschnitt 05', title:'Im CRM umsetzen und messen', lead:'Mit Listen, Berichten und einem klaren nächsten Schritt wird Reaktivierung messbare Praxis.', pill:'05 · HubSpot', blocks:[
            { t:'checklist', items:[
              { title:'Letzte Aktivität filtern', text:'Eine Liste aller Kontakte ohne Aktivität seit z. B. sechs Monaten – dein Grundstock an kalten Leads.' },
              { title:'Phase eingrenzen', text:'Ergänze die Lifecycle-Phase, um steckengebliebene Kontakte gezielt herauszufiltern.' },
              { title:'Wettbewerber filtern', text:'Eine Auswahl-Eigenschaft „Aktuelles System" am Unternehmen macht alle Kunden eines bestimmten Wettbewerbers ansprechbar.' },
              { title:'Verlorene Deals sichtbar machen', text:'Bericht über abgeschlossen verlorene Deals nach Verlustgrund, gefiltert auf „zu teuer" und „Ansprechpartner weg", sortiert nach Deal-Betrag.' },
            ] },
            { t:'cards', cols:3, items:[
              { title:'Reaktivierungs-Mail', text:'Eine kurze, persönliche Nachricht mit Anlass und Bezug an die ausgewählte Liste – kein anonymer Newsletter.' },
              { title:'Lead-Status zurücksetzen', tone:'teal', text:'Wer reagiert, kommt zurück in eine aktive Phase, damit der Kontakt nicht wieder aus dem Blick gerät.' },
              { title:'Aufgabe für den Vertrieb', text:'Für wertvolle Kontakte eine Aufgabe erstellen, damit jemand persönlich nachfasst und der Faden hält.' },
            ] },
            { t:'table', head:['KPI','Was sie zeigt'], rows:[
              ['Reaktivierungsquote','Wie viele der angeschriebenen Kontakte reagieren wieder? Die Kernzahl für den Erfolg.'],
              ['Wieder geöffnete Deals','Wie viele verlorene Deals kommen zurück in die Pipeline und werden erneut verhandelt?'],
              ['Reaktivierter Umsatz','Welcher Umsatz stammt am Ende aus zurückgeholten Kontakten? Das rechtfertigt den Aufwand.'],
              ['Abmeldungen','Wie viele melden sich ab? Steigt die Zahl, war die Ansprache zu breit oder zu aufdringlich.'],
            ] },
            { t:'note', text:'Fallbeispiel: Ein Unternehmen entschied sich vor einem Jahr für einen günstigeren Wettbewerber, Verlustgrund „zu teuer" und genutztes System sind gepflegt. Jetzt kommt ein schlankerer Tarif. Liste bauen, mit Anlass ansprechen, Reagierende an den Vertrieb übergeben – zwei gepflegte Felder verwandeln einen verlorenen Deal in eine gezielte Chance.' },
          ] },
          { eyebrow:'Zusammenfassung', title:'Recap & Aufgabe', blocks:[
            { t:'cards', cols:4, items:[
              { title:'01 · Bestand ist Wert', text:'Reaktivierung bringt aus vorhandenen Kontakten neuen Umsatz, günstiger als neue Leads.' },
              { title:'02 · Die richtigen finden', text:'Kalte Leads und verlorene Deals über Verlustgrund und Wettbewerber-Feld gezielt aufspüren.' },
              { title:'03 · Anlass und Bezug', text:'Ein echter Aufhänger und eine persönliche Nachricht, die den früheren Kontakt aufgreift.' },
              { title:'04 · Umsetzen und messen', text:'In HubSpot über Listen und Berichte anstoßen und den Rücklauf an Kennzahlen messen.' },
            ] },
            { t:'task', label:'Aufgabe · Praxis', title:'Eine Reaktivierungs-Kampagne planen', goals:[
              'Baue zwei Listen: kalte Leads ohne Aktivität seit sechs Monaten und verlorene Deals mit reaktivierbarem Verlustgrund.',
              'Wähle je Gruppe maximal zehn Kontakte nach ICP-Passung, Wert und früherer Nähe aus.',
              'Formuliere eine kurze Nachricht mit Anlass, Bezug zum früheren Gespräch und einer einfachen Frage.',
              'Lege fest, welche Kennzahl du nach vier Wochen prüfst – und was du bei einer steigenden Abmeldequote änderst.',
            ] },
          ] },
        ],
      },

      '2.4.9': {
        hero: { eyebrow:'Kapitel 2.4.9 · Lektion 9', title:'Lead Management erfolgreich steuern', desc:'„Wie läuft unser Lead Management?" – ohne Kennzahlen bleibt die Antwort ein Gefühl. Diese Lektion zeigt, welche KPIs je Funnel-Stufe zählen, wo der Engpass sitzt und wie du vom Ziel zur Leadzahl zurückrechnest.', chips:['Modul 2 · Lead Management & -reporting','≈ 60 Minuten'] },
        sections: [
          { eyebrow:'Abschnitt 01', title:'Warum messbares Lead Management?', lead:'Nur was gemessen wird, kann verbessert werden – Messbarkeit schafft Vertrauen.', pill:'01 · Relevanz', blocks:[
            { t:'note', text:'Situation: Dein Chef fragt „Wie läuft unser Lead Management?" Du hast viele Leads generiert – aber hast du auch Belege für den Erfolg? Ohne klare Messung weißt du nicht, was funktioniert oder wo nachgebessert werden muss.' },
            { t:'cards', cols:3, items:[
              { title:'Käufer sind digital unterwegs', text:'90 % der B2B-Einkäufer nutzen Online-Kanäle, um neue Anbieter zu finden.' },
              { title:'Leads gehen verloren', tone:'teal', text:'Rund 79 % der generierten Leads werden niemals zu Kunden konvertiert – oft mangelt es an Nachverfolgung.' },
              { title:'Messung zahlt sich aus', text:'Unternehmen mit guter Erfolgsmessung übertreffen häufiger ihre Konkurrenz.' },
            ] },
            { t:'flow', cols:5, steps:[
              { num:'01', title:'Leads generieren', text:'Interesse wecken.' },
              { num:'02', title:'Qualifizieren', text:'Bedarf prüfen.' },
              { num:'03', title:'Nurturing', text:'Beziehung aufbauen.' },
              { num:'04', title:'Übergabe Vertrieb', text:'Abschluss erzielen.' },
              { num:'05', title:'Erfolg messen', text:'Alle vorherigen Aktivitäten beurteilen – der Fokus dieser Lektion.' },
            ] },
          ] },
          { eyebrow:'Abschnitt 02', title:'KPIs je Funnel-Stufe', lead:'Jede Phase hat ihre eigenen Erfolgskennzahlen.', pill:'02 · Kennzahlen', blocks:[
            { t:'table', head:['Phase','Kennzahlen','Was sie zeigen'], rows:[
              ['Lead-Generierung','Visitor-to-Lead Conversion Rate, Klickrate (CTR), Kosten pro Lead (CPL)','Effizienz deiner Kampagnen'],
              ['Lead-Qualifizierung','Anzahl MQLs, Lead-Score-Verteilung, MQL-Conversion-Rate','Ob Marketing die richtigen Leads anspricht'],
              ['Lead-Nurturing','Öffnungs- und Klickraten, Content-Downloads, Response-Quoten','Ob Leads Richtung MQL voranschreiten'],
              ['MQL → SQL','MQL-zu-SQL Conversion Rate (~13 % Durchschnitt)','Ist sie niedrig, liegt es an Lead-Qualität oder Übergabeprozess'],
              ['Vertriebs-Pipeline','SQL-zu-Kunde Conversion Rate, Verkaufsdauer','Effizienz und Abschlussstärke im Vertrieb'],
              ['After-Sales & ROI','Kundenzufriedenheit, Customer Lifetime Value, ROI je Leadquelle','Welche Kanäle wirklich wertvolle Kunden bringen'],
            ] },
          ] },
          { eyebrow:'Abschnitt 03', title:'Wo ist der Engpass?', lead:'Nicht die einzelne Zahl zählt, sondern der Übergang von Stufe zu Stufe.', pill:'03 · Funnel', blocks:[
            { t:'note', text:'Von 1.000 Besuchern werden 100 Leads (10 %), daraus 40 MQL (40 %), daraus 12 SQL (30 %) und am Ende 1 Kunde (8 %). Das sind 0,1 Prozent – genau diese Kette ist der Kern jedes Vertriebs-Reportings.' },
            { t:'table', head:['Übergang','Dein Wert','Typischer Wert','Bewertung'], rows:[
              ['Besucher → Lead','10 %','2 bis 5 %','stark'],
              ['Lead → MQL','40 %','30 bis 40 %','normal'],
              ['MQL → SQL','30 %','rund 13 %','stark'],
              ['SQL → Kunde','8 %','20 bis 30 %','hier bricht es ein'],
            ] },
            { t:'cards', cols:2, items:[
              { title:'10 % mehr Besucher', text:'1.100 statt 1.000 Besucher, alle Quoten bleiben gleich: + 0,1 Kunden.' },
              { title:'Abschlussquote auf 20 % heben', tone:'teal', text:'Gleicher Traffic, aber aus 12 SQL werden 2,4 Kunden: + 1,4 Kunden.' },
            ] },
            { t:'note', text:'Den Engpass zu reparieren schlägt mehr Traffic um das Vierzehnfache. Deshalb lohnt der Blick nach unten im Trichter, bevor oben mehr hineingekippt wird.' },
          ] },
          { eyebrow:'Abschnitt 04', title:'Rückwärts rechnen', lead:'„Wir brauchen mehr Leads" ist kein Ziel. Mit den eigenen Quoten wird daraus eine planbare Zahl.', pill:'04 · Planung', blocks:[
            { t:'table', head:['Schritt','Wert','Ergebnis'], rows:[
              ['Umsatzziel für das Jahr','120.000 €',''],
              ['geteilt durch den durchschnittlichen Dealwert','6.000 €','20 Abschlüsse'],
              ['geteilt durch die Quote SQL → Kunde','25 %','80 SQL'],
              ['geteilt durch die Quote MQL → SQL','25 %','320 MQL'],
              ['geteilt durch die Quote Lead → MQL','40 %','800 Leads im Jahr'],
              ['','','rund 67 neue Leads pro Monat'],
            ] },
            { t:'note', text:'Die Rechnung funktioniert nur mit deinen eigenen Quoten. Deshalb steht sie am Ende und nicht am Anfang: erst messen, dann planen. Und sie zeigt sofort, ob ein Ziel überhaupt realistisch ist.' },
          ] },
          { eyebrow:'Abschnitt 05', title:'Reports, Dashboards & Rhythmus', lead:'Aus Zahlen wird erst mit Struktur und festem Takt eine Entscheidungsgrundlage.', pill:'05 · Reporting', blocks:[
            { t:'cards', cols:3, items:[
              { title:'Report-Bibliothek nutzen', text:'Vorgefertigte Funnel-, Traffic- und Kampagnen-Reports in HubSpot liefern schnell fundierte Einblicke.' },
              { title:'Eigene Reports bauen', tone:'teal', text:'Mit dem Report Builder individuelle Fragen beantworten – z. B. welche Inhalte am besten performen.' },
              { title:'Attribution verstehen', text:'Attribution-Reports zeigen, welche Kanäle und Touchpoints zur Konvertierung beitragen.' },
            ] },
            { t:'table', head:['Rhythmus','Inhalt'], rows:[
              ['Wöchentlich','Kurze Team-Reports: neue Leads, mögliche Engpässe – jeder bleibt informiert und kann schnell reagieren.'],
              ['Monatlich','Ist vs. Ziel vergleichen, Trends erkennen, strategische Anpassungen besprechen.'],
              ['Anlassbezogen','Kampagnen-Abschluss, Quartalsberichte oder Auffälligkeiten – regelmäßig messen, ohne zu übertreiben.'],
            ] },
            { t:'checklist', items:[
              { title:'Trends statt Einzelwerte', text:'Eine Zahl allein sagt wenig – beobachte Entwicklungen über die Zeit.' },
              { title:'KPIs im Kontext', text:'Vergleiche mit Zielen, Vorjahr oder Branchenschnitt für eine realistische Einordnung.' },
              { title:'Ursachen verstehen', text:'Zahlen zeigen das Was, du suchst das Warum – kombiniere Daten mit Feedback.' },
              { title:'Zielgruppengerecht präsentieren', text:'Management braucht strategische KPIs, das operative Team taktische. Gib Reports Titel und kurze Zusammenfassung.' },
            ] },
          ] },
          { eyebrow:'Abschnitt 06', title:'Zwei Fallbeispiele', lead:'Gute Öffnungsraten ohne Abschlüsse – und 500 MQL im Monat, die nichts bringen.', pill:'06 · Fallbeispiele', blocks:[
            { t:'note', text:'Fall 1 – Unternehmen Alpha: Wöchentliche Nurturing-Mails mit Tipps und Blog-Links, ordentliche Öffnungs- und Klickraten, aber kaum Abschlüsse. Mögliche Ursachen: Inhalte passen nicht zur Kaufphase, der Call-to-Action überzeugt nicht, oder Leads werden warm gehalten, ohne Richtung Abschluss geführt zu werden.' },
            { t:'note', text:'Lösung für Fall 1: Gezieltere Inhalte mit klarem Nutzen für die späte Phase und persönlichere Ansprache – plus eine Abstimmung mit Sales, wann ein Lead übergeben wird und wie schnell nachgefasst wird (SLA).' },
            { t:'note', text:'Fall 2 – Startup Beta: 500 neue MQL pro Monat, aber die MQL-zu-SQL-Conversion liegt unter 5 %. Sales sagt: „Die Leads sind nicht kaufbereit." Sind die MQL-Kriterien zu lasch? Wenn jeder Download als MQL zählt, bekommt Sales unqualifizierte Leads. Und: 70 % der übergebenen Leads werden vom Vertrieb nie kontaktiert.' },
            { t:'note', text:'Lösung für Fall 2: Gemeinsame Lead-Definition schärfen – Marketing und Sales legen fest, wann ein Lead vertriebsbereit ist. Nachfass-Prozess optimieren, automatisierte Erinnerungen einrichten und das Team für den Wert der Marketing-Leads schulen.' },
          ] },
          { eyebrow:'Zusammenfassung', title:'Recap & Aufgabe', blocks:[
            { t:'cards', cols:4, items:[
              { title:'01 · Messen bringt Klarheit', text:'Nur was du misst, kannst du gezielt verbessern.' },
              { title:'02 · KPIs gezielt wählen', text:'Jede Funnel-Stufe hat eigene Erfolgskennzahlen.' },
              { title:'03 · Reporting schafft Transparenz', text:'Halte dein Team regelmäßig mit Reports up to date.' },
              { title:'04 · Zahlen im Kontext', text:'Vergleich und Feedback machen Daten erst aussagekräftig.' },
            ] },
            { t:'task', label:'Aufgabe · Übung', title:'Eigenen Funnel rückwärts rechnen', goals:[
              'Starte mit zwei bis drei zentralen KPIs statt mit zehn – das vermeidet Analyse-Paralyse.',
              'Rechne von einem eigenen Umsatzziel über Dealwert und Quoten auf die nötige Leadzahl pro Monat zurück.',
              'Identifiziere den schwächsten Übergang im Funnel und leite eine konkrete Maßnahme daraus ab.',
            ] },
          ] },
        ],
      },

      '2.4.11': {
        hero: { eyebrow:'Kapitel 2.4.11 · Lektion 11', title:'Vertriebsdaten richtig nutzen', desc:'Rohdaten sind noch keine Erkenntnis. Diese Lektion zeigt, wie aus Zahlen im CRM belastbare Kennzahlen werden – und wie du Trends, Saisonalität und Ausreißer voneinander unterscheidest.', chips:['Modul 2 · Lead Management & -reporting','≈ 60 Minuten'] },
        sections: [
          { eyebrow:'Abschnitt 01', title:'Warum datengetrieben?', lead:'Richtig genutzt sind Vertriebsdaten ein Kompass – und schützen vor Irrwegen.', pill:'01 · Relevanz', blocks:[
            { t:'cards', cols:3, items:[
              { title:'Daten = Erfolg', text:'Rund 65 % der datengetriebenen Mittelständler übertreffen finanziell ihre Konkurrenz – gegenüber 33 % der übrigen.' },
              { title:'Messbarer Nutzen', tone:'teal', text:'Analytics-Projekte bringen im Schnitt 8 % mehr Umsatz und 10 % weniger Kosten.' },
              { title:'Agil & innovativ', text:'Datengetriebene Unternehmen sind anpassungsfähiger – besonders in unsicheren Märkten.' },
            ] },
            { t:'note', text:'Im Vertriebsalltag werden Entscheidungen oft intuitiv getroffen. Die zentrale Frage dieser Lektion: Wie nutzen wir Vertriebsdaten sinnvoll – von der Erhebung bis zur Entscheidung?' },
          ] },
          { eyebrow:'Abschnitt 02', title:'Datenquellen, Rohdaten & KPIs', lead:'Erst der Kontext macht aus einer Zahl eine Kennzahl.', pill:'02 · Grundlagen', blocks:[
            { t:'cards', cols:3, items:[
              { title:'CRM-Systeme', text:'Zentrales Herzstück: Leads, Kontakte, Deals und Umsätze – z. B. HubSpot.' },
              { title:'Website & Tracking', tone:'teal', text:'Web-Analytics zeigen Besucherzahlen, Klicks und Conversions – wichtig für die Lead-Generierung.' },
              { title:'Kommunikationskanäle', text:'E-Mails, Calls, Chats und Social Media liefern Daten zu qualitativen Touchpoints.' },
            ] },
            { t:'table', head:['','Rohdaten','KPI'], rows:[
              ['Definition','Unverarbeitete Zahlen wie „150 Leads" oder „30 Verkaufsgespräche"','Kennzahlen, die Rohdaten ins Verhältnis setzen'],
              ['Aussagekraft','noch ohne Kontext','zeigt Erfolg, z. B. Conversion-Rate von 10 %'],
            ] },
            { t:'note', text:'Ein Dashboard funktioniert wie ein Cockpit: Es zeigt Leistung und Warnsignale. Achte beim Lesen auf Vergleiche (Ist vs. Soll) und Segmentierung (z. B. Produkt, Region). Und: Garbage in, garbage out – jede Analyse ist nur so gut wie die Daten, auf denen sie beruht.' },
          ] },
          { eyebrow:'Abschnitt 03', title:'Daten über Zeit lesen', lead:'Trend, Saisonalität, Rauschen und Ausreißer – vier Dinge, die man leicht verwechselt.', pill:'03 · Zeitverlauf', blocks:[
            { t:'cards', cols:4, items:[
              { title:'Momentaufnahme vs. Trend', text:'Einzelwerte sind nur ein Foto. Ein starker Monat kann Zufall sein, sechs starke Monate zeigen echten Erfolg.' },
              { title:'Saisonalität', tone:'teal', text:'Sommerloch, Feiertage und Budgetzyklen erzeugen Hochs und Tiefs. Mit dem Vorjahreszeitraum vergleichen, nicht mit dem Vormonat.' },
              { title:'Signal vs. Rauschen', text:'Wenige Abschlüsse pro Woche springen stark. Ein gleitender Durchschnitt über vier Wochen trennt Signal von Zufall.' },
              { title:'Ausreißer', text:'Ein Großdeal verzerrt den Durchschnitt. Nach der Ursache fragen statt löschen – und keinen Ausnahme-Monat aufs Jahr hochrechnen.' },
            ] },
            { t:'table', head:['','Frühindikatoren','Spätindikatoren'], rows:[
              ['Beispiele','Pipeline-Zugänge, Termine, Angebote, Sales-Cycle','Umsatz, neuer ARR, Abschlüsse'],
              ['Aussage','zeigen heute, was sich morgen im Umsatz zeigt','beweisen den Erfolg, kommen aber spät'],
              ['Steuerbarkeit','erlauben rechtzeitiges Gegensteuern','kaum noch beeinflussbar'],
            ] },
          ] },
          { eyebrow:'Abschnitt 04', title:'Zwei Fallbeispiele', lead:'Ein Funnel-Abbruch mit klarer Ursache – und eine Quote, die in die Irre führt.', pill:'04 · Fallbeispiele', blocks:[
            { t:'note', text:'Fall 1: 100 neue Leads pro Monat über die Website, aber nur rund 10 qualifizierte Opportunities. Im Dashboard sichtbar: 100 Leads → 40 kontaktiert → 10 SQL → 5 Angebote → 1 Abschluss. Die Analyse der Response Time zeigt: Leads werden erst nach 5 Tagen kontaktiert – die Conversion bricht ein, weil die Reaktionszeit zu lang ist. Maßnahme: Nachfassen innerhalb 24 Stunden plus automatische Benachrichtigung im CRM.' },
            { t:'note', text:'Fall 2: Mitarbeiter A schließt 9 von 10 Deals ab (90 %), Mitarbeiter B 20 von 100 (20 %). Auf den ersten Blick ist A der Top-Performer – in absoluten Zahlen hat B aber mehr als doppelt so viele Abschlüsse. A hatte nur 10 Opportunities, eine sehr kleine Stichprobe.' },
            { t:'note', text:'Die Lektion aus Fall 2: Immer den Kontext prüfen. Prozentwerte und Momentaufnahmen allein führen in die Irre. Auch der Vergleichszeitraum zählt – „Umsatz +30 % gegenüber Vormonat" klingt gut, wenn der Vormonat nicht ausgerechnet die Urlaubszeit war.' },
          ] },
          { eyebrow:'Abschnitt 05', title:'Von der Kennzahl zur Aktion', lead:'Zahlen allein verändern nichts.', pill:'05 · Entscheidung', blocks:[
            { t:'flow', tone:'teal', cols:3, steps:[
              { num:'01', title:'Kennzahl in Kontext setzen', text:'Immer mit Zielen, Vorjahreswerten oder Benchmarks vergleichen.' },
              { num:'02', title:'Nach dem Warum fragen', text:'Auffällige Entwicklungen analysieren, Ursachen erkennen statt Symptome betrachten.' },
              { num:'03', title:'Maßnahme ableiten', text:'Konkrete Schritte entwickeln – Kampagnen anpassen oder das Team gezielt schulen.' },
            ] },
            { t:'checklist', items:[
              { title:'Ziele & KPIs festlegen', text:'Wenige, aber relevante Kennzahlen, die zu euren Zielen passen.' },
              { title:'Regelmäßige Daten-Reviews', text:'Feste Check-ins, um Trends zu erkennen und Probleme früh anzugehen.' },
              { title:'Datenqualität sichern', text:'Klare Prozesse, Pflichtfelder und Dubletten-Checks im CRM.' },
              { title:'Daten plus Erfahrung', text:'Dateninformierte Intuition bringt die besten Entscheidungen – Zahlen und Bauchgefühl im Zusammenspiel.' },
            ] },
          ] },
          { eyebrow:'Zusammenfassung', title:'Recap & Aufgabe', blocks:[
            { t:'cards', cols:4, items:[
              { title:'01 · Verhältnisse statt Volumen', text:'Conversion-Raten zeigen, wo der Funnel wirklich hakt.' },
              { title:'02 · Trends schlagen Einzelwerte', text:'Saisonalität und Rauschen einordnen, bevor man urteilt.' },
              { title:'03 · Kontext entscheidet', text:'Stichprobe, Zeitraum und Ursache prüfen – nicht der ersten Zahl trauen.' },
              { title:'04 · Analyse endet in Entscheidung', text:'Aus dem Befund eine konkrete, messbare Maßnahme ableiten.' },
            ] },
            { t:'task', label:'Aufgabe · Task Sheet', title:'Quarterly-Pitch als Sales Manager', goals:[
              'KPIs & Ziele: Lege je Funnel-Stufe sinnvolle Kennzahlen fest und recherchiere realistische Zielwerte.',
              'IST-Situation analysieren: Conversion-Raten, CPL/CAC und der Vergleich der Zeiträume zeigen, wo es hakt.',
              'Quarterly-Pitch: Verdichte deine Befunde zu konkreten Maßnahmen und präsentiere sie überzeugend.',
            ] },
          ] },
        ],
      },

      '2.4.12': {
        hero: { eyebrow:'Kapitel 2.4.12 · Lektion 12', title:'Reporting im Vertrieb gezielt einsetzen', desc:'Analyse ist die Stichprobe, Reporting der Dauerlauf. Diese Lektion zeigt, welche Report-Typen es im Vertrieb gibt und wie ein Report gebaut wird, der eine Frage beantwortet und in einer Maßnahme endet.', chips:['Modul 2 · Lead Management & -reporting','≈ 60 Minuten'] },
        sections: [
          { eyebrow:'Abschnitt 01', title:'Von der Analyse zum Reporting', lead:'Aus einmaligen Erkenntnissen werden laufende Entscheidungen.', pill:'01 · Abgrenzung', blocks:[
            { t:'cards', cols:2, items:[
              { title:'Analyse', text:'Eine einmalige Auswertung beantwortet eine konkrete Frage – z. B. „Warum sank die Abschlussquote?"' },
              { title:'Reporting', tone:'teal', text:'Der wiederkehrende Blick: dieselben Kennzahlen regelmäßig, automatisiert und für alle sichtbar.' },
            ] },
            { t:'note', text:'Definition: Reporting ist das regelmäßige Erfassen und Aufbereiten von Vertriebsdaten – zum Beispiel in wöchentlichen Berichten. Es ist dein Frühwarnsystem: Es zeigt rechtzeitig, ob du auf Kurs bist oder nachjustieren musst.' },
          ] },
          { eyebrow:'Abschnitt 02', title:'Warum ein Report, nicht nur eine KPI?', lead:'Eine KPI ist ein Datenpunkt, ein Report die Geschichte dahinter.', pill:'02 · Nutzen', blocks:[
            { t:'cards', cols:3, items:[
              { title:'Kontext', text:'Eine Zahl allein sagt wenig. Ein Report zeigt sie über die Zeit, gegen Ziel und Vorjahr.' },
              { title:'Zusammenhang', tone:'teal', text:'Reports verbinden Kennzahlen – z. B. Aktivität und Abschlussquote – und decken Ursachen auf.' },
              { title:'Verteilung statt Mittelwert', text:'Ein Report zeigt, wie sich Werte verteilen. Ein Durchschnitt verbirgt Ausreißer und Risiken.' },
            ] },
            { t:'checklist', items:[
              { title:'Adressatengerecht', text:'Management braucht andere Kennzahlen als das operative Team – Inhalt und Tiefe anpassen.' },
              { title:'Fester Rhythmus', text:'Wöchentlich Kurzes, monatlich Tiefe. Reporting wirkt nur, wenn es regelmäßig passiert.' },
              { title:'Eine Frage, eine Handlung', text:'Jeder Report beantwortet eine klare Frage und endet in einer Maßnahme – kein Zahlenfriedhof.' },
            ] },
          ] },
          { eyebrow:'Abschnitt 03', title:'Welche Reports es im Vertrieb gibt', lead:'Für jede Frage der passende Report – nicht ein Report für alles.', pill:'03 · Report-Typen', blocks:[
            { t:'table', head:['Report-Typ','Frage','Inhalt'], rows:[
              ['Funnel- & Conversion-Report','Wo verlieren wir Leads zwischen den Stufen?','Conversion-Raten je Übergang'],
              ['Pipeline- & Forecast-Report','Welche Deals sind offen, wie viel Umsatz ist zu erwarten?','Bewertung offener Deals nach Wahrscheinlichkeit und Wert'],
              ['Aktivitäts-Report','Wie aktiv ist das Team?','Calls, Mails, Termine je Person und Zeitraum'],
              ['Kunden- & Zufriedenheits-Report','Wie steht es um Zufriedenheit, Nutzung und Churn?','NPS, Feedback-Trends, Risikokunden'],
            ] },
            { t:'note', text:'Pipeline-Report: Die Einschätzung offener Deals nach Wahrscheinlichkeit und Wert ergibt deinen Forecast. Liegen Prognosen unter Ziel, kannst du früh reagieren – mit Fokus auf große Deals oder mehr Leads. Forecasting ist wie ein Wetterbericht für deinen Vertrieb.' },
            { t:'note', text:'Zufriedenheits-Report: Eine quartalsweise NPS-Umfrage zeigt Stärken und Schwächen. Häufige Kritik – etwa zu einem fehlenden Feature – wird systematisch erfasst und ans Produktteam gegeben; Kunden mit Kritik werden direkt angesprochen. So werden Kündigungen vermieden, bevor jemand abspringt.' },
          ] },
          { eyebrow:'Abschnitt 04', title:'Einen guten Report bauen', lead:'Drei Schritte – und drei Fehler, die man dabei vermeidet.', pill:'04 · Aufbau', blocks:[
            { t:'flow', tone:'teal', cols:3, steps:[
              { num:'01', title:'Frage & Datenquelle', text:'Erst die Frage festlegen, dann die passende Quelle wählen – Deals, Kontakte oder Tickets.' },
              { num:'02', title:'Kennzahl, Filter & Segment', text:'Richtige Metrik wählen, sinnvoll filtern (Zeitraum, Phase) und nach Quelle oder Team segmentieren.' },
              { num:'03', title:'Visualisierung & Adressat', text:'Passenden Diagrammtyp wählen und Inhalt an die Zielgruppe anpassen.' },
            ] },
            { t:'cards', cols:3, items:[
              { title:'Vanity-Reports', text:'Schöne Zahlen ohne Konsequenz – ein Report ohne Maßnahme ist verschwendete Zeit.' },
              { title:'Zu viel auf einmal', text:'30 Kennzahlen erschlagen, statt zu klären. Lieber wenige, die eine Frage beantworten.' },
              { title:'Kein Kontext & Rhythmus', text:'Nackte Zahlen ohne Vergleich täuschen; unregelmäßiges Reporting verliert Wirkung.' },
            ] },
            { t:'note', text:'In HubSpot: Reporting → Berichte → Bericht erstellen, als Vorlage oder eigener Bericht. Datenquelle und Kennzahl festlegen (z. B. „Umsatz gewonnener Deals nach Bearbeiter:in"), sinnvoll filtern (Zeitraum, Phase = Closed Won) und den Diagrammtyp wählen.' },
          ] },
          { eyebrow:'Abschnitt 05', title:'Vom Report zum Dashboard', lead:'Ein Dashboard bündelt mehrere Reports zu einem Cockpit.', pill:'05 · Ausblick', blocks:[
            { t:'note', text:'Überlege beim Report-Bauen schon, welche Reports später auf dein Dashboard gehören. Wie du sie zu einem Dashboard kombinierst, ist Thema der nächsten Lektion – heute legst du mit guten Reports das Fundament.' },
          ] },
          { eyebrow:'Zusammenfassung', title:'Recap & Aufgabe', blocks:[
            { t:'cards', cols:3, items:[
              { title:'01 · Report schlägt Einzel-KPI', text:'Erst der Report setzt Zahlen in Kontext, deckt Zusammenhänge auf und führt zur Handlung.' },
              { title:'02 · Für jede Frage ein Report', text:'Funnel, Pipeline, Forecast, Aktivitäten, Kunden – je Frage der passende Report-Typ.' },
              { title:'03 · Gut gebaut heißt handlungsorientiert', text:'Frage, Datenquelle, Filter, Visualisierung, Adressat, Maßnahme – so entsteht ein guter Report.' },
            ] },
            { t:'task', label:'Aufgabe · Task Sheet CRM4U', title:'Als Vertriebsanalyst:in Reports aufbauen', goals:[
              'Team-Performance: Abschlussquoten, Aktivität vs. Ergebnis und Entwicklung über die Zeit auswerten.',
              'Zufriedenheit & Retention: NPS, Churn und Risikokunden analysieren und Maßnahmen ableiten.',
              'Report in HubSpot: Einen eigenen Report anlegen – Grundlage für das Dashboard in der nächsten Lektion.',
              'Gruppenübung Kravio: Die Abschlussquote ist gesunken. Welche zwei Reports oder KPIs würdest du zuerst prüfen, um der Ursache auf den Grund zu gehen?',
            ] },
          ] },
        ],
      },

      '2.4.13': {
        hero: { eyebrow:'Kapitel 2.4.13 · Lektion 13', title:'Sales Dashboards erstellen', desc:'Ein Dashboard bündelt die wichtigsten Reports zu einem Cockpit: fokussiert, übersichtlich und handlungsorientiert. Ohne Dashboard ist Vertrieb Blindflug.', chips:['Modul 2 · Lead Management & -reporting','≈ 60 Minuten'] },
        sections: [
          { eyebrow:'Abschnitt 01', title:'Warum du ein Dashboard brauchst', lead:'Jeden Tag entstehen neue Kontakte, Angebote und Verkaufszahlen – ohne Überblick navigierst du im Dunkeln.', pill:'01 · Warum', blocks:[
            { t:'cards', cols:3, items:[
              { title:'Ohne Struktur keine Übersicht', text:'Daten entstehen laufend, aber niemand sieht das Gesamtbild.' },
              { title:'Chancen gehen verloren', tone:'teal', text:'Probleme wie zu wenige Abschlüsse erkennst du zu spät – Entscheidungen fallen aus dem Bauch.' },
              { title:'Transparenz live', text:'Ein Dashboard zeigt, wo du stehst: Leads, Pipeline, Abschlüsse.' },
            ] },
            { t:'checklist', items:[
              { title:'Fokussiert', text:'Nur die 5 bis 10 wichtigsten KPIs – statt in Zahlen zu ertrinken.' },
              { title:'Übersichtlich', text:'Klare Diagramme, verständliche Begriffe – alle im Team verstehen sofort, was Sache ist.' },
              { title:'Handlungsorientiert', text:'Jede Zahl hat einen Zweck: Du kannst direkt Maßnahmen ableiten.' },
            ] },
          ] },
          { eyebrow:'Abschnitt 02', title:'Die richtigen KPIs wählen', lead:'Jede Kennzahl sollte entweder ein Problem sichtbar oder einen Erfolg messbar machen.', pill:'02 · KPIs', blocks:[
            { t:'table', head:['Bereich','Kennzahl','Was sie zeigt'], rows:[
              ['Funnel-Eingang','Neue Leads pro Monat','Ob genug neue Kontakte reinkommen – Pipeline-Nachschub gesichert?'],
              ['Funnel-Qualität','Qualifizierte Leads (SQL)','Wie viele werden zu echten Verkaufschancen? Qualität und Effizienz der Qualifizierung.'],
              ['Funnel-Übergang','Konversionsrate Lead → Opportunity','Zeigt früh Engpässe und Optimierungspotenziale.'],
              ['Pipeline','Offene Deals & Pipeline-Wert','Ob noch genug Treibstoff im Vertrieb ist.'],
              ['Abschlussstärke','Abschlussquote (Win Rate)','Wie viele Angebote gewonnen werden – sinkende Werte sind ein Warnsignal.'],
              ['Ergebnis','Gewonnene Deals & Umsatz','Den echten Output, z. B. 30.000 € neuer Umsatz im Quartal.'],
            ] },
            { t:'note', text:'Weniger ist mehr: Starte mit wenigen, aber aussagekräftigen KPIs, die eng mit euren Zielen verknüpft sind. Zu viele oder irrelevante Metriken machen das Dashboard unübersichtlich – oder führen zu falschen Entscheidungen.' },
          ] },
          { eyebrow:'Abschnitt 03', title:'Trends und Ziele sichtbar machen', lead:'Ein gutes Dashboard ist wie ein Tacho mit Verlauf – es zeigt, ob du beschleunigst oder abbremst.', pill:'03 · Steuerung', blocks:[
            { t:'cards', cols:3, items:[
              { title:'Zeitreihen anzeigen', text:'KPIs im Verlauf zeigen – Leads oder Umsatz pro Monat. Ein Graph sagt mehr als eine Zahl.' },
              { title:'Perioden vergleichen', tone:'teal', text:'Dieser Monat vs. letzter Monat, dieses Quartal vs. Vorjahr – so erkennst du Fortschritte direkt.' },
              { title:'Frühwarnindikatoren', text:'Eine sinkende Conversion-Rate über drei Monate hilft zu handeln, bevor es kritisch wird.' },
            ] },
            { t:'checklist', items:[
              { title:'Klare Vertriebsziele definieren', text:'Ohne Ziel ist jede Zahl wertlos. Setze Benchmarks wie „20 Kunden pro Quartal" oder „100.000 € Jahresumsatz".' },
              { title:'Soll vs. Ist sichtbar machen', text:'Fortschritt erfassen, z. B. „75 % des Ziels erreicht".' },
              { title:'Abweichungen als Handlungssignal', text:'Ziel verfehlt heißt handeln, Ziel fast erreicht motiviert. Abweichungen zeigen, wo du eingreifen musst.' },
            ] },
          ] },
          { eyebrow:'Abschnitt 04', title:'Dashboard in HubSpot bauen', lead:'Bis zu zehn Reports pro Dashboard – ganz ohne Programmierung.', pill:'04 · HubSpot', blocks:[
            { t:'flow', cols:3, steps:[
              { num:'01', title:'Dashboard erstellen', text:'Mit Template oder leer starten. Die Report-Bibliothek liefert Vorlagen wie „Umsatz nach Monat" oder „Deals nach Phase".' },
              { num:'02', title:'Berichte hinzufügen & filtern', text:'Standard-Reports wie „Deals gewonnen vs. verloren" wählen und mit einfachen Filtern (Zeitraum, Pipeline) auf Team und Fokus zuschneiden.' },
              { num:'03', title:'Layout anpassen', text:'Wichtiges nach oben, per Drag & Drop anordnen: oben KPIs als Zahl, unten Diagramme für den Verlauf.' },
            ] },
            { t:'cards', cols:3, items:[
              { title:'Einfachheit siegt', text:'Balken für Vergleiche, Linien für Trends, Torten für Anteile. Die Aussage muss in Sekunden klar sein.' },
              { title:'Klare Beschriftungen', tone:'teal', text:'Kein Fachjargon, sondern „Konversionsrate Lead zu Kunde (%)". Einheitliche Farben: Grün = Ziel erreicht, Rot = Rückstand.' },
              { title:'Eine Botschaft pro Chart', text:'Jedes Diagramm beantwortet eine konkrete Frage. Kein Multichart-Monster – lieber aufteilen.' },
            ] },
            { t:'note', text:'Ein Dashboard nutzt man, statt es nur anzuschauen: täglicher Kurz-Check als Startseite in HubSpot, gemeinsamer Blick im Weekly auf Zielerreichung und Engpässe, und ein regelmäßiges Review, ob die KPIs noch zu den Zielen passen.' },
          ] },
          { eyebrow:'Abschnitt 05', title:'Fallbeispiel SaaSCo', lead:'Ein B2B-SaaS-Anbieter für KMU mit reinem Inbound-Funnel, fünf Leuten im Vertrieb – und Excel-Listen pro Person.', pill:'05 · Fallbeispiel', blocks:[
            { t:'note', text:'Ausgangslage: Viele Leads, wenig Überblick. Marketing generiert fleißig Kontakte, aber im Vertrieb fehlt Transparenz: Wer sind die heißesten Leads? Wie viele Deals sind diesen Monat realistisch? Niemand weiß, in welcher Funnel-Stufe Leads steckenbleiben oder ob das Quartalsziel erreichbar ist.' },
            { t:'table', head:['KPI','Warum für SaaSCo'], rows:[
              ['Neue Leads pro Monat','Als reines Inbound-Team zentral – zeigt, ob das Marketing genug potenzielle Kunden liefert.'],
              ['Konversionsraten Lead → SQL und SQL → Kunde','Zeigen, wie effizient Leads umgewandelt werden. Sinkende Raten warnen vor Lead-Qualität oder Sales-Prozess.'],
              ['Gewonnene Deals & MRR','Für SaaS entscheidend: monatlich wiederkehrender Umsatz plus Anzahl gewonnener Deals.'],
            ] },
            { t:'flow', tone:'teal', cols:3, steps:[
              { num:'Oben', title:'Funnel-Übersicht', text:'Zahlenfelder wie „Leads: 120" und „Lead → Kunde: 8 %", dazu ein Funnel-Diagramm: 120 Leads → 60 SQL → 10 Kunden.' },
              { num:'Mitte', title:'Pipeline-Status', text:'Balken- oder Trichterdiagramm mit Anzahl Deals pro Phase – so werden Engpässe sichtbar.' },
              { num:'Unten', title:'Ergebnis & Zielabgleich', text:'„MRR: 50.000 € vs. Ziel: 60.000 €" als Gauge oder Zahlenvergleich, Deals farblich markiert.' },
            ] },
            { t:'note', text:'Die Auswertung des Entwurfs zeigte: Ziele waren nicht auf den ersten Blick sichtbar, der MRR-Gauge wirkte doppelt zur Zahl daneben, und einzelne Charts waren redundant oder unklar beschriftet. Die Verbesserungen: Soll-Ist-Vergleich sichtbar machen, Redundanzen streichen, einheitliche Farben und klarere Beschriftungen.' },
          ] },
          { eyebrow:'Zusammenfassung', title:'Recap & Aufgabe', blocks:[
            { t:'cards', cols:4, items:[
              { title:'01 · Dashboard = Kompass', text:'Zeigt jederzeit, wo du im Vertriebsprozess stehst. Ohne Dashboard Blindflug, mit Dashboard datengesteuerte Navigation.' },
              { title:'02 · Fokus auf KPIs', text:'Wenige, klare Kennzahlen statt Zahlenwust. Jede Zahl muss einen Zweck haben.' },
              { title:'03 · Von Daten zu Taten', text:'Mit den richtigen KPIs wird das Dashboard ein Steuerungsinstrument für mehr Vertriebserfolg.' },
              { title:'04 · Einfach & aktiv', text:'Klar visualisieren, Soll und Ist vergleichen, täglich im Team nutzen. Nur ein aktiv genutztes Dashboard bringt Mehrwert.' },
            ] },
            { t:'task', label:'Aufgabe · Praxis', title:'Eigenes Sales Dashboard in HubSpot', goals:[
              'Erstelle ein erstes Dashboard mit Basis-KPIs (Leads, Deals, Umsatz) – ohne auf Perfektion zu warten.',
              'Prüfe es gegen die Checkliste: Fokus (was kannst du weglassen?), Klarheit (versteht es ein neues Teammitglied?), Handlungsbezug (leitet sich eine Aktion ab?).',
              'Hole Feedback von Kolleg:innen ein und nimm sinnvolle Wünsche direkt auf.',
            ] },
          ] },
        ],
      },

      '2.4.14': {
        hero: { eyebrow:'Kapitel 2.4.14 · Lektion 14', title:'Pipeline Management & Umsatzprognose', desc:'Die Pipeline ist dein Blick nach vorn – aber nur, wenn sie gepflegt ist. Diese Lektion zeigt, was eine gesunde Pipeline ausmacht und wie daraus eine belastbare Umsatzprognose entsteht.', chips:['Modul 2 · Lead Management & -reporting','≈ 60 Minuten'] },
        sections: [
          { eyebrow:'Abschnitt 01', title:'Warum Pipeline Management', lead:'Die Pipeline bildet alle laufenden Deals ab, geordnet nach Phase.', pill:'01 · Grundlage', blocks:[
            { t:'cards', cols:3, items:[
              { title:'Alle offenen Deals im Blick', text:'Die Pipeline zeigt, was läuft – sauber sortiert nach Phase.' },
              { title:'Der Weg des Kunden', tone:'teal', text:'Jede Phase steht für einen Schritt im Kaufprozess, so siehst du, wie weit ein Deal ist.' },
              { title:'Grundlage für Steuerung', text:'Die Pipeline zeigt, was reinkommt, und ist die Basis für Reporting und Prognose.' },
            ] },
            { t:'note', text:'Ohne Pflege veraltet sie: Alte Deals, falsche Beträge und überfällige Abschlussdaten verzerren das Bild. Deals bleiben liegen, und die Prognose ist immer nur so gut wie die Pipeline, aus der sie stammt. Pipeline Management heißt, die Pipeline sauber, ehrlich und in Bewegung zu halten.' },
          ] },
          { eyebrow:'Abschnitt 02', title:'Eine gesunde Pipeline', lead:'Volumen, Ehrlichkeit und Bewegung – das ist die Basis jeder verlässlichen Prognose.', pill:'02 · Gesundheit', blocks:[
            { t:'cards', cols:3, items:[
              { title:'Genug Deckung', text:'Es sind genug offene Deals da, um das Ziel realistisch zu erreichen.' },
              { title:'Realistische Deals', tone:'teal', text:'Beträge und Abschlussdaten sind aktuell und ehrlich, nicht geschönt.' },
              { title:'Bewegung statt Stau', text:'Deals wandern regelmäßig weiter, statt in einer Phase festzuhängen.' },
            ] },
            { t:'note', text:'Pipeline-Coverage: Der offene Pipeline-Wert im Verhältnis zum Ziel für den Zeitraum. Die Faustregel lautet ungefähr eins geteilt durch die Win Rate – bei 25 Prozent also das Vierfache des Ziels. Reicht die Deckung nicht, wird das Ziel unrealistisch, lange bevor das Quartal endet.' },
            { t:'checklist', items:[
              { title:'Karteileichen schließen', text:'Deals ohne Aktivität oder mit lange überfälligem Abschlussdatum ehrlich schließen.' },
              { title:'Daten aktuell halten', text:'Beträge und Abschlussdaten pflegen. Ohne Abschlussdatum fällt ein Deal aus der Prognose.' },
              { title:'Nächste Schritte je Deal', text:'Jeder offene Deal braucht einen klaren nächsten Schritt und einen Termin.' },
              { title:'Aging prüfen', text:'Wie lange liegt ein Deal in seiner aktuellen Phase? Deals weit über dem Schnitt sind ein Warnsignal.' },
            ] },
          ] },
          { eyebrow:'Abschnitt 03', title:'Von der Pipeline zur Prognose', lead:'Ein guter Forecast zeigt das Wahrscheinliche, nicht das Erhoffte.', pill:'03 · Forecast', blocks:[
            { t:'note', text:'Die Umsatzprognose schätzt, wie viel Umsatz in einem Zeitraum realistisch abgeschlossen wird. Sie stützt sich auf die offene Pipeline, nicht auf ein Bauchgefühl – und macht aus der Pipeline ein Planungsinstrument: Sie steuert Einstellungen, Budgets und Ziele, und zeichnet sich eine Lücke zum Ziel ab, bleibt Zeit zum Handeln.' },
            { t:'flow', tone:'teal', cols:3, steps:[
              { num:'01', title:'Wahrscheinlichkeit je Phase', text:'Jede Deal-Phase trägt eine Abschlusswahrscheinlichkeit, zum Beispiel 20, 60 oder 80 Prozent.' },
              { num:'02', title:'Wert mal Wahrscheinlichkeit', text:'Ein Deal über 10.000 € in einer Phase mit 60 Prozent zählt gewichtet 6.000 €.' },
              { num:'03', title:'Summe ist der Forecast', text:'Die Summe aller gewichteten Deals ergibt den erwarteten Umsatz.' },
            ] },
          ] },
          { eyebrow:'Abschnitt 04', title:'Forecasting-Methoden', lead:'Es gibt nicht die eine Methode. Gute Teams kombinieren mehrere und gleichen sie ab.', pill:'04 · Methoden', blocks:[
            { t:'table', head:['Methode','Vorgehen','Stärke und Grenze'], rows:[
              ['Gewichtete Pipeline','Deals mit der Wahrscheinlichkeit ihrer Phase gewichten','schnell und datennah'],
              ['Historischer Trend / Run-Rate','Durchschnitt vergangener Perioden fortschreiben','guter Anker, aber blind für neue Deals und Marktveränderungen – Saisonalität beachten'],
              ['Bottom-up','Prognose aus der Summe der einzelnen Deals','nah an der Realität des Teams, erdet die Prognose'],
              ['Top-down','Vom Umsatzziel oder Markt herunterrechnen','gibt die Richtung, deckt unrealistische Annahmen auf'],
            ] },
            { t:'cards', cols:3, items:[
              { title:'Zu optimistisch', text:'Deals werden zu hoch oder zu früh eingeschätzt, die Prognose bricht später ein.' },
              { title:'Sandbagging', text:'Aus Vorsicht wird zu niedrig geschätzt, um am Ende gut dazustehen.' },
              { title:'Alte Deals verfälschen', text:'Karteileichen und fehlende Abschlussdaten verzerren die gewichtete Summe.' },
            ] },
            { t:'note', text:'Die meisten Prognosen scheitern nicht an der Methode, sondern an unsauberen Daten. Genauigkeit entsteht durch Disziplin: gepflegte Daten, an echten Abschlussquoten kalibrierte Wahrscheinlichkeiten und ein regelmäßiger Abgleich von Soll und Ist.' },
          ] },
          { eyebrow:'Abschnitt 05', title:'Pipeline und Forecast in HubSpot', lead:'Die gepflegte Pipeline ist die Grundlage, der Forecast baut direkt darauf auf.', pill:'05 · HubSpot', blocks:[
            { t:'checklist', items:[
              { title:'Das Deal-Board nutzen', text:'Deals per Drag-and-drop durch die Phasen bewegen und den Überblick behalten.' },
              { title:'Phasen und Wahrscheinlichkeiten', text:'Jede Phase trägt eine Abschlusswahrscheinlichkeit – die Basis der gewichteten Pipeline.' },
              { title:'Eigenschaften aktuell halten', text:'Betrag und Abschlussdatum pflegen, sonst fehlt der Deal in der Prognose.' },
            ] },
            { t:'note', text:'Das Forecast-Tool findest du unter Sales → Prognose. Es rollt alle Deals nach erwartetem Abschlussdatum und Phase zusammen – entweder nach Deal-Phase gewichtet oder über Kategorien wie Pipeline, Best Case, Most Likely und Commit. Mitarbeitende können eine eigene Einschätzung abgeben, die die reine Rechnung ergänzt.' },
            { t:'note', text:'Der Forecast-Review macht die Prognose lebendig: fester Rhythmus mit der Leitung, Deals hinterfragen, wenn Team-Einschätzung und Rechnung stark auseinandergehen, und konkrete Maßnahmen ableiten – etwa gefährdete Deals gezielt anschieben.' },
          ] },
          { eyebrow:'Abschnitt 06', title:'Fallbeispiel Kravio', lead:'Volle Pipeline, aber am Quartalsende immer wieder Überraschungen.', pill:'06 · Fallbeispiel', blocks:[
            { t:'note', text:'Ausgangslage: Kravio, Anbieter für digitale Schichtplanung, hat viele Deals, die seit Wochen unbewegt in „Für Kauf qualifiziert" liegen, und bei vielen fehlt das Abschlussdatum. Die Prognose beruht auf Bauchgefühl – niemand kann sagen, wie viel Umsatz wirklich kommt.' },
            { t:'flow', cols:3, steps:[
              { num:'01', title:'Aufräumen zuerst', text:'Fehlende Abschlussdaten ergänzen, überfällige Karteileichen ehrlich schließen.' },
              { num:'02', title:'Aging prüfen', text:'In „Für Kauf qualifiziert" stecken die meisten alten Deals – hier liegt der Engpass.' },
              { num:'03', title:'Nächste Schritte setzen', text:'Jeder verbliebene Deal bekommt einen klaren nächsten Schritt und Termin.' },
            ] },
            { t:'note', text:'Dann rechnen: Jeder offene Deal wird mit der Wahrscheinlichkeit seiner Phase multipliziert, die gewichteten Beträge ergeben den erwarteten Quartalsumsatz, und der Vergleich mit dem Ziel zeigt den Handlungsbedarf.' },
          ] },
          { eyebrow:'Zusammenfassung', title:'Recap & Aufgabe', blocks:[
            { t:'cards', cols:4, items:[
              { title:'01 · Pipeline zuerst', text:'Eine gepflegte, gesunde Pipeline ist die Basis für jede Prognose.' },
              { title:'02 · Gewichtet rechnen', text:'Wert mal Wahrscheinlichkeit je Phase ergibt den erwarteten Umsatz.' },
              { title:'03 · Methoden kombinieren', text:'Gewichtete Pipeline, Trend und Team-Einschätzung zusammen sind am stärksten.' },
              { title:'04 · Review statt Zufall', text:'Regelmäßig prüfen, mit dem Ziel abgleichen und gegensteuern.' },
            ] },
            { t:'task', label:'Aufgabe · Rechenübung', title:'Den Forecast berechnen', goals:[
              'Drei offene Deals: 20.000 € bei 80 Prozent, 30.000 € bei 60 Prozent und 10.000 € bei 20 Prozent. Berechne den gewichteten Forecast – Deal für Deal Wert mal Wahrscheinlichkeit, dann addieren.',
              'Welcher Deal trägt am meisten zur Prognose bei, und warum ist es nicht einfach der größte?',
              'Was würdest du tun, wenn dieser Forecast unter dem Monatsziel liegt?',
              'Checkliste: Sind Beträge und Abschlussdaten aktuell, für alle Phasen realistische Wahrscheinlichkeiten hinterlegt und der Forecast dem Ziel gegenübergestellt?',
            ] },
          ] },
        ],
      },

      '2.7.1': {
        hero: { eyebrow:'Kapitel 2.7.1 · Lektion 1', title:'Grundlagen & strategische Bedeutung von KAM', desc:'Etwa 20 Prozent der Kunden erzeugen 80 Prozent des Umsatzes. Key Account Management betreut genau diese Kunden nicht als Standardfall, sondern als strategische Partner.', chips:['Modul 2 · Account Management & Customer Support','≈ 60 Minuten'] },
        sections: [
          { eyebrow:'Abschnitt 01', title:'Fokus statt Gießkanne', lead:'Unternehmen betreuen viele Kundentypen – aber wenige sind geschäftskritisch.', pill:'01 · Warum KAM', blocks:[
            { t:'note', text:'Pareto-Prinzip: Etwa 20 % der Kunden generieren 80 % des Umsatzes. Diese umsatzstarken, strategisch wichtigen Kunden nennen wir Key Accounts. Wer sie erkennt und gezielt betreut, sichert langfristigen Geschäftserfolg.' },
            { t:'cards', cols:3, items:[
              { title:'Top-Kunden vernachlässigt', text:'Ohne gezielte Betreuung fühlen sich wichtige Kunden nicht wertgeschätzt – das kostet Vertrauen.' },
              { title:'Abwanderungsrisiko steigt', tone:'teal', text:'Wird ein großer Kunde unzufrieden, droht der Absprung – und mit ihm ein erheblicher Umsatzverlust.' },
              { title:'Verkaufspotenzial bleibt liegen', text:'Ohne gezielte Pflege werden Chancen für Up- und Cross-Selling nicht genutzt.' },
            ] },
          ] },
          { eyebrow:'Abschnitt 02', title:'Was ein Key Account ist', lead:'Key Accounts sind nicht nur große Kunden – sie sind geschäftskritische Partner mit Strahlkraft.', pill:'02 · Definition', blocks:[
            { t:'cards', cols:3, items:[
              { title:'Hoher Geschäftswert', text:'Sie bringen überdurchschnittlich viel Umsatz oder haben großes Potenzial.' },
              { title:'Strategisch wichtig', tone:'teal', text:'Oft Referenzkunden mit Ausstrahlung auf die Branche und die eigene Positionierung.' },
              { title:'Loyal & langfristig', text:'Sie bleiben und empfehlen weiter – oder reißen im Worst Case große Lücken.' },
            ] },
            { t:'table', head:['Kriterium','Was es bedeutet'], rows:[
              ['Umsatzanteil','Bringt deutlich mehr Umsatz als der Durchschnitt – oft geschäftskritisch.'],
              ['Multiplikator-Effekt','Stärkt Marke und Vertrieb durch Referenzen und Empfehlungen.'],
              ['Strategisches Potenzial','Bietet Zukunftschancen: neue Märkte, Projekte oder gemeinsame Innovation.'],
            ] },
            { t:'note', text:'Key Account Management ist die Antwort: VIP-Behandlung für Top-Kunden statt Standard, ein fester Ansprechpartner je Partnerschaft und ein Win-Win – der Kunde erreicht seine Ziele, das Unternehmen profitiert durch langfristige Bindung.' },
          ] },
          { eyebrow:'Abschnitt 03', title:'KAM vs. klassischer Vertrieb', lead:'Kein schneller Verkauf, sondern strategische Beziehungspflege.', pill:'03 · Abgrenzung', blocks:[
            { t:'table', head:['','Key Account Management','Klassischer Vertrieb'], rows:[
              ['Fokus','Neu- und Bestandskunden mit hohem Potenzial','Neukunden und schnelle Abschlüsse'],
              ['Zeithorizont','Langfristiger Beziehungsaufbau und strategische Planung','Kurzfristige Ziele, z. B. Quartalsumsatz'],
              ['Rolle','Beraterrolle – Lösungen gemeinsam mit dem Kunden entwickeln','Vertriebsfokus – der Abschluss steht im Vordergrund'],
            ] },
            { t:'cards', cols:3, items:[
              { title:'Zufriedenere Kunden', text:'Individuelle Betreuung sorgt für mehr Vertrauen und langfristige Bindung.' },
              { title:'Weniger Abwanderung', tone:'teal', text:'Enge Beziehungen reduzieren das Risiko, dass wichtige Kunden zur Konkurrenz wechseln.' },
              { title:'Mehr Umsatz', text:'Bestehende Key Accounts kaufen öfter – Cross- und Upselling steigern den Ertrag.' },
            ] },
          ] },
          { eyebrow:'Abschnitt 04', title:'Eine KAM-Strategie definieren', lead:'Vier Bausteine, die als Prozess ineinandergreifen – keine Einmalaktion.', pill:'04 · Strategie', blocks:[
            { t:'flow', tone:'teal', cols:4, steps:[
              { num:'01', title:'Ziele setzen', text:'Klare Ziele intern und mit dem Kunden definieren, Erwartungen abstimmen, damit alle in die gleiche Richtung arbeiten.' },
              { num:'02', title:'Premium-Service', text:'Exzellente Qualität und Zuverlässigkeit sicherstellen, bei Bedarf eigene Prozesse für den Key Account etablieren.' },
              { num:'03', title:'Erfolge messen', text:'Beziehung und Umsatz regelmäßig anhand klarer KPIs prüfen und früh erkennen, wo es hakt oder Potenzial entsteht.' },
              { num:'04', title:'Bedürfnisse antizipieren', text:'Proaktiv mitdenken: Was braucht der Kunde morgen? Ideen und Innovationen anbieten, bevor er fragt.' },
            ] },
            { t:'note', text:'Zwei Querschnittsthemen: Team-Effort koordinieren – alle Abteilungen auf die Kundenstrategie ausrichten und die Zusammenarbeit teamübergreifend steuern. Und Kontinuität sichern – Ziele, Maßnahmen und Betreuung regelmäßig weiterentwickeln.' },
            { t:'cards', cols:3, items:[
              { title:'Kommunikation & Empathie', text:'Zuhören, klar kommunizieren und sich in den Kunden hineinversetzen können.' },
              { title:'Organisation & Führung', text:'Teams koordinieren, den Überblick behalten und Verantwortung übernehmen.' },
              { title:'Analytischer Geschäftssinn', text:'Daten verstehen, Zusammenhänge erkennen und fundierte Entscheidungen treffen.' },
            ] },
          ] },
          { eyebrow:'Abschnitt 05', title:'Praxisbeispiel', lead:'Ein Großkunde mit 25 Prozent Umsatzanteil – behandelt wie alle anderen.', pill:'05 · Praxis', blocks:[
            { t:'flow', cols:3, steps:[
              { num:'01', title:'Ausgangslage', text:'Ein Großkunde bringt 25 % Umsatz, wird aber wie jeder andere Kunde betreut.' },
              { num:'02', title:'KAM eingeführt', text:'Persönliche Betreuung, Ausrichtung des Produkts und exklusiver Support starten.' },
              { num:'03', title:'Ergebnis', text:'Mehr Umsatz, ein langfristiger Vertrag und eine Weiterempfehlung – Win-Win für beide Seiten.' },
            ] },
          ] },
          { eyebrow:'Zusammenfassung', title:'Recap & Aufgaben', blocks:[
            { t:'cards', cols:4, items:[
              { title:'01 · Schlüsselkunden sind Partner', text:'Behandle deine Top-Kunden nicht wie Standardkunden, sondern wie wertvolle Partner.' },
              { title:'02 · Beziehung vor Abschluss', text:'Langfristige Kundenbeziehungen sind wichtiger als kurzfristige Verkaufsabschlüsse.' },
              { title:'03 · Gezielte Betreuung zahlt sich aus', text:'KAM braucht klare Ziele und Teamwork – ziehen alle an einem Strang, profitieren Kunde und Unternehmen.' },
              { title:'04 · Win-Win für Wachstum', text:'Zufriedene Key Accounts bleiben treu, kaufen mehr und treiben nachhaltiges Wachstum voran.' },
            ] },
            { t:'task', label:'Aufgabe 1 · Schlüsselkunden erkennen', title:'Kriterien festlegen', goals:[
              'Szenario: Ein kleines Unternehmen mit 10 Kunden. Ein Kunde macht 30 % Umsatz, zwei weitere je 15 %, der Rest verteilt sich auf kleine Beträge.',
              'Anhand welcher drei Kriterien würdest du entscheiden, welche Kunden Key Accounts sind?',
              'Vergleiche deine Kriterien anschließend mit Umsatzanteil, Multiplikator-Effekt und strategischem Potenzial.',
            ] },
            { t:'task', label:'Aufgabe 2 · KAM in Aktion', title:'Der unzufriedene Großkunde', goals:[
              'Situation: Euer größter Kunde ruft an – er hat ein ernsthaftes Problem mit eurem Produkt und ist unzufrieden.',
              'Wie reagierst du als Key Account Manager sofort?',
              'Was tust du in den nächsten Tagen, um das Vertrauen zu erhalten? Notiere zwei bis drei konkrete Schritte.',
            ] },
          ] },
        ],
      },

      '2.6.1': {
        hero: { eyebrow:'Kapitel 2.6.1 · Lektion 1', title:'Recap: Reibungsloser Vertrieb & Sales Enablement', desc:'Die Wiederholungswoche bündelt die prüfungsrelevanten Inhalte für die HubSpot-Zertifizierungen. Diese Einheit fasst Inbound und Outbound, Sales Enablement, Lead-Qualifizierung, Personas, JTBD und Hero Statements zusammen.', chips:['Modul 2 · HubSpot Prüfungsvorbereitung','≈ 60 Minuten'] },
        sections: [
          { eyebrow:'Abschnitt 01', title:'Ablauf der Wiederholungswoche', lead:'Vorlesung von euch für euch, Tutorien und Praxisarbeitszeit für die HubSpot Academy.', pill:'01 · Rahmen', blocks:[
            { t:'cards', cols:3, items:[
              { title:'Vorlesung von euch für euch', text:'Gemeinsame Wiederholung der prüfungsrelevanten Inhalte. Ihr leitet die Vorlesungen und übt digitales Präsentieren und das Verständnis der Inhalte – mit Fokus auf zentrale Konzepte, Zusammenhänge und Transferfragen.' },
              { title:'Tutorien', tone:'teal', text:'Raum für offene Fragen und individuelle Verständnislücken, Wiederholung an Beispielen je nach Bedarf der Gruppe.' },
              { title:'Praxisarbeitszeit', text:'Selbstlernen mit der HubSpot Academy. Fokus auf die Zertifikatsprüfungen „Sales Software", „Inbound Sales" und „Reibungsloser Vertrieb" – freie Zeiteinteilung.' },
            ] },
            { t:'note', text:'Warum das auf dem Jobmarkt zählt: Du zeigst, dass du moderne Vertriebstools wie HubSpot sicher beherrschst und ab Tag 1 digital mitarbeiten kannst – ohne lange Einarbeitung. Das Zertifikat sticht im Lebenslauf hervor, besonders bei SaaS- und Online-Firmen.' },
          ] },
          { eyebrow:'Abschnitt 02', title:'Inbound vs. Outbound', lead:'In der Praxis kommt beides zum Einsatz – die Kombination nutzt die Stärken beider Ansätze.', pill:'02 · Recap', blocks:[
            { t:'table', head:['','Inbound Sales','Outbound Sales'], rows:[
              ['Definition','Kunden kommen von selbst auf das Unternehmen zu, angezogen durch Content und Marketingmaßnahmen.','Das Unternehmen geht aktiv auf potenzielle Kunden zu, um sie zu überzeugen.'],
              ['Stärken','Günstiger als traditionelle Werbung, erreicht wirklich Interessierte, baut Vertrauen über hilfreiche Inhalte und langfristige Beziehungen auf.','Direkter Kontakt mit sofortiger Rückmeldung, schnelle Ergebnisse, volle Kontrolle über Zielgruppe und Timing, Erschließung neuer Märkte.'],
              ['Typische Maßnahmen','Content-Erstellung (Blogs, E-Books, Webinare), SEO und Social Media.','Gezielte Kaltakquise per Anruf und E-Mail, Netzwerken auf Messen und Veranstaltungen.'],
            ] },
          ] },
          { eyebrow:'Abschnitt 03', title:'Sales Enablement', lead:'Die Prozesse, Inhalte und Technologien, die Vertriebsteams ermöglichen, effizient und schneller zu verkaufen.', pill:'03 · Recap', blocks:[
            { t:'cards', cols:3, items:[
              { title:'Prozesse', text:'Bessere Abläufe und klare Strukturen in Vertrieb und Marketing, um effizienter zu arbeiten und die Zusammenarbeit zu verbessern.' },
              { title:'Inhalte', tone:'teal', text:'Relevante und hilfreiche Materialien wie Whitepaper und Fallstudien, um Kunden zu informieren und Vertrauen aufzubauen.' },
              { title:'Technologien', text:'Moderne Tools, die Routineaufgaben automatisieren und Verkaufsprozesse vereinfachen.' },
            ] },
            { t:'note', text:'Die Vorteile greifen ineinander: bessere Zusammenarbeit, effizientere Vertriebsprozesse, bessere Kundenbeziehungen, gut geschulte Mitarbeitende und schnelleres Onboarding – in Summe Umsatzsteigerung.' },
          ] },
          { eyebrow:'Abschnitt 04', title:'Lead-Qualifizierung & Smarketing', lead:'Ein qualifizierter Lead hat potenziellen Bedarf und Budget.', pill:'04 · Recap', blocks:[
            { t:'table', head:['','MQL','SQL'], rows:[
              ['Definition','Durch Marketingaktivitäten generiert und als potenziell interessiert identifiziert.','Weiter qualifiziert und bereit für den Verkaufsprozess.'],
              ['Kriterien','Interaktion mit Marketingmaterialien wie Whitepapern, Webinaren oder E-Mail-Kampagnen.','Budget, Entscheidungsbefugnis, Bedarf und Zeitrahmen (BANT).'],
              ['Beispiel','Ein Lead lädt mehrfach Whitepaper herunter und besucht regelmäßig die Preisseite.','Ein Lead fordert eine Produktdemo an oder bittet um ein detailliertes Angebot.'],
              ['Zuständigkeit','Marketing','Sales'],
            ] },
            { t:'note', text:'Service Level Agreement zwischen Sales und Marketing – Beispielformulierung: „Jeden Monat übergibt das Marketing ___ qualifizierte Leads an den Vertrieb, und der Vertrieb kontaktiert jeden dieser Leads innerhalb von ___ Stunden nach Erhalt."' },
            { t:'note', text:'Smarketing-Meetings: regelmäßige Treffen zwischen Marketing und Vertrieb, um Probleme zu besprechen und Lösungen zu finden. Agenda über das POP-Modell – Zweck, Ergebnis, Prozess.' },
          ] },
          { eyebrow:'Abschnitt 05', title:'Personas, JTBD & Hero Statements', lead:'Drei Werkzeuge, die zusammen die Kernbotschaft schärfen.', pill:'05 · Recap', blocks:[
            { t:'note', text:'Käufer-Personas sind semi-fiktive Profile deiner idealen Kunden, basierend auf Daten und Marktforschung – Alter, Beruf, Interessen, Herausforderungen und Ziele. Sie ermöglichen gezielte Ansprache, bessere Kundenbindung und effizientere Kampagnen. Die Persona fokussiert auf individuelle Merkmale, das ICP auf Unternehmensmerkmale und allgemeine Kriterien.' },
            { t:'table', head:['JTBD-Prinzip','Beispiel McDonald’s'], rows:[
              ['Verstehe den „Job" deines Produkts','Kunden kauften Milchshakes, um die langweilige Fahrt zur Arbeit angenehmer zu gestalten und sich bis 10 Uhr satt zu fühlen.'],
              ['Beobachte und interviewe Kunden','Forscher beobachteten Kunden im Restaurant und führten Interviews, um die Beweggründe zu verstehen.'],
              ['Entwickle gezielte Lösungen','Die Rezeptur wurde sättigender gemacht und dickere Strohhalme eingeführt, damit das Trinken länger dauert.'],
              ['Erweitere deinen Markt','Die Konkurrenz waren nicht nur andere Milchshakes, sondern auch Bananen, Donuts und Bagels.'],
              ['Optimiere die Marketingstrategie','Werbung wurde gezielt auf morgendliche Pendler ausgerichtet, dazu kamen frühere Öffnungszeiten.'],
            ] },
            { t:'note', text:'Hero Statements sind kurze, kraftvolle Sätze, die Persona und Job to be Done kombinieren. Beispiel: Für vielbeschäftigte Geschäftsführer wie Max Mustermann, die eine schnelle und nahrhafte Mahlzeit brauchen, bieten wir YFood, damit sie den ganzen Tag über Energie haben.' },
          ] },
          { eyebrow:'Zusammenfassung', title:'Recap', blocks:[
            { t:'cards', cols:4, items:[
              { title:'01 · Inbound Sales', text:'Zieht passende Kunden durch echten Mehrwert an.' },
              { title:'02 · Sales Enablement', text:'Tools und Inhalte machen den Verkauf schneller und effizienter.' },
              { title:'03 · Buyer Personas', text:'Definieren datenbasiert und konkret, wer dein idealer Kunde ist.' },
              { title:'04 · Hero Statements', text:'Kombinieren Persona und JTBD zu einer klaren Kernbotschaft.' },
            ] },
          ] },
        ],
      },

      '2.6.2': {
        hero: { eyebrow:'Kapitel 2.6.2 · Lektion 2', title:'Recap: Inbound Sales', desc:'Das Internet hat die Macht zum Käufer verschoben. Diese Wiederholung fasst die vier Phasen des Inbound Sales, den Umgang mit Inbound Leads, Outreach-Sequenzen und das GPCTBA/C&I-Framework zusammen.', chips:['Modul 2 · HubSpot Prüfungsvorbereitung','≈ 60 Minuten'] },
        sections: [
          { eyebrow:'Abschnitt 01', title:'Die vier Phasen von Inbound Sales', lead:'Inbound bedeutet, eine hilfreiche, menschliche und ganzheitliche Erfahrung für jeden zu bieten, der mit dem Unternehmen in Kontakt tritt.', pill:'01 · Grundlagen', blocks:[
            { t:'note', text:'Das Internet hat alles verändert: Käufer finden Informationen mit einem Klick, haben mehr Kontrolle im Kaufprozess – und moderne Verkäufer sollten diese Veränderung zu ihrem Vorteil nutzen.' },
            { t:'flow', tone:'teal', cols:4, steps:[
              { num:'01', title:'Identifizieren', text:'Finde potenzielle Kunden, die ein Problem haben, das deine Lösung behebt. Beispiel: Ein Anbieter von Projektmanagement-Software identifiziert Unternehmen, die ihre Projekte nicht effizient verwalten.' },
              { num:'02', title:'Kontakt aufbauen', text:'Baue eine Verbindung auf, um herauszufinden, ob der Kunde bereit ist, sein Problem anzugehen. Beispiel: Kontakt zu einem Bauunternehmen, das über Projektmanagement-Probleme gebloggt hat.' },
              { num:'03', title:'Erkunden', text:'Erforsche die spezifischen Bedürfnisse und Herausforderungen, um zu prüfen, ob dein Produkt passt. Beispiel: Gespräch über Herausforderungen und Ziele des Bauunternehmens.' },
              { num:'04', title:'Beraten', text:'Zeige, wie dein Produkt die konkreten Herausforderungen löst, und hilf dem Kunden zur besten Entscheidung.' },
            ] },
          ] },
          { eyebrow:'Abschnitt 02', title:'Zielkunden & Inbound Leads', lead:'Eine Buyer Persona entsteht schrittweise – zu viele Personas von Anfang an helfen nicht.', pill:'02 · Leads', blocks:[
            { t:'note', text:'Käufer-Persona: eine halb-fiktive Darstellung deines idealen Kunden, basierend auf realen Daten zu Demografie, Verhaltensmustern, Motivationen und Zielen. Vorgehen: einfach starten mit einem oder zwei Hauptmerkmalen und einer Persona, dann mit Kollegen verfeinern und erst bei Bedarf erweitern.' },
            { t:'cards', cols:2, items:[
              { title:'Merkmale eines Inbound Leads', text:'Kommt aktiv auf das Unternehmen zu, reagiert auf Inbound-Marketing-Maßnahmen und gibt freiwillig Kontaktdaten – oft mit höherer Kaufbereitschaft als Outbound Leads.' },
              { title:'Wie sie entstehen', tone:'teal', text:'Durch wertvolle Inhalte, gezielte Werbung und eine positive Nutzererfahrung.' },
            ] },
            { t:'note', text:'Inbound ist eine Denkweise, keine strikte Methode: Outreach per Anruf oder E-Mail kann Teil einer Inbound-Strategie sein. Reagiere schnell, biete relevante Inhalte und führe den Lead in die Explore-Phase.' },
            { t:'checklist', items:[
              { title:'Antworten nutzen', text:'Antwortet ein Lead auf deine E-Mail, glaubt er, du könntest bei einem Problem helfen – vereinbare ein Gespräch. Ruft er auf eine Voicemail zurück, steig direkt in den Gesprächsprozess ein.' },
              { title:'Trigger Events überwachen', text:'Stellenangebote, Personalwechsel, Pressemitteilungen, Produktankündigungen, Übernahmen, Expansion, neue Standorte, Quartalsberichte, Social-Media-Erwähnungen oder neue Partnerschaften.' },
              { title:'Gemeinsame Kontakte nutzen', text:'Eine gemeinsame Verbindung hebt dich vom Fremden zum Bekannten – ein Kunde, ein Kollege oder ein Bekannter außerhalb des Unternehmens.' },
            ] },
          ] },
          { eyebrow:'Abschnitt 03', title:'Outreach-Sequenzen planen', lead:'Fünf Entscheidungen bestimmen jede Sequenz.', pill:'03 · Outreach', blocks:[
            { t:'table', head:['Baustein','Entscheidung'], rows:[
              ['Kanäle','Telefon, E-Mail, persönlich oder soziale Medien?'],
              ['Timing','Vor der Arbeit, in der Mittagspause oder nach der Arbeit?'],
              ['Follow-up-Strategie','Am nächsten Tag erneut, zwei Tage warten oder eine Woche später?'],
              ['Anzahl der Touchpoints','Fünf Versuche steigern die Erfolgschancen, danach sinkt die Effektivität – der siebte Kontakt bringt oft nicht mehr als der sechste.'],
              ['Reihenfolge der Inhalte','Einfache Themen zuerst, dann komplexere – Verständnis schrittweise aufbauen und auf das Interesse des Leads abstimmen.'],
            ] },
          ] },
          { eyebrow:'Abschnitt 04', title:'Der Gesprächsstart', lead:'Vier Schritte am Anfang jedes Calls: Beziehung, Zusammenfassung, Agenda, Ziele und Struktur.', pill:'04 · Gespräch', blocks:[
            { t:'checklist', items:[
              { title:'Rapport vor dem Call vorbereiten', text:'Recherchiere dein Gegenüber auf LinkedIn und im CRM. Achte auf Details für die Tonwahl – ein 50-jähriger Mann im Anzug reagiert anders als ein Millennial im T-Shirt.' },
              { title:'Mit offenen Fragen beginnen', text:'Frage nach dem Geschäft oder einer aktuellen Branchenentwicklung: „Ich habe gesehen, dass es in Ihrer Branche kürzlich Entwicklungen gab. Was halten Sie davon?"' },
              { title:'Auf das Timing achten', text:'Baue Rapport auf, bleib aber fokussiert. Spürst du, dass der Kunde bereit ist über das Geschäft zu sprechen, wechsle das Thema.' },
            ] },
          ] },
          { eyebrow:'Abschnitt 05', title:'Erkunden mit GPCTBA/C&I', lead:'Acht Dimensionen, die das Qualifizierungsgespräch strukturieren.', pill:'05 · Framework', blocks:[
            { t:'table', head:['Dimension','Beispielfrage'], rows:[
              ['Challenge – die Herausforderung','„Hast du jemals Probleme mit X?"'],
              ['Goal – das Ziel','„Welches Ziel hindert dich, deine Herausforderung zu erreichen?"'],
              ['Plan – der Plan','„Wie planst du, deine Herausforderung zu überwinden?"'],
              ['Timeline – der Zeitrahmen','„Wann musst du dieses Ziel erreicht haben?"'],
              ['Consequences – negative Folgen','„Was passiert, wenn du dieses Ziel nicht erreichst?"'],
              ['Implications – positive Folgen','„Was wirst du tun, nachdem du dein Ziel erreicht hast?"'],
              ['Budget','„Was planst du zu investieren, um dieses Ziel zu erreichen?"'],
              ['Authority','Welche Entscheidungsbefugnis ist erforderlich, um mit deiner Lösung fortzufahren?'],
            ] },
            { t:'note', text:'Herausforderungen sind Probleme oder Hindernisse, die den Kunden vom Ziel abhalten – sie motivieren zur Veränderung, bieten Ansatzpunkte für Lösungen und verdeutlichen den Wert deines Angebots. Finde sie durch aktives Zuhören und offene Fragen: „Welche Schwierigkeiten begegnen Ihnen bei…?", „Was frustriert Sie am meisten in Ihrem aktuellen Prozess?"' },
            { t:'note', text:'Beispiel Netflix: Herausforderung war die begrenzte Verfügbarkeit und physische Ausleihe in Videotheken, das Ziel ein flexibles Filmangebot ohne physische Einschränkungen. Ziele gibt es Richtung und Motivation, helfen bei der Lösungsfindung und machen Erfolg messbar – idealerweise SMART formuliert.' },
            { t:'note', text:'Zu Zeitplan und Dringlichkeit: 49 % der Verkäufer verlieren Deals aufgrund verzögerter Entscheidungen, und 60 % der Kunden lehnen Angebote mehrmals ab, bevor sie zustimmen. Zeige früh die Konsequenzen von Verzögerungen, setze klare Fristen und halte den Prozess mit regelmäßigen Check-ins am Laufen.' },
            { t:'note', text:'Zu Budget und Authority: Kläre beides möglichst zu Beginn, halte die Informationen im CRM fest, damit das Team Transparenz hat, und pflege die Beziehung zu den Entscheidungsträgern.' },
          ] },
          { eyebrow:'Abschnitt 06', title:'Solution Selling', lead:'Denk nicht in Produkten – denk in Ergebnissen für den Kunden.', pill:'06 · Beraten', blocks:[
            { t:'table', head:['','Produktverkauf','Lösungsverkauf'], rows:[
              ['Fokus','Funktionen und Preis','Nutzen und Ziel des Kunden'],
              ['Gesprächsform','Monolog','Dialog mit echten Fragen'],
            ] },
            { t:'note', text:'Der Kunde merkt: Du hörst zu und denkst mit. Du stichst positiv aus der Masse heraus und baust echte Beziehungen auf statt Einmalverkäufe. So entsteht Vertrauen – und Vertrauen verkauft.' },
          ] },
          { eyebrow:'Zusammenfassung', title:'Recap', blocks:[
            { t:'cards', cols:4, items:[
              { title:'01 · Inbound-Ansatz', text:'Der Kunde kommt mit Interesse – kein Kaltvertrieb nötig.' },
              { title:'02 · Lead-Fokus', text:'Nur mit passenden Leads lohnt sich der Aufwand.' },
              { title:'03 · Explore-Phase', text:'Bedarf, Ziele und Pläne tiefgehend verstehen.' },
              { title:'04 · Solution Selling', text:'Beratung statt Pitch – echte Probleme lösen.' },
            ] },
          ] },
        ],
      },

      '2.6.4': {
        hero: { eyebrow:'Kapitel 2.6.4 · Lektion 4', title:'Recap: HubSpot Sales-Tools & Reporting', desc:'Diese Wiederholung bündelt die HubSpot-Praxis: Segmentierung über Listen und Ansichten, Lead Scoring, automatisiertes Nurturing mit Workflows, Lead Routing und das Reporting im Dashboard.', chips:['Modul 2 · HubSpot Prüfungsvorbereitung','≈ 60 Minuten'] },
        sections: [
          { eyebrow:'Abschnitt 01', title:'Erfolg im Lead Management messen', lead:'Nur was gemessen wird, kann man verbessern.', pill:'01 · Recap', blocks:[
            { t:'note', text:'Situation: Dein Chef fragt „Wie läuft unser Lead Management?" Du hast viele Leads generiert – aber hast du Belege für den Erfolg? Ohne klare Messung weißt du nicht, was funktioniert oder wo nachgebessert werden muss.' },
            { t:'cards', cols:3, items:[
              { title:'Käufer digital unterwegs', text:'90 % der B2B-Einkäufer nutzen Online-Kanäle, um neue Anbieter zu finden.' },
              { title:'Leads gehen verloren', tone:'teal', text:'Rund 79 % der generierten Leads werden niemals zu Kunden konvertiert – oft mangelt es an Nachverfolgung.' },
              { title:'Messung zahlt sich aus', text:'Unternehmen mit guter Erfolgsmessung übertreffen häufiger ihre Konkurrenz.' },
            ] },
            { t:'note', text:'Der Lead-Management-Prozess in fünf Phasen: Leads generieren, qualifizieren, nurturen, an den Vertrieb übergeben und Erfolg messen. Die letzte Phase beurteilt alle vorherigen Aktivitäten.' },
          ] },
          { eyebrow:'Abschnitt 02', title:'Segmentierung: Listen & Ansichten', lead:'Zwei Funktionen in HubSpot, die beide automatisch aktuell bleiben.', pill:'02 · Segmentierung', blocks:[
            { t:'table', head:['','Aktive Liste','Statische Liste'], rows:[
              ['Verhalten','Aktualisiert sich automatisch: Neue Kontakte, die die Kriterien erfüllen, kommen hinzu, andere fallen heraus – ein fortlaufender Filter.','Fester Schnappschuss: enthält genau die Kontakte, die beim Erstellen die Kriterien erfüllt haben.'],
              ['Pflege','keine nötig','manuell ergänzen oder bereinigen'],
            ] },
            { t:'note', text:'Eine Liste ist wie eine Schublade, in die passende Kontakte wandern. Eine gespeicherte Ansicht ist ein gefilterter Blick in dieselben Daten: Filter einstellen (z. B. Lead-Status = Neu UND Land = DACH), benennen und speichern – ab dann als Tab mit einem Klick verfügbar, privat oder mit dem Team geteilt.' },
            { t:'note', text:'Praxisbeispiel: Eine Ansicht, die nur dir zugewiesene Kontakte zeigt, zusätzlich gefiltert auf neue, noch nicht kontaktierte Kontakte. Das ist deine persönliche Prioritäten-Liste für anstehende Anrufe – jeden Morgen mit einem Klick verfügbar.' },
            { t:'note', text:'Praxisnutzen von Listen: gezielte E-Mails versenden, Workflows starten oder Berichte filtern.' },
          ] },
          { eyebrow:'Abschnitt 03', title:'Lead Scoring in HubSpot', lead:'Zwei Ansätze, ein Ziel: die besten Leads hervorheben.', pill:'03 · Scoring', blocks:[
            { t:'cards', cols:3, items:[
              { title:'Fokus auf Top-Leads', text:'Erkenne sofort die heißesten Kontakte und steigere die Conversion bei geringerem Aufwand.' },
              { title:'Mehr messbarer Erfolg', tone:'teal', text:'Unternehmen mit Lead Scoring erzielen durchschnittlich 77 % mehr ROI bei der Lead-Generierung.' },
              { title:'Effizienterer Vertrieb', text:'Das Team arbeitet fokussierter und spart Zeit durch klare Prioritäten.' },
            ] },
            { t:'table', head:['','Manuelles Scoring','Prädiktives Scoring'], rows:[
              ['Vorgehen','Du definierst Kriterien und Punkte über die Kontakt-Eigenschaft „HubSpot Score" mit positiven und negativen Bedingungen.','HubSpot Enterprise berechnet per Machine Learning eine Abschlusswahrscheinlichkeit („Likelihood to close") und stuft Kontakte als sehr hoch, hoch, mittel oder niedrig ein.'],
              ['Verfügbarkeit','ab Professional','Enterprise'],
            ] },
            { t:'checklist', items:[
              { title:'Score-Eigenschaft anlegen', text:'Unter Einstellungen → Eigenschaften „HubSpot Score" bearbeiten oder ein neues Scoring-Feld erstellen.' },
              { title:'Kriterien hinzufügen', text:'Positive und negative Bedingungen per Filtereditor, z. B. „/pricing besucht" = +10, „Land ≠ DACH" = –50.' },
              { title:'Schwellenwert definieren', text:'Ab welchem Score ist ein Lead „Sales-ready"? Zum Beispiel 75+ Punkte, dazu eine automatisch aktualisierte Top-Leads-Liste, mit der Sales täglich arbeitet.' },
            ] },
            { t:'note', text:'Wann sich Scoring lohnt: bei starkem Lead-Strom, bei einem überlasteten Sales-Team – und wenn genügend Daten über Verhalten und Firmendaten vorhanden sind.' },
          ] },
          { eyebrow:'Abschnitt 04', title:'Automatisiertes Lead Nurturing', lead:'Vom Gießkännchen zum Bewässerungssystem.', pill:'04 · Workflows', blocks:[
            { t:'cards', cols:2, items:[
              { title:'Hürden beim händischen Nurturing', text:'Unregelmäßigkeit (mal viele Mails, mal wochenlange Funkstille), fehlende Skalierung bei 100 oder 1.000 Leads, und ein reaktives Vorgehen, das Chancen verpasst.' },
              { title:'Automatisierung als Autopilot', tone:'teal', text:'Vordefinierte, triggerbasierte Abläufe liefern passende Inhalte – etwa nach einem Download oder bei Inaktivität. Einmal bauen, dauerhaft profitieren.' },
            ] },
            { t:'note', text:'Workflows baust du im visuellen Editor per Drag-and-drop oder mit Vorlagen – ohne Programmieren. Aktionen: E-Mails senden, Aufgaben für Sales erstellen, Eigenschaften ändern, Wartezeiten einbauen. Du reagierst sofort auf Aktionen oder planst Follow-ups zeitversetzt.' },
          ] },
          { eyebrow:'Abschnitt 05', title:'Lead Routing', lead:'Schnelligkeit entscheidet über den Deal.', pill:'05 · Routing', blocks:[
            { t:'note', text:'Eingehende Leads werden automatisch nach festen Regeln an Sales-Kollegen verteilt – wie ein Gepäckband, das jedes Stück zum richtigen Ziel bringt. Leads, die innerhalb einer Stunde kontaktiert werden, führen bis zu 7× häufiger zu einem Gespräch, und 78 % der Käufer entscheiden sich für den Anbieter, der zuerst reagiert.' },
            { t:'flow', tone:'teal', cols:3, steps:[
              { num:'01', title:'„Wann" definieren', text:'Zum Beispiel Lead Score > 50 oder eine gestellte Anfrage bedeutet Übergabe an Sales.' },
              { num:'02', title:'„Wer" regeln', text:'Routing-Matrix nach Region, Branche oder Round Robin anlegen und dokumentieren.' },
              { num:'03', title:'„Wie" umsetzen', text:'HubSpot-Workflow aufsetzen, testen, aktivieren – und das Sales-Team einbinden.' },
            ] },
            { t:'note', text:'Gute Daten sind die Grundlage: Formulare inklusive Hidden Fields erfassen Land, Firmengröße und Interessen direkt, dynamische Listen (z. B. Branche + Score > 50) dienen als Trigger. Routing verbindet Marketing und Sales – Sales bekommt nur passende, vorqualifizierte Kontakte.' },
          ] },
          { eyebrow:'Abschnitt 06', title:'Daten & Reporting nutzen', lead:'18 % der Manager entscheiden selbst kritische Fragen eher aus dem Bauch heraus, 93 % fühlen sich von der Datenmenge überfordert.', pill:'06 · Reporting', blocks:[
            { t:'note', text:'Rund 65 % der datengetriebenen Mittelständler übertreffen finanziell ihre Konkurrenz, gegenüber 33 % der übrigen. Analytics-Projekte bringen im Schnitt 8 % mehr Umsatz und 10 % weniger Kosten.' },
            { t:'cards', cols:3, items:[
              { title:'Anziehen', text:'Mit Daten gezielt die richtigen Interessenten finden und ansprechen.' },
              { title:'Interagieren', tone:'teal', text:'Den Verkaufsprozess mit Kennzahlen analysieren und verbessern.' },
              { title:'Begeistern', text:'Bestehende Kunden verstehen, binden und weiterentwickeln.' },
            ] },
            { t:'checklist', items:[
              { title:'Fokussiert', text:'Nur die 5 bis 10 wichtigsten KPIs – statt in Zahlen zu ertrinken.' },
              { title:'Übersichtlich', text:'Klare Diagramme und verständliche Begriffe, die alle im Team sofort erfassen.' },
              { title:'Handlungsorientiert', text:'Jede Zahl hat einen Zweck, aus dem sich eine Maßnahme ableiten lässt.' },
              { title:'Ziele sichtbar machen', text:'Benchmarks wie „20 Kunden pro Quartal" setzen, Soll und Ist vergleichen und Abweichungen als Handlungssignal lesen.' },
            ] },
            { t:'note', text:'Dashboard bauen: bis zu 10 Reports pro Dashboard, Start mit Template oder leer, Standard-Reports aus der Bibliothek wie „Umsatz nach Monat" oder „Deals gewonnen vs. verloren", einfache Filter für Zeitraum und Pipeline – und Wichtiges nach oben, oben KPIs als Zahl, unten Diagramme für den Verlauf.' },
          ] },
          { eyebrow:'Zusammenfassung', title:'Recap', blocks:[
            { t:'cards', cols:4, items:[
              { title:'01 · Score statt Gefühl', text:'Lead Scoring zeigt, wer heiß ist – so setzt du Fokus und sparst Zeit.' },
              { title:'02 · Routing automatisieren', text:'Leads landen direkt beim richtigen Ansprechpartner – kein Chaos mehr.' },
              { title:'03 · KPIs sichtbar machen', text:'Die richtigen Kennzahlen zeigen, wo es hakt und wo du nachlegen musst.' },
              { title:'04 · Daten nutzen', text:'Dashboards und Reports geben dir Klarheit statt Bauchgefühl im Vertrieb.' },
            ] },
          ] },
        ],
      },

      '2.7.2': {
        hero: { eyebrow:'Kapitel 2.7.2 · Lektion 2', title:'KAM-Strategie & Auswahl der Schlüsselkunden', desc:'Nicht jeder Kunde kann VIP-Betreuung bekommen. Diese Lektion zeigt, wie du Key Accounts mit objektiven Kriterien und Scorecards auswählst – und wie du den Erfolg dieser Betreuung messbar machst.', chips:['Modul 2 · Account Management & Customer Support','≈ 60 Minuten'] },
        sections: [
          { eyebrow:'Abschnitt 01', title:'Die Herausforderung im KAM', lead:'Key Accounts brauchen Klarheit – bei Auswahl, Priorisierung und Betreuung.', pill:'01 · Ausgangslage', blocks:[
            { t:'cards', cols:3, items:[
              { title:'Begrenzte Ressourcen', text:'Nicht jeder Kunde kann VIP-Betreuung bekommen – Fokus ist entscheidend.' },
              { title:'Falsche Auswahl', tone:'teal', text:'Wird der falsche Kunde zum Key Account, bleibt der Aufwand oft wirkungslos.' },
              { title:'Fehlende Strategie', text:'Ohne klares KAM-Konzept drohen verpasste Chancen und Kundenverlust.' },
            ] },
            { t:'note', text:'Top-Kunden erwarten persönliche Betreuung und maßgeschneiderten Service. Das Ziel: Schlüsselkunden langfristig halten, entwickeln – und Umsatz sowie Loyalität steigern. Deine besten Kunden sind dein größter Hebel.' },
          ] },
          { eyebrow:'Abschnitt 02', title:'Erfolge systematisch messen', lead:'Messbarkeit schafft Klarheit – wer Key Accounts gezielt auswertet, kann auch gezielt verbessern.', pill:'02 · Messen', blocks:[
            { t:'checklist', items:[
              { title:'Relevante KPIs definieren', text:'Zielbezogene Kennzahlen wie Umsatz, Nutzung oder Zufriedenheit festlegen.' },
              { title:'Auswahlkriterien nutzen', text:'Was den Kunden zum Key Account gemacht hat, hilft auch bei der Erfolgsmessung.' },
              { title:'Kontinuierlich tracken', text:'Kennzahlen regelmäßig prüfen, um Entwicklungen frühzeitig zu erkennen.' },
            ] },
            { t:'note', text:'Praxisbeispiel: Kunde X machte im letzten Jahr 1 Mio. € Umsatz, das Ziel für dieses Jahr war +20 % Wachstum. Ergebnis nach einem Jahr: 1,2 Mio. € – Ziel erreicht, und die Produkt-Nutzungsrate im Account stieg um 30 %. Der nächste Schritt: Kunde X wird Pilotkunde für ein neues Feature, damit ein antizipierter Bedarf erfüllt und die Bindung gestärkt wird.' },
          ] },
          { eyebrow:'Abschnitt 03', title:'Objektiv bewerten mit Scorecards', lead:'Die Scorecard bringt Struktur, Vergleichbarkeit und fundierte Entscheidungen.', pill:'03 · Auswahl', blocks:[
            { t:'flow', tone:'teal', cols:3, steps:[
              { num:'01', title:'Kriterien festlegen & gewichten', text:'Relevante Faktoren wie Umsatz, Potenzial und Strategie bestimmen und je Kriterium eine Gewichtung vergeben.' },
              { num:'02', title:'Punkte vergeben', text:'Jeden Kunden systematisch auf einer Skala – z. B. 1 bis 10 – pro Kriterium bewerten.' },
              { num:'03', title:'Gesamtwert berechnen', text:'Punkte mit Gewichtung multiplizieren. Wer die höchste Punktzahl erreicht, ist Top-Kandidat.' },
            ] },
            { t:'table', head:['Don’t','Warum es schadet'], rows:[
              ['Zu viele Key Accounts','Weniger ist mehr – sonst fehlt der Fokus für echte Betreuung und strategischen Ausbau.'],
              ['Nur auf Ist-Umsatz schauen','Denke langfristig: Potenzial zählt oft mehr als aktuelle Größe.'],
              ['Die Liste nie überprüfen','Key Accounts müssen regelmäßig neu bewertet werden – nichts ist für immer gesetzt.'],
            ] },
          ] },
          { eyebrow:'Abschnitt 04', title:'Die Rolle des Key Account Managers', lead:'Ein KAM ist der „CEO seines Kunden" – er vertritt Kundeninteressen und steuert die Beziehung wie ein eigenes Projekt.', pill:'04 · Rolle', blocks:[
            { t:'cards', cols:3, items:[
              { title:'Beziehungsmanager', text:'Pflegt langfristigen Kontakt, schafft Vertrauen und ist erste Anlaufstelle für den Kunden.' },
              { title:'Kundenversteher', tone:'teal', text:'Versteht Ziele, Bedürfnisse und Herausforderungen – denkt wie der Kunde.' },
              { title:'Koordinator & Problemlöser', text:'Bringt interne Teams zusammen, damit der Kunde schnell die richtige Lösung erhält.' },
            ] },
          ] },
          { eyebrow:'Zusammenfassung', title:'Recap & Aufgaben', blocks:[
            { t:'cards', cols:4, items:[
              { title:'01 · Gute Auswahl', text:'Wähle Key Accounts mit objektiven Kriterien und nutze Scorecards zur Priorisierung.' },
              { title:'02 · Klare Ziele', text:'Definiere konkrete Ziele und messe den Erfolg deiner Key Accounts regelmäßig.' },
              { title:'03 · Zukunft denken', text:'Erkenne frühzeitig Potenzial-Kunden und investiere vorausschauend in Beziehungen.' },
              { title:'04 · Ständige Pflege', text:'Überprüfe regelmäßig den Kundenstatus und passe deine KAM-Strategie flexibel an.' },
            ] },
            { t:'task', label:'Aufgabe 1 · Strategie anwenden', title:'Erfolg messen und Bedarf antizipieren', goals:[
              'Wähle einen Beispiel-Kunden – real oder fiktiv –, der als potenzieller Key Account gilt.',
              'Definiere eine Kennzahl, mit der du den Erfolg bei diesem Kunden messen willst (Umsatzwachstum, Zufriedenheit, Nutzungsgrad).',
              'Antizipiere ein zukünftiges Bedürfnis: Was könnte dieser Kunde künftig brauchen, und wie würdest du vorbereitet darauf reagieren?',
            ] },
            { t:'task', label:'Aufgabe 2 · Kundenprofile bewerten', title:'Kunde A oder Kunde B?', goals:[
              'Kunde A: Großkonzern, seit 5 Jahren Kunde, ca. 500.000 € Jahresumsatz, geringes Wachstum, sehr komplexe Entscheidungsprozesse.',
              'Kunde B: Innovatives Startup, seit 1 Jahr Kunde, ca. 100.000 € Jahresumsatz, starkes Wachstumspotenzial, agil und offen für neue Lösungen.',
              'Entscheide dich für A oder B und nenne zwei Kriterien für deine Entscheidung.',
              'Zur Auflösung: Die meisten priorisieren B wegen des hohen Zukunftspotenzials – A bleibt wichtig, aber der ROI zusätzlicher Betreuung wäre geringer.',
            ] },
          ] },
        ],
      },

      '2.7.3': {
        hero: { eyebrow:'Kapitel 2.7.3 · Lektion 3', title:'Key Account Planung & Prozesse', desc:'Ein Account Plan ist die gemeinsame Landkarte für einen Schlüsselkunden: Ziele, Analyse, Strategie, Maßnahmen, Steuerung und Review – in sechs Schritten, als fortlaufender Zyklus.', chips:['Modul 2 · Account Management & Customer Support','≈ 60 Minuten'] },
        sections: [
          { eyebrow:'Abschnitt 01', title:'Warum es Planung braucht', lead:'Viele Ansprechpartner und Projekte führen ohne Plan schnell ins Chaos.', pill:'01 · Warum', blocks:[
            { t:'cards', cols:3, items:[
              { title:'Komplexität meistern', text:'Viele Ansprechpartner und parallele Projekte lassen sich ohne Struktur nicht überblicken.' },
              { title:'Ziele erreichen', tone:'teal', text:'Ohne roten Faden verpassen Teams Chancen und verlieren den Überblick.' },
              { title:'Proaktiv handeln', text:'Statt Feuer zu löschen braucht es Struktur für nachhaltige Kundenbindung.' },
            ] },
            { t:'note', text:'Der Account Plan bündelt Ziele, Informationen und Maßnahmen für deinen Key Account. Alle wissen, was getan wird – statt Chaos durch spontane Zurufe. Ziele und Meilensteine machen Erfolge sichtbar und überprüfbar.' },
          ] },
          { eyebrow:'Abschnitt 02', title:'Die sechs Bestandteile eines Account Plans', lead:'Von der Zielsetzung bis zur Anpassung.', pill:'02 · Bestandteile', blocks:[
            { t:'table', head:['Baustein','Leitfrage','Inhalt'], rows:[
              ['1. Ziele setzen','Was wollen wir mit dem Kunden erreichen?','Klar formulierte, gemeinsame Ziele, idealerweise SMART.'],
              ['2. Kundenanalyse','Wer ist der Kunde und was braucht er?','Profil, Branche, Strategie des Kunden, Bedürfnisse, Pain Points, Chancen, Wettbewerbsanalyse.'],
              ['3. Strategie entwickeln','Wie wollen wir das Ziel erreichen?','Grundsätzlicher Ansatz, Value Proposition für diesen Kunden, langfristige Entwicklungsstrategie.'],
              ['4. Maßnahmenplan','Was genau tun wir?','Konkrete Aktionen, Zeitplan, Verantwortliche auf beiden Seiten.'],
              ['5. Kommunikation & Steuerung','Wie bleiben wir auf Kurs?','Abstimmungsroutinen mit dem Kunden und intern, Umgang mit Feedback, Monitoring.'],
              ['6. Review & Anpassung','Wie stellen wir nachhaltigen Erfolg sicher?','Regelmäßige Überprüfung der Ergebnisse, Lessons Learned, Plan bei Bedarf anpassen.'],
            ] },
          ] },
          { eyebrow:'Abschnitt 03', title:'Schritt für Schritt am Beispiel IKEA', lead:'Fiktives Szenario: Du bist KAM bei einem Anbieter nachhaltiger Verpackungslösungen, IKEA legt Wert auf günstige Preise und Nachhaltigkeit.', pill:'03 · Fallbeispiel', blocks:[
            { t:'flow', tone:'teal', cols:3, steps:[
              { num:'01', title:'Ziel definieren (SMART)', text:'Spezifisch, messbar, attraktiv, realistisch, terminiert – und gemeinsam mit dem Kunden formuliert. Beispiel: „Wir wollen den Umsatz mit IKEA im nächsten Jahr um 20 % steigern, indem wir gemeinsam eine neue umweltfreundliche Verpackungslinie in Europa einführen."' },
              { num:'02', title:'Kundenanalyse', text:'Strategie, Werte, Marktposition und Organisation beleuchten, Pain Points erkennen, Bedarfe ableiten – aus CRM, Marktinfos und Teamwissen, plus eine Stakeholder-Map: Wer entscheidet, wer beeinflusst?' },
              { num:'03', title:'Strategie ableiten', text:'Das große Wie beantworten und Wert schaffen, der dich vom Wettbewerb abhebt. Beispiel: „Wir positionieren uns als strategischer Nachhaltigkeitspartner für IKEA."' },
            ] },
            { t:'flow', cols:3, steps:[
              { num:'04', title:'Maßnahmen planen', text:'Konkrete Schritte auflisten, Fristen und Zuständigkeiten klären, Prioritäten setzen, Rollen intern und extern aufteilen und Ressourcen realistisch prüfen.' },
              { num:'05', title:'Kommunikation & Steuerung', text:'Feste Austauschformate wie Status-Calls und Business Reviews, Team über CRM und Tools informieren, Deadlines im Blick behalten und Vertrieb, Produkt und Service eng einbinden.' },
              { num:'06', title:'Review & Anpassung', text:'Kennzahlen und Feedback prüfen, justieren, gemeinsam mit dem Kunden evaluieren und Lessons Learned im Team teilen – Plan, Do, Check, Act.' },
            ] },
            { t:'note', text:'KAM ist ein Kreis, kein Projekt: Ziele setzen → Strategie & Maßnahmen → Umsetzen → Prüfen → Anpassen. Nach dem Review beginnt der Zyklus mit neuen Zielen von vorn.' },
          ] },
          { eyebrow:'Abschnitt 04', title:'Tools & Zusammenarbeit', lead:'Du führst als KAM, aber gewinnen kann nur das Team.', pill:'04 · Umsetzung', blocks:[
            { t:'cards', cols:3, items:[
              { title:'Account-Plan-Template', text:'Strukturierte Vorlage, die durch Analyse, Ziele und Maßnahmen führt.' },
              { title:'CRM-System', tone:'teal', text:'Zentrale Datenquelle und Dokumentation – hält Team und Planung aktuell.' },
              { title:'Stakeholder-Map', text:'Übersicht der Schlüsselpersonen für gezielte Beziehungsarbeit.' },
            ] },
            { t:'checklist', items:[
              { title:'Internes Account-Team aufstellen', text:'Relevante Kolleg:innen aus Technik, Support und Marketing einbinden.' },
              { title:'Executive Sponsor nutzen', text:'Eine Führungskraft als strategischer Türöffner und Eskalationsinstanz.' },
              { title:'Strategie bewusst einplanen', text:'Feste Zeiten im Kalender für Review und Zielarbeit blocken, Operatives delegieren.' },
            ] },
            { t:'note', text:'Nur wer am Account arbeitet – nicht nur im Account – schafft langfristigen Erfolg. Typische Fehler: ohne SMARTes Ziel starten, den Plan als Theorie liegen lassen (ohne Check-ins und Routinen), oder im stillen Kämmerlein planen statt Kunden und Kollegen mit ins Boot zu holen.' },
          ] },
          { eyebrow:'Zusammenfassung', title:'Recap & Aufgaben', blocks:[
            { t:'cards', cols:4, items:[
              { title:'01 · Planung = Richtung', text:'Ein guter Plan gibt dir Klarheit und hilft, Chancen gezielt zu nutzen.' },
              { title:'02 · Ziele & Nutzen', text:'Klare, geteilte Ziele motivieren und geben Fokus.' },
              { title:'03 · Team zählt', text:'Nutze CRM und Abstimmung – KAM ist keine Solo-Aufgabe.' },
              { title:'04 · Plan lebt', text:'Regelmäßig prüfen, anpassen, verbessern – so bleibt er wirksam.' },
            ] },
            { t:'task', label:'Aufgabe 1 · Account Plan', title:'Account Plan für IKEA entwerfen', goals:[
              'Notiere ein mögliches Ziel, das du mit IKEA erreichen willst.',
              'Was müsstest du über IKEA analysieren – Profil, Bedarf, Pain Points?',
              'Formuliere eine passende Strategie, die auf deiner Analyse aufbaut.',
              'Welche konkreten Maßnahmen würdest du umsetzen, und wer wäre beteiligt?',
              'Worauf würdest du in der Umsetzung besonders achten?',
            ] },
            { t:'task', label:'Aufgabe 2 · Reflexion', title:'Wo hakt es in der Umsetzung?', goals:[
              'Notiere mindestens zwei typische Stolpersteine bei der Umsetzung eines Account Plans – etwa keine Zeit zur Nachverfolgung, interne Widerstände, wechselnde Kundenanforderungen oder unklare Zuständigkeiten.',
              'Überlege je Stolperstein, wie man ihn früh vermeiden oder abmildern kann.',
            ] },
          ] },
        ],
      },

      '2.7.4': {
        hero: { eyebrow:'Kapitel 2.7.4 · Lektion 4', title:'Herausforderungen & Best Practices im KAM', desc:'Im Alltag tauchen Hürden auf, die kein Plan vorwegnimmt: interne Silos, überzogene Kundenerwartungen, Zeitdruck. Diese Lektion zeigt erprobte Antworten – unter anderem von Zalando, Bosch und DHL.', chips:['Modul 2 · Account Management & Customer Support','≈ 60 Minuten'] },
        sections: [
          { eyebrow:'Abschnitt 01', title:'Die häufigsten Herausforderungen', lead:'Diese Probleme haben viele – mit erprobten Methoden gewinnst du Steuerung und Sicherheit zurück.', pill:'01 · Hürden', blocks:[
            { t:'cards', cols:4, items:[
              { title:'Interne Silos & Abstimmung', text:'Du brauchst Unterstützung, aber Informationen fließen nicht. Ohne Weisungsbefugnis musst du Kollegen überzeugen, mit dir an einem Strang zu ziehen.' },
              { title:'Kundenerwartung vs. Unternehmensinteresse', tone:'teal', text:'Kunden fordern Sonderlösungen – du musst gleichzeitig Profitabilität und Machbarkeit im Blick behalten. Wie viel „Ja" ist zu viel?' },
              { title:'Zeit- & Ressourcenmangel', text:'Viele Accounts, Meetings, Admin. Strategische Kundenentwicklung bleibt oft auf der Strecke, weil das Tagesgeschäft dominiert.' },
              { title:'Wandelnde Rollen beim Kunden', text:'Ansprechpartner wechseln, Strukturen werden umgebaut. Beziehungspflege wird zum Dauerprozess.' },
            ] },
            { t:'note', text:'Warum Best Practices helfen: Jeder Fehler kostet Zeit, Nerven – und manchmal Kundenbeziehungen. Erprobte Strategien zeigen, was funktioniert und warum, geben Struktur in unübersichtlichen Situationen und ersetzen Versuch und Irrtum.' },
          ] },
          { eyebrow:'Abschnitt 02', title:'Informationssilos überwinden', lead:'Starke KAMs werden Brückenbauer.', pill:'02 · Silos', blocks:[
            { t:'note', text:'Situation: Im Idealfall arbeiten Vertrieb, Produkt und Service eng zusammen. Doch oft fehlt die Abstimmung – Abteilungen haben eigene Ziele, Daten sind verstreut, Zuständigkeiten unklar. Du brauchst Input, hast aber keine Weisungsbefugnis, und Kunden spüren die fehlende Abstimmung.' },
            { t:'checklist', items:[
              { title:'Initiativ kommunizieren', text:'Abteilungsübergreifend den Kontakt selbst herstellen, statt auf Zuruf zu warten.' },
              { title:'Transparenz schaffen', text:'Gemeinsame Tools und regelmäßige Runden halten alle auf demselben Stand.' },
              { title:'Kundennutzen sichtbar machen', text:'Intern klar den Nutzen und die Dringlichkeit kommunizieren – das überzeugt ohne formale Macht.' },
            ] },
          ] },
          { eyebrow:'Abschnitt 03', title:'Kundenerwartung und eigene Interessen ausbalancieren', lead:'Gute KAMs führen – sie sagen nicht zu allem Ja.', pill:'03 · Balance', blocks:[
            { t:'cards', cols:2, items:[
              { title:'Zu viel „Ja"', text:'Überlastet intern und kann teuer werden.' },
              { title:'Zu viel „Nein"', tone:'teal', text:'Wirkt riskant – die Beziehung leidet.' },
            ] },
            { t:'checklist', items:[
              { title:'Das „Warum" verstehen', text:'Erst den Grund hinter dem Wunsch erfassen, dann lösungsorientiert denken.' },
              { title:'Klar, aber höflich „Nein" sagen', text:'Mit Alternative und Begründung: „Feature X geht leider nicht bis Juni – aber Lösung Y bringt denselben Nutzen."' },
              { title:'Früh Erwartungen setzen', text:'Von Anfang an vermitteln, was möglich ist und was nicht. Kunden schätzen Ehrlichkeit mehr als leere Versprechen.' },
            ] },
          ] },
          { eyebrow:'Abschnitt 04', title:'Zeit und Ressourcen steuern', lead:'Raus aus der Reaktiv-Falle.', pill:'04 · Fokus', blocks:[
            { t:'note', text:'Als KAM bist du gleichzeitig Verkäufer, Koordinator, Problemlöser und Beziehungsmanager. Operativer Stress verdrängt strategische Arbeit, und am Ende der Woche bleibt das Gefühl: „Wieder keine Zeit für das, was wirklich zählt."' },
            { t:'checklist', items:[
              { title:'Klare Prioritäten setzen', text:'20 % der Aktivitäten bringen 80 % des Erfolgs – Pareto gilt auch hier.' },
              { title:'Feste Zeiten für Strategie blocken', text:'Zum Beispiel jeden Freitagvormittag eine Stunde nur für Strategiearbeit.' },
              { title:'Bewusst „Nein" sagen – auch intern', text:'Realistische Kundenzahl klären, Meetings kritisch prüfen.' },
              { title:'Unterstützung holen', text:'Pre-Sales, Innendienst, Assistenz und Tools für Routineaufgaben – du musst nicht alles allein machen.' },
            ] },
          ] },
          { eyebrow:'Abschnitt 05', title:'Best Practices aus der Praxis', lead:'Drei Unternehmen, drei Hebel: digitale Transparenz, Teamführung und Executive Sponsorship.', pill:'05 · Beispiele', blocks:[
            { t:'table', head:['Unternehmen','Ansatz','Was du mitnehmen kannst'], rows:[
              ['Zalando','Key Accounts werden datenbasiert geführt: Jeder Account hat ein digitales Profil mit KPIs wie Abverkauf, Retouren und Sortiment. KAM und Partner greifen gemeinsam auf das Dashboard zu, Reviews und Planung laufen direkt im Tool.','Kundenentwicklung als kontinuierlicher Prozess statt einmal im Jahr. Nutze CRM, geteilte Dokumente oder OneNote – Hauptsache eine geteilte, aktuelle Basis. Co-Creation schafft Vertrauen.'],
              ['Bosch','Großkunden werden nicht allein durch den KAM betreut, sondern im bereichsübergreifenden Team aus Vertrieb, Technik, Service und Produktion. Teams sind interdisziplinär und oft international, in Workshops werden Key-Account-Vertreter eingebunden.','Warte nicht auf offizielle Strukturen – lade Kolleg:innen regelmäßig zum Account-Roundtable ein. KAM heißt weniger Einzelkämpfer, mehr Teamführung und Vernetzung.'],
              ['DHL','Für besonders strategische Kunden gibt es Executive Sponsoren aus dem oberen Management: Türöffner, Eskalationskontakt und Gesprächspartner auf Augenhöhe. Die KAMs bleiben operativ zuständig.','Beziehe interne Entscheider:innen gezielt in wichtige Kundengespräche ein und plane einmal im Quartal einen C-Level-Kundenkontakt. Fehlt ein Sponsorship-Modell, initiiere ein Pilotformat.'],
            ] },
          ] },
          { eyebrow:'Zusammenfassung', title:'Recap & Aufgabe', blocks:[
            { t:'cards', cols:4, items:[
              { title:'01 · Fokus auf die richtigen Kunden', text:'Konzentriere dich auf deine wichtigsten 20 % – sie bringen den größten Hebel.' },
              { title:'02 · Den Kunden wirklich verstehen', text:'Nur wer sich in den Kunden hineinversetzt, kann echten Mehrwert bieten.' },
              { title:'03 · Beziehungen vor Abschlüssen', text:'Vertrauen entsteht über Zeit – nicht durch schnellen Sales-Druck.' },
              { title:'04 · Teamarbeit als Erfolgsfaktor', text:'Starke Ergebnisse entstehen, wenn Fachbereiche gemeinsam für den Kunden arbeiten.' },
            ] },
            { t:'task', label:'Aufgabe · Praxisübung Zalando', title:'Exklusive Aktion in einer Woche', goals:[
              'Situation: Du betreust einen wichtigen Mode-Partner, der innerhalb einer Woche eine exklusive Marketing-Aktion erwartet. Marketing und IT müssen mitziehen, interne Silos erschweren die Abstimmung – und du betreust mehrere Key Accounts parallel.',
              'Welche Ursachen siehst du für die Schwierigkeiten in dieser Situation?',
              'Wie managst du die Erwartungen deines Kunden realistisch? Prüfe, was in einer Woche machbar ist, reduziere notfalls den Umfang und biete Alternativen an.',
              'Was tust du intern? Mini-Taskforce mit Marketing und IT, geteilte Tools, klare Kommunikation von Kundennutzen und Dringlichkeit, feste Fokus-Zeiten im Kalender.',
            ] },
          ] },
        ],
      },

      'projekt': {
        hero: { eyebrow:'Unternehmensprojekt · Praxisprojekt', title:'Meine Geschäftsidee: LeadPilot', desc:'Aus einer leeren Seite ist ein vollständiges fiktives B2B-Unternehmen geworden. Diese Seite begleitet die Entstehung von LeadPilot Schritt für Schritt – vom ersten Brainstorming über Branche, Buyer Persona, Hero Statement und ICP über das Business Model Canvas und den Geschäftsbericht bis zur eigenen Lead-Management-Strategie.', chips:['Modul 2 · Praxisprojekt','LeadPilot GmbH · B2B SaaS','Begleitdokumentation des Projekts'] },
        sections: [
          { eyebrow:'Der Auftakt', title:'Warum ein eigenes Unternehmen?', lead:'Im Laufe von Modul 2 entsteht ein eigenes fiktives Unternehmen, das als Grundlage für alle Praxisaufgaben dient – von der Buyer Persona bis zur CRM-Umsetzung in HubSpot.', pill:'01 · Der Auftakt', blocks:[
            { t:'image', src:'assets/leadpilot-logo-wide.webp', maxW:'640px', caption:'LeadPilot – die Marke, die im Laufe des Projekts entstanden ist. „Systematische Sales-CRM-Software“.' },
            { t:'heading', text:'Was das Projekt leisten soll' },
            { t:'checklist', items:[
              { title:'Praxis statt Theorie', text:'Vertrieb, Marketing und CRM werden an einem realistischen Unternehmen praktisch umgesetzt – als würde man wirklich dort arbeiten.' },
              { title:'Echte CRM-Struktur', text:'Alle HubSpot-Aufgaben (Kontakte, Deals, Automatisierungen) laufen auf dieser Unternehmensstruktur.' },
              { title:'Übertragbar', text:'Das Gelernte lässt sich direkt auf die eigene Karriere oder echte Projekte übertragen.' },
              { title:'Ein rotes Ende', text:'Am Ende steht eine vollständige Sales- und Marketingstrategie, die präsentiert werden kann.' },
            ] },
            { t:'callout', title:'Drei Pflicht-Bausteine jeder Geschäftsidee', cols:3, items:[
              { title:'Ein klares Angebot', text:'Was wird verkauft? Produkt oder Dienstleistung.' },
              { title:'Eine Zielgruppe', text:'Wer sind die Kunden? Unternehmen, Branche, Entscheider.' },
              { title:'Ein echtes Problem', text:'Warum braucht ein Unternehmen genau dieses Produkt?' },
            ] },
          ] },

          { eyebrow:'Ideenfindung', title:'Ideen sammeln & Branche wählen', lead:'Am Anfang stand ein leeres Blatt. Statt sofort auf die erstbeste Idee zu springen, wurden bewusst mehrere Branchen und Probleme gesammelt – und erst dann verdichtet.', pill:'02 · Ideenfindung', blocks:[
            { t:'heading', text:'Vom Brainstorming zur Auswahl' },
            { t:'flow', tone:'teal', cols:4, noMirror:true, steps:[
              { num:'01', title:'Branchen sammeln', text:'3–5 interessante B2B-Branchen notiert: Maschinenbau, IT/Software, Großhandel, Agenturen.' },
              { num:'02', title:'Probleme notieren', text:'Je Branche 1–2 typische Herausforderungen im Vertrieb festgehalten.' },
              { num:'03', title:'Lösungen entwickeln', text:'Zu dem stärksten Problem mindestens drei Lösungsideen skizziert.' },
              { num:'04', title:'Idee auswählen', text:'Mit drei Prüffragen getestet – die vielversprechendste Idee gewinnt.' },
            ] },
            { t:'heading', text:'Die betrachteten Branchen & ihr Kernproblem' },
            { t:'cards', cols:2, items:[
              { title:'Maschinenbau-Zulieferer', text:'Lange Verkaufszyklen, viele Angebote parallel – Nachfassen versandet im Tagesgeschäft.' },
              { title:'IT & Software', text:'Viele Inbound-Leads aus mehreren Quellen, aber uneinheitliche Bearbeitung.' },
              { title:'Großhandel', text:'Hohe Kontaktzahl, wenig Systematik – Leads „verstauben“ in Excel-Listen.' },
              { title:'Agenturen', text:'Vertrieb hängt an einzelnen Personen; fällt jemand aus, fällt der Follow-up aus.' },
            ] },
            { t:'note', text:'Das verbindende Muster über alle Branchen hinweg: Leads gehen nicht verloren, weil sie schlecht sind – sondern weil das Nachfassen nicht systematisch organisiert ist. Genau hier setzt die Idee an.' },
            { t:'quote', label:'Die drei Prüffragen', text:'„Löst die Idee ein echtes Problem? Zahlt jemand dafür? Gibt es bereits ähnliche Lösungen – und was machen wir anders?“' },
          ] },

          { eyebrow:'Die Idee', title:'Der Steckbrief von LeadPilot', lead:'Aus der Auswahl wurde eine konkrete Geschäftsidee: eine KI-gestützte Sales-CRM-Software, die dafür sorgt, dass kein Lead mehr vergessen wird.', pill:'03 · Die Idee', blocks:[
            { t:'cards', cols:2, items:[
              { num:'1', title:'Was bieten wir an?', text:'Eine KI-gestützte Sales-CRM-Software (SaaS) für Lead-Management und Vertriebsautomatisierung.' },
              { num:'2', title:'Wer ist die Zielgruppe?', text:'Vertriebsleiter / Head of Sales in kleinen und mittelständischen B2B-Unternehmen (ca. 0–200 Mitarbeitende) – Maschinenbau, IT, Großhandel, Agenturen.' },
              { num:'3', title:'Welches Problem lösen wir?', text:'Vertriebsteams verlieren Leads, weil das Nachfassen nach dem Erstkontakt nicht systematisch organisiert ist. LeadPilot sorgt dafür, dass jeder Lead automatisch seinen nächsten fälligen Schritt bekommt.' },
              { num:'4', title:'Wie funktioniert das Produkt?', text:'Alle Leads werden zentral erfasst. Nach jedem Kontakt legt das System automatisch die nächste fällige Aktivität an und weist sie zu. Ein Dashboard zeigt jederzeit, welche Leads überfällig sind.' },
            ] },
            { t:'image', src:'assets/leadpilot-ad.webp', maxW:'520px', bg:'#EDEFF2', caption:'Erste Kommunikations-Idee: So bringt LeadPilot den Kern-Nutzen nach außen – „Bis zu 70 % aller Leads werden nie kontaktiert.“' },
          ] },

          { eyebrow:'Der Kunde', title:'Buyer Persona: „Vertriebsleiter-Volker“', lead:'Damit alle folgenden Aufgaben ein Gesicht haben, wurde die zentrale Buyer Persona ausgearbeitet – der typische Entscheider, an den LeadPilot verkauft.', pill:'04 · Buyer Persona', blocks:[
            { t:'image', src:'assets/buyer-persona-canvas.webp', caption:'Die vollständige Buyer-Persona-Karte von „Vertriebsleiter-Volker“ – zum Vergrößern anklicken.', zoomTitle:'Buyer Persona · Vertriebsleiter-Volker' },
            { t:'heading', text:'Wer ist Volker?' },
            { t:'cards', cols:4, items:[
              { big:'47', title:'Alter', text:'Seit 6 Jahren Head of Sales, 18 Jahre Vertriebserfahrung.' },
              { big:'85 T€', bigTone:'accent', title:'Einkommen', text:'Head of Sales bei einem Maschinenbau-Zulieferer (85 MA).' },
              { big:'7', title:'Teamgröße', text:'Führt ein Vertriebsteam von sieben Personen.' },
              { big:'≈ Stuttgart', title:'Standort', text:'Raum Stuttgart, entscheidet gemeinsam mit der Geschäftsführung.' },
            ] },
            { t:'quote', label:'Sein Zitat', text:'„Ich will nicht noch eine Software lernen – ich will einfach wissen, welchen Kunden ich heute anrufen muss, bevor er zur Konkurrenz geht.“', author:'Vertriebsleiter-Volker', role:'Head of Sales · Maschinenbau-Zulieferer' },
            { t:'cards', cols:2, items:[
              { eyebrow:'Ziele', tone:'teal', text:'Umsatz um 15 % steigern ohne Teamvergrößerung · verlässliche Pipeline-Übersicht für die GF · Vertrieb digitalisieren ohne großes IT-Projekt.' },
              { eyebrow:'Frustrationen', text:'Excel-Chaos und verlorene Leads · manuelles Reporting · ständiger Zeitdruck.' },
            ] },
            { t:'cards', cols:3, items:[
              { title:'Persönlichkeit', text:'Pragmatisch, ergebnisorientiert, entscheidet oft aus dem Bauch heraus. Kein Technik-Fan, aber offen für einfache Tools.' },
              { title:'Informationsquellen', text:'LinkedIn, Google & Vergleichsportale, Empfehlungen aus dem Netzwerk, Fachmessen, gelegentlich OMR Reviews / Capterra.' },
              { title:'Motivation', text:'Keine Leads mehr verlieren, mehr Abschlüsse ohne Mehraufwand – und Anerkennung durch die Geschäftsführung.' },
            ] },
          ] },

          { eyebrow:'Zuspitzung', title:'Jobs to be Done, Hero Statement & ICP', lead:'Aus Problem und Persona wurde die Positionierung geschärft: Welchen „Job“ engagiert Volker LeadPilot? Wie klingt das Nutzenversprechen in einem Satz? Und wer ist der ideale Erstkunde?', pill:'05 · Positionierung', blocks:[
            { t:'heading', text:'Jobs to be Done' },
            { t:'cards', cols:3, items:[
              { eyebrow:'Funktional', title:'Kein Lead mehr vergessen', text:'Jeder Lead soll automatisch seinen nächsten fälligen Schritt bekommen.' },
              { eyebrow:'Emotional', title:'Kontrolle & Ruhe', text:'Am Morgen sofort sehen, wen man heute anrufen muss – ohne Excel-Suche.' },
              { eyebrow:'Sozial', title:'Anerkennung durch die GF', text:'Als jemand dastehen, der den Vertrieb im Griff und digitalisiert hat.' },
            ] },
            { t:'heading', text:'Das Hero Statement' },
            { t:'quote', label:'Value Proposition', text:'„Wir helfen Vertriebsleitern im B2B-Mittelstand dabei, keine Leads mehr zu verlieren, indem wir mit LeadPilot jedem Lead automatisch den nächsten fälligen Schritt zuweisen, sodass ihr Team mehr Abschlüsse erzielt.“' },
            { t:'heading', text:'Ideal Customer Profile (ICP)' },
            { t:'table', head:['Kriterium','Idealer Erstkunde'], rows:[
              ['Unternehmensgröße','Kleine & mittelständische B2B-Unternehmen, ca. 0–200 Mitarbeitende'],
              ['Vertriebsteam','ca. 2–20 Personen'],
              ['Branchen','Maschinenbau, IT/Software, Großhandel, Agenturen'],
              ['Ausgangslage','Kein CRM oder reine Excel-Nutzung, mehrere Lead-Quellen, uneinheitliches Nachfassen'],
              ['Ausschluss (zu Beginn)','Großkonzerne mit komplexen, individuellen Compliance- & Integrationsanforderungen'],
            ] },
          ] },

          { eyebrow:'Das Modell', title:'Business Model Canvas', lead:'Alle Erkenntnisse der Woche laufen im Business Model Canvas zusammen – das Geschäftsmodell entlang der neun Bausteine.', pill:'06 · Business Model', blocks:[
            { t:'cards', cols:3, items:[
              { title:'Schlüsselpartner', text:'DSGVO-konforme Cloud-Anbieter, KI-/Datenpartner, Integrations-Partner (E-Mail, Kalender, LinkedIn), CRM-Berater & Agenturen.' },
              { title:'Schlüsselaktivitäten', text:'Entwicklung & Betrieb der SaaS-Plattform, Training der KI-Modelle, Vertrieb über Content & Demos, schnelles Onboarding.' },
              { title:'Schlüsselressourcen', text:'Cloud-native Plattform, KI-Scoring-Engine, Marke „LeadPilot“, kleines spezialisiertes Team, Startkapital.' },
              { title:'Wertversprechen', text:'Keine Leads mehr verlieren: automatische Zuweisung des nächsten Schritts, Priorisierung nach Abschlusswahrscheinlichkeit – bewusst fokussiert und schnell einzuführen.' },
              { title:'Kundenbeziehungen', text:'Self-Service-Onboarding für Starter, persönliche Check-ins ab Growth, automatisierte Erinnerungen, E-Mail-Support & Wissensdatenbank.' },
              { title:'Kanäle', text:'LinkedIn-Content, SEO & Webinare (Bewusstsein), 14-Tage-Test & Demo (Bewertung), Self-Service- bzw. demo-gestützter Abschluss.' },
              { title:'Kundensegmente', text:'Vertriebsleiter in KMU-B2B-Unternehmen (0–200 MA), Teams von 2–20 Personen, segmentiert nach Größe & Paket.' },
              { title:'Kostenstruktur', text:'Fixkosten (Gehälter, Cloud-Grundkosten), variable Kosten (KI-Rechenleistung, Support) – wertgetrieben statt Billiganbieter.' },
              { title:'Einnahmequellen', text:'Abonnementbasiert (SaaS): drei Pakete Starter, Growth und Pro – monatlich pro Nutzer.' },
            ] },
            { t:'heading', text:'Einnahmemodell: Die Pakete' },
            { t:'table', head:['Paket','Zielkunde','Preis','Kerninhalt'], rows:[
              ['Starter','Kleine Teams, 1–10 Nutzer','49 €/Nutzer/Monat','Lead-Erfassung, Pipeline, automatische Aufgaben-Zuweisung, Basis-Dashboard'],
              ['Growth','Wachsende Teams, 10–50 Nutzer','89 €/Nutzer/Monat','KI-Lead-Scoring, Automatisierungen, erweitertes Reporting, mehr Integrationen'],
              ['Pro','Größere Vertriebsorganisationen, 50+ Nutzer','Individuelles Angebot','Voller Funktionsumfang, API, SSO, SLA & persönlicher Ansprechpartner'],
            ] },
          ] },

          { eyebrow:'Zahlen & Wirkung', title:'Auszug aus dem Geschäftsbericht 2025', lead:'Damit das Unternehmen greifbar wird, wurde ein fiktiver Geschäftsbericht erstellt – hier die wichtigsten Kennzahlen des Geschäftsjahres 2025.', pill:'07 · Geschäftsbericht', blocks:[
            { t:'note', text:'Hinweis: LeadPilot ist ein fiktives Schulungsunternehmen. Alle Zahlen sind exemplarisch und orientieren sich an realen Marktgegebenheiten vergleichbarer B2B-SaaS-Unternehmen.' },
            { t:'heading', text:'Executive Summary 2025' },
            { t:'cards', cols:3, items:[
              { big:'2,4 Mio. €', title:'ARR 2025', text:'Wiederkehrender Jahresumsatz · +38 % YoY.' },
              { big:'200 T€', bigTone:'accent', title:'MRR Dez 2025', text:'Monatlich wiederkehrender Umsatz · +32 % YoY.' },
              { big:'320', title:'Aktive Kunden', text:'+45 Neukunden im Geschäftsjahr.' },
              { big:'6,2 %', title:'Churn Rate', text:'−1,8 PP gegenüber Vorjahr.' },
              { big:'62', bigTone:'accent', title:'NPS Score', text:'+8 Punkte – hohe Weiterempfehlung.' },
              { big:'18 %', title:'EBITDA-Marge', text:'Ziel von 15 % übererfüllt.' },
            ] },
            { t:'heading', text:'Jahres-Highlights' },
            { t:'checklist', items:[
              { title:'Produktlaunch', text:'KI-Scoring Engine v2.0 live – Conversion-Rate +22 %.' },
              { title:'Finanzierung', text:'Series-A abgeschlossen: 3,5 Mio. € von Lead-VC und Bayern Kapital.' },
              { title:'DACH-Expansion', text:'Markteintritt Österreich & Schweiz – DACH-Vollabdeckung erreicht.' },
              { title:'Team-Wachstum', text:'Headcount von 18 auf 31 Mitarbeiter gewachsen (+72 %).' },
            ] },
            { t:'heading', text:'Sales Funnel · Geschäftsjahr 2025' },
            { t:'funnel', tone:'teal', stages:[
              { letter:'L', title:'4.760 neue Leads', text:'Über alle Kanäle · +32 % YoY.' },
              { letter:'M', title:'1.920 MQLs', text:'Marketing-qualifiziert · 107 % des Ziels.' },
              { letter:'S', title:'768 SQLs', text:'Sales-qualifiziert · +38 %.' },
              { letter:'A', title:'320 Angebote', text:'Aktive Verkaufschancen.' },
              { letter:'W', title:'120 Abschlüsse', text:'Neukunden · Win Rate 41 %.' },
            ] },
            { t:'heading', text:'Kundenstruktur nach Segment' },
            { t:'table', head:['Segment','Kunden','Ø ARR / Kunde','Churn','NPS'], rows:[
              ['SMB (1–50 MA)','185','4.200 €','8,2 %','58'],
              ['Mid-Market (51–250)','98','10.800 €','4,8 %','65'],
              ['Enterprise (250+)','37','15.200 €','2,1 %','71'],
              ['Gesamt / Ø','320','7.500 €','6,2 %','62'],
            ] },
          ] },

          { eyebrow:'Zusammenfassung', title:'Was am Ende steht', blocks:[
            { t:'checklist', items:[
              { text:'Aus einem klaren Problem – verlorene Leads durch unsystematisches Nachfassen – ist ein fokussiertes Produkt geworden: LeadPilot.' },
              { text:'Die Buyer Persona „Vertriebsleiter-Volker“ gibt allen weiteren Vertriebs- und Marketingaufgaben ein konkretes Gesicht.' },
              { text:'Hero Statement und ICP machen die Positionierung in je einem Satz greifbar.' },
              { text:'Das Business Model Canvas und der Geschäftsbericht liefern die Grundlage für alle HubSpot-Aufgaben und die Abschlusspräsentation.' },
            ] },
          ] },

          { eyebrow:'Der Pitch', title:'Eine Präsentation für einen echten Zielkunden: AUTEC', lead:'Aus dem generischen Leistungsversprechen wurde eine zugeschnittene Vertriebspräsentation für einen konkreten Interessenten – mit Branchendaten, einem klaren Bezug zum Tagesgeschäft und einem konkreten nächsten Schritt.', pill:'08 · Vertriebspräsentation', blocks:[
            { t:'heading', text:'AUTEC Sondermaschinenbau GmbH' },
            { t:'cards', cols:3, items:[
              { big:'78 %', title:'Kapazitätsauslastung', text:'Im Maschinenbau – statt der üblichen rund 85 %.' },
              { big:'3.', bigTone:'accent', title:'Rückgangsjahr in Folge', text:'Die Produktion schrumpft weiter.' },
              { big:'−22.000', title:'Abgebaute Stellen', text:'Im Maschinenbau 2025.' },
            ] },
            { t:'note', text:'Quelle: VDMA-Jahrespressekonferenz 2025 · ifo Institut · Statistisches Bundesamt.' },
            { t:'heading', text:'Das Problem bei AUTEC' },
            { t:'checklist', items:[
              { title:'Vielköpfiges Buying Center', text:'Entscheidungen ziehen sich bei Sondermaschinen-Projekten über Monate.' },
              { title:'Mehrfaches Nachfassen nötig', text:'Jedes offene Angebot braucht die richtige Frequenz und den richtigen Moment.' },
              { title:'Tagesgeschäft gewinnt', text:'Nicht aus Nachlässigkeit, sondern aus Zeitdruck bleibt das Nachfassen liegen.' },
            ] },
            { t:'quote', label:'Zahlen aus der Vertriebspraxis', text:'„Nur rund 20 % der B2B-Angebote für Investitionsgüter werden überhaupt zum Auftrag. 44 % der Vertriebler haken nur ein einziges Mal nach.“' },
            { t:'heading', text:'Die Lösung: LeadPilot priorisiert und erinnert automatisch' },
            { t:'flow', tone:'teal', cols:3, steps:[
              { num:'01', title:'Angebot erfasst', text:'Jedes offene AUTEC-Angebot landet automatisch in der zentralen Pipeline.' },
              { num:'02', title:'KI bewertet Priorität', text:'Scoring nach Erfolgswahrscheinlichkeit, Dringlichkeit und nächstem Schritt.' },
              { num:'03', title:'Automatische Wiedervorlage', text:'Erinnerung genau dann, wenn die Chance am größten ist.' },
            ] },
            { t:'heading', text:'Der Nutzen für AUTEC' },
            { t:'cards', cols:3, items:[
              { title:'Höhere Abschlussquote', text:'Bei laufenden Angeboten, ohne zusätzlichen Zeitaufwand für das Team.' },
              { title:'Kein Angebot geht verloren', text:'Durch fehlendes Nachfassen im Tagesgeschäft.' },
              { title:'Klare Priorisierung', text:'Sofort sichtbar, welches Projekt jetzt Aufmerksamkeit braucht.' },
            ] },
            { t:'note', text:'Mini-Case (fiktives, marktnah abgeleitetes Beispiel): Bei einem vergleichbaren Sondermaschinenbauer mit rund 90 Mitarbeitenden stieg die Abschlussquote bei laufenden Angeboten innerhalb eines Quartals um 6 Prozentpunkte.' },
            { t:'quote', label:'Nächster Schritt', text:'„Sehen wir uns die AUTEC-Pipeline gemeinsam an? In einem 15-minütigen Deep-Dive zeigen wir die Priorisierung an zwei, drei aktuellen Projekten.“' },
          ] },

          { eyebrow:'Der Prozess', title:'Der eigene Lead-Management-Prozess', lead:'Wer über Leads spricht, braucht eine gemeinsame Definition. LeadPilot durchläuft dafür sechs Phasen, von der ersten Berührung bis zum Abschluss.', pill:'09 · Lead Management', blocks:[
            { t:'flow', tone:'teal', cols:3, steps:[
              { num:'01', title:'Lead-Generierung', text:'Vor allem über LinkedIn, ergänzt durch Blog/SEO und Lead-Magnete wie die Checkliste „Pipeline-Check 2027".' },
              { num:'02', title:'Qualifizierung & Segmentierung', text:'Jeder Kontakt wird gegen das ICP geprüft und einem Segment zugeordnet.' },
              { num:'03', title:'Lead Nurturing', text:'Noch nicht kaufbereite Leads erhalten über mehrere Wochen passenden Content.' },
              { num:'04', title:'Lead Scoring', text:'Punkte für Verhalten und Fit-Kriterien – ab einem Schwellenwert gilt ein Lead als heiß.' },
              { num:'05', title:'Übergabe an den Vertrieb', text:'Heiße Leads werden automatisch zugewiesen, inklusive aller bisherigen Infos.' },
              { num:'06', title:'Abschluss', text:'Erstgespräch, meist per Demo, gefolgt von der kostenlosen Testphase.' },
            ] },
            { t:'heading', text:'Was ist ein Lead für LeadPilot?' },
            { t:'quote', text:'„Ein Lead für LeadPilot ist eine vertriebsverantwortliche Person in einem B2B-KMU, die aktiv Interesse an strukturiertem Lead-Management gezeigt hat – etwa durch Anmeldung zur Testversion, Download eines Leadmagnets oder Anfrage einer Demo – und dabei mindestens Name, Firma und geschäftliche E-Mail-Adresse hinterlassen hat.“' },
            { t:'heading', text:'Wann gilt ein Lead als sales-ready?' },
            { t:'checklist', items:[
              { text:'Der Lead hat aktiv eine Demo angefragt oder mehrfach die Preisseite besucht.' },
              { text:'Er passt zum ICP: 0–200 Mitarbeitende, Branche Maschinenbau, IT, Großhandel oder Agentur, Region DACH.' },
              { text:'Erkennbare Entscheidungsbefugnis ist vorhanden – angesprochen wird Vertriebsleitung oder Geschäftsführung.' },
              { text:'Ein konkreter Schmerzpunkt ist erkennbar, zum Beispiel „wir verwalten unsere Leads noch in Excel".' },
            ] },
            { t:'heading', text:'Drei Lead-Segmente' },
            { t:'cards', cols:3, items:[
              { eyebrow:'Segment 1', title:'Wachstums-Stolperer', text:'Vertriebsteam mit 5–20 Personen, das wächst – Leads werden aber noch in Excel verwaltet. Aufhänger: „Wächst euer Vertrieb gerade schneller, als eure Excel-Liste mithalten kann?"' },
              { eyebrow:'Segment 2', tone:'teal', title:'Kanal-Jongleure', text:'Leads kommen aus mehreren Quellen gleichzeitig, die Nachverfolgung ist nicht einheitlich organisiert. Aufhänger: „Landet bei euch wirklich jeder Lead am selben Ort, egal woher er kommt?"' },
              { eyebrow:'Segment 3', title:'Report-Getriebene', text:'Die Geschäftsführung fordert regelmäßiges Pipeline-Reporting, die Vertriebsleitung verbringt dafür Stunden mit manueller Aufbereitung. Aufhänger: „Wie lange braucht ihr aktuell für euer Monatsreporting an die Geschäftsführung?"' },
            ] },
          ] },

          { eyebrow:'Übergabe', title:'Leads priorisieren: Kalt, warm, heiß', lead:'Fit allein macht noch keinen heißen Lead. Erst im Zusammenspiel mit einem echten Kaufsignal entsteht die Priorität, nach der der Vertrieb arbeitet.', pill:'10 · Priorisierung & SLA', blocks:[
            { t:'image', src:'assets/leadpilot-lead-qualifizierung.webp', caption:'Die Lead-Qualifizierung von LeadPilot entlang zweier Achsen: ICP-Fit und Stärke des Kaufsignals.' },
            { t:'heading', text:'Übergabepunkt zwischen Marketing und Vertrieb' },
            { t:'table', head:['Feld','Wert'], rows:[
              ['Status vor der Übergabe','Marketing Qualified Lead (MQL)'],
              ['Übergabemoment','Lead erreicht im Scoring die Einstufung „heiß" – starker ICP-Fit plus klares Kaufsignal'],
              ['Status nach der Übergabe','Sales Qualified Lead (SQL), sobald der erste Kontaktversuch positiv verläuft'],
            ] },
            { t:'heading', text:'Das SLA zwischen Marketing und Vertrieb' },
            { t:'cards', cols:2, items:[
              { eyebrow:'Marketing verpflichtet sich', tone:'teal', text:'Qualitätskriterien: ICP-Fit (0–200 Mitarbeitende, Maschinenbau, IT, Großhandel oder Agentur, DACH) und Scoring-Status heiß. Nurturing: warme Leads bleiben im 4-Wochen-Content-Plan, bis sie heiß werden oder als kalt aussortiert werden.' },
              { eyebrow:'Vertrieb verpflichtet sich', text:'Reaktionszeit: Kontakt innerhalb von 24 Stunden, werktags. Follow-up: mindestens drei Kontaktversuche in der ersten Woche. Rückmeldung: SQL markieren oder mit konkretem Grund disqualifizieren.' },
            ] },
            { t:'checklist', items:[
              { title:'Wöchentliches Sync', text:'15 Minuten, jeden Montag, zwischen Marketing und dem zuständigen Vertriebsmitarbeiter.' },
              { title:'Vierteljährliches Review', text:'Lead-Zielmenge, Reaktionszeit und Follow-up-Rhythmus werden alle drei Monate anhand der Ist-Zahlen überprüft.' },
              { title:'Lernschleife', text:'Disqualifizierungsgründe fließen direkt in Segmentierung und Content-Planung zurück.' },
            ] },
          ] },

          { eyebrow:'Content entlang der Reise', title:'Die Nurturing-Kampagne für Vertriebsleiter-Volker', lead:'Nicht jeder Lead ist sofort kaufbereit. Für Volker entstand eine mehrwöchige Content-Strecke, die Vertrauen aufbaut, statt auf einen schnellen Abschluss zu drängen.', pill:'11 · Lead Nurturing', blocks:[
            { t:'heading', text:'Nurturing ist kein Cold Outreach' },
            { t:'table', head:['Kriterium','Cold Outreach','Nurturing'], rows:[
              ['Ziel','Gebuchter Termin bei einem noch kalten Kontakt','Vertrauen aufbauen, bis der Lead von selbst kaufbereit wird'],
              ['Zielgruppe','Kalte Kontakte ohne bisherigen Bezug','Bestehende Leads, die selbst Interesse gezeigt haben'],
              ['Timing','Kurz und eng getaktet, ein bis zwei Wochen','Länger und lockerer, vier bis sechs Wochen oder mehr'],
              ['Tonalität','Direktes Terminziel von Anfang an','Zuerst informierend, Verkaufsabsicht erst spät sichtbar'],
            ] },
            { t:'heading', text:'Die Kampagne in fünf Touchpoints' },
            { t:'table', head:['Tag','Touchpoint','Ziel'], rows:[
              ['Tag 0','Willkommens-Mail zur Checkliste „Pipeline-Check 2027"','Vertrauen aufbauen, keinen Verkaufsdruck erzeugen'],
              ['Tag 7','Blogartikel „5 Automatisierungen, die Zeit sparen"','Problembewusstsein vertiefen'],
              ['Tag 16','Einladung zum Live-Webinar „Die Pipeline in 20 Minuten aufräumen"','Interaktion ermöglichen, Lead-Score aktiv steigern'],
              ['Tag 26','Case Study „Vom Excel-Chaos zur Pipeline-Übersicht"','Vertrauen durch eine vergleichbare Referenz'],
              ['Tag 35','Persönliche Mail mit Angebot für die 14-tägige Testphase','Konkreten nächsten Schritt anbieten'],
            ] },
            { t:'checklist', items:[
              { title:'Einstieg', text:'Sobald ein Kontakt über die Checkliste zum Lead wird und im Qualifizierungsgespräch nicht als abschlussreif bestätigt wird.' },
              { title:'Ausstieg bei Kaufsignal', text:'Der Lead-Score erreicht 60 Punkte oder es kommt eine konkrete Terminanfrage – dann übernimmt der Vertrieb.' },
              { title:'Ausstieg ohne Reaktion', text:'Nach Touch 5 folgt ein letzter, persönlich formulierter Re-Engagement-Touch statt weiterer Inhalte.' },
            ] },
            { t:'note', text:'Erfolg wird über Öffnungs- und Klickraten je Touchpoint, die Entwicklung des Lead-Scores sowie den Anteil der Leads gemessen, die aus der Kampagne heraus zum heiß gescorten MQL werden.' },
          ] },
        ],
      },
      'kompakt': {
        hero: { eyebrow:'Kompakt · Inhalte in der Übersicht', title:'Alle Inhalte auf einen Blick', desc:'Die komplette Lernunterlage in 14 aufklappbaren Abschnitten – kompakt zum Nachschlagen vor Prüfungen und Gesprächen.', chips:['14 Abschnitte','Zum Nachschlagen'] },
        accordion: true,
        sections: [
          { eyebrow:'01 · Überblick', title:'Überblick', pill:'01 · Überblick', blocks:[
            { t:'lead', text:'Digital Sales Management beschreibt die strategische Steuerung und operative Durchführung von Vertriebsprozessen unter konsequenter Nutzung digitaler Tools, Daten und Kommunikationskanäle. Es verbindet die traditionelle persönliche Beratung und das Beziehungsmanagement mit modernen Software-Technologien wie CRM-Systemen und Cloud-Infrastrukturen. Ziel ist es, Vertriebsabläufe zu optimieren, Verkaufszyklen zu verkürzen, datenbasierte Entscheidungen zu treffen und Kunden dort zu erreichen, wo sie sich heute im digitalen Raum informieren und einkaufen.' },
            { t:'heading', text:'Die wichtigsten Lernbereiche' },
            { t:'checklist', items:[
              { title:'SaaS & Cloud-Infrastrukturen', text:'Verständnis von Cloud-Diensten (IaaS, PaaS, SaaS) und modernen Software-Geschäftsmodellen.' },
              { title:'B2B-Einkaufsprozesse & Buying Center', text:'Analyse komplexer, rationaler B2B-Kaufentscheidungen nach Gartner und Koordination der Stakeholder im Buying Center.' },
              { title:'Vertriebsorganisation & Rollenteilung', text:'Definition der Aufgaben und Metriken von SDRs, BDRs, AEs und CSMs.' },
              { title:'Mindset & Energiemanagement', text:'Entwicklung von Resilienz, Growth Mindset, Grit sowie Priorisierung nach Eisenhower und Pareto im Sales-Alltag.' },
              { title:'Verkaufspsychologie & Rapport', text:'Anwendung von NLP, Sprachmustern, der VAK-Präferenztheorie und aktivem Zuhören.' },
              { title:'Lead-Management & Smarketing', text:'Orchestrierung des Lead-Funnels (MQL zu SQL) und Definition von Service Level Agreements (SLAs) zwischen Marketing und Vertrieb.' },
              { title:'LinkedIn-Outreach & Social Selling', text:'Aufbau eines SEO-optimierten LinkedIn-Profils und personalisierter Netzwerkstrategien.' },
              { title:'Erstkontakt & Cold Outreach', text:'Systematisches Vorgehen bei Cold E-Mails und Cold Calling unter Nutzung von HubSpot-Sequenzen, Templates und Snippets.' },
              { title:'Bedarfsanalyse, Verhandlung & Closing', text:'Durchführung strukturierter Bedarfsanalysen, Einwandbehandlung (Bumerang, FFF, offene Gegenfragen) und Nutzung von Abschlusstechniken.' },
              { title:'Customer Lifecycle & Customer Enablement', text:'Betreuung nach Verkaufsabschluss zur Absicherung von Wiederkaufanreizen und Maximierung des Customer Lifetime Values (CLV).' },
            ] },
            { t:'heading', text:'Wie die Bereiche zusammenhängen' },
            { t:'note', text:'Die Vertriebsstrategie definiert, für welche Zielgruppe (ICP) man ein „Held" sein möchte (Hero Statement). Der Vertriebsprozess übersetzt diese Strategie in reproduzierbare, operative Einzelschritte. Digitale Tools wie CRM-Systeme und No-Code-Automatisierungen eliminieren zeitintensive Handarbeit, strukturieren die Arbeitszeit und stellen sicher, dass alle Interaktionen zentral erfasst werden. Die daraus gewonnenen Daten (Key Performance Metrics) ermöglichen eine kontinuierliche Effizienzbewertung und Coaching-Ansätze. Letztlich haucht die Kommunikation (Rapport, Verkaufspsychologie, Nutzenargumentation) diesen Prozessen Leben ein, indem sie echte Beziehungen aufbaut und Vertrauen herstellt, ohne das kein Verkauf zustande kommt.' },
          ] },
          { eyebrow:'02 · SaaS & Cloud', title:'Das Software-as-a-Service (SaaS)-Ökosystem und Cloud-Konzepte', pill:'02 · SaaS & Cloud', blocks:[
            { t:'heading', text:'Kernaussagen' },
            { t:'checklist', items:[
              { text:'SaaS ist ein Software-Modell, bei dem Anwendungen zentral gehostet und über das Internet als Service bereitgestellt werden.' },
              { text:'Der globale SaaS-Markt verzeichnet ein exponentielles Wachstum und ist der Standard für moderne Unternehmenssoftware geworden.' },
              { text:'Cloud Computing funktioniert wie ein Mietlager für Programme und Daten, wodurch teure Vorabinvestitionen in lokale Hardware entfallen.' },
              { text:'SaaS-Modelle bieten signifikante Vorteile wie Kostenreduktion, unbegrenzte Zugänglichkeit für Remote-Teams und einfache Skalierbarkeit.' },
              { text:'Die Branchen-Kategorisierung unterscheidet CRM, ERP, SCM, HR-Management, Marketing-Automation und Kommunikationswerkzeuge.' },
              { text:'SaaS-Geschäftsmodelle umfassen primär Abonnement-Modelle, Freemium-Modelle und nutzungsbasierte Abrechnungen.' },
            ] },
            { t:'heading', text:'Zentrale Begriffe und Definitionen' },
            { t:'cards', cols:2, mono:true, items:[
              { title:'Software as a Service (SaaS)', text:'Ein Lizenz- und Bereitstellungsmodell, bei dem Software-Anwendungen in der Cloud gehostet und über das Internet lizenziert und abonniert werden.' },
              { title:'Cloud Computing', text:'Die Bereitstellung von Rechenleistung, Speicher, Datenbanken, Netzwerken und Software über das Internet statt lokaler Speicherung und Installation.' },
              { title:'On-Premises', text:'Traditionelles Betriebsmodell, bei dem Software lokal auf den physischen Servern und Computern eines Unternehmens installiert und betrieben wird.' },
              { title:'Freemium', text:'Ein Geschäftsmodell, bei dem die Basisversion einer Software kostenlos genutzt werden kann, während für erweiterte Funktionen oder Dienstleistungen Gebühren anfallen.' },
            ] },
            { t:'heading', text:'Cloud Service Modelle (IaaS, PaaS, SaaS, On-Premises)' },
            { t:'lead', text:'Ziel: Kategorisierung von IT-Ressourcen nach dem Grad der Eigenverantwortung und Verwaltung.' },
            { t:'checklist', items:[
              { title:'On-Premises', text:'Das Unternehmen verwaltet die gesamte IT-Infrastruktur (Hardware, Netzwerk, OS, Datenbanken, Anwendungen) vollständig selbst.' },
              { title:'Infrastructure as a Service (IaaS)', text:'Der Anbieter stellt grundlegende IT-Infrastruktur (Netzwerke, Server, Speicher, Virtualisierung) bereit; der Nutzer verwaltet Betriebssysteme, Daten und Anwendungen.' },
              { title:'Platform as a Service (PaaS)', text:'Der Anbieter liefert die Plattform inklusive Laufzeitumgebung, Middleware und Betriebssystemen; der Nutzer konzentriert sich rein auf die Entwicklung und Verwaltung seiner Anwendungen.' },
              { title:'Software as a Service (SaaS)', text:'Der Anbieter stellt die gesamte Software voll funktionsfähig und gewartet über das Internet bereit; der Nutzer greift einfach über den Browser zu.' },
            ] },
            { t:'note', text:'Nutzen: Unternehmen können flexibel entscheiden, wie viel Kontrolle sie behalten und wie viel administrative Arbeit sie auslagern möchten. Typische Anwendung: „Pizza as a Service" als didaktisches Erklärungsmodell (Pizza zu Hause selbst machen = On-Prem, Tiefkühlpizza zubereiten = IaaS, Pizza liefern lassen = PaaS, im Restaurant essen = SaaS).' },
            { t:'heading', text:'Praxisbeispiel' },
            { t:'note', text:'Ein wachsendes Startup entscheidet sich gegen den Aufbau einer eigenen teuren Server-Infrastruktur in seinen Büroräumen (On-Premises). Stattdessen abonniert es HubSpot für das CRM- und Vertriebsmanagement (SaaS). Das Team greift ortsunabhängig über den Webbrowser auf alle Daten zu. Wartung, Backups und Sicherheits-Updates werden vollautomatisch im Hintergrund vom SaaS-Anbieter durchgeführt.' },
          ] },
          { eyebrow:'03 · B2B-Einkauf', title:'Der B2B-Einkaufsprozess und das Buying Center', pill:'03 · B2B-Einkauf', blocks:[
            { t:'heading', text:'Kernaussagen' },
            { t:'checklist', items:[
              { text:'B2B-Kaufentscheidungen sind im Vergleich zu B2C-Käufen durch lange Zyklen, hohe Budgets, rationale Abwägungen und mehrere Entscheidungsträger geprägt.' },
              { text:'Der B2B-Käufer durchläuft heute im Durchschnitt 10,2 Informationskanäle während einer Kaufentscheidung.' },
              { text:'Rund 70 % der B2B-Kaufentscheidung finden heute bereits statt, bevor der Käufer das erste Mal direkt mit dem Vertrieb spricht.' },
              { text:'Das Buying Center ist kein physischer Ort, sondern ein Gremium von Personen mit spezifischen Rollen, die den Einkaufsprozess im Unternehmen steuern.' },
            ] },
            { t:'heading', text:'Zentrale Begriffe und Definitionen' },
            { t:'cards', cols:2, mono:true, items:[
              { title:'B2B (Business-to-Business)', text:'Geschäftsbeziehungen und Transaktionen zwischen zwei oder mehr Unternehmen.' },
              { title:'Buying Center', text:'Eine Gruppe von Mitarbeitern eines Unternehmens, die an einer spezifischen Kaufentscheidung für ein Produkt oder eine Dienstleistung beteiligt sind.' },
              { title:'Involvement Theory', text:'Erklärungsansatz, wonach Konsumenten je nach Kaufwert und Markenunterschieden ein komplexes, variantenreiches, gewohnheitsmäßiges oder zweifelreduzierendes Kaufverhalten an den Tag legen.' },
            ] },
            { t:'heading', text:'Der B2B-Kaufprozess nach Gartner' },
            { t:'lead', text:'Ziel: Strukturierte Darstellung und Nachvollzug der typischen Schritte, die ein Unternehmen vor einer Investitionsentscheidung durchläuft.' },
            { t:'checklist', items:[
              { title:'1 · Problemidentifikation', text:'Erkennen eines dringenden Bedarfs oder einer operativen Herausforderung im Unternehmen.' },
              { title:'2 · Lösungsfindung', text:'Umfassende Recherche und Untersuchung verschiedener Marktlösungen.' },
              { title:'3 · Anforderungserstellung', text:'Definition funktionaler und nicht-funktionaler Kriterien, die die Lösung erfüllen muss.' },
              { title:'4 · Lieferantenauswahl', text:'Detaillierte Bewertung potenzieller Anbieter durch Demos, Referenzprüfungen und Angebote.' },
              { title:'5 · Validierung', text:'Testen der ausgewählten Lösung (z. B. Pilotphase) zur Absicherung der Entscheidung.' },
              { title:'6 · Konsensbildung', text:'Durchführung interner Abstimmungen und Gewinnung der Unterstützung aller betroffenen Abteilungen.' },
            ] },
            { t:'note', text:'Nutzen: Vertriebsmitarbeiter können ihre Verkaufsaktivitäten exakt an der jeweiligen Phase des Einkäufers ausrichten, um den Zyklus zu beschleunigen und Risiken zu minimieren.' },
            { t:'heading', text:'Die Rollen im B2B Buying Center' },
            { t:'lead', text:'Ziel: Identifikation aller an einer Kaufentscheidung beteiligten Personen, um sie gezielt mit relevanten Argumenten anzusprechen.' },
            { t:'checklist', items:[
              { title:'Initiator', text:'Erkennt das Problem und stößt den Kaufprozess an.' },
              { title:'Influencer', text:'Beeinflusst die Entscheidung durch Fachwissen und Empfehlungen.' },
              { title:'Decider', text:'Besitzt die formelle und tatsächliche Befugnis, die Kaufentscheidung zu treffen.' },
              { title:'Buyer', text:'Führt die eigentlichen Verhandlungen und den formellen Vertragsabschluss durch.' },
              { title:'User', text:'Nutzt das Produkt oder die Dienstleistung später im täglichen Betrieb.' },
              { title:'Gatekeeper', text:'Kontrolliert und steuert den Informationsfluss zu den Entscheidungsträgern.' },
            ] },
            { t:'note', text:'Nutzen: Vermeidung von Zeitverschwendung durch Verhandlungen mit Personen ohne Abschlusskompetenz.' },
            { t:'heading', text:'Praxisbeispiel' },
            { t:'note', text:'Eine mittelständische Klinik hat Probleme mit veralteter Dienstplansoftware, was zu ständigem Ausfallchaos führt. Die Pflegedienstleiterin (Initiatorin und Userin) fordert eine moderne Lösung. Der IT-Leiter (Gatekeeper und Influencer) verlangt DSGVO-Konformität und blockiert ungesicherte Tools. Der Einkäufer (Buyer) verhandelt den Rabatt, während der Klinikgeschäftsführer (Decider) am Ende den Vertrag unterzeichnet.' },
          ] },
          { eyebrow:'04 · Organisation & Rollen', title:'Organisation, Rollen und Metriken im modernen Vertrieb', pill:'04 · Organisation & Rollen', blocks:[
            { t:'heading', text:'Kernaussagen' },
            { t:'checklist', items:[
              { text:'Der Vertrieb ist der zentrale Wachstumsmotor eines jeden Unternehmens und die direkte Verbindung zum Markt.' },
              { text:'Ein modernes B2B-Vertriebsteam ist in hochspezialisierte Rollen unterteilt, um den Sales-Prozess zu skalieren.' },
              { text:'SDRs und BDRs konzentrieren sich vollständig auf die Lead-Generierung und Qualifizierung, während Account Executives (AEs) Verhandlungen führen und abschließen.' },
              { text:'Top-Performer steuern ihre Aktivitäten konsequent über datenbasierte Metriken und stetiges Feedback.' },
            ] },
            { t:'heading', text:'Zentrale Begriffe und Definitionen' },
            { t:'cards', cols:2, mono:true, items:[
              { title:'Sales Development Representative (SDR)', text:'Vertriebsrolle, die sich auf das Beantworten, Qualifizieren und Weiterentwickeln von eingehenden Kontakten (Inbound-Leads) konzentriert.' },
              { title:'Business Development Representative (BDR)', text:'Vertriebsrolle, die proaktiv neue Zielsegmente und Leads sucht, kalt kontaktiert (Outbound) und qualifiziert.' },
              { title:'Account Executive (AE)', text:'Vertriebsmitarbeiter, der qualifizierte Leads übernimmt, Produkt-Demos durchführt, Einwandbehandlungen leitet und Verträge abschließt.' },
              { title:'Customer Success Manager (CSM)', text:'Verantwortlicher für die langfristige Betreuung nach Verkaufsabschluss zur Absicherung der Kundenzufriedenheit, Retention und Durchführung von Up- und Cross-Selling.' },
            ] },
            { t:'heading', text:'Zusammenarbeit zwischen SDR/BDR und AE' },
            { t:'lead', text:'Ziel: Reibungsfreie Übergabe von qualifizierten Verkaufschancen (Opportunities) zur optimalen Nutzung der Verkaufszeit.' },
            { t:'checklist', items:[
              { text:'Der BDR/SDR führt die erste Bedarfsanalyse und Vor-Qualifizierung nach festen Kriterien durch.' },
              { text:'Nach erfolgreicher Qualifizierung bucht der SDR ein Discovery-Meeting im Kalender des AE.' },
              { text:'Der SDR legt einen vollständigen Datensatz inklusive verknüpftem Deal in der ersten Pipeline-Stufe („Termin vereinbart") im CRM an.' },
              { text:'Der AE übernimmt den Termin, führt tiefergehende Analysen durch, hält die Produkt-Präsentation, führt Verhandlungen und macht das Closing.' },
              { text:'SDRs/BDRs erhalten nach erfolgreichem Vertragsabschluss oft eine anteilige Provision.' },
            ] },
            { t:'heading', text:'Praxisbeispiel' },
            { t:'note', text:'Ein BDR startet seinen Tag um 9:00 Uhr mit gezieltem Prospecting und Lead-Recherche auf LinkedIn. Um 10:30 Uhr führt er geplante Telefonate und Follow-ups durch. Er qualifiziert einen vielversprechenden Kontakt nach BANT und bucht direkt über HubSpot ein 30-minütiges Zoom-Meeting für seinen AE. Vor dem Meeting dokumentiert er alle Pain Points lückenlos in der HubSpot-Kontakt-Timeline.' },
          ] },
          { eyebrow:'05 · Mindset & Energie', title:'Mindset, Feedback und Energiemanagement', pill:'05 · Mindset & Energie', blocks:[
            { t:'heading', text:'Kernaussagen' },
            { t:'checklist', items:[
              { text:'Ein Growth Mindset ist der Grundstein für den Vertriebserfolg, da es Ablehnung als Lernchance und nicht als persönliches Versagen einordnet.' },
              { text:'Grit (Biss/Hartnäckigkeit) schlägt Talent im Vertrieb um Längen; die meisten Abschlüsse erfordern 5 oder mehr Touchpoints.' },
              { text:'Feedback ist ein kontinuierlicher Prozess, der strukturierte Vorbereitung und respektvolle Durchführung erfordert.' },
              { text:'Erfolgreiches Selbstmanagement basiert auf der intelligenten Verteilung von Aufgaben entlang der persönlichen Leistungskurve.' },
              { text:'Gewohnheiten automatisieren alltägliche Verkaufsaktivitäten und entlasten das Gehirn.' },
            ] },
            { t:'heading', text:'Zentrale Begriffe und Definitionen' },
            { t:'cards', cols:2, mono:true, items:[
              { title:'Growth Mindset', text:'Die geistige Haltung, dass Fähigkeiten, Intelligenz und Talente durch kontinuierliche Anstrengung, Lernen und Disziplin entwickelt werden können.' },
              { title:'Fixed Mindset', text:'Die statische Denkweise, dass Fähigkeiten angeboren und unveränderlich sind, was im Vertrieb rasch zu Demotivation bei Ablehnung führt.' },
              { title:'Grit', text:'Die Kombination aus langfristiger Leidenschaft und hoher Ausdauer (Hartnäckigkeit), um schwierige Phasen im Vertrieb durchzustehen.' },
              { title:'Selbstwirksamkeit', text:'Der Glaube an die eigene Fähigkeit, Handlungen erfolgreich zu planen und auszuführen, um gewünschte Ergebnisse zu erzielen (nach Albert Bandura).' },
              { title:'SARA-Modell', text:'Ein psychologisches Phasenmodell zur Beschreibung der emotionalen Reaktionen auf kritisches Feedback (Schock, Ärger, Widerstand, Akzeptanz).' },
            ] },
            { t:'heading', text:'Der Feedback-Prozess in 4 Schritten' },
            { t:'lead', text:'Ziel: Konstruktiver Wissens- und Leistungstransfer im Vertriebsteam zur kontinuierlichen Verbesserung.' },
            { t:'checklist', items:[
              { title:'1 · Vorbereitung', text:'Überblick verschaffen, optimalen Zeitpunkt prüfen (Zeitnähe, Aufnahmebereitschaft) und eigene Motivation klären.' },
              { title:'2 · Durchführung', text:'Vertraulichen Rahmen schaffen (Vier-Augen-Gespräch, Gesicht wahren), konkrete Ich-Botschaften nutzen, lösungsorientierte Perspektiven aufzeigen und Kritik auf wesentliche, umsetzbare Punkte beschränken.' },
              { title:'3 · Interaktion', text:'Offene Rückfragen stellen, Antworten und eigene Sichtweisen des Empfängers zulassen und einen partnerschaftlichen Dialog führen.' },
              { title:'4 · Nachbereitung', text:'Ergebnisse und Zielvereinbarungen schriftlich zusammenfassen und feste Kontrolltermine (Check-ins) für den Fortschritt vereinbaren.' },
            ] },
            { t:'heading', text:'Gewohnheiten etablieren (Die Gewohnheitsschleife)' },
            { t:'lead', text:'Ziel: Aufbau langfristig produktiver Verkaufsroutinen.' },
            { t:'checklist', items:[
              { title:'Auslöser (Trigger)', text:'Ein Reiz signalisiert dem Gehirn, in den Autopiloten zu wechseln (z. B. Kalender-Erinnerung „Kundenrecherche").' },
              { title:'Handlung (Routine/Action)', text:'Die physische oder mentale Ausführung der Tätigkeit (z. B. Recherche von 20 Zielkunden).' },
              { title:'Belohnung (Reward)', text:'Das positive Gefühl oder die Anerkennung, die dem Gehirn signalisiert, dass diese Schleife dauerhaft gespeichert werden soll.' },
            ] },
            { t:'heading', text:'Eisenhower-Matrix' },
            { t:'lead', text:'Ziel: Priorisierung anstehender Tagesaufgaben zur Maximierung der Vertriebseffizienz.' },
            { t:'checklist', items:[
              { title:'Dringend und wichtig', text:'Sofort selbst erledigen (z. B. Projektpräsentation für Kundentermin am nächsten Tag).' },
              { title:'Wichtig, aber nicht dringend', text:'Konsequent terminieren (z. B. langfristige Strategieplanung, Sport).' },
              { title:'Dringend, aber nicht wichtig', text:'Delegieren (z. B. Beantwortung unkritischer E-Mails).' },
              { title:'Weder dringend noch wichtig', text:'Eliminieren oder verschieben (z. B. kaputtes Licht im Büro reparieren lassen).' },
            ] },
            { t:'heading', text:'ABC-Analyse' },
            { t:'lead', text:'Ziel: Einteilung von Kunden oder Produkten nach ihrer wirtschaftlichen Bedeutung.' },
            { t:'checklist', items:[
              { title:'A-Priorität (hoch)', text:'Schlüsselkunden mit hohem Umsatzanteil; erfordern intensive Betreuung.' },
              { title:'B-Priorität (mittel)', text:'Wichtige Standardkunden im regulären Verkauf.' },
              { title:'C-Priorität (niedrig)', text:'Kunden mit sehr geringer Nachfrage; standardisierter, ressourcenschonender Support.' },
            ] },
            { t:'heading', text:'Pomodoro-Technik' },
            { t:'checklist', items:[
              { text:'1. Eine Aufgabe wählen.' },
              { text:'2. Wecker auf 25 Minuten stellen.' },
              { text:'3. Ohne Ablenkung durcharbeiten.' },
              { text:'4. Nach dem Klingeln 5 Minuten Pause machen.' },
              { text:'5. Nach 4 Durchgängen („Pomidori") eine 30-minütige Pause einlegen.' },
            ] },
            { t:'heading', text:'Praxisbeispiel' },
            { t:'note', text:'Ein Vertriebsmitarbeiter analysiert seine individuelle Leistungskurve. Er stellt fest, dass er am Vormittag (9–11 Uhr) seine höchste Konzentrationsphase hat. Daher blockt er diese Zeit fest im Kalender (Time-Blocking) für anspruchsvolles Outbound-Calling und die Vorbereitung komplexer Angebote. Seine Routineaufgaben (E-Mails sortieren, CRM-Datenpflege) verlegt er konsequent in das natürliche Tief nach dem Mittagessen (13–14 Uhr, „Schnitzelkoma").' },
          ] },
          { eyebrow:'06 · Psychologie & NLP', title:'Verkaufspsychologie und NLP im Vertrieb', pill:'06 · Psychologie & NLP', blocks:[
            { t:'heading', text:'Kernaussagen' },
            { t:'checklist', items:[
              { text:'Erfolgreicher Vertrieb basiert auf dem tiefen Verständnis von Menschen; Emotionen steuern einen Großteil aller Kaufentscheidungen.' },
              { text:'NLP im Verkauf nutzt die Kraft der Sprache und des Denkens, um unbewusste Kundenmuster positiv zu beeinflussen.' },
              { text:'Die Abstimmung der Verkaufspräsentation auf die sensorischen Präferenzen (VAK) des Kunden baut rasant Rapport auf.' },
              { text:'Der Golden Circle beweist, dass Menschen nicht kaufen, was ein Unternehmen herstellt (What), sondern warum es dies tut (Why).' },
              { text:'Kommunikationsfilter (Löschung, Generalisierung, Verzerrung) formen die Wahrnehmung des Kunden; der Vertrieb muss diesen Mustern aktiv begegnen.' },
            ] },
            { t:'heading', text:'Zentrale Begriffe und Definitionen' },
            { t:'cards', cols:2, mono:true, items:[
              { title:'Neurolinguistisches Programmieren (NLP)', text:'Methodik, die untersucht, wie Denkprozesse (Neuro) durch Sprache (Linguistik) strukturiert werden und wie sich diese Muster (Programmierung) im Verkauf nutzen lassen.' },
              { title:'Rapport', text:'Ein Zustand unbewusster Harmonie und des tiefen Vertrauens zwischen zwei Kommunikationspartnern.' },
              { title:'Spiegeln (Mirroring)', text:'Das subtile, zeitversetzte Nachahmen der Körpersprache, Tonalität, Sprechgeschwindigkeit und Atemzyklen des Kunden zur Sympathie- und Vertrauenssteigerung.' },
              { title:'Pacing & Leading', text:'Erstes Angleichen an die aktuelle Realität und Sprache des Kunden (Pacing), um ihn im richtigen Moment sanft zu einer Entscheidung oder Verhaltensänderung zu führen (Leading).' },
            ] },
            { t:'heading', text:'Das VAK-Modell (Sensorische Präferenzen)' },
            { t:'lead', text:'Ziel: Identifikation der primären Informationsverarbeitung des Kunden, um Präsentationen und Sprache exakt darauf abzustimmen.' },
            { t:'cards', cols:3, mono:true, items:[
              { title:'Visuell (65 % der Menschen)', text:'Verarbeiten Daten über Bilder und Grafiken. Sprachmuster: „Ich sehe, was Sie meinen". Körpersprache: starker Blickkontakt, lebhafte Gestik. Vertriebsstrategie: Live-Demos, Diagramme und Videos.' },
              { title:'Auditiv (30 % der Menschen)', text:'Verarbeiten Daten über das Gehörte. Sprachmuster: „Das klingt interessant". Körpersprache: gleichmäßiges Sprechtempo, Kopfneigen beim Zuhören. Vertriebsstrategie: persönliche Telefonate, Sprachnachrichten, keine riesigen Textdokumente.' },
              { title:'Kinästhetisch (5 % der Menschen)', text:'Verarbeiten Daten über Gefühl, Bewegung, Berührung und Instinkt. Sprachmuster: „Das fühlt sich richtig an". Körpersprache: langsames Sprechen mit Pausen, entspannte Haltung. Vertriebsstrategie: praktisches Ausprobieren, physisches Erleben.' },
            ] },
            { t:'heading', text:'Kommunikationsfilter im Vertrieb' },
            { t:'lead', text:'Ziel: Analyse, wie Kunden Informationen filtern, und strategische Absicherung gegen Missverständnisse.' },
            { t:'checklist', items:[
              { title:'Löschung', text:'Ausblenden unwichtiger Reize (z. B. Kunde merkt sich nur die Einfachheit der Software, vergisst aber technische Details). Gegenmaßnahme: Kernbotschaften wiederholen, visuelle Hilfsmittel nutzen.' },
              { title:'Generalisierung', text:'Verallgemeinerung basierend auf Einzelerfahrungen (z. B. „Software dieser Art funktioniert bei uns nie"). Gegenmaßnahme: einzigartige Merkmale und Erfolgsberichte differenzierend betonen.' },
              { title:'Verzerrung', text:'Verfälschung oder Fehlinterpretation von Informationen (z. B. eine verspätete Lieferung wird als Unzuverlässigkeit des gesamten Unternehmens gewertet). Gegenmaßnahme: offene, transparente Kommunikation und proaktive Aufklärung.' },
            ] },
            { t:'heading', text:'Praxisbeispiel' },
            { t:'note', text:'Eine Verkäuferin merkt im Gespräch, dass der Kunde unbewusst seine Augen nach oben links bewegt (visuelle Erinnerung) und visuelle Formulierungen nutzt. Sie wechselt sofort ihre Argumentation: Statt ihm die Funktionsweise mündlich zu erklären, öffnet sie eine visuell ansprechende PDF-Präsentation und sagt: „Lassen Sie uns gemeinsam einen Blick darauf werfen, wie übersichtlich Ihr zukünftiges Dashboard strukturiert ist".' },
          ] },
          { eyebrow:'07 · Inbound & Outbound', title:'Inbound- und Outbound-Vertriebsstrategien', pill:'07 · Inbound & Outbound', blocks:[
            { t:'heading', text:'Kernaussagen' },
            { t:'checklist', items:[
              { text:'Inbound Sales ist ein moderner, beratungsorientierter Ansatz, bei dem Kunden durch hochwertigen Content und SEO angezogen werden.' },
              { text:'Outbound Sales ermöglicht die präzise Kontrolle über die Zielgruppenansprache und liefert schnelle Vertriebsergebnisse.' },
              { text:'Erfolgreiche B2B-Unternehmen kombinieren Inbound und Outbound, um Synergieeffekte zu nutzen.' },
              { text:'Der Inbound Sales Prozess richtet den Vertrieb konsequent an den Phasen der Käuferreise (Buyer\'s Journey) aus.' },
            ] },
            { t:'heading', text:'Zentrale Begriffe und Definitionen' },
            { t:'cards', cols:2, mono:true, items:[
              { title:'Inbound Sales', text:'Ein Vertriebsansatz, der darauf basiert, dass potenzielle Kunden durch eigene Web-Recherchen und anziehende Marketing-Materialien (Blogs, SEO, Webinare) aktiv auf ein Unternehmen zukommen.' },
              { title:'Outbound Sales', text:'Ein proaktiver Vertriebsansatz, bei dem das Unternehmen potenzielle Kunden direkt und gezielt über Kaltakquise, E-Mail-Outreach oder Messen kontaktiert.' },
              { title:'Ideal Customer Profile (ICP)', text:'Eine präzise Beschreibung des idealen Unternehmenskunden basierend auf demografischen, geografischen und rechtlichen Standards.' },
              { title:'Buyer Persona', text:'Ein detailliertes, semi-fiktives Profil eines idealen Kundentyps, das dessen Demografie, Aufgaben, Ziele und Herausforderungen abbildet.' },
            ] },
            { t:'heading', text:'Die Phasen der Käuferreise (Buyer\'s Journey)' },
            { t:'lead', text:'Ziel: Richtiges Timing des Vertriebsangebots entsprechend des Informationsbedürfnisses des Käufers.' },
            { t:'checklist', items:[
              { title:'1 · Bewusstsein (Awareness)', text:'Der Käufer erfährt von einem Problem oder einer Herausforderung und sucht nach allgemeinen, informierenden Inhalten.' },
              { title:'2 · Überlegung (Consideration)', text:'Der Käufer definiert sein Problem klar und vergleicht verschiedene Lösungskategorien und Methoden.' },
              { title:'3 · Entscheidung (Decision)', text:'Der Käufer hat sich für eine Lösungskategorie entschieden, vergleicht konkrete Anbieter und bewertet Angebote.' },
            ] },
            { t:'note', text:'Nutzen: Verkäufer agieren als beratende Wegbegleiter (Guides) statt aufdringlich zu pitchen, was die Abschlusswahrscheinlichkeit erhöht.' },
            { t:'heading', text:'Jobs to be Done (JTBD) Framework' },
            { t:'lead', text:'Ziel: Ergründung der tieferen funktionalen, emotionalen und sozialen Aufgaben, für die ein Kunde ein Produkt „anheuert".' },
            { t:'checklist', items:[
              { title:'Kundeninterviews', text:'Durchführung tiefgehender, skriptloser Kundeninterviews zur Rekonstruktion von Kaufentscheidungen.' },
              { title:'Funktionale Anforderungen', text:'Was muss das Produkt mindestens leisten?' },
              { title:'Finanzielle Anforderungen', text:'Welcher Preisrahmen ist akzeptabel?' },
              { title:'Persönliche Identität', text:'Wie repräsentiert das Produkt die inneren Werte des Käufers?' },
              { title:'Soziale Erscheinung', text:'Wie wird der Käufer von anderen wahrgenommen?' },
            ] },
            { t:'note', text:'Job Story: „Als [Zielperson] möchte ich [Handlung], um [Nutzen] zu erreichen". Nutzen: Wettbewerber werden nicht mehr nur in derselben Produktkategorie gesucht, sondern über alle alternativen Lösungen hinweg (z. B. YFood konkurriert nicht nur mit Shakes, sondern mit Fast Food und Snacks).' },
            { t:'heading', text:'Hero Statements' },
            { t:'lead', text:'Ziel: Fokus und messerscharfe Positionierung der Vertriebsansprache.' },
            { t:'note', text:'Formel: „Für [Käufer-Persona], die [Job to be Done] benötigen, bieten wir [Produkt], damit [konkreter Nutzen]". Nutzen: Vermeidung von Verzettelung und Streuverlusten; man positioniert sich als absoluter Experte für eine bestimmte Nische.' },
            { t:'heading', text:'Praxisbeispiel' },
            { t:'note', text:'Das berühmte McDonald\'s-Milchshake-Beispiel: Klassische Befragungen zur Produktverbesserung brachten keinen Erfolg. Die JTBD-Analyse ergab: Die morgendlichen Pendler „heuerten" den Milchshake an, um die langweilige Fahrt zur Arbeit angenehmer zu gestalten und sich bis zum Mittag satt zu fühlen (Konkurrenz: Bananen, Donuts, Bagels). McDonald\'s veränderte daraufhin die Shake-Rezeptur (dickflüssiger für längeres Trinken) und optimierte seine Werbung gezielt auf diese Pendler-Situation.' },
          ] },
          { eyebrow:'08 · Lead-Management', title:'Operatives Lead-Management, Smarketing und CRM', pill:'08 · Lead-Management', blocks:[
            { t:'heading', text:'Kernaussagen' },
            { t:'checklist', items:[
              { text:'Pipeline-Aufbau erfordert klare, vertraglich geregelte Absprachen zwischen Marketing (Generierung) und Sales (Konvertierung).' },
              { text:'Das Lead-Qualifizierungs-System steuert den Fluss der Kontakte von MQLs (Marketing-Interesse) zu SQLs (Vertriebs-Bereitschaft).' },
              { text:'Die „Speed to Lead" ist entscheidend: Schnelle Kontaktaufnahme nach Lead-Eingang sichert die höchste Abschlusswahrscheinlichkeit.' },
              { text:'Ein CRM-System ist die unverzichtbare, zentrale Datenbank zur Vermeidung von Datenchaos und vergessenen Follow-ups.' },
            ] },
            { t:'heading', text:'Zentrale Begriffe und Definitionen' },
            { t:'cards', cols:2, mono:true, items:[
              { title:'Marketing Qualified Lead (MQL)', text:'Ein Kontakt, der dem ICP entspricht, Interaktionen mit Marketing-Inhalten gezeigt hat und als kaufbereit eingestuft wird.' },
              { title:'Sales Qualified Lead (SQL)', text:'Ein MQL, der vom Vertriebsteam aktiv geprüft, als passend bewertet wurde und feste Kriterien (wie BANT) erfüllt, um in den aktiven Sales-Prozess überzugehen.' },
              { title:'Service Level Agreement (SLA)', text:'Eine verbindliche Vereinbarung zwischen Marketing und Sales, die festlegt, wie viele MQLs geliefert werden müssen und wie schnell der Vertrieb diese kontaktieren muss.' },
              { title:'Smarketing', text:'Die strategische Ausrichtung und enge Koordination von Sales und Marketing auf gemeinsame Umsatzziele.' },
            ] },
            { t:'heading', text:'Der SLA-Umsatzberechnungs-Prozess' },
            { t:'lead', text:'Ziel: Mathematische Bestimmung der benötigten Leads zur Erreichung des Umsatzziels (Rückwärtsrechnung am Beispiel CloudHub Solutions).' },
            { t:'checklist', items:[
              { title:'1 · Umsatzziel bestimmen', text:'z. B. 1.000.000 €.' },
              { title:'2 · Abschlüsse berechnen', text:'Umsatzziel ÷ Average Deal Value (z. B. 1.000.000 € ÷ 10.000 € = 100 Abschlüsse).' },
              { title:'3 · SQL-Bedarf berechnen', text:'Abschlüsse ÷ Closing Rate (z. B. 100 ÷ 20 % = 500 SQLs).' },
              { title:'4 · MQL-Bedarf berechnen', text:'SQL-Bedarf ÷ Qualifizierungsrate von MQL zu SQL (z. B. 500 ÷ 25 % = 2.000 MQLs).' },
            ] },
            { t:'note', text:'Nutzen: Teams erhalten präzise Vorgaben für ihre monatlichen Aktivitäten.' },
            { t:'heading', text:'Das POP-Modell für Smarketing-Meetings' },
            { t:'lead', text:'Ziel: Gewährleistung hocheffizienter und ergebnisorientierter Meetings zwischen Marketing und Vertrieb.' },
            { t:'checklist', items:[
              { title:'Purpose (Zweck)', text:'Warum findet das Meeting statt? (z. B. Verbesserung der Lead-Qualität)' },
              { title:'Outcomes (Ergebnisse)', text:'Welche messbaren Resultate sollen am Ende vorliegen? (z. B. Erhöhung der qualifizierten Leads um 20 %; präzise MQL/SQL-Kriterien)' },
              { title:'Process (Prozess)', text:'Strukturierter, zeitlich exakter Ablauf des Meetings (z. B. 5 Min Einleitung, 15 Min Datenanalyse, 20 Min Kriterien-Definition, 10 Min Next Steps).' },
            ] },
            { t:'heading', text:'Praxisbeispiel' },
            { t:'note', text:'Ein B2B-Unternehmen nutzt HubSpot als CRM. Ein Besucher lädt ein E-Book herunter und besucht die Preisseite (MQL-Status). Durch das hinterlegte SLA ist der SDR verpflichtet, diesen MQL innerhalb von 12 Stunden anzurufen (Speed to Lead). Er führt einen kurzen Call, prüft BANT (SQL-Status) und legt direkt im CRM eine neue Opportunity in der Pipeline an.' },
          ] },
          { eyebrow:'09 · Outreach & Social Selling', title:'Erstansprache, Outreach und Social Selling', pill:'09 · Outreach & Social Selling', blocks:[
            { t:'heading', text:'Kernaussagen' },
            { t:'checklist', items:[
              { text:'Kaltakquise verlagert sich zunehmend ins digitale Netz; Social Selling auf LinkedIn baut echte Beziehungen und Vertrauen vor dem ersten Call auf.' },
              { text:'Ein LinkedIn-Profil ist kein statischer Lebenslauf, sondern eine Conversion-Fläche (Landingpage) mit klaren Nutzenversprechen.' },
              { text:'LinkedIn-SEO (Keywords in Headline, About und Skills) sichert die Auffindbarkeit durch Recruiter und Entscheider.' },
              { text:'Das Ziel jeder Kalt-E-Mail und jedes Kalt-Anrufs ist ausschließlich die Vereinbarung eines qualifizierten Termins, niemals der direkte Produktverkauf.' },
              { text:'Erfolgreiche Ansprachen fokussieren den Kundenwunsch; die Wörter „Sie/Ihr" sollten doppelt so oft vorkommen wie „Ich/Wir".' },
            ] },
            { t:'heading', text:'Zentrale Begriffe und Definitionen' },
            { t:'cards', cols:2, mono:true, items:[
              { title:'Social Selling', text:'Strategie zur Nutzung sozialer Medien (wie LinkedIn), um relevante Kontakte zu identifizieren, Vertrauen aufzubauen und Vertriebsbeziehungen zu pflegen.' },
              { title:'Social Proof', text:'Der psychologische Beleg, dass andere Personen oder Unternehmen einem Angebot vertrauen (sichtbar durch Empfehlungen, Referenzen und Zertifikate).' },
              { title:'Elevator Pitch', text:'Eine prägnante, maximal 30-sekündige Zusammenfassung des eigenen Angebots und Nutzens für eine spezifische Zielgruppe.' },
            ] },
            { t:'heading', text:'Der Aufbau einer professionellen LinkedIn-Landingpage' },
            { t:'lead', text:'Ziel: Profilbesucher in echte Kontakte und Leads verwandeln.' },
            { t:'checklist', items:[
              { title:'Headline', text:'Nutzenorientiert statt reiner Jobtitel (z. B. „B2B Streaming Sales | Helping Brands Scale Through Audio & Podcast Advertising" statt „Sales Manager").' },
              { title:'About-Sektion', text:'Formulierung des konkreten Kundennutzens („Ich helfe Unternehmen bei X durch Y") unter Einbindung relevanter Keywords für SEO.' },
              { title:'Erfahrung', text:'Darstellung messbarer Projekterfolge („Umsatz um 45 % gesteigert") statt bloßer Aufgabenauflistungen.' },
              { title:'Featured Section / CTAs', text:'Platzierung klarer Handlungsaufforderungen („Schreib mir eine Nachricht", Terminlink) an aufmerksamkeitsstarken Stellen.' },
            ] },
            { t:'heading', text:'Anatomie der wirksamen Cold E-Mail' },
            { t:'lead', text:'Ziel: Erzielen einer Antwort und Vereinbarung eines 15-Minuten-Gesprächs. Struktur: maximal 120 Wörter.' },
            { t:'checklist', items:[
              { title:'Betreff (3–5 Wörter)', text:'Nutzenorientiert, kein Clickbait (z. B. „Dienstplan: 5 Std./Woche sparen").' },
              { title:'Öffner (Bezugspunkt)', text:'Ein individueller Aufhänger aus der Recherche (z. B. LinkedIn-Beitrag, Event-Teilnahme), der beweist, dass es keine Massenmail ist.' },
              { title:'Mehrwert (Relevanz)', text:'Vorstellung einer nützlichen Idee oder Ressource (Checkliste, Studie) passend zum Problem.' },
              { title:'Call to Action (CTA)', text:'Genau eine konkrete, offene Frage am Ende, die das Gespräch startet.' },
            ] },
            { t:'heading', text:'Der strukturierte Cold Call (Die 5 Phasen)' },
            { t:'lead', text:'Ziel: Souveräne Gesprächsführung am Telefon zur Terminvereinbarung (nach Close.com).' },
            { t:'checklist', items:[
              { title:'1 · Einführung', text:'Identifikation, Erlaubnis für den Call einholen (erstes „Ja" sichern), individuellen Bezugspunkt nennen.' },
              { title:'2 · Bedarfsermittlung', text:'Stellen offener, problemorientierter Fragen zur Identifikation der Challenges.' },
              { title:'3 · Nutzenargumentation', text:'Präsentation der Lösung, präzise zugeschnitten auf den ermittelten Bedarf (Nutzenbrücke).' },
              { title:'4 · Einwandbehandlung', text:'Professionelles Entkräften von Bedenken und Unterscheidung von Vorwänden.' },
              { title:'5 · Abschluss', text:'Vereinbarung des konkreten nächsten Schritts und Absicherung einer verbindlichen Zusage.' },
            ] },
            { t:'heading', text:'Praxisbeispiel' },
            { t:'note', text:'Ein SDR bereitet ein Cold Calling vor. Er legt sich seinen Leitfaden bereit und stellt sich hin (für eine präsente Stimme). Er hebt ab: „Guten Tag Frau Vogel, Jonas Weber von Kravio. Passt es gerade ganz kurz?" (Erlaubnis geholt) „Ich hatte Ihnen gestern eine Checkliste zum Ausfallmanagement geschickt. Wir helfen Pflegediensten, Schichten in Minuten statt Stunden zu tauschen. Wie lösen Sie kurzfristige Ausfälle heute?" (Offene Frage startet den Dialog)' },
          ] },
          { eyebrow:'10 · Bedarfsanalyse & Verhandlung', title:'Das Qualifizierungsgespräch, Bedarfsanalyse und Verhandlung', pill:'10 · Bedarfsanalyse & Verhandlung', blocks:[
            { t:'heading', text:'Kernaussagen' },
            { t:'checklist', items:[
              { text:'Eine unvollständige Bedarfsanalyse ist der Hauptgrund für gescheiterte Verkäufe; der echte Bedarf liegt meist tief unter der Oberfläche.' },
              { text:'Fragen sind das wichtigste Werkzeug des Verkäufers; wer fragt, der führt das Gespräch.' },
              { text:'Einwände sind keine Absagen, sondern Wegweiser und Kaufsignale, die nach Klärung verlangen.' },
              { text:'Rationale Argumente informieren, aber nur der emotionale Nutzen löst die eigentliche Kaufentscheidung aus.' },
              { text:'Stille ist nach der Abschlussfrage ein mächtiges psychologisches Werkzeug, das man zwingend aushalten muss.' },
            ] },
            { t:'heading', text:'Zentrale Begriffe und Definitionen' },
            { t:'cards', cols:2, mono:true, items:[
              { title:'Eisbergprinzip im Sales', text:'Didaktisches Modell, wonach nur 1/8 der Kundenbedürfnisse (sachliche Einwände) offen ausgesprochen werden, während die echten Treiber (Ängste, persönliche Ziele, Sicherheitsbedürfnisse) verborgen unter Wasser liegen.' },
              { title:'Nutzenbrücke', text:'Formulierungstechnik, die eine Produkteigenschaft (Merkmal) über die technische Auswirkung (Vorteil) mit dem individuellen Wert für den Kunden (Nutzen) verbindet.' },
              { title:'Vorwand', text:'Ein vorgeschobenes Argument des Kunden, um der echten Kaufentscheidung oder dem Gespräch auszuweichen (z. B. „Ich muss erst meinen Chef fragen").' },
              { title:'Einwand', text:'Ein echtes, sachliches Bedenken oder eine ehrliche Sorge des Kunden, die ausgeräumt werden muss.' },
            ] },
            { t:'heading', text:'Das GCP-TCI-BA Qualifizierungs-Framework' },
            { t:'lead', text:'Ziel: Ganzheitliche und strukturierte Qualifizierung komplexer B2B-Deals.' },
            { t:'checklist', items:[
              { title:'Challenge', text:'Welches konkrete operative Problem versucht der Kunde zu lösen?' },
              { title:'Goal', text:'Welches messbare Ergebnis soll nach der Problemlösung erreicht werden?' },
              { title:'Plan', text:'Welche eigenen Maßnahmen zieht der Kunde aktuell in Betracht?' },
              { title:'Timeline', text:'Bis wann muss das Ziel zwingend erreicht sein?' },
              { title:'Consequences', text:'Welche negativen Folgen drohen bei Untätigkeit oder Aufschub?' },
              { title:'Implications', text:'Welche positiven Effekte entstehen bei schnellem Erfolg?' },
              { title:'Budget', text:'Welche finanziellen Ressourcen sind für die Umsetzung vorhanden?' },
              { title:'Authority', text:'Wer sind die Beteiligten im Buying Center und wer entscheidet final?' },
            ] },
            { t:'note', text:'Nutzen: Verhindert das Verhandeln von Deals, die mangels Budget, Dringlichkeit oder Entscheidungsbefugnis niemals abgeschlossen werden.' },
            { t:'heading', text:'Die Nutzenbrücke in der Praxis' },
            { t:'lead', text:'Ziel: Kundenorientierte Argumentation statt reiner Feature-Fluten.' },
            { t:'checklist', items:[
              { title:'1 · Merkmal nennen', text:'Technische Eigenschaft des Produkts (z. B. „Unser Fahrrad hat eine starre Gabel...").' },
              { title:'2 · Vorteil aufzeigen', text:'Funktionale Auswirkung (z. B. „...dadurch fahren Sie wartungsarm...").' },
              { title:'3 · Nutzen formulieren', text:'Konkreter Wert gekoppelt an den Kundenwunsch (z. B. „...das bedeutet für Sie weniger Aufwand und mehr Zeit für Ihre Abenteuer").' },
            ] },
            { t:'heading', text:'Die 5 Phasen der Einwandbehandlung' },
            { t:'lead', text:'Ziel: Systematischer und wertschätzender Umgang mit Kundenbedenken zur Absicherung des Abschlusses.' },
            { t:'checklist', items:[
              { title:'1 · Einwand anerkennen', text:'Verständnis und Wertschätzung signalisieren.' },
              { title:'2 · Aktiv zuhören', text:'Den Kunden vollständig ausreden lassen, Tonalität und Emotionen erfassen.' },
              { title:'3 · Nachfragen', text:'Die wahre Ursache des Einwands durch offene Fragen ergründen.' },
              { title:'4 · Argumentieren', text:'Den Einwand mit passgenauen Argumenten entkräften (z. B. Bumerang-Methode, FFF).' },
              { title:'5 · Zum Abschluss führen', text:'Das Gespräch souverän zurück auf die Kaufentscheidung lenken.' },
            ] },
            { t:'heading', text:'Die wichtigsten Einwandbehandlungs-Techniken' },
            { t:'checklist', items:[
              { title:'Die Offene Gegenfrage', text:'Den Kunden zur Präzisierung bringen (z. B. „Das ist zu teuer." → „Was genau meinen Sie mit \'zu teuer\'? Geht es um die Anschaffung oder die laufenden Kosten?").' },
              { title:'Die Bumerang-Methode', text:'Den Einwand direkt in ein positives Argument umwandeln (z. B. „Ich habe keine Zeit." → „Gerade weil Sie keine Zeit haben, ist unsere Automatisierungs-Software ideal für Sie...").' },
              { title:'Feel-Felt-Found (FFF)', text:'Empathischer Dreischritt: „Ich verstehe, wie Sie sich fühlen. Anderen Kunden ging es genauso. Sie stellten jedoch fest, dass..."' },
            ] },
            { t:'heading', text:'Praxisbeispiel' },
            { t:'note', text:'Ein Kunde äußert den Einwand: „Wir haben bereits ein System im Haus und sehen keinen Bedarf". Der Verkäufer reagiert nach der Bumerang-Methode: „Ich verstehe, das ging vielen unserer heutigen Kunden anfangs genauso. Gerade weil Sie schon ein System nutzen, wissen Sie, wie wichtig eine intuitive Oberfläche ist. Unsere Kunden konnten durch die einfachere Bedienung 50 % der wöchentlichen Arbeitszeit einsparen. Wäre es für Sie wertvoll, diese Zeiteinsparung einmal live zu sehen?"' },
          ] },
          { eyebrow:'11 · Digitale Tools & IT', title:'Digitale Tools und IT-Grundlagen im Vertrieb', pill:'11 · Digitale Tools & IT', blocks:[
            { t:'heading', text:'Kernaussagen' },
            { t:'checklist', items:[
              { text:'Digitale Tools optimieren jeden Einzelschritt des Verkaufszyklus und steigern die Sales-Produktivität um 20 %.' },
              { text:'Microsoft 365 ist der unumstrittene Standard in etablierten Großkonzernen, während Google Workspace wegen seiner einfachen Handhabung in Startups dominiert.' },
              { text:'Workflow-Automatisierungen (Zapier, Make) verknüpfen verschiedene Vertriebs-Apps völlig ohne Programmierkenntnisse.' },
              { text:'Die Integration künstlicher Intelligenz (Copilot) revolutioniert den Vertriebsalltag durch automatisierte Datenanalysen und personalisierte Textentwürfe.' },
            ] },
            { t:'heading', text:'Zentrale Begriffe und Definitionen' },
            { t:'cards', cols:2, mono:true, items:[
              { title:'Workflow-Automatisierungstools', text:'No-Code-Softwarelösungen, die Anwendungen über Auslöser (Trigger) und Aktionen (Actions) verbinden, um manuelle Datenübertragungen zu eliminieren.' },
              { title:'Sales Intelligence', text:'Technologien, die Daten über potenzielle Kunden sammeln und mittels KI auswerten, um Kaufwahrscheinlichkeiten (Lead Scoring) vorherzusagen.' },
              { title:'Conversation Intelligence', text:'Software, die Verkaufsgespräche aufzeichnet, transkribiert, Stimmungen analysiert und dem Vertriebler direktes Feedback zur Verbesserung liefert.' },
            ] },
            { t:'heading', text:'Aufbau eines automatisierten Workflow-Prozesses' },
            { t:'lead', text:'Ziel: Einsparung von 8–12 Arbeitsstunden pro Woche durch die Automatisierung von Routineaufgaben.' },
            { t:'checklist', items:[
              { title:'Auslöser (Trigger)', text:'Ein definiertes Ereignis startet den Ablauf (z. B. ein Interessent füllt das Kontaktformular auf der Website aus).' },
              { title:'Verkettung (Actions)', text:'Mehrere automatische Folgeschritte laufen im Hintergrund ab (z. B. Daten ins CRM eintragen → Aufgabe für den SDR erstellen → Benachrichtigung in Slack senden → personalisierte Willkommens-Mail mit Terminlink verschicken).' },
            ] },
            { t:'note', text:'Nutzen: Keine Leads gehen verloren; fehlerfreie und blitzschnelle Datenverarbeitung rund um die Uhr.' },
            { t:'heading', text:'Praxisbeispiel' },
            { t:'note', text:'Ein SaaS-Unternehmen nutzt Zapier, um sein CRM mit anderen Kanälen zu verbinden. Sobald ein Lead eine Testversion anfordert (Trigger), legt Zapier vollautomatisch den Kontakt in HubSpot an, weist ihn dem regional zuständigen Vertriebler zu, postet eine Erfolgsmeldung im Slack-Channel des Sales-Teams und sendet dem Kunden eine E-Mail mit einem personalisierten Onboarding-Video.' },
          ] },
          { eyebrow:'12 · Content & Kundenbetreuung', title:'Content-Erstellung und Kundenbetreuung nach Verkaufsabschluss', pill:'12 · Content & Kundenbetreuung', blocks:[
            { t:'heading', text:'Kernaussagen' },
            { t:'checklist', items:[
              { text:'Marketing und Vertrieb dürfen niemals getrennt agieren; der Vertrieb liefert die wertvollsten Praxis-Insights für den Content.' },
              { text:'Über 80 % des Internet-Traffics entfallen heute auf Video-Content, weshalb Videos im Vertriebsprozess dominieren.' },
              { text:'Customer Enablement ist nach dem Kauf essenziell, da im SaaS-Bereich der größte Umsatz über wiederkehrende Abonnements generiert wird.' },
              { text:'Es ist 5-mal teurer, einen Neukunden zu gewinnen, als einen Bestandskunden zu halten.' },
              { text:'Eine Steigerung der Kundenbindung um nur 5 % kann die Gewinne eines Unternehmens um 25 % bis 95 % erhöhen.' },
            ] },
            { t:'heading', text:'Zentrale Begriffe und Definitionen' },
            { t:'cards', cols:2, mono:true, items:[
              { title:'Customer Enablement', text:'Die kontinuierliche Bereitstellung von Anleitungen, Ressourcen, Trainings und Support, damit Kunden den maximalen Nutzen aus einem Produkt ziehen.' },
              { title:'Customer Lifetime Value (CLV)', text:'Der gesamte finanzielle Wert, den ein Kunde über die gesamte Dauer der Geschäftsbeziehung hinweg für das Unternehmen generiert.' },
              { title:'Deal Value (DV)', text:'Der einmalige Vertragswert einer abgeschlossenen Verkaufschance über eine feste Laufzeit.' },
            ] },
            { t:'heading', text:'Die 5 Phasen des Customer Lifecycles' },
            { t:'lead', text:'Ziel: Ganzheitliche Begleitung des Kunden vom Erstkontakt bis zur aktiven Weiterempfehlung.' },
            { t:'checklist', items:[
              { title:'1 · Bewusstsein (Awareness)', text:'Erstes Kennenlernen der Marke und des Angebots.' },
              { title:'2 · Erwägung (Consideration)', text:'Aktive Informationssuche und Vergleich.' },
              { title:'3 · Kauf (Purchase)', text:'Der formelle Abschluss und die Konvertierung zum zahlenden Kunden.' },
              { title:'4 · Bindung (Retention)', text:'Intensive Betreuung, Support und Customer Enablement zur Absicherung der Kundentreue.' },
              { title:'5 · Fürsprache (Advocacy)', text:'Begeisterte Kunden empfehlen die Marke aktiv weiter (Mundpropaganda).' },
            ] },
            { t:'heading', text:'Kunden beim Systemwechsel unterstützen' },
            { t:'lead', text:'Ziel: Abbau von Wechselbarrieren, Gewohnheiten und der Angst vor Komplexität beim Kunden.' },
            { t:'checklist', items:[
              { text:'Bereitstellung klarer, schrittweiser Anleitungen für den Wechsel.' },
              { text:'Proaktives Angebot von kostenlosen Datenmigrations-Services und Onboarding-Support zur Risikominimierung.' },
              { text:'Kontinuierliche Bereitstellung von Content zur schrittweisen Gewohnheitsänderung.' },
            ] },
            { t:'heading', text:'Praxisbeispiel' },
            { t:'note', text:'Ein SaaS-Anbieter für Projektmanagement-Software schließt einen Jahresvertrag im Wert von 1.200 € ab (Deal Value). Statt den Kunden nach der Unterschrift allein zu lassen, startet das Customer Success Team ein Onboarding-Programm. Sie migrieren alle Altdaten kostenlos in das neue System und schulen die Mitarbeiter. Der Kunde nutzt die Software begeistert über 24 Monate und kauft Zusatzlizenzen für 600 €. Der Customer Lifetime Value steigt dadurch von 1.200 € auf 3.000 €.' },
          ] },
          { eyebrow:'13 · Frameworks im Überblick', title:'Modelle und Frameworks auf einen Blick', pill:'13 · Frameworks im Überblick', blocks:[
            { t:'heading', text:'Vergleichstabelle' },
            { t:'table', head:['Modell / Framework','Zweck','Zentrale Elemente','Typischer Einsatz im Digital Sales'], rows:[
              ['BANT','Schnelle Vor-Qualifizierung von Leads','Budget, Authority, Need, Timeline','Ersttelefonate und Standard-Vertriebssituationen'],
              ['GCP-TCI-BA','Umfassende Qualifizierung in komplexen B2B-Deals','Challenges, Goals, Plans, Timeline, Consequences, Implications, Budget, Authority','Strukturierung von ausführlichen Discovery- und Qualifizierungsgesprächen'],
              ['VAK-Modell','Abstimmung der Kommunikation auf Sinneskanäle','Visuell, Auditiv, Kinästhetisch','Anpassung von Verkaufspräsentationen und Gesprächsführung'],
              ['AIDA','Strukturierung des klassischen Werbe- und Kauf-Funnels','Attention, Interest, Desire, Action','Konzeption von Marketing-Kampagnen und Aufbau von Sales-Funneln'],
              ['POP-Modell','Hocheffiziente Meeting- und Smarketing-Planung','Purpose, Outcomes, Process','Strukturierung von Meetings zwischen Marketing und Sales'],
              ['Eisbergprinzip','Erkennen tieferer, unausgesprochener Kundenbedürfnisse','Sichtbare Sachebene (1/8) vs. verborgene Emotionalebene (7/8)','Leitfaden für die Bedarfsanalyse und das vertiefte Nachfragen'],
              ['Golden Circle','Wertebasierte Markenpositionierung','Why, How, What','Erstellung von Marketing-Content und Unternehmenspräsentationen'],
              ['FORD-Methode','Schneller Aufbau von Rapport und persönlicher Beziehung','Family, Occupation, Recreation, Dreams','Small Talk im Erstkontakt und auf Networking-Events'],
              ['SARA-Modell','Verständnis emotionaler Reaktionen auf Feedback','Shock, Anger, Resistance, Acceptance','Mitarbeiterführung und konstruktive Feedback-Verarbeitung'],
            ] },
          ] },
          { eyebrow:'14 · Prüfungswissen', title:'Prüfungswissen kompakt', pill:'14 · Prüfungswissen', blocks:[
            { t:'heading', text:'Die wichtigsten Definitionen' },
            { t:'cards', cols:2, mono:true, items:[
              { title:'SaaS', text:'Software, die über das Internet als Dienstleistung bereitgestellt, zentral gewartet und im Abonnement abgerechnet wird.' },
              { title:'Cloud Computing', text:'Die bedarfsgerechte Miete von IT-Infrastruktur und Programmen über das Internet statt lokaler physischer Haltung.' },
              { title:'Buying Center', text:'Ein rollenbasiertes Gremium in Unternehmen, das gemeinschaftlich komplexe Kaufentscheidungen trifft.' },
              { title:'Involvement', text:'Der Grad des Engagements und der Bedenkzeit, den ein Käufer je nach Preis und Marke in eine Kaufentscheidung investiert.' },
              { title:'SDR', text:'Vertriebler mit Fokus auf die Erstansprache und Qualifizierung eingehender Inbound-Leads.' },
              { title:'BDR', text:'Vertriebler mit Fokus auf proaktive Outbound-Leadrecherche und Kaltakquise.' },
              { title:'Account Executive', text:'Vertriebsexperte, der qualifizierte Verkaufschancen übernimmt, Verhandlungen führt und Abschlüsse erzielt.' },
              { title:'CSM', text:'Zuständiger für Kundenzufriedenheit, Retention sowie Up- und Cross-Selling nach Vertragsabschluss.' },
              { title:'Growth Mindset', text:'Der Glaube daran, dass eigene Fähigkeiten und Intelligenz durch Anstrengung und Lernen stetig ausbaubar sind.' },
              { title:'Selbstwirksamkeit', text:'Das psychologische Vertrauen in die eigenen Fähigkeiten, Herausforderungen erfolgreich zu meistern.' },
              { title:'Rapport', text:'Eine tiefe, von Sympathie und gegenseitigem Vertrauen geprägte Beziehungsbasis.' },
              { title:'Pacing', text:'Die unbewusste Spiegelung der Körpersprache und Tonalität des Kunden zur Vertrauensbildung.' },
              { title:'Leading', text:'Das zielgerichtete Führen des Kunden hin zu einer Entscheidung, nachdem Rapport aufgebaut wurde.' },
              { title:'Ideal Customer Profile', text:'Kriterien zur Definition des idealen Firmenkunden, der am besten zum eigenen Angebot passt.' },
              { title:'Buyer Persona', text:'Die detaillierte, semi-fiktive Darstellung des idealen Zielkunden-Typs im Markt.' },
              { title:'Smarketing', text:'Die vollständige, partnerschaftliche Synchronisierung von Marketing- und Sales-Aktivitäten.' },
              { title:'SLA', text:'Eine verbindliche Vereinbarung über die Lead-Menge des Marketings und die Nachfass-Geschwindigkeit des Vertriebs.' },
              { title:'MQL', text:'Ein Lead, der durch Marketing-Interaktionen ein klares Kaufinteresse signalisiert hat.' },
              { title:'SQL', text:'Ein MQL, der vom Vertrieb geprüft wurde und die harten BANT-Kriterien für den Verkaufsstart erfüllt.' },
              { title:'Social Selling', text:'Aufbau digitaler Beziehungen in sozialen Netzwerken wie LinkedIn zur Anbahnung von Verkäufen.' },
              { title:'Token', text:'Platzhalter in automatisierten E-Mails, die kundenbezogene Datenfelder dynamisch ausfüllen.' },
              { title:'Snippets', text:'Vordefinierte Textbausteine zur schnellen, fehlerfreien Beantwortung wiederkehrender Kundenanfragen.' },
              { title:'Einwand', text:'Ein echtes, sachliches Bedenken des Kunden, das sachlich und wertschätzend ausgeräumt werden muss.' },
              { title:'Vorwand', text:'Eine vorgeschobene Ausrede, um einer direkten Kaufentscheidung oder dem Gespräch auszuweichen.' },
              { title:'Nutzenbrücke', text:'Logisches Bindeglied, das Produkteigenschaften in echten, persönlichen Kundennutzen übersetzt.' },
              { title:'Customer Enablement', text:'Systematische Unterstützung des Kunden nach dem Kauf zur optimalen Produktnutzung.' },
              { title:'Workflow-Automatisierung', text:'Programmfreie Verkettung von Anwendungen über vordefinierte Auslöser und Aktionen.' },
            ] },
            { t:'heading', text:'Die wichtigsten Modelle' },
            { t:'checklist', items:[
              { title:'Gartner-Kaufprozess', text:'Modell zur Darstellung der sechs nicht-linearen Phasen, die ein B2B-Kunde vor dem Kauf durchläuft. Merksatz: Verstehe die Reise des Käufers, bevor du mit dem Verkaufen beginnst.' },
              { title:'BANT-Modell', text:'Klassisches Framework zur schnellen Lead-Qualifizierung nach Budget, Authority, Need und Timeline. Merksatz: Ohne Budget und den echten Entscheider verpufft jede Verkaufsaktivität.' },
              { title:'GCP-TCI-BA', text:'Detailliertes Qualifizierungs-Framework für komplexe B2B-Sales-Szenarien. Merksatz: Analysiere erst das Problem, die Ziele und den Plan, bevor du über das Budget sprichst.' },
              { title:'VAK-Präferenz', text:'Modell zur Klassifizierung von Kunden nach ihrer primären visuellen, auditiven oder kinästhetischen Wahrnehmung. Merksatz: Sprich die Sinnessprache deines Kunden, um sofortige Sympathie aufzubauen.' },
              { title:'Eisberg-Modell', text:'Modell zur Bedarfsanalyse, das besagt, dass die wichtigsten emotionalen Kaufmotive unter der Oberfläche liegen. Merksatz: Grabe durch tiefe Fragen unter das Wasser, um den wahren Schmerz zu finden.' },
              { title:'Golden Circle', text:'Wertebasiertes Kommunikationsmodell von Simon Sinek (Why, How, What). Merksatz: People don\'t buy what you do; they buy why you do it.' },
              { title:'POP-Modell', text:'Besprechungs-Framework zur Festlegung von Purpose, Outcomes und Process. Merksatz: Strukturierte Vorbereitung macht Smarketing-Meetings produktiv und kurz.' },
            ] },
            { t:'heading', text:'Die wichtigsten Kennzahlen' },
            { t:'cards', cols:2, mono:true, items:[
              { title:'Customer Lifetime Value (CLV)', text:'Formel: (Monatliche Abogebühr × Kundendauer in Monaten) + zusätzliche Käufe/Cross-Sells. Ein hoher CLV im Vergleich zu den Akquisekosten zeigt ein gesundes, profitables SaaS-Wachstum.' },
              { title:'Deal Value (DV)', text:'Formel: Monatliche Abogebühr × Vertragslaufzeit in Monaten. Dient zur kurzfristigen Umsatzprognose und Pipeline-Bewertung im CRM.' },
              { title:'Closing Rate (Abschlussquote)', text:'Formel: (Anzahl erfolgreicher Abschlüsse ÷ Anzahl qualifizierter SQLs) × 100. Misst die Effektivität des Vertriebs und der Einwandbehandlung.' },
              { title:'MQL-zu-SQL-Qualifizierungsrate', text:'Formel: (Anzahl SQLs ÷ Anzahl MQLs) × 100. Ein niedriger Wert signalisiert unzureichende Lead-Qualität des Marketings oder eine fehlerhafte Zielgruppendefinition.' },
            ] },
          ] },
        ],
      },
    };
    // BEGIN KURS-FORTSETZUNG
    const continuation = {"lessons":{"2.5.1":{"hero":{"eyebrow":"Kapitel 2.5.1 · Lektion 1","title":"Fundament: Bedürfnis, Rapport & Opening","desc":"Tag 1 des Deep-Dive-Workshops: Du lernst, was exzellente Seller anders machen, wie du das Bedürfnis hinter dem Bedürfnis aufdeckst und wie ein Gespräch in den ersten Minuten Vertrauen und Struktur bekommt.","chips":["Modul 2 · Bedarfsanalyse Deep Dive","Lektion + Wissenscheck"]},"sections":[{"eyebrow":"Abschnitt 01","title":"Was Top-Seller anders machen","pill":"01 · Was Top-Seller anders machen","blocks":[{"t":"lead","text":"Durchschnittliche Seller pitchen viel, reden mehr als sie zuhören und drängen auf den schnellen Abschluss. Top-Seller hören aktiv zu, stellen durchdachte Fragen und werden als Partner wahrgenommen, der Lösungen statt Produkte verkauft."},{"t":"table","head":["Durchschnittliche Seller","Top-Seller"],"rows":[["Pitchen produktfokussiert","Hören aktiv zu und stellen durchdachte Fragen"],["Werden als Verkäufer wahrgenommen","Werden als Partner wahrgenommen"],["Präsentieren Features","Verkaufen Lösungen"],["Emotional abhängig vom Ergebnis","Emotional unabhängig und professionell"],["Drängen auf schnelle Abschlüsse","Denken in langfristigen Beziehungen"]]}]},{"eyebrow":"Abschnitt 02","title":"Das Bedürfnis hinter dem Bedürfnis","pill":"02 · Das Bedürfnis hinter dem Bedürfnis","blocks":[{"t":"lead","text":"Oberflächliche Anforderungen führen selten zu Kaufentscheidungen. Erst wenn du von der genannten Anforderung über Funktion und Ergebnis bis zum eigentlichen Nutzen fragst, verstehst du, was der Kunde wirklich kauft."},{"t":"flow","cols":2,"steps":[{"num":"01","title":"Hammer","text":"Das Werkzeug, das der Kunde nennt."},{"num":"02","title":"Nagel in der Wand","text":"Die Funktion, die er braucht."},{"num":"03","title":"Bild an der Wand","text":"Das Ergebnis, das er sehen will."},{"num":"04","title":"Schönere Wohnung","text":"Der Nutzen dahinter."},{"num":"05","title":"Mehr Freunde zu Besuch","text":"Das wahre Bedürfnis."}]},{"t":"note","text":"Leitfragen für jede Ebene: Warum ist das ein Problem? Für wen? Was passiert, wenn es ungelöst bleibt? Was kostet das an Zeit, Geld oder Risiko, und wie viel davon?"}]},{"eyebrow":"Abschnitt 03","title":"Charisma & Rapport","pill":"03 · Charisma & Rapport","blocks":[{"t":"lead","text":"Rapport ist die unsichtbare Verbindung aus Gemeinsamkeiten, Vertrauen, Wohlfühlen und Verstandenwerden. Du baust sie mit echtem Lächeln, modulierter Stimme, offener Körpersprache und aktivem Zuhören auf."},{"t":"cards","cols":2,"items":[{"title":"Lächeln","text":"Authentisch und einladend. Ein echtes Lächeln hört man auch am Telefon."},{"title":"Stimme","text":"Tempo, Tonhöhe und Lautstärke variieren, um Interesse zu halten."},{"title":"Körpersprache","text":"Eine aufrechte Haltung macht die Stimme selbstbewusster, Gestik unterstützt den Ausdruck – auch am Telefon."},{"title":"Aktives Zuhören","text":"Nicken, Paraphrasieren und gezielte Rückfragen zeigen echtes Interesse."}]}]},{"eyebrow":"Abschnitt 04","title":"Vier Gesprächsphasen und das Opening","pill":"04 · Vier Gesprächsphasen und das Opening","blocks":[{"t":"lead","text":"Ein Verkaufsgespräch folgt vier Phasen: Opening, Bedarfsanalyse, Präsentation und Next Steps. Das Herzstück ist die Bedarfsanalyse; das Opening schafft Rapport, nennt die Agenda und macht den Wert des Gesprächs klar."},{"t":"flow","cols":4,"steps":[{"num":"01","title":"Opening","text":"Erster Eindruck, Agenda und Wert des Gesprächs."},{"num":"02","title":"Bedarfsanalyse","text":"Probleme und Herausforderungen identifizieren – die wichtigste Phase."},{"num":"03","title":"Präsentation","text":"Die maßgeschneiderte Lösung zeigen."},{"num":"04","title":"Next Steps","text":"Verbindlichkeit schaffen."}]},{"t":"note","text":"Das Opening sollte nur ein bis drei Minuten dauern. Komm schnell zur Bedarfsanalyse. Fallbeispiel im Workshop ist die Top Recruiting GmbH, ein Anbieter cloudbasierter Bewerbermanagement-Software (ATS)."}]},{"eyebrow":"Zusammenfassung","title":"Recap & Aufgabe","pill":"Recap & Aufgabe","blocks":[{"t":"cards","cols":2,"items":[{"title":"Was Top-Seller anders machen","text":"Durchschnittliche Seller pitchen viel, reden mehr als sie zuhören und drängen auf den schnellen Abschluss. Top-Seller hören aktiv zu, stellen durchdachte Fragen und werden als Partner wahrgenommen, der Lösungen statt Produkte verkauft."},{"title":"Das Bedürfnis hinter dem Bedürfnis","text":"Oberflächliche Anforderungen führen selten zu Kaufentscheidungen. Erst wenn du von der genannten Anforderung über Funktion und Ergebnis bis zum eigentlichen Nutzen fragst, verstehst du, was der Kunde wirklich kauft."},{"title":"Charisma & Rapport","text":"Rapport ist die unsichtbare Verbindung aus Gemeinsamkeiten, Vertrauen, Wohlfühlen und Verstandenwerden. Du baust sie mit echtem Lächeln, modulierter Stimme, offener Körpersprache und aktivem Zuhören auf."},{"title":"Vier Gesprächsphasen und das Opening","text":"Ein Verkaufsgespräch folgt vier Phasen: Opening, Bedarfsanalyse, Präsentation und Next Steps. Das Herzstück ist die Bedarfsanalyse; das Opening schafft Rapport, nennt die Agenda und macht den Wert des Gesprächs klar."}]},{"t":"task","label":"Deine Lernübung","title":"Need behind the need für ein ATS","goals":["Formuliere zu „Unsere Time-to-Hire ist zu hoch“ eine Kette aus drei bis fünf Folgefragen bis zum echten Bedürfnis.","Schreibe ein Opening in drei bis fünf Sätzen mit Rapport, Agenda und Mehrwert.","Teste es im Rollenspiel und prüfe: Klingt es nach Gespräch oder nach Pitch?"]}]}]},"2.5.2":{"hero":{"eyebrow":"Kapitel 2.5.2 · Lektion 2","title":"Gesprächsphasen: Zuhören, Fragen & Give and Get","desc":"Tag 2 vertieft die vier Gesprächsphasen: aktives Zuhören auf drei Ebenen, offene und geschlossene Fragen, BANT in der Bedarfsanalyse, eine passgenaue Präsentation und verbindliche nächste Schritte.","chips":["Modul 2 · Bedarfsanalyse Deep Dive","Lektion + Wissenscheck"]},"sections":[{"eyebrow":"Abschnitt 01","title":"Drei Ebenen des Zuhörens","pill":"01 · Drei Ebenen des Zuhörens","blocks":[{"t":"lead","text":"Beim internen Zuhören bist du bei deinen eigenen Gedanken. Fokussiertes Zuhören richtet die volle Aufmerksamkeit auf Worte und Emotionen des Gegenübers, globales Zuhören nimmt zusätzlich Kontext und nonverbale Signale wahr. Ziel ist Ebene 2 oder 3."},{"t":"cards","cols":3,"items":[{"title":"Level 1 · Intern","text":"Fokus auf eigene Gedanken, Gefühle und Reaktionen."},{"title":"Level 2 · Fokussiert","text":"Volle Aufmerksamkeit auf die Botschaft des Gegenübers."},{"title":"Level 3 · Global","text":"Bewusstsein für Sprecher, Kontext und nonverbale Signale."}]}]},{"eyebrow":"Abschnitt 02","title":"Offen fragen, überleiten, verifizieren","pill":"02 · Offen fragen, überleiten, verifizieren","blocks":[{"t":"lead","text":"Offene W-Fragen geben Raum zum Nachdenken und decken tiefere Einblicke auf; geschlossene Fragen verifizieren Fakten. Überleitungen halten den Gesprächsfluss, Verifizieren sichert ein gemeinsames Verständnis."},{"t":"table","head":["Technik","Beispiel","Wirkung"],"rows":[["Offene Frage","„Wie läuft euer aktueller Prozess ab?“","Ausführliche Antworten, tiefere Einblicke"],["Geschlossene Frage","„Nutzt ihr ein ATS?“","Schnelle Fakten, begrenzt den Dialog"],["Überleiten","„Damit ich besser verstehe …“","Natürlicher Fluss statt Verhör"],["Verifizieren","„Wenn ich das richtig verstehe, dann …“","Zeigt Zuhören, vermeidet Missverständnisse"]]}]},{"eyebrow":"Abschnitt 03","title":"Bedarfsanalyse mit BANT","pill":"03 · Bedarfsanalyse mit BANT","blocks":[{"t":"lead","text":"BANT liefert die Fakten der Bedarfsanalyse: Budget, Authority, Need und Timeline. Offene Fragen decken Pain Points auf, geschlossene Fragen prüfen die BANT-Kriterien."},{"t":"cards","cols":2,"items":[{"title":"Budget","text":"Wie hoch ist das verfügbare Budget, gibt es Engpässe?"},{"title":"Authority","text":"Wer entscheidet und wer muss zustimmen?"},{"title":"Need","text":"Welches Problem soll gelöst werden, was passiert, wenn nicht?"},{"title":"Timeline","text":"Bis wann muss die Lösung stehen, gibt es Fristen?"}]}]},{"eyebrow":"Abschnitt 04","title":"Präsentation und Next Steps","pill":"04 · Präsentation und Next Steps","blocks":[{"t":"lead","text":"Eine gute Präsentation ist keine Standard-Demo: Sie zeigt nur, was in der Bedarfsanalyse relevant wurde, und fragt regelmäßig nach. Am Ende schafft das Give-and-Get-Prinzip Verbindlichkeit – du gibst etwas, der Kunde investiert ebenfalls."},{"t":"cards","cols":2,"items":[{"title":"Custom Demo","text":"Du erstellst sie, der Kunde bringt den CFO zum nächsten Termin."},{"title":"ROI-Analyse","text":"Du rechnest, der Kunde teilt interne Zahlen."},{"title":"Testlauf","text":"Du bietest ihn an, der Kunde sagt den Abschluss bei Erfolg zu."}]},{"t":"note","text":"Ein guter Next Step beantwortet: Was passiert, wer ist verantwortlich, bis wann und welches Ergebnis hat der Kunde davon? Im SDR-Szenario ist das meist ein Termin mit dem Account Executive, kein Abschluss."}]},{"eyebrow":"Zusammenfassung","title":"Recap & Aufgabe","pill":"Recap & Aufgabe","blocks":[{"t":"cards","cols":2,"items":[{"title":"Drei Ebenen des Zuhörens","text":"Beim internen Zuhören bist du bei deinen eigenen Gedanken. Fokussiertes Zuhören richtet die volle Aufmerksamkeit auf Worte und Emotionen des Gegenübers, globales Zuhören nimmt zusätzlich Kontext und nonverbale Signale wahr. Ziel ist Ebene 2 oder 3."},{"title":"Offen fragen, überleiten, verifizieren","text":"Offene W-Fragen geben Raum zum Nachdenken und decken tiefere Einblicke auf; geschlossene Fragen verifizieren Fakten. Überleitungen halten den Gesprächsfluss, Verifizieren sichert ein gemeinsames Verständnis."},{"title":"Bedarfsanalyse mit BANT","text":"BANT liefert die Fakten der Bedarfsanalyse: Budget, Authority, Need und Timeline. Offene Fragen decken Pain Points auf, geschlossene Fragen prüfen die BANT-Kriterien."},{"title":"Präsentation und Next Steps","text":"Eine gute Präsentation ist keine Standard-Demo: Sie zeigt nur, was in der Bedarfsanalyse relevant wurde, und fragt regelmäßig nach. Am Ende schafft das Give-and-Get-Prinzip Verbindlichkeit – du gibst etwas, der Kunde investiert ebenfalls."}]},{"t":"task","label":"Deine Lernübung","title":"Einen Gesprächsleitfaden bauen","goals":["Beschreibe Ziel und typische Fehler jeder der vier Phasen in zwei bis drei Stichpunkten.","Entwickle acht bis zwölf Fragen für die Bedarfsanalyse mit Kontext-, Problem- und Vertiefungsfragen.","Lege einen Next Step fest, bei dem der Kunde selbst eine Aufgabe übernimmt."]}]}]},"2.5.3":{"hero":{"eyebrow":"Kapitel 2.5.3 · Lektion 3","title":"SPIN Selling: Situation & Problem","desc":"Tag 3 führt in SPIN Selling ein: woher die Methode stammt, wofür die vier Buchstaben stehen, wie sie sich von Qualifizierungsframeworks unterscheidet und wie du implizite von expliziten Schmerzaussagen trennst.","chips":["Modul 2 · Bedarfsanalyse Deep Dive","Lektion + Wissenscheck"]},"sections":[{"eyebrow":"Abschnitt 01","title":"Was ist SPIN Selling?","pill":"01 · Was ist SPIN Selling?","blocks":[{"t":"lead","text":"SPIN ist eine Fragetechnik von Neil Rackham, entwickelt aus zwölf Jahren Forschung und über 35.000 analysierten Verkaufsgesprächen. Statt Kriterien abzuhaken, führst du den Kunden durch Fragen selbst zur Lösung."},{"t":"cards","cols":2,"items":[{"title":"S · Situation","text":"Versteht die aktuelle Lage."},{"title":"P · Problem","text":"Identifiziert Schwierigkeiten und Unzufriedenheiten."},{"title":"I · Implication","text":"Macht die Konsequenzen des Problems klar."},{"title":"N · Need-Payoff","text":"Lässt den Kunden den Wert der Lösung beschreiben."}]}]},{"eyebrow":"Abschnitt 02","title":"SPIN und Qualifizierungsframeworks","pill":"02 · SPIN und Qualifizierungsframeworks","blocks":[{"t":"lead","text":"BANT oder MEDDIC prüfen statisch, ob sich eine Opportunity lohnt. SPIN entwickelt im Gespräch Bedarf und Kaufbereitschaft. Du brauchst beides: Das eine beantwortet „Investieren wir Zeit?“, das andere „Wie entsteht Kaufbereitschaft?“"},{"t":"table","head":["","Qualifizierung (BANT, MEDDIC)","SPIN Selling"],"rows":[["Ziel","Fit und Opportunity prüfen","Bedarf schaffen und entwickeln"],["Fokus","Kriterien","Gesprächsführung"],["Charakter","Statisch, checkbox-orientiert","Dynamisch, fragenbasiert"]]}]},{"eyebrow":"Abschnitt 03","title":"Implizite und explizite Pains","pill":"03 · Implizite und explizite Pains","blocks":[{"t":"lead","text":"Kunden starten fast immer mit impliziten Pains, also einem Zustand oder Gefühl. Kaufentscheidungen treiben erst explizite Pains mit einer konkreten, idealerweise bezifferten Konsequenz in Euro, Zeit oder Zahl."},{"t":"table","head":["Impliziter Pain","Expliziter Pain"],"rows":[["„Das System ist manchmal etwas langsam.“","„Jede unbesetzte Entwicklerstelle kostet uns rund 10.000 € im Monat.“"],["„Das Reporting ist mühsam.“","„Unsere Time-to-Hire liegt bei 60 statt 30 Tagen – dadurch verschieben wir zwei Projekte pro Quartal.“"]]},{"t":"note","text":"Merksatz: Impliziter Schmerz ist ein Zustand. Expliziter Schmerz hat meistens einen Preis. Bei Großkunden mit mehr Stakeholdern, höherer Investition und längerem Prozess musst du implizite Pains zu expliziten entwickeln."}]},{"eyebrow":"Abschnitt 04","title":"Situations- und Problemfragen","pill":"04 · Situations- und Problemfragen","blocks":[{"t":"lead","text":"Situationsfragen klären den Kontext, wirken in großer Zahl aber wie ein Verhör. Recherchiere vorher und stelle nur, was du nicht anders herausfinden kannst. Problemfragen decken Schwierigkeiten auf – der erste, aber noch nicht ausreichende Schritt."},{"t":"cards","cols":2,"items":[{"title":"Situation","text":"„Welches ATS nutzt ihr aktuell?“ – Test: Könnte ich das googeln?"},{"title":"Problem","text":"„Wo verliert ihr im Prozess am meisten Zeit?“ – Test: Führt die Frage zu einem echten Schmerzpunkt?"}]}]},{"eyebrow":"Zusammenfassung","title":"Recap & Aufgabe","pill":"Recap & Aufgabe","blocks":[{"t":"cards","cols":2,"items":[{"title":"Was ist SPIN Selling?","text":"SPIN ist eine Fragetechnik von Neil Rackham, entwickelt aus zwölf Jahren Forschung und über 35.000 analysierten Verkaufsgesprächen. Statt Kriterien abzuhaken, führst du den Kunden durch Fragen selbst zur Lösung."},{"title":"SPIN und Qualifizierungsframeworks","text":"BANT oder MEDDIC prüfen statisch, ob sich eine Opportunity lohnt. SPIN entwickelt im Gespräch Bedarf und Kaufbereitschaft. Du brauchst beides: Das eine beantwortet „Investieren wir Zeit?“, das andere „Wie entsteht Kaufbereitschaft?“"},{"title":"Implizite und explizite Pains","text":"Kunden starten fast immer mit impliziten Pains, also einem Zustand oder Gefühl. Kaufentscheidungen treiben erst explizite Pains mit einer konkreten, idealerweise bezifferten Konsequenz in Euro, Zeit oder Zahl."},{"title":"Situations- und Problemfragen","text":"Situationsfragen klären den Kontext, wirken in großer Zahl aber wie ein Verhör. Recherchiere vorher und stelle nur, was du nicht anders herausfinden kannst. Problemfragen decken Schwierigkeiten auf – der erste, aber noch nicht ausreichende Schritt."}]},{"t":"task","label":"Deine Lernübung","title":"Ein Verkaufsgespräch analysieren","goals":["Markiere in einem Gesprächstranskript alle Situations- und Problemfragen.","Finde drei Stellen, an denen der Verkäufer an der Oberfläche bleibt.","Formuliere drei bessere Situations- und fünf bessere Problemfragen."]}]}]},"2.5.4":{"hero":{"eyebrow":"Kapitel 2.5.4 · Lektion 4","title":"SPIN Deep Dive: Implication & Need-Payoff","desc":"Tag 4 vertieft die beiden wirkungsvollsten SPIN-Kategorien, verbindet SPIN mit BANT und bereitet auf die Zertifizierung an Tag 5 vor: ein vollständiges, aufgezeichnetes Qualifizierungsgespräch.","chips":["Modul 2 · Bedarfsanalyse Deep Dive","Lektion + Wissenscheck"]},"sections":[{"eyebrow":"Abschnitt 01","title":"Implication-Fragen","pill":"01 · Implication-Fragen","blocks":[{"t":"lead","text":"Implication-Fragen machen aus einem impliziten Pain einen expliziten. Der Trick: Nimm ein Problem und frage nach dem Warum (Konsequenzen) und dem Wie viel (Kosten, Zahlen). So entsteht Dringlichkeit, der Schmerz wird messbar und der Kunde kann die Investition intern rechtfertigen."},{"t":"flow","cols":4,"steps":[{"num":"01","title":"Problem aufgreifen","text":"„Unser System ist nicht integriert.“"},{"num":"02","title":"Konsequenz","text":"„Wie wirkt sich das auf andere Abteilungen aus?“"},{"num":"03","title":"Zahl","text":"„Wie viel Zeit kostet euch das pro Woche?“"},{"num":"04","title":"Sekundäre Effekte","text":"„Wie viele Stellen bleiben dadurch unbesetzt?“"}]},{"t":"note","text":"Wenn der Kunde sagt „Das rechnet bei uns niemand“, leite die Zahl gemeinsam her: Menge, Häufigkeit und Wert Schritt für Schritt erfragen, statt eine Zahl vorzugeben."}]},{"eyebrow":"Abschnitt 02","title":"Need-Payoff-Fragen","pill":"02 · Need-Payoff-Fragen","blocks":[{"t":"lead","text":"Need-Payoff-Fragen lassen den Kunden selbst beschreiben, welchen Wert eine Lösung hätte. Menschen glauben sich selbst mehr, der Kunde übernimmt Ownership, und nach den schweren Implication-Fragen entsteht positive Energie."},{"t":"cards","cols":2,"items":[{"title":"Beispiel","text":"„Wenn ihr die Time-to-Fill halbieren könntet, welche Auswirkungen hätte das auf euren Alltag?“"},{"title":"Prüfkriterium","text":"Endet die Antwort mit einem Vorteil in den eigenen Worten des Kunden? Dann hat die Frage funktioniert."}]}]},{"eyebrow":"Abschnitt 03","title":"SPIN und BANT als Team","pill":"03 · SPIN und BANT als Team","blocks":[{"t":"lead","text":"SPIN ist keine Alternative zu BANT, sondern die Methode, um die BANT-Informationen zu bekommen. Implication-Fragen rechtfertigen das Budget und schaffen Dringlichkeit, Problemfragen decken den Need auf."},{"t":"table","head":["BANT-Kriterium","Beitrag von SPIN"],"rows":[["Budget","Implication-Fragen quantifizieren den Schmerz und rechtfertigen das Budget."],["Authority","Situations-, Problem- und Implication-Fragen helfen, Entscheider zu identifizieren."],["Need","Problemfragen decken Bedarf auf, Implication-Fragen geben ihm Gewicht."],["Timeline","Implication-Fragen schaffen Dringlichkeit für schnellere Entscheidungen."]]},{"t":"note","text":"SPIN ersetzt nicht die Gesprächsphasen. Die Struktur Opening, Bedarfsanalyse, Präsentation, Next Steps bleibt; SPIN arbeitet vor allem in der Bedarfsanalyse."}]},{"eyebrow":"Abschnitt 04","title":"Zertifizierung und Beobachter-Scorecard","pill":"04 · Zertifizierung und Beobachter-Scorecard","blocks":[{"t":"lead","text":"An Tag 5 führst du zu zweit ein vollständiges, aufgezeichnetes Qualifizierungsgespräch. Bestanden ist es ab 80 Prozent; geprüft werden Rapport, Gesprächsphasen, Techniken und SPIN. Die Beobachter-Scorecard zeigt, worauf es ankommt."},{"t":"cards","cols":2,"items":[{"title":"Opening","text":"Erster Satz handelt vom Kunden, Agenda und Wert sind ausgesprochen."},{"title":"Bedarfsanalyse","text":"Erste Problemfrage nach höchstens drei Situationsfragen, mindestens eine Konsequenz mit Zahl, Kunde formuliert den Nutzen selbst."},{"title":"Präsentation","text":"Startet erst nach der Need-Payoff-Antwort und greift Kundenaussagen auf."},{"title":"Next Steps","text":"Was, wer, bis wann – und der Kunde übernimmt eine Aufgabe."}]},{"t":"note","text":"Lesehilfe der Scorecard: Viele S, kaum P und I wirkt wie ein Verhör. Keine I-Fragen heißt, der Pain bleibt implizit. Keine N-Fragen heißt, der Verkäufer muss den Nutzen selbst verkaufen."}]},{"eyebrow":"Zusammenfassung","title":"Recap & Aufgabe","pill":"Recap & Aufgabe","blocks":[{"t":"cards","cols":2,"items":[{"title":"Implication-Fragen","text":"Implication-Fragen machen aus einem impliziten Pain einen expliziten. Der Trick: Nimm ein Problem und frage nach dem Warum (Konsequenzen) und dem Wie viel (Kosten, Zahlen). So entsteht Dringlichkeit, der Schmerz wird messbar und der Kunde kann die Investition intern rechtfertigen."},{"title":"Need-Payoff-Fragen","text":"Need-Payoff-Fragen lassen den Kunden selbst beschreiben, welchen Wert eine Lösung hätte. Menschen glauben sich selbst mehr, der Kunde übernimmt Ownership, und nach den schweren Implication-Fragen entsteht positive Energie."},{"title":"SPIN und BANT als Team","text":"SPIN ist keine Alternative zu BANT, sondern die Methode, um die BANT-Informationen zu bekommen. Implication-Fragen rechtfertigen das Budget und schaffen Dringlichkeit, Problemfragen decken den Need auf."},{"title":"Zertifizierung und Beobachter-Scorecard","text":"An Tag 5 führst du zu zweit ein vollständiges, aufgezeichnetes Qualifizierungsgespräch. Bestanden ist es ab 80 Prozent; geprüft werden Rapport, Gesprächsphasen, Techniken und SPIN. Die Beobachter-Scorecard zeigt, worauf es ankommt."}]},{"t":"task","label":"Deine Lernübung","title":"Dein SPIN-Skript","goals":["Ergänze deinen Leitfaden um zwei bis drei Situations-, fünf bis sieben Problem-, vier bis sechs Implication- und zwei bis drei Need-Payoff-Fragen.","Schreibe zu jeder Frage eine realistische Kundenantwort.","Übe im Dreier-Rollenspiel und lass dich anhand der Beobachter-Scorecard bewerten."]}]},{"eyebrow":"Projektarchiv","title":"LeadPilot-Projektdateien","pill":"Projektarchiv","blocks":[{"t":"button","label":"2.5.4 Bedarfsanalyse Deep Dive - Tag 4 SPIN - Lösung","href":"assets/leadpilot/lektionen/2.5.4/2.5.4 Bedarfsanalyse Deep Dive - Tag 4 SPIN - Lösung.pdf","download":false,"resourceLabel":"LeadPilot · PDF","sub":"Fiktives Unternehmensprojekt"},{"t":"button","label":"2.5.4 Gesprächsleitfaden LeadPilot SPIN","href":"assets/leadpilot/lektionen/2.5.4/2.5.4 Gesprächsleitfaden LeadPilot SPIN.html","download":false,"resourceLabel":"LeadPilot · HTML","sub":"Fiktives Unternehmensprojekt"},{"t":"button","label":"2.5.4 Partnerbriefing","href":"assets/leadpilot/lektionen/2.5.4/2.5.4 Partnerbriefing.pdf","download":false,"resourceLabel":"LeadPilot · PDF","sub":"Fiktives Unternehmensprojekt"},{"t":"button","label":"2.5.4 Tag 5 Zertifizierung - Spickzettel 80 Prozent","href":"assets/leadpilot/lektionen/2.5.4/2.5.4 Tag 5 Zertifizierung - Spickzettel 80 Prozent.pdf","download":false,"resourceLabel":"LeadPilot · PDF","sub":"Fiktives Unternehmensprojekt"}]}]},"2.6.3":{"hero":{"eyebrow":"Kapitel 2.6.3 · Lektion 3","title":"Recap: Lead Management","desc":"Diese Wiederholung fasst das Lead Management zusammen: die sechs Phasen vom ersten Kontakt bis zum Abschluss, Qualifizierung mit BANT, MEDDIC und ICP, Segmentierung und die Einteilung in heiß, warm und kalt sowie Lead Nurturing entlang der Buyer’s Journey.","chips":["Modul 2 · HubSpot Prüfungsvorbereitung","Lektion + Wissenscheck"]},"sections":[{"eyebrow":"Abschnitt 01","title":"Der Lead-Management-Prozess","pill":"01 · Der Lead-Management-Prozess","blocks":[{"t":"lead","text":"Lead Management ist ein strukturierter Prozess vom ersten Kontakt bis zum Kauf. Jeder Lead bekommt die passende Behandlung zum richtigen Zeitpunkt. Wer zuerst reagiert, gewinnt: 30 bis 50 Prozent der Verkäufe gehen an den schnellsten Anbieter."},{"t":"flow","cols":3,"steps":[{"num":"01","title":"Lead-Generierung","text":"Interessenten über Content, Webinare, Social Media oder Messen gewinnen."},{"num":"02","title":"Qualifizierung","text":"Prüfen, ob der Lead relevant und kaufbereit ist."},{"num":"03","title":"Lead Nurturing","text":"Noch nicht kaufbereite Leads mit Mehrwert pflegen."},{"num":"04","title":"Lead Scoring","text":"Leads nach Verhalten und Eigenschaften mit Punkten bewerten."},{"num":"05","title":"Routing & Übergabe","text":"Heiße Leads automatisch an den passenden Vertriebler geben."},{"num":"06","title":"Abschluss","text":"Der Lead wird Kunde und geht an Customer Success über."}]},{"t":"note","text":"Ein Lead ist kein Kunde, aber auch kein Fremder mehr – wie ein Messebesucher, der an deinem Stand stehen bleibt. Ein CRM bündelt Kontakte, macht Aktivitäten sichtbar und automatisiert, braucht aber eine klare Strategie."}]},{"eyebrow":"Abschnitt 02","title":"Leads qualifizieren","pill":"02 · Leads qualifizieren","blocks":[{"t":"lead","text":"Qualifizierung klärt, ob ein Interessent wirklich ein potenzieller Kunde ist. Die Kriterien kommen aus Frameworks wie BANT oder MEDDIC, aus dem Ideal Customer Profile und aus Verhalten und Interessen des Leads."},{"t":"table","head":["Kriterium","Leitfrage"],"rows":[["BANT","Budget, Autorität, Nutzen, Timing – passt die Opportunity?"],["MEDDIC","Metrics, Economic Buyer, Decision Criteria, Decision Process, Identify Pain, Champion"],["ICP","Passen Branche, Größe, Standort, Budget und Pain Points zum idealen Kunden?"],["Verhalten","Preisseite, Downloads, Demo-Anfragen: Wie stark ist das Engagement?"]]}]},{"eyebrow":"Abschnitt 03","title":"Segmentieren und priorisieren","pill":"03 · Segmentieren und priorisieren","blocks":[{"t":"lead","text":"Qualifizierung bewertet einzelne Leads, Segmentierung plant Strategien pro Gruppe – nach Persona, Branche und Unternehmensgröße oder Kaufphase. Die Einteilung in heiß, warm und kalt zeigt jedem sofort, wo der Fokus liegt."},{"t":"cards","cols":3,"items":[{"title":"Heiß","text":"Starker ICP-Fit und klares Kaufsignal: sofort an den Vertrieb."},{"title":"Warm","text":"Passt grundsätzlich, aber etwas fehlt noch: weiter pflegen."},{"title":"Kalt","text":"Kein Fit oder kein echtes Interesse: nicht aktiv verfolgen."}]},{"t":"note","text":"Ein K.-o.-Kriterium ist kein Punkt auf einer Skala. Fehlt etwa die technische Voraussetzung für dein Produkt, bleibt der Lead kalt – egal wie aktiv er ist."}]},{"eyebrow":"Abschnitt 04","title":"Lead Nurturing entlang der Buyer’s Journey","pill":"04 · Lead Nurturing entlang der Buyer’s Journey","blocks":[{"t":"lead","text":"Rund die Hälfte aller neuen Leads ist beim Erstkontakt noch nicht kaufbereit. Nurturing führt MQLs mit passenden Inhalten zu SQLs: edukativ in Awareness, vergleichend in Consideration, vertrauensbildend in Decision."},{"t":"table","head":["Phase","Inhalte","Ziel"],"rows":[["Awareness","Blogartikel, Infografiken, Whitepaper","Problembewusstsein schaffen"],["Consideration","Webinare, Checklisten, Fallbeispiele","Lösungswege aufzeigen"],["Decision","Case Studies, Demos, Testimonials","Kaufhürden abbauen"]]},{"t":"note","text":"Do’s: 80 Prozent hilfreicher Content, höchstens 20 Prozent Werbung, im B2B ein bis zwei Touchpoints pro Woche, Call-to-Actions dosieren. Don’ts: planlos senden und nicht messen, was wirkt."}]},{"eyebrow":"Zusammenfassung","title":"Recap & Aufgabe","pill":"Recap & Aufgabe","blocks":[{"t":"cards","cols":2,"items":[{"title":"Der Lead-Management-Prozess","text":"Lead Management ist ein strukturierter Prozess vom ersten Kontakt bis zum Kauf. Jeder Lead bekommt die passende Behandlung zum richtigen Zeitpunkt. Wer zuerst reagiert, gewinnt: 30 bis 50 Prozent der Verkäufe gehen an den schnellsten Anbieter."},{"title":"Leads qualifizieren","text":"Qualifizierung klärt, ob ein Interessent wirklich ein potenzieller Kunde ist. Die Kriterien kommen aus Frameworks wie BANT oder MEDDIC, aus dem Ideal Customer Profile und aus Verhalten und Interessen des Leads."},{"title":"Segmentieren und priorisieren","text":"Qualifizierung bewertet einzelne Leads, Segmentierung plant Strategien pro Gruppe – nach Persona, Branche und Unternehmensgröße oder Kaufphase. Die Einteilung in heiß, warm und kalt zeigt jedem sofort, wo der Fokus liegt."},{"title":"Lead Nurturing entlang der Buyer’s Journey","text":"Rund die Hälfte aller neuen Leads ist beim Erstkontakt noch nicht kaufbereit. Nurturing führt MQLs mit passenden Inhalten zu SQLs: edukativ in Awareness, vergleichend in Consideration, vertrauensbildend in Decision."}]},{"t":"task","label":"Deine Lernübung","title":"Acht Leads einschätzen","goals":["Gleiche jeden Lead mit dem ICP ab: passt, teilweise oder passt nicht.","Prüfe mit BANT, welches Kriterium fehlt, und lies das stärkste Verhaltenssignal.","Ordne jeden Lead als heiß, warm oder kalt ein und begründe es in einem Satz."]}]}]},"2.7.6":{"hero":{"eyebrow":"Kapitel 2.7.6 · Lektion 6","title":"Kommunikation & Konfliktmanagement im KAM","desc":"Du strukturierst schwierige Kundengespräche und erkennst, wann ein Konflikt zusätzliche Unterstützung braucht.","chips":["Modul 2 · Account Management & Customer Support","Lektion + Wissenscheck"]},"sections":[{"eyebrow":"Abschnitt 01","title":"Vom Tagesgeschäft zur Kundenentwicklung","pill":"01 · Vom Tagesgeschäft zur Kundenentwicklung","blocks":[{"t":"lead","text":"Ein KAM übernimmt Verantwortung für die langfristige Kundenbeziehung. Dazu gehören aktives Zuhören, klare Erwartungen und ein Account-Plan, der Ziele in konkrete nächste Schritte übersetzt."},{"t":"note","text":"Reagiere auf eine Beschwerde zuerst mit einer Rückfrage zum tatsächlichen Problem. Wer sofort eine Lösung verkauft, kann am eigentlichen Anliegen vorbeireden."}]},{"eyebrow":"Abschnitt 02","title":"Mit SCQA auf den Punkt kommen","pill":"02 · Mit SCQA auf den Punkt kommen","blocks":[{"t":"lead","text":"SCQA ordnet eine Argumentation: Situation beschreibt den Ausgangspunkt, Complication das Hindernis, Question die daraus entstehende Frage und Answer deinen Lösungsvorschlag."},{"t":"flow","cols":2,"steps":[{"num":"01","title":"Situation","text":"Der Kunde nutzt eine Software, aber nur ein Teil des Teams arbeitet damit."},{"num":"02","title":"Complication","text":"Die geringe Nutzung verhindert das vereinbarte Ziel."},{"num":"03","title":"Question","text":"Wie bringen wir die übrigen Anwender in den gemeinsamen Ablauf?"},{"num":"04","title":"Answer","text":"Ein gezieltes Training mit Nutzungskontrolle und festem Review."}]}]},{"eyebrow":"Abschnitt 03","title":"Konflikte früh bearbeiten","pill":"03 · Konflikte früh bearbeiten","blocks":[{"t":"lead","text":"Bei Glasl steigen Konflikte von Win-Win über Win-Lose bis Lose-Lose. Je stärker die Eskalation, desto eher braucht ihr Moderation oder eine unabhängige Vermittlung. Das Modell hilft bei der Einordnung, ersetzt aber kein Gespräch."},{"t":"cards","cols":2,"items":[{"title":"Zuhören und klären","text":"Lass den Kunden ausreden, fasse den Sachverhalt zusammen und trenne Interessen von Vorwürfen."},{"title":"Verbindlich vereinbaren","text":"Kläre einen realistischen Lösungsweg mit Verantwortlichem, Termin und Rückmeldung."}]}]},{"eyebrow":"Abschnitt 04","title":"Erwartungen und Stakeholder steuern","pill":"04 · Erwartungen und Stakeholder steuern","blocks":[{"t":"lead","text":"Ein Erwartungsabgleich macht Ziele, Zuständigkeiten, Reaktionszeiten und Grenzen sichtbar. Versprich nur, was du intern tragen kannst."},{"t":"note","text":"Eine Rollenmatrix zeigt Entscheider, Anwender und Einflussnehmer. Wenn ein Kontakt verstummt, prüfe den Grund und suche einen passenden Gesprächsanlass, statt dieselbe Nachricht erneut zu senden."}]},{"eyebrow":"Zusammenfassung","title":"Recap & Aufgabe","pill":"Recap & Aufgabe","blocks":[{"t":"cards","cols":2,"items":[{"title":"Vom Tagesgeschäft zur Kundenentwicklung","text":"Ein KAM übernimmt Verantwortung für die langfristige Kundenbeziehung. Dazu gehören aktives Zuhören, klare Erwartungen und ein Account-Plan, der Ziele in konkrete nächste Schritte übersetzt."},{"title":"Mit SCQA auf den Punkt kommen","text":"SCQA ordnet eine Argumentation: Situation beschreibt den Ausgangspunkt, Complication das Hindernis, Question die daraus entstehende Frage und Answer deinen Lösungsvorschlag."},{"title":"Konflikte früh bearbeiten","text":"Bei Glasl steigen Konflikte von Win-Win über Win-Lose bis Lose-Lose. Je stärker die Eskalation, desto eher braucht ihr Moderation oder eine unabhängige Vermittlung. Das Modell hilft bei der Einordnung, ersetzt aber kein Gespräch."},{"title":"Erwartungen und Stakeholder steuern","text":"Ein Erwartungsabgleich macht Ziele, Zuständigkeiten, Reaktionszeiten und Grenzen sichtbar. Versprich nur, was du intern tragen kannst."}]},{"t":"task","label":"Deine Lernübung","title":"Ein schwieriges Gespräch vorbereiten","goals":["Formuliere eine SCQA-Argumentation für einen Kunden mit geringer Produktnutzung.","Notiere seine Erwartungen und deine Grenzen.","Skizziere eine Vereinbarung mit Zuständigkeit und nächstem Termin."]}]},{"eyebrow":"Projektarchiv","title":"LeadPilot-Projektdateien","pill":"Projektarchiv","blocks":[{"t":"button","label":"2.7.6 Kommunikation und Konfliktmanagement im KAM - Lösungen","href":"assets/leadpilot/lektionen/2.7.6/2.7.6 Kommunikation und Konfliktmanagement im KAM - Lösungen.pdf","download":false,"resourceLabel":"LeadPilot · PDF","sub":"Fiktives Unternehmensprojekt"}]}]},"2.7.7":{"hero":{"eyebrow":"Kapitel 2.7.7 · Lektion 7","title":"Einsatz von KPIs im KAM","desc":"Du liest Kundenkennzahlen im Zusammenhang und leitest daraus Maßnahmen für das nächste Kundengespräch ab.","chips":["Modul 2 · Account Management & Customer Support","Lektion + Wissenscheck"]},"sections":[{"eyebrow":"Abschnitt 01","title":"Fünf Perspektiven auf einen Account","pill":"01 · Fünf Perspektiven auf einen Account","blocks":[{"t":"lead","text":"Umsatz allein zeigt nicht, ob eine Kundenbeziehung gesund ist. Ergänze Wachstum um Zufriedenheit, Nutzung, Beziehung und Risiko."},{"t":"table","head":["Perspektive","Mögliche Kennzahl","Wozu sie hilft"],"rows":[["Wachstum","Wiederkehrender Umsatz, Upsell","Entwicklung des Kundenwerts prüfen"],["Zufriedenheit","CSAT, NPS und offenes Feedback","Erwartungen und Frust erkennen"],["Nutzung","Aktive Lizenzen, verwendete Funktionen","Tatsächlichen Produktgebrauch verstehen"],["Beziehung","Kontakte, Entscheiderzugang","Abhängigkeit von Einzelkontakten erkennen"],["Risiko","Kündigungen, offene kritische Tickets","Abwanderung früh bearbeiten"]]}]},{"eyebrow":"Abschnitt 02","title":"Health Score statt Einzelzahl","pill":"02 · Health Score statt Einzelzahl","blocks":[{"t":"lead","text":"Ein Health Score verdichtet mehrere Signale. Lege vorab fest, welche Größen einfließen, wie sie gewichtet werden und was Grün, Gelb oder Rot auslöst."},{"t":"note","text":"Ein hoher Umsatz kann eine sinkende Nutzung verdecken. Prüfe den Verlauf und frage nach Ursachen, bevor du ein zusätzliches Paket anbietest. Ein Score ist ein Hinweis, keine Diagnose."}]},{"eyebrow":"Abschnitt 03","title":"Das QBR als Strategiegespräch","pill":"03 · Das QBR als Strategiegespräch","blocks":[{"t":"lead","text":"QBR heißt Quarterly Business Review: ein vierteljährlicher gemeinsamer Rückblick und Ausblick mit dem Kunden. Zeige Ziel, Ergebnis, Abweichung und nächste Entscheidung."},{"t":"note","text":"Besprecht Fortschritte und Probleme offen. Haltet Maßnahmen mit Verantwortlichem, Termin und Erfolgskriterium fest; ein Bericht ohne Entscheidung verändert den Account nicht."}]},{"eyebrow":"Abschnitt 04","title":"Aus Zahlen Handlungen machen","pill":"04 · Aus Zahlen Handlungen machen","blocks":[{"t":"lead","text":"Wenn von 100 Lizenzen nur 80 genutzt werden, beträgt die Aktivierungsquote 80 %. Prüfe, wer fehlt und warum. Ein Training kann helfen, eine unpassende Lizenzverteilung erfordert eine andere Maßnahme."},{"t":"note","text":"Nutze wenige relevante Kennzahlen mit klarer Definition, Zeitraum und Datenquelle. Vergleichbare Werte sind hilfreicher als ein Dashboard voller Zahlen."}]},{"eyebrow":"Zusammenfassung","title":"Recap & Aufgabe","pill":"Recap & Aufgabe","blocks":[{"t":"cards","cols":2,"items":[{"title":"Fünf Perspektiven auf einen Account","text":"Umsatz allein zeigt nicht, ob eine Kundenbeziehung gesund ist. Ergänze Wachstum um Zufriedenheit, Nutzung, Beziehung und Risiko."},{"title":"Health Score statt Einzelzahl","text":"Ein Health Score verdichtet mehrere Signale. Lege vorab fest, welche Größen einfließen, wie sie gewichtet werden und was Grün, Gelb oder Rot auslöst."},{"title":"Das QBR als Strategiegespräch","text":"QBR heißt Quarterly Business Review: ein vierteljährlicher gemeinsamer Rückblick und Ausblick mit dem Kunden. Zeige Ziel, Ergebnis, Abweichung und nächste Entscheidung."},{"title":"Aus Zahlen Handlungen machen","text":"Wenn von 100 Lizenzen nur 80 genutzt werden, beträgt die Aktivierungsquote 80 %. Prüfe, wer fehlt und warum. Ein Training kann helfen, eine unpassende Lizenzverteilung erfordert eine andere Maßnahme."}]},{"t":"task","label":"Deine Lernübung","title":"Ein QBR vorbereiten","goals":["Wähle je ein Signal für Wachstum, Nutzung und Risiko.","Berechne eine Nutzungsquote und notiere mögliche Ursachen einer Abweichung.","Formuliere eine konkrete Maßnahme samt Termin."]}]},{"eyebrow":"Projektarchiv","title":"LeadPilot-Projektdateien","pill":"Projektarchiv","blocks":[{"t":"button","label":"2.7.7 Einsatz von KPIs im KAM - Health-Score Lösung","href":"assets/leadpilot/lektionen/2.7.7/2.7.7 Einsatz von KPIs im KAM - Health-Score Lösung.xlsx","download":true,"resourceLabel":"LeadPilot · XLSX","sub":"Fiktives Unternehmensprojekt"},{"t":"button","label":"2.7.7 Einsatz von KPIs im KAM - Lösungen","href":"assets/leadpilot/lektionen/2.7.7/2.7.7 Einsatz von KPIs im KAM - Lösungen.pdf","download":false,"resourceLabel":"LeadPilot · PDF","sub":"Fiktives Unternehmensprojekt"},{"t":"button","label":"2.7.7 One-Pager AutoTech QBR","href":"assets/leadpilot/lektionen/2.7.7/2.7.7 One-Pager AutoTech QBR.html","download":false,"resourceLabel":"LeadPilot · HTML","sub":"Fiktives Unternehmensprojekt"}]}]},"2.7.8":{"hero":{"eyebrow":"Kapitel 2.7.8 · Lektion 8","title":"Einführung in Customer Success","desc":"Du unterscheidest akute Hilfe von proaktiver Begleitung und planst den Kundenerfolg nach dem Kauf.","chips":["Modul 2 · Account Management & Customer Support","Lektion + Wissenscheck"]},"sections":[{"eyebrow":"Abschnitt 01","title":"Support und Success arbeiten zusammen","pill":"01 · Support und Success arbeiten zusammen","blocks":[{"t":"lead","text":"Support löst konkrete Anliegen, häufig nachdem ein Problem aufgetreten ist. Customer Success begleitet Kunden proaktiv dabei, ihre Ziele mit dem Produkt zu erreichen."},{"t":"cards","cols":2,"items":[{"title":"Reaktiv helfen","text":"Ein gesperrtes Konto wird durch den Support wieder zugänglich gemacht."},{"title":"Proaktiv begleiten","text":"Eine CSM erkennt ausbleibende Nutzung und vereinbart ein passendes Onboarding."}]}]},{"eyebrow":"Abschnitt 02","title":"Der Kauf ist ein Übergang","pill":"02 · Der Kauf ist ein Übergang","blocks":[{"t":"lead","text":"Im Inbound-Flywheel folgen auf Attract und Engage die Begeisterung und Weiterempfehlung im Delight-Bereich. Erfahrungen nach dem Kauf beeinflussen auch künftige Geschäfte."},{"t":"note","text":"Eine gute Übergabe aus Sales enthält Ziele, Zusagen, Ansprechpartner und erste Erfolgskriterien. Wiederhole nicht einfach die Produktdemo, sondern plane das erste nutzbare Ergebnis."}]},{"eyebrow":"Abschnitt 03","title":"Journey und Empathie-Map","pill":"03 · Journey und Empathie-Map","blocks":[{"t":"lead","text":"Die Customer Journey zeigt Phasen und Kontaktpunkte aus Kundensicht. Eine Empathie-Map ergänzt, was eine Person denkt, fühlt, hört, sieht, sagt und tut sowie ihre Schwierigkeiten und Wünsche."},{"t":"note","text":"Beispiel aus dem Lernstoff: Eine Ladenbesitzerin testet eine Inventar-App, traut sich aber nicht, nachzufragen. Eine verständliche Anleitung für das erste korrekt erfasste Regal kann hilfreicher sein als ein weiterer Werbetext."}]},{"eyebrow":"Abschnitt 04","title":"Erfolg, Bindung und Kundenwert","pill":"04 · Erfolg, Bindung und Kundenwert","blocks":[{"t":"lead","text":"Vereinbare ein messbares Kundenziel und überprüfe Nutzung, Feedback und Hindernisse. Self-Service hilft bei Routinefragen; ein persönlicher Kontakt bleibt für schwierige Fälle erreichbar."},{"t":"note","text":"Vereinfachte Umsatzbetrachtung aus dem Kurs: 12 € Monatsumsatz × 24 Monate × 1,3 Upsell-Faktor ergeben 374,40 €. Das ist ein modellierter Umsatzwert über die Beziehung, keine Gewinnrechnung."}]},{"eyebrow":"Zusammenfassung","title":"Recap & Aufgabe","pill":"Recap & Aufgabe","blocks":[{"t":"cards","cols":2,"items":[{"title":"Support und Success arbeiten zusammen","text":"Support löst konkrete Anliegen, häufig nachdem ein Problem aufgetreten ist. Customer Success begleitet Kunden proaktiv dabei, ihre Ziele mit dem Produkt zu erreichen."},{"title":"Der Kauf ist ein Übergang","text":"Im Inbound-Flywheel folgen auf Attract und Engage die Begeisterung und Weiterempfehlung im Delight-Bereich. Erfahrungen nach dem Kauf beeinflussen auch künftige Geschäfte."},{"title":"Journey und Empathie-Map","text":"Die Customer Journey zeigt Phasen und Kontaktpunkte aus Kundensicht. Eine Empathie-Map ergänzt, was eine Person denkt, fühlt, hört, sieht, sagt und tut sowie ihre Schwierigkeiten und Wünsche."},{"title":"Erfolg, Bindung und Kundenwert","text":"Vereinbare ein messbares Kundenziel und überprüfe Nutzung, Feedback und Hindernisse. Self-Service hilft bei Routinefragen; ein persönlicher Kontakt bleibt für schwierige Fälle erreichbar."}]},{"t":"task","label":"Deine Lernübung","title":"Ein erstes Erfolgserlebnis planen","goals":["Beschreibe eine Hürde in der Nutzungsphase.","Ergänze eine Empathie-Map um beobachtete Bedürfnisse; kennzeichne Annahmen.","Plane einen proaktiven Kontakt mit einem überprüfbaren Kundenziel."]}]}]},"2.7.9":{"hero":{"eyebrow":"Kapitel 2.7.9 · Lektion 9","title":"Strukturierter Customer Service mit dem Help Desk","desc":"Du organisierst Serviceanfragen als nachvollziehbaren Prozess mit klarer Verantwortung.","chips":["Modul 2 · Account Management & Customer Support","Lektion + Wissenscheck"]},"sections":[{"eyebrow":"Abschnitt 01","title":"Warum ein Help Desk nötig ist","pill":"01 · Warum ein Help Desk nötig ist","blocks":[{"t":"lead","text":"Wenn Anfragen in persönlichen Postfächern bleiben, entstehen Doppelarbeit, Lücken und widersprüchliche Antworten. Ein Help Desk bündelt Anliegen und macht Status, Zuständigkeit und nächste Schritte sichtbar."},{"t":"note","text":"Ein Ticket dokumentiert den Fall. Es sollte so verständlich sein, dass eine Kollegin ohne erneute Befragung des Kunden übernehmen kann."}]},{"eyebrow":"Abschnitt 02","title":"Vier Schritte im Support","pill":"02 · Vier Schritte im Support","blocks":[{"t":"lead","text":"Die Bearbeitung folgt einem gemeinsamen Ablauf. Auch bei einer Übergabe bleibt nachvollziehbar, wer verantwortlich ist."},{"t":"flow","cols":2,"steps":[{"num":"01","title":"Intake","text":"Kunde, Anliegen, Zeitpunkt, betroffene Umgebung und bisherige Versuche aufnehmen."},{"num":"02","title":"Triage","text":"Auswirkung und Dringlichkeit prüfen, priorisieren und dem passenden Team zuweisen."},{"num":"03","title":"Lösung bearbeiten","text":"Ursache eingrenzen, Lösung testen und den Kunden über den Stand informieren."},{"num":"04","title":"Nachverfolgen","text":"Erfolg bestätigen, Fall dokumentieren und wiederkehrende Ursachen verbessern."}]}]},{"eyebrow":"Abschnitt 03","title":"Prioritäten und SLAs","pill":"03 · Prioritäten und SLAs","blocks":[{"t":"lead","text":"Eine Priorität beschreibt, was zuerst bearbeitet werden soll. Ein Service Level Agreement legt messbare Serviceziele fest, etwa eine erste Antwort innerhalb einer vereinbarten Frist."},{"t":"note","text":"Eine erste Antwort ist noch keine Lösung. Definiert beide Zeiten getrennt und macht für Kunden sichtbar, wann sie mit dem nächsten Update rechnen können."}]},{"eyebrow":"Abschnitt 04","title":"Vom Einzelfall zum besseren Prozess","pill":"04 · Vom Einzelfall zum besseren Prozess","blocks":[{"t":"lead","text":"Ein nicht reagierender Bestellbutton braucht zunächst Informationen zur betroffenen Seite, zum Gerät und zum Fehlerbild. Erst dann lässt sich der Fall sinnvoll einordnen und an Technik übergeben."},{"t":"note","text":"Häufen sich ähnliche Tickets, prüft die Ursache gemeinsam und ergänzt die Wissensdatenbank. Reporting soll den Prozess verbessern und nicht bloß abgeschlossene Tickets zählen."}]},{"eyebrow":"Zusammenfassung","title":"Recap & Aufgabe","pill":"Recap & Aufgabe","blocks":[{"t":"cards","cols":2,"items":[{"title":"Warum ein Help Desk nötig ist","text":"Wenn Anfragen in persönlichen Postfächern bleiben, entstehen Doppelarbeit, Lücken und widersprüchliche Antworten. Ein Help Desk bündelt Anliegen und macht Status, Zuständigkeit und nächste Schritte sichtbar."},{"title":"Vier Schritte im Support","text":"Die Bearbeitung folgt einem gemeinsamen Ablauf. Auch bei einer Übergabe bleibt nachvollziehbar, wer verantwortlich ist."},{"title":"Prioritäten und SLAs","text":"Eine Priorität beschreibt, was zuerst bearbeitet werden soll. Ein Service Level Agreement legt messbare Serviceziele fest, etwa eine erste Antwort innerhalb einer vereinbarten Frist."},{"title":"Vom Einzelfall zum besseren Prozess","text":"Ein nicht reagierender Bestellbutton braucht zunächst Informationen zur betroffenen Seite, zum Gerät und zum Fehlerbild. Erst dann lässt sich der Fall sinnvoll einordnen und an Technik übergeben."}]},{"t":"task","label":"Deine Lernübung","title":"Einen Supportfall durchspielen","goals":["Ordne einen fehlgeschlagenen Login den vier Prozessschritten zu.","Formuliere die Angaben, die du zur Eingrenzung brauchst.","Lege Priorität und nächsten Kundenkontakt begründet fest."]}]}]},"2.7.11":{"hero":{"eyebrow":"Kapitel 2.7.11 · Lektion 11","title":"Omnichannel-Kommunikation im Customer Support","desc":"Du verbindest Servicekanäle so, dass der Kunde sein Anliegen beim Wechsel nicht neu erklären muss.","chips":["Modul 2 · Account Management & Customer Support","Lektion + Wissenscheck"]},"sections":[{"eyebrow":"Abschnitt 01","title":"Multichannel ist noch kein Omnichannel","pill":"01 · Multichannel ist noch kein Omnichannel","blocks":[{"t":"lead","text":"Multichannel bietet mehrere Kontaktwege. Omnichannel verbindet diese Wege über gemeinsamen Kontext, abgestimmte Informationen und klare Zuständigkeit."},{"t":"note","text":"Ein Chat, ein Telefonanschluss und eine E-Mail-Adresse reichen allein nicht: Wenn die Vorgeschichte beim Wechsel verloren geht, bleibt der Service getrennt."}]},{"eyebrow":"Abschnitt 02","title":"Ein Verlauf statt wiederholter Erklärungen","pill":"02 · Ein Verlauf statt wiederholter Erklärungen","blocks":[{"t":"lead","text":"Der Support braucht die relevante Historie am Kundenprofil. Dokumentiere Anliegen, bisherigen Lösungsweg und offene Vereinbarungen an einem gemeinsamen Ort."},{"t":"note","text":"Im Kursbeispiel wechselt Max zwischen E-Mail, Chat und Telefon. Ein gemeinsamer Verlauf ermöglicht, beim letzten Stand fortzufahren, statt jedes Mal mit der Aufnahme zu beginnen."}]},{"eyebrow":"Abschnitt 03","title":"Inbox, Chat und Übergabe","pill":"03 · Inbox, Chat und Übergabe","blocks":[{"t":"lead","text":"Eine gemeinsame Inbox unterstützt die Zuweisung und Zusammenarbeit. Bots können Routinefragen vorqualifizieren; komplexe oder unklare Fälle brauchen einen erkennbaren Weg zu einer Person."},{"t":"note","text":"Die Kursunterlagen zeigen HubSpot Conversations als Beispiel. Konkrete Kanäle und Funktionen hängen von der eingesetzten Konfiguration ab; diese Lektion behandelt den Prozess, nicht einen verbindlichen aktuellen Klickpfad."}]},{"eyebrow":"Abschnitt 04","title":"Qualität über Kanalgrenzen messen","pill":"04 · Qualität über Kanalgrenzen messen","blocks":[{"t":"lead","text":"Vergleiche erste Antwort, Lösungszeit und Feedback über den gesamten Fall. Ein schneller Chat ist wenig wert, wenn die spätere E-Mail unbearbeitet bleibt."},{"t":"note","text":"Starte mit den Kanälen, die deine Zielgruppe nutzt und dein Team zuverlässig betreuen kann. Einheitlicher Ton, gepflegte Daten und klare Übergaben sind die Grundlage."}]},{"eyebrow":"Zusammenfassung","title":"Recap & Aufgabe","pill":"Recap & Aufgabe","blocks":[{"t":"cards","cols":2,"items":[{"title":"Multichannel ist noch kein Omnichannel","text":"Multichannel bietet mehrere Kontaktwege. Omnichannel verbindet diese Wege über gemeinsamen Kontext, abgestimmte Informationen und klare Zuständigkeit."},{"title":"Ein Verlauf statt wiederholter Erklärungen","text":"Der Support braucht die relevante Historie am Kundenprofil. Dokumentiere Anliegen, bisherigen Lösungsweg und offene Vereinbarungen an einem gemeinsamen Ort."},{"title":"Inbox, Chat und Übergabe","text":"Eine gemeinsame Inbox unterstützt die Zuweisung und Zusammenarbeit. Bots können Routinefragen vorqualifizieren; komplexe oder unklare Fälle brauchen einen erkennbaren Weg zu einer Person."},{"title":"Qualität über Kanalgrenzen messen","text":"Vergleiche erste Antwort, Lösungszeit und Feedback über den gesamten Fall. Ein schneller Chat ist wenig wert, wenn die spätere E-Mail unbearbeitet bleibt."}]},{"t":"task","label":"Deine Lernübung","title":"Einen Kanalwechsel gestalten","goals":["Skizziere Max’ Wechsel vom Chat zur E-Mail.","Notiere, welche Informationen mitgegeben werden müssen.","Definiere Verantwortung und eine Rückmeldung bei Übergabe an einen Menschen."]}]}]},"2.7.12":{"hero":{"eyebrow":"Kapitel 2.7.12 · Lektion 12","title":"Ticketing und Fall-Management mit HubSpot","desc":"Du strukturierst den Lebenszyklus eines Tickets und hältst Kunden auch während der Bearbeitung informiert.","chips":["Modul 2 · Account Management & Customer Support","Lektion + Wissenscheck"]},"sections":[{"eyebrow":"Abschnitt 01","title":"Die Ticket-Pipeline","pill":"01 · Die Ticket-Pipeline","blocks":[{"t":"lead","text":"Eine Pipeline macht den Bearbeitungsstand sichtbar. Ein einfacher Ablauf ist Neu → In Bearbeitung → Wartet auf Kunde → Geschlossen. Die Status müssen zum tatsächlichen Prozess passen."},{"t":"note","text":"Ein Statuswechsel ersetzt keine Vereinbarung: Halte fest, wer als Nächstes was bis wann erledigt. „Wartet auf Kunde“ braucht eine konkrete Rückfrage und einen Zeitpunkt für das Nachfassen."}]},{"eyebrow":"Abschnitt 02","title":"Tickets vollständig anlegen","pill":"02 · Tickets vollständig anlegen","blocks":[{"t":"lead","text":"Erfasse einen aussagekräftigen Titel, Beschreibung, Kategorie, Priorität, Owner und den zugehörigen Kunden. Ergänze relevante Anhänge und bisherige Kontaktversuche."},{"t":"note","text":"Die Kursunterlagen behandeln manuelle und kanalgestützte Erstellung in HubSpot. Der genaue Funktionsumfang richtet sich nach dem Portal; die Qualitätskriterien für ein Ticket bleiben gleich."}]},{"eyebrow":"Abschnitt 03","title":"Priorisieren und automatisieren","pill":"03 · Priorisieren und automatisieren","blocks":[{"t":"lead","text":"Ordne Fälle nach Auswirkung und Dringlichkeit. Eine einfache Anfrage kann warten, ein produktionskritischer Ausfall braucht einen anderen Weg."},{"t":"note","text":"Automatisiere wiederkehrende Zuweisungen, Bestätigungen und Erinnerungen, wenn die Regeln klar sind. Definiere auch, was bei fehlenden Angaben und drohender Fristüberschreitung geschieht."}]},{"eyebrow":"Abschnitt 04","title":"SLA, Transparenz und Reporting","pill":"04 · SLA, Transparenz und Reporting","blocks":[{"t":"lead","text":"SLA-Zeiten schaffen Verbindlichkeit. Berücksichtige vereinbarte Arbeitszeiten und Eskalationen; ein Kundenportal kann den Bearbeitungsstand für Kunden sichtbar machen."},{"t":"note","text":"Werte offene Fälle, Antwort- und Lösungszeiten sowie wiederkehrende Kategorien aus. Schließe erst, wenn die Lösung dokumentiert ist und der Abschluss zum Fall passt."}]},{"eyebrow":"Zusammenfassung","title":"Recap & Aufgabe","pill":"Recap & Aufgabe","blocks":[{"t":"cards","cols":2,"items":[{"title":"Die Ticket-Pipeline","text":"Eine Pipeline macht den Bearbeitungsstand sichtbar. Ein einfacher Ablauf ist Neu → In Bearbeitung → Wartet auf Kunde → Geschlossen. Die Status müssen zum tatsächlichen Prozess passen."},{"title":"Tickets vollständig anlegen","text":"Erfasse einen aussagekräftigen Titel, Beschreibung, Kategorie, Priorität, Owner und den zugehörigen Kunden. Ergänze relevante Anhänge und bisherige Kontaktversuche."},{"title":"Priorisieren und automatisieren","text":"Ordne Fälle nach Auswirkung und Dringlichkeit. Eine einfache Anfrage kann warten, ein produktionskritischer Ausfall braucht einen anderen Weg."},{"title":"SLA, Transparenz und Reporting","text":"SLA-Zeiten schaffen Verbindlichkeit. Berücksichtige vereinbarte Arbeitszeiten und Eskalationen; ein Kundenportal kann den Bearbeitungsstand für Kunden sichtbar machen."}]},{"t":"task","label":"Deine Lernübung","title":"Eine Ticket-Pipeline entwerfen","goals":["Beschreibe für jeden Status ein Eintritts- und Austrittskriterium.","Lege eine Regel für Priorität und Zuständigkeit fest.","Plane eine Erinnerung für Fälle, die auf den Kunden warten."]}]}]},"2.7.13":{"hero":{"eyebrow":"Kapitel 2.7.13 · Lektion 13","title":"Wissensdatenbank & Self-Service","desc":"Du machst Antworten auffindbar und pflegst Hilfeinhalte als Teil des Serviceprozesses.","chips":["Modul 2 · Account Management & Customer Support","Lektion + Wissenscheck"]},"sections":[{"eyebrow":"Abschnitt 01","title":"Mit häufigen Fragen anfangen","pill":"01 · Mit häufigen Fragen anfangen","blocks":[{"t":"lead","text":"Eine Wissensdatenbank bündelt Antworten, Anleitungen und Hilfen. Wähle Themen aus tatsächlichen wiederkehrenden Tickets und Suchfragen, statt die interne Organisationsstruktur abzubilden."},{"t":"note","text":"Self-Service soll Kunden ermöglichen, Routineanliegen selbst zu lösen. Wenn das nicht gelingt, bleibt ein verständlicher Kontaktweg zum Support verfügbar."}]},{"eyebrow":"Abschnitt 02","title":"Einen brauchbaren Artikel schreiben","pill":"02 · Einen brauchbaren Artikel schreiben","blocks":[{"t":"lead","text":"Ein guter Artikel nennt zuerst das Problem und das erwartete Ergebnis. Er erklärt Voraussetzungen und führt in überschaubaren Schritten zur Lösung."},{"t":"cards","cols":2,"items":[{"title":"Klarer Titel","text":"Nutze die Frage oder Begriffe, mit denen Kunden suchen."},{"title":"Prüfbare Schritte","text":"Eine Handlung je Schritt, passende Abbildungen und ein erkennbarer Abschluss."},{"title":"Hilfe bei Fehlern","text":"Erkläre, was bei einem abweichenden Ergebnis zu tun ist."},{"title":"Zugängliche Sprache","text":"Vermeide unnötige Fachbegriffe und beschreibe Bilder verständlich."}]}]},{"eyebrow":"Abschnitt 03","title":"Auffindbarkeit und Pflege","pill":"03 · Auffindbarkeit und Pflege","blocks":[{"t":"lead","text":"Kategorien, Suche und verwandte Artikel helfen beim Finden. Halte öffentliche Kundenhilfe und interne Arbeitsanweisungen passend getrennt."},{"t":"note","text":"Jeder Artikel braucht eine Zuständigkeit und regelmäßige Prüfung. Bei Produktänderungen aktualisiert ihr die betroffenen Schritte; ein alter Screenshot kann eine ansonsten richtige Anleitung unbrauchbar machen."}]},{"eyebrow":"Abschnitt 04","title":"Wirksamkeit prüfen","pill":"04 · Wirksamkeit prüfen","blocks":[{"t":"lead","text":"Beobachte Suchbegriffe ohne Treffer, hilfreiche oder nicht hilfreiche Bewertungen und wiederkehrende Tickets zum Thema. Viele Aufrufe allein beweisen keine gelösten Probleme."},{"t":"note","text":"Bots können auf passende Artikel verweisen. Prüfe, ob der Inhalt das Anliegen beantwortet und ob bei Bedarf eine Person übernehmen kann."}]},{"eyebrow":"Zusammenfassung","title":"Recap & Aufgabe","pill":"Recap & Aufgabe","blocks":[{"t":"cards","cols":2,"items":[{"title":"Mit häufigen Fragen anfangen","text":"Eine Wissensdatenbank bündelt Antworten, Anleitungen und Hilfen. Wähle Themen aus tatsächlichen wiederkehrenden Tickets und Suchfragen, statt die interne Organisationsstruktur abzubilden."},{"title":"Einen brauchbaren Artikel schreiben","text":"Ein guter Artikel nennt zuerst das Problem und das erwartete Ergebnis. Er erklärt Voraussetzungen und führt in überschaubaren Schritten zur Lösung."},{"title":"Auffindbarkeit und Pflege","text":"Kategorien, Suche und verwandte Artikel helfen beim Finden. Halte öffentliche Kundenhilfe und interne Arbeitsanweisungen passend getrennt."},{"title":"Wirksamkeit prüfen","text":"Beobachte Suchbegriffe ohne Treffer, hilfreiche oder nicht hilfreiche Bewertungen und wiederkehrende Tickets zum Thema. Viele Aufrufe allein beweisen keine gelösten Probleme."}]},{"t":"task","label":"Deine Lernübung","title":"Eine Hilfeanleitung planen","goals":["Wähle eine wiederkehrende Frage aus dem Servicealltag.","Skizziere Titel, Voraussetzungen, Lösungsschritte und Ergebnisprüfung.","Lege Pflegeverantwortung und einen Weg zum persönlichen Support fest."]}]},{"eyebrow":"Projektarchiv","title":"LeadPilot-Projektdateien","pill":"Projektarchiv","blocks":[{"t":"button","label":"2.7.13 Wissensdatenbank & Self-Service - Aufgabe 3B Artikel mit Callout-Box","href":"assets/leadpilot/lektionen/2.7.13/2.7.13 Wissensdatenbank & Self-Service - Aufgabe 3B Artikel mit Callout-Box.pdf","download":false,"resourceLabel":"LeadPilot · PDF","sub":"Fiktives Unternehmensprojekt"},{"t":"button","label":"2.7.13 Wissensdatenbank & Self-Service - Lösungen","href":"assets/leadpilot/lektionen/2.7.13/2.7.13 Wissensdatenbank & Self-Service - Lösungen.pdf","download":false,"resourceLabel":"LeadPilot · PDF","sub":"Fiktives Unternehmensprojekt"}]}]},"2.7.14":{"hero":{"eyebrow":"Kapitel 2.7.14 · Lektion 14","title":"Kundenfeedback, Erfolgsmessung & Kundenbindung","desc":"Du wählst passende Feedbackgrößen und verbindest Rückmeldungen mit konkreten Verbesserungen.","chips":["Modul 2 · Account Management & Customer Support","Lektion + Wissenscheck"]},"sections":[{"eyebrow":"Abschnitt 01","title":"Den Feedback-Kreis schließen","pill":"01 · Den Feedback-Kreis schließen","blocks":[{"t":"lead","text":"Sammeln → auswerten → handeln → zurückmelden: Erst wenn Kunden erfahren, was aus ihrer Rückmeldung geworden ist, entsteht ein geschlossener Feedback-Kreis."},{"t":"note","text":"Verknüpfe Beschwerden mit einer Ursache, einer verantwortlichen Person und einer Entscheidung. Reine Umfrageauswertung verändert das Kundenerlebnis noch nicht."}]},{"eyebrow":"Abschnitt 02","title":"CSAT, NPS und CES unterscheiden","pill":"02 · CSAT, NPS und CES unterscheiden","blocks":[{"t":"lead","text":"Die Messgrößen beantworten verschiedene Fragen. Wähle sie passend zum Anlass und dokumentiere Skala, Zeitraum und Zahl der Antworten."},{"t":"table","head":["Messgröße","Frage dahinter","Einordnung"],"rows":[["CSAT","Wie zufrieden warst du mit dieser Interaktion?","Situative Zufriedenheit"],["NPS","Wie wahrscheinlich ist eine Weiterempfehlung?","Weiterempfehlungsbereitschaft, Skala 0–10"],["CES","Wie leicht ließ sich dein Anliegen lösen?","Wahrgenommener Aufwand; Skalenrichtung vorher festlegen"]]}]},{"eyebrow":"Abschnitt 03","title":"NPS richtig berechnen","pill":"03 · NPS richtig berechnen","blocks":[{"t":"lead","text":"Promotoren geben 9–10, Detraktoren 0–6 und Passive 7–8 Punkte. NPS = Anteil Promotoren minus Anteil Detraktoren in Prozentpunkten. Der Wertebereich reicht von −100 bis +100."},{"t":"note","text":"Bei 60 Promotoren, 25 Passiven und 15 Detraktoren unter 100 Antworten beträgt der NPS +45. Passive zählen zur Gesamtzahl der gültigen Antworten, werden aber in keiner der beiden Gruppen addiert."}]},{"eyebrow":"Abschnitt 04","title":"Umsatzbindung lesen","pill":"04 · Umsatzbindung lesen","blocks":[{"t":"lead","text":"GRR = (Startumsatz − Kündigungen − Reduktionen) / Startumsatz. NRR ergänzt im Zähler den zusätzlichen Umsatz aus bestehenden Kunden. Verwende denselben Zeitraum und dieselbe Ausgangskundengruppe."},{"t":"note","text":"Beispielrechnung: 100.000 € Startumsatz, 5.000 € Verlust und 10.000 € Expansion ergeben 95 % GRR und 105 % NRR. Expansion kann Verluste überdecken; lies deshalb beide Werte zusammen."}]},{"eyebrow":"Zusammenfassung","title":"Recap & Aufgabe","pill":"Recap & Aufgabe","blocks":[{"t":"cards","cols":2,"items":[{"title":"Den Feedback-Kreis schließen","text":"Sammeln → auswerten → handeln → zurückmelden: Erst wenn Kunden erfahren, was aus ihrer Rückmeldung geworden ist, entsteht ein geschlossener Feedback-Kreis."},{"title":"CSAT, NPS und CES unterscheiden","text":"Die Messgrößen beantworten verschiedene Fragen. Wähle sie passend zum Anlass und dokumentiere Skala, Zeitraum und Zahl der Antworten."},{"title":"NPS richtig berechnen","text":"Promotoren geben 9–10, Detraktoren 0–6 und Passive 7–8 Punkte. NPS = Anteil Promotoren minus Anteil Detraktoren in Prozentpunkten. Der Wertebereich reicht von −100 bis +100."},{"title":"Umsatzbindung lesen","text":"GRR = (Startumsatz − Kündigungen − Reduktionen) / Startumsatz. NRR ergänzt im Zähler den zusätzlichen Umsatz aus bestehenden Kunden. Verwende denselben Zeitraum und dieselbe Ausgangskundengruppe."}]},{"t":"task","label":"Deine Lernübung","title":"Feedback in eine Maßnahme übersetzen","goals":["Wähle CSAT, NPS oder CES für einen konkreten Anlass und begründe die Wahl.","Berechne einen NPS mit allen gültigen Antworten im Nenner.","Beschreibe eine Verbesserung und wie du den Kunden darüber informierst."]}]}]},"2.7.15":{"hero":{"eyebrow":"Kapitel 2.7.15 · Lektion 15","title":"HubSpot Service Hub Prüfungsvorbereitung","desc":"Du verbindest Help Desk, Self-Service und Feedback zu einem durchgängigen Servicefall.","chips":["Modul 2 · Account Management & Customer Support","Lektion + Wissenscheck"]},"sections":[{"eyebrow":"Abschnitt 01","title":"Den gesamten Fall verstehen","pill":"01 · Den gesamten Fall verstehen","blocks":[{"t":"lead","text":"Für die Wiederholung verknüpfst du die Bausteine: Anfrage aufnehmen, priorisieren, zuweisen, bearbeiten und nachvollziehbar abschließen. Danach fließt das Gelernte in Prozesse und Inhalte zurück."},{"t":"note","text":"Diese Lektion bereitet mit Kurswissen auf die Themen vor. Sie verspricht keine bestimmte Zahl aktueller Prüfungsfragen und ersetzt keine offiziellen Prüfungsbedingungen."}]},{"eyebrow":"Abschnitt 02","title":"Den richtigen Baustein wählen","pill":"02 · Den richtigen Baustein wählen","blocks":[{"t":"lead","text":"Inbox bündelt Kommunikation; Ticketing verfolgt einen Fall; Wissensdatenbank hilft beim eigenständigen Lösen; Kundenportal macht eigene Fälle nachvollziehbar."},{"t":"cards","cols":2,"items":[{"title":"SLA","text":"Messbares Serviceziel für Reaktion oder Lösung."},{"title":"Triage","text":"Einstufung und Routing vor der Bearbeitung."},{"title":"Troubleshooting","text":"Fehlerbild eingrenzen, Ursache prüfen und Lösung testen."},{"title":"Automatisierung","text":"Bekannte Regeln für Zuweisung, Erinnerung und Eskalation umsetzen."}]}]},{"eyebrow":"Abschnitt 03","title":"Feedback und Wissen verbinden","pill":"03 · Feedback und Wissen verbinden","blocks":[{"t":"lead","text":"CSAT bewertet eine Interaktion, CES den Aufwand, NPS die Weiterempfehlungsbereitschaft. Offene Antworten erklären häufig besser als ein Score allein, was du verbessern solltest."},{"t":"note","text":"Eine Closed-Loop-Schleife endet mit einer Rückmeldung zum ergriffenen Schritt. Wiederkehrende Fragen werden zu gepflegten Wissensartikeln mit einem Weg zu persönlicher Hilfe."}]},{"eyebrow":"Abschnitt 04","title":"Mit Fällen statt Stichworten üben","pill":"04 · Mit Fällen statt Stichworten üben","blocks":[{"t":"lead","text":"Beispiel: Eine Kundin findet einen Artikel, kommt aber nicht weiter. Der Support übernimmt den Kontext, legt ein priorisiertes Ticket an, löst das Problem und verbessert den Artikel."},{"t":"note","text":"Prüfe bei jeder Auswahlfrage: Welches Ziel hat der Kunde? Welcher Prozessschritt ist gemeint? Welche Antwort verbessert den Fall tatsächlich?"}]},{"eyebrow":"Zusammenfassung","title":"Recap & Aufgabe","pill":"Recap & Aufgabe","blocks":[{"t":"cards","cols":2,"items":[{"title":"Den gesamten Fall verstehen","text":"Für die Wiederholung verknüpfst du die Bausteine: Anfrage aufnehmen, priorisieren, zuweisen, bearbeiten und nachvollziehbar abschließen. Danach fließt das Gelernte in Prozesse und Inhalte zurück."},{"title":"Den richtigen Baustein wählen","text":"Inbox bündelt Kommunikation; Ticketing verfolgt einen Fall; Wissensdatenbank hilft beim eigenständigen Lösen; Kundenportal macht eigene Fälle nachvollziehbar."},{"title":"Feedback und Wissen verbinden","text":"CSAT bewertet eine Interaktion, CES den Aufwand, NPS die Weiterempfehlungsbereitschaft. Offene Antworten erklären häufig besser als ein Score allein, was du verbessern solltest."},{"title":"Mit Fällen statt Stichworten üben","text":"Beispiel: Eine Kundin findet einen Artikel, kommt aber nicht weiter. Der Support übernimmt den Kontext, legt ein priorisiertes Ticket an, löst das Problem und verbessert den Artikel."}]},{"t":"task","label":"Deine Lernübung","title":"Einen Servicefall erklären","goals":["Beschreibe die Zusammenarbeit von Inbox und Ticket-Pipeline.","Ergänze Self-Service, Eskalation und Feedback zu einem vollständigen Ablauf.","Begründe, welchen Report du zur Verbesserung nutzen würdest."]}]}]},"2.8.1":{"hero":{"eyebrow":"Kapitel 2.8.1 · Lektion 1","title":"Grundlagen der Verkaufspräsentation","desc":"Du legst das Fundament für einen Kunden-Pitch mit einer klaren Entscheidung am Ende.","chips":["Modul 2 · Kunden-Pitch","Lektion + Wissenscheck"]},"sections":[{"eyebrow":"Abschnitt 01","title":"Ein Pitch braucht ein Ziel","pill":"01 · Ein Pitch braucht ein Ziel","blocks":[{"t":"lead","text":"Ein Pitch will eine Reaktion auslösen. Der Kunden-Pitch zielt auf einen konkreten nächsten Schritt im Verkaufsprozess; ein Investoren-Pitch verfolgt eine andere Entscheidung."},{"t":"note","text":"Für die Kurswoche planst du einen Kunden-Pitch von rund fünf Minuten. Inhalt, Folien und Auftritt müssen dieselbe Botschaft tragen."}]},{"eyebrow":"Abschnitt 02","title":"Publikum vor Produkt","pill":"02 · Publikum vor Produkt","blocks":[{"t":"lead","text":"Sammle Unternehmensidee, Hero Statement, ICP, Buyer Persona und Nutzenargumente in deinem Pitch-Dossier. Bewerte jeden Baustein mit Grün, Gelb oder Rot und notiere, was noch fehlt."},{"t":"note","text":"Vertiefe die Persona: Alltag, Ziele, Entscheidungsumfeld, konkrete Probleme und die Folgen dahinter. Ein fiktives Persona-Zitat bleibt als solches erkennbar und wird nicht als Kundeninterview ausgegeben."}]},{"eyebrow":"Abschnitt 03","title":"Vom Feature zum Nutzen","pill":"03 · Vom Feature zum Nutzen","blocks":[{"t":"lead","text":"Baue eine Problem–Feature–Nutzen-Tabelle. Die rechte Spalte erklärt in Kundensprache, was sich im Alltag verbessert. Wähle die beiden stärksten Argumente für den Pitch."},{"t":"table","head":["Problem","Funktion im Projektkonzept","Möglicher Nutzen"],"rows":[["Messekontakte bleiben liegen","Verantwortlicher und fällige Aufgabe","Nachverfolgung wird sichtbar und verbindlich"],["Verteilte Vertriebsinformationen","Gemeinsame Pipeline","Weniger manuelles Zusammentragen für die Vorschau"]]}]},{"eyebrow":"Abschnitt 04","title":"Kernbotschaft und CTA","pill":"04 · Kernbotschaft und CTA","blocks":[{"t":"lead","text":"Der Ablauf führt über Einstieg, Problem, Lösung, Nutzen und Beweis zu Vorgehen, Angebot und Call-to-Action. Die Kernbotschaft verdichtet den Nutzen in einem Satz."},{"t":"note","text":"Ein CTA nennt einen konkreten nächsten Schritt: Was soll die Person tun, mit wem und wann? „Melden Sie sich bei Interesse“ lässt zu viel offen."}]},{"eyebrow":"Zusammenfassung","title":"Recap & Aufgabe","pill":"Recap & Aufgabe","blocks":[{"t":"cards","cols":2,"items":[{"title":"Ein Pitch braucht ein Ziel","text":"Ein Pitch will eine Reaktion auslösen. Der Kunden-Pitch zielt auf einen konkreten nächsten Schritt im Verkaufsprozess; ein Investoren-Pitch verfolgt eine andere Entscheidung."},{"title":"Publikum vor Produkt","text":"Sammle Unternehmensidee, Hero Statement, ICP, Buyer Persona und Nutzenargumente in deinem Pitch-Dossier. Bewerte jeden Baustein mit Grün, Gelb oder Rot und notiere, was noch fehlt."},{"title":"Vom Feature zum Nutzen","text":"Baue eine Problem–Feature–Nutzen-Tabelle. Die rechte Spalte erklärt in Kundensprache, was sich im Alltag verbessert. Wähle die beiden stärksten Argumente für den Pitch."},{"title":"Kernbotschaft und CTA","text":"Der Ablauf führt über Einstieg, Problem, Lösung, Nutzen und Beweis zu Vorgehen, Angebot und Call-to-Action. Die Kernbotschaft verdichtet den Nutzen in einem Satz."}]},{"t":"task","label":"Deine Lernübung","title":"Deinen Pitch vorbereiten","goals":["Prüfe deine vorhandenen Bausteine mit einer Ampel.","Formuliere zwei Nutzenargumente aus Sicht der Persona.","Schreibe eine Kernbotschaft und einen passenden nächsten Schritt."]}]},{"eyebrow":"Projektarchiv","title":"LeadPilot-Projektdateien","pill":"Projektarchiv","blocks":[{"t":"button","label":"2.8.1 Grundlagen der Verkaufspräsentation - Lösungen.docx","href":"assets/leadpilot/lektionen/2.8.1/2.8.1 Grundlagen der Verkaufspräsentation - Lösungen.docx.pdf","download":false,"resourceLabel":"LeadPilot · PDF","sub":"Fiktives Unternehmensprojekt"},{"t":"button","label":"2.8.1 Masterplan Pitch Day (16.10.2026)","href":"assets/leadpilot/lektionen/2.8.1/2.8.1 Masterplan Pitch Day (16.10.2026).md","download":true,"resourceLabel":"LeadPilot · MD","sub":"Fiktives Unternehmensprojekt"},{"t":"button","label":"Mittel (Luftaufnahme des Weidner-Industriecampus)","href":"assets/leadpilot/lektionen/2.8.1/Mittel (Luftaufnahme des Weidner-Industriecampus).png","download":false,"resourceLabel":"LeadPilot · PNG","sub":"Fiktives Unternehmensprojekt"},{"t":"button","label":"Mittel (Professionelles Porträt im modernen Büro)","href":"assets/leadpilot/lektionen/2.8.1/Mittel (Professionelles Porträt im modernen Büro).png","download":false,"resourceLabel":"LeadPilot · PNG","sub":"Fiktives Unternehmensprojekt"},{"t":"button","label":"Mittel (Souveräner Manager im modernen Büro)","href":"assets/leadpilot/lektionen/2.8.1/Mittel (Souveräner Manager im modernen Büro).png","download":false,"resourceLabel":"LeadPilot · PNG","sub":"Fiktives Unternehmensprojekt"}]}]},"2.8.2":{"hero":{"eyebrow":"Kapitel 2.8.2 · Lektion 2","title":"Die Gestaltung deiner Botschaft","desc":"Du baust mit Situation, Complication und Resolution eine Geschichte, in der sich dein Kunde wiedererkennt.","chips":["Modul 2 · Kunden-Pitch","Lektion + Wissenscheck"]},"sections":[{"eyebrow":"Abschnitt 01","title":"Die Situation setzt den Rahmen","pill":"01 · Die Situation setzt den Rahmen","blocks":[{"t":"lead","text":"Beschreibe die Ausgangslage knapp: Wer will welches Ziel erreichen, und wie sieht der Alltag heute aus? Erzähle nur, was das folgende Problem verständlich macht."},{"t":"note","text":"Der Kunde ist die Hauptperson. Deine Unternehmensgeschichte ist nur relevant, wenn sie zur anstehenden Entscheidung beiträgt."}]},{"eyebrow":"Abschnitt 02","title":"Die Complication macht das Hindernis sichtbar","pill":"02 · Die Complication macht das Hindernis sichtbar","blocks":[{"t":"lead","text":"Zeige das eine Problem, das den Kunden vom Ziel trennt. Erkläre seine Folgen konkret, ohne unbelegte Zahlen oder künstliche Dramatik."},{"t":"note","text":"Im Fall Weidner stehen regelmäßigen Messegesprächen verteilte Listen und unklare Zuständigkeiten gegenüber. So entsteht ein nachvollziehbarer Anlass für Veränderung."}]},{"eyebrow":"Abschnitt 03","title":"Die Resolution beantwortet das Problem","pill":"03 · Die Resolution beantwortet das Problem","blocks":[{"t":"lead","text":"Die Lösung muss auf das zuvor beschriebene Hindernis passen. Verbinde Funktion und Nutzen; neue Produktdetails ohne Bezug zur Geschichte stören den roten Faden."},{"t":"flow","cols":2,"steps":[{"num":"01","title":"Situation","text":"Ein Vertriebsteam gewinnt Kontakte auf mehreren Messen."},{"num":"02","title":"Complication","text":"Nach der Übergabe bleibt bei einem Teil unklar, wer nachfasst."},{"num":"03","title":"Resolution","text":"Jeder Kontakt erhält im CRM einen Verantwortlichen und einen fälligen Schritt."},{"num":"04","title":"Handlungsimpuls","text":"Den Ablauf mit der eigenen Liste in einer Demo prüfen."}]}]},{"eyebrow":"Abschnitt 04","title":"Vom SCR zum gesprochenen Drehbuch","pill":"04 · Vom SCR zum gesprochenen Drehbuch","blocks":[{"t":"lead","text":"Formuliere zuerst je einen Satz für S, C und R. Baue dann Einstieg, Nutzenbeleg, Angebot und CTA um diesen Kern und lies den Text laut."},{"t":"note","text":"Metaphern können helfen, ersetzen aber keine Erklärung. Kürze Vorgeschichte und Funktionslisten; prüfe, ob jede Passage die nächste vorbereitet."}]},{"eyebrow":"Zusammenfassung","title":"Recap & Aufgabe","pill":"Recap & Aufgabe","blocks":[{"t":"cards","cols":2,"items":[{"title":"Die Situation setzt den Rahmen","text":"Beschreibe die Ausgangslage knapp: Wer will welches Ziel erreichen, und wie sieht der Alltag heute aus? Erzähle nur, was das folgende Problem verständlich macht."},{"title":"Die Complication macht das Hindernis sichtbar","text":"Zeige das eine Problem, das den Kunden vom Ziel trennt. Erkläre seine Folgen konkret, ohne unbelegte Zahlen oder künstliche Dramatik."},{"title":"Die Resolution beantwortet das Problem","text":"Die Lösung muss auf das zuvor beschriebene Hindernis passen. Verbinde Funktion und Nutzen; neue Produktdetails ohne Bezug zur Geschichte stören den roten Faden."},{"title":"Vom SCR zum gesprochenen Drehbuch","text":"Formuliere zuerst je einen Satz für S, C und R. Baue dann Einstieg, Nutzenbeleg, Angebot und CTA um diesen Kern und lies den Text laut."}]},{"t":"task","label":"Deine Lernübung","title":"Eine SCR-Geschichte schreiben","goals":["Formuliere Situation, Complication und Resolution jeweils in einem Satz.","Prüfe, ob das Kundenproblem vor der Produktvorstellung klar ist.","Lies deine Story laut und kürze Sätze ohne Beitrag zur Entscheidung."]}]},{"eyebrow":"Projektarchiv","title":"LeadPilot-Projektdateien","pill":"Projektarchiv","blocks":[{"t":"button","label":"2.8.2 Die Gestaltung deiner Botschaft - Lösungen","href":"assets/leadpilot/lektionen/2.8.2/2.8.2 Die Gestaltung deiner Botschaft - Lösungen.pdf","download":false,"resourceLabel":"LeadPilot · PDF","sub":"Fiktives Unternehmensprojekt"}]}]},"2.8.3":{"hero":{"eyebrow":"Kapitel 2.8.3 · Lektion 3","title":"Gestaltung der Präsentation mit Pitch","desc":"Du übersetzt dein Drehbuch in ein fokussiertes Storyboard und lesbare Folien.","chips":["Modul 2 · Kunden-Pitch","Lektion + Wissenscheck"]},"sections":[{"eyebrow":"Abschnitt 01","title":"Erst Storyboard, dann Gestaltung","pill":"01 · Erst Storyboard, dann Gestaltung","blocks":[{"t":"lead","text":"Teile das Drehbuch in Folienmomente entlang der Geschichte. Das Task Sheet arbeitet mit ungefähr acht bis zehn Momenten als Planungshilfe; entscheidend bleibt die Verständlichkeit in der verfügbaren Zeit."},{"t":"note","text":"Notiere je Folie die Kernaussage, den gesprochenen Inhalt und eine passende Visualisierung. Eine Folie soll eine Botschaft tragen."}]},{"eyebrow":"Abschnitt 02","title":"Action Titles führen durch die Geschichte","pill":"02 · Action Titles führen durch die Geschichte","blocks":[{"t":"lead","text":"Ein Action Title formuliert die Aussage, statt nur das Thema zu nennen. „Jede dritte Messeanfrage bleibt ohne Anruf“ erklärt mehr als „Problem“."},{"t":"note","text":"Lies nur die Überschriften hintereinander. Bleibt der rote Faden erkennbar, unterstützt das Deck deinen Vortrag. Zahlen und Aussagen müssen zu den Unterlagen passen."}]},{"eyebrow":"Abschnitt 03","title":"Lesbarkeit und einheitliche Regeln","pill":"03 · Lesbarkeit und einheitliche Regeln","blocks":[{"t":"lead","text":"Nutze wenige Schriften, eine begrenzte Farbpalette und deutliche Kontraste. Freie Flächen trennen Inhalte und führen den Blick; sie müssen nicht gefüllt werden."},{"t":"cards","cols":2,"items":[{"title":"Text reduzieren","text":"Sprechtext gehört in Notizen. Auf die Folie kommen Aussage und Beleg."},{"title":"Visuals passend wählen","text":"Zeige Prozess, Vergleich oder Zahl so, dass die Botschaft schneller verständlich wird."},{"title":"Konsistent bleiben","text":"Gleiche Abstände, Überschriften und Bildstile schaffen Orientierung."},{"title":"Auf Zielgröße prüfen","text":"Kontrolliere die Folien in der tatsächlich geteilten Bildschirmansicht."}]}]},{"eyebrow":"Abschnitt 04","title":"Im Tool bauen und prüfen","pill":"04 · Im Tool bauen und prüfen","blocks":[{"t":"lead","text":"Pitch ist im Kurs das vorgesehene Präsentationswerkzeug. Die Gestaltungsregeln lassen sich auch in einem vorhandenen PowerPoint-Deck anwenden."},{"t":"note","text":"Prüfe Export, Reihenfolge und Darstellung vor dem Einsatz. Die vollständigen Projektdecks bleiben im Portal als Originale verfügbar, damit auch spätere Bearbeitung möglich ist."}]},{"eyebrow":"Zusammenfassung","title":"Recap & Aufgabe","pill":"Recap & Aufgabe","blocks":[{"t":"cards","cols":2,"items":[{"title":"Erst Storyboard, dann Gestaltung","text":"Teile das Drehbuch in Folienmomente entlang der Geschichte. Das Task Sheet arbeitet mit ungefähr acht bis zehn Momenten als Planungshilfe; entscheidend bleibt die Verständlichkeit in der verfügbaren Zeit."},{"title":"Action Titles führen durch die Geschichte","text":"Ein Action Title formuliert die Aussage, statt nur das Thema zu nennen. „Jede dritte Messeanfrage bleibt ohne Anruf“ erklärt mehr als „Problem“."},{"title":"Lesbarkeit und einheitliche Regeln","text":"Nutze wenige Schriften, eine begrenzte Farbpalette und deutliche Kontraste. Freie Flächen trennen Inhalte und führen den Blick; sie müssen nicht gefüllt werden."},{"title":"Im Tool bauen und prüfen","text":"Pitch ist im Kurs das vorgesehene Präsentationswerkzeug. Die Gestaltungsregeln lassen sich auch in einem vorhandenen PowerPoint-Deck anwenden."}]},{"t":"task","label":"Deine Lernübung","title":"Dein Storyboard prüfen","goals":["Notiere für jede Folie genau eine Kernaussage.","Schreibe thematische Überschriften als Action Titles um.","Kontrolliere Kontrast, Schriftgröße und unnötige Textblöcke."]}]},{"eyebrow":"Projektarchiv","title":"LeadPilot-Projektdateien","pill":"Projektarchiv","blocks":[{"t":"button","label":"2.8.3 Gestaltung der Präsentation mit Pitch - Lösungen","href":"assets/leadpilot/lektionen/2.8.3/2.8.3 Gestaltung der Präsentation mit Pitch - Lösungen.pdf","download":false,"resourceLabel":"LeadPilot · PDF","sub":"Fiktives Unternehmensprojekt"}]}]},"2.8.4":{"hero":{"eyebrow":"Kapitel 2.8.4 · Lektion 4","title":"Präsentationstechniken","desc":"Du bereitest Stimme, Kamera und Technik vor und verbesserst deinen Auftritt anhand einer Aufnahme.","chips":["Modul 2 · Kunden-Pitch","Lektion + Wissenscheck"]},"sections":[{"eyebrow":"Abschnitt 01","title":"Stimme und Tempo bewusst einsetzen","pill":"01 · Stimme und Tempo bewusst einsetzen","blocks":[{"t":"lead","text":"Sprich verständlich und variiere die Betonung an wichtigen Stellen. Pausen geben dem Publikum Zeit, einen Gedanken oder eine Zahl einzuordnen."},{"t":"note","text":"Ein Spickzettel enthält Stichworte statt den ganzen Vortrag. Einstieg, Kernbotschaft und CTA kannst du besonders sorgfältig vorbereiten, damit du an diesen Stellen sicher bist."}]},{"eyebrow":"Abschnitt 02","title":"Präsenz vor der Kamera","pill":"02 · Präsenz vor der Kamera","blocks":[{"t":"lead","text":"Eine aufrechte, entspannte Haltung, sichtbare Gestik und Blick zur Webcam schaffen einen direkten Kontakt. Richte den Bildausschnitt auf Augenhöhe ein."},{"t":"note","text":"Wenig Reaktion im Online-Termin bedeutet nicht automatisch Desinteresse. Stelle eine gezielte Frage oder prüfe kurz, ob das Publikum folgen kann."}]},{"eyebrow":"Abschnitt 03","title":"Raum und Technik vorbereiten","pill":"03 · Raum und Technik vorbereiten","blocks":[{"t":"lead","text":"Prüfe Ton, Kamera, Bildschirmfreigabe und Verbindung. Licht von vorn, ein ruhiger Hintergrund und ausgeschaltete Benachrichtigungen erleichtern die Konzentration."},{"t":"note","text":"Öffne die richtigen Dateien vor dem Termin und halte eine lokale Fassung bereit. Kläre, welche Ansicht die anderen tatsächlich sehen; vertrauliche Notizen bleiben in deiner eigenen Ansicht."}]},{"eyebrow":"Abschnitt 04","title":"Aufnehmen, auswerten, erneut proben","pill":"04 · Aufnehmen, auswerten, erneut proben","blocks":[{"t":"lead","text":"Sprich den Pitch laut und vollständig mit Zeitmessung. Sieh dir Tempo, Füllwörter, Blick, Energie, roten Faden und Länge an. Wähle anschließend drei konkrete Verbesserungen."},{"t":"note","text":"Übe die kritischen Passagen und den Schluss erneut. Friere die finale Fassung nach dem Feinschliff ein, damit du den Vortrag mit genau dieser Version kennst."}]},{"eyebrow":"Zusammenfassung","title":"Recap & Aufgabe","pill":"Recap & Aufgabe","blocks":[{"t":"cards","cols":2,"items":[{"title":"Stimme und Tempo bewusst einsetzen","text":"Sprich verständlich und variiere die Betonung an wichtigen Stellen. Pausen geben dem Publikum Zeit, einen Gedanken oder eine Zahl einzuordnen."},{"title":"Präsenz vor der Kamera","text":"Eine aufrechte, entspannte Haltung, sichtbare Gestik und Blick zur Webcam schaffen einen direkten Kontakt. Richte den Bildausschnitt auf Augenhöhe ein."},{"title":"Raum und Technik vorbereiten","text":"Prüfe Ton, Kamera, Bildschirmfreigabe und Verbindung. Licht von vorn, ein ruhiger Hintergrund und ausgeschaltete Benachrichtigungen erleichtern die Konzentration."},{"title":"Aufnehmen, auswerten, erneut proben","text":"Sprich den Pitch laut und vollständig mit Zeitmessung. Sieh dir Tempo, Füllwörter, Blick, Energie, roten Faden und Länge an. Wähle anschließend drei konkrete Verbesserungen."}]},{"t":"task","label":"Deine Lernübung","title":"Deine Generalprobe durchführen","goals":["Nimm einen vollständigen Durchlauf auf und miss die Zeit.","Notiere drei konkrete Verbesserungen mit Fundstelle.","Übe Einstieg und CTA erneut und prüfe die geteilte Ansicht."]}]},{"eyebrow":"Projektarchiv","title":"LeadPilot-Projektdateien","pill":"Projektarchiv","blocks":[{"t":"button","label":"2.8.4 Präsentationstechniken - Lösungen","href":"assets/leadpilot/lektionen/2.8.4/2.8.4 Präsentationstechniken - Lösungen.pdf","download":false,"resourceLabel":"LeadPilot · PDF","sub":"Fiktives Unternehmensprojekt"}]}]},"2.8.5":{"hero":{"eyebrow":"Kapitel 2.8.5 · Lektion 5","title":"Pitch Day: Präsentieren & Feedback","desc":"Du nutzt zwei Pitch-Runden, um Rückmeldungen direkt in einen besseren zweiten Auftritt zu übersetzen.","chips":["Modul 2 · Kunden-Pitch","Lektion + Wissenscheck"]},"sections":[{"eyebrow":"Abschnitt 01","title":"Zwei Runden mit anderem Publikum","pill":"01 · Zwei Runden mit anderem Publikum","blocks":[{"t":"lead","text":"Laut Task Sheet hältst du deinen Kunden-Pitch zweimal in unterschiedlich zusammengesetzten Vierergruppen. Pro Pitch sind etwa fünf Minuten vorgesehen; danach folgen kurze Rückmeldungen."},{"t":"note","text":"Notiere das Feedback aus Runde 1 und setze die wichtigsten Punkte in Runde 2 bewusst um. Eine Aufnahme ist optional und kann den Vergleich mit der Generalprobe unterstützen."}]},{"eyebrow":"Abschnitt 02","title":"Mit gemeinsamen Kriterien beobachten","pill":"02 · Mit gemeinsamen Kriterien beobachten","blocks":[{"t":"lead","text":"Der Feedbackbogen betrachtet roten Faden, Story und Kundenbezug, Foliengestaltung, Auftritt und Call-to-Action. Er benennt außerdem zwei Stärken und zwei Verbesserungsmöglichkeiten."},{"t":"note","text":"Beobachte konkrete Stellen: War das Kundenproblem vor der Produktvorstellung klar? Konnte man die Folie sofort erfassen? Stand am Ende ein verständlicher nächster Schritt?"}]},{"eyebrow":"Abschnitt 03","title":"Feedback als Vorschlag formulieren","pill":"03 · Feedback als Vorschlag formulieren","blocks":[{"t":"lead","text":"Beginne mit Stärken und beschreibe eine beobachtete Wirkung. „Nach dem Persona-Zitat war das Problem verständlich“ hilft mehr als „war gut“."},{"t":"note","text":"Verbesserungen bleiben konkret und umsetzbar: „Lass nach der Umsatzrechnung eine Pause“ statt „Du bist zu hektisch“. Beziehe dich auf Verhalten und Inhalt, nicht auf die Person."}]},{"eyebrow":"Abschnitt 04","title":"Die Entwicklung festhalten","pill":"04 · Die Entwicklung festhalten","blocks":[{"t":"lead","text":"Halte im Dossier fest, was zwischen den Runden besser wurde, welche Rückmeldung am meisten half und welche Stärke du in den Team-Pitch mitnimmst."},{"t":"note","text":"Die Lektion beruht auf dem vorhandenen Task Sheet; ein eigener Foliensatz zu 2.8.5 liegt nicht vor. Der zusätzliche Portalabschluss 2.8.6 sammelt das finale Kunden-Pitch-Material."}]},{"eyebrow":"Zusammenfassung","title":"Recap & Aufgabe","pill":"Recap & Aufgabe","blocks":[{"t":"cards","cols":2,"items":[{"title":"Zwei Runden mit anderem Publikum","text":"Laut Task Sheet hältst du deinen Kunden-Pitch zweimal in unterschiedlich zusammengesetzten Vierergruppen. Pro Pitch sind etwa fünf Minuten vorgesehen; danach folgen kurze Rückmeldungen."},{"title":"Mit gemeinsamen Kriterien beobachten","text":"Der Feedbackbogen betrachtet roten Faden, Story und Kundenbezug, Foliengestaltung, Auftritt und Call-to-Action. Er benennt außerdem zwei Stärken und zwei Verbesserungsmöglichkeiten."},{"title":"Feedback als Vorschlag formulieren","text":"Beginne mit Stärken und beschreibe eine beobachtete Wirkung. „Nach dem Persona-Zitat war das Problem verständlich“ hilft mehr als „war gut“."},{"title":"Die Entwicklung festhalten","text":"Halte im Dossier fest, was zwischen den Runden besser wurde, welche Rückmeldung am meisten half und welche Stärke du in den Team-Pitch mitnimmst."}]},{"t":"task","label":"Deine Lernübung","title":"Feedback für die nächste Runde nutzen","goals":["Notiere zwei Stärken und zwei konkrete Verbesserungsvorschläge zu einem Pitch.","Wähle einen Punkt für Runde 2 und beobachte die Wirkung.","Sichere Feedbackbögen und Reflexion im Dossier."]}]}]},"2.8.6":{"hero":{"eyebrow":"Kapitel 2.8.6 · Lektion 6","title":"Pitch-Day 1","desc":"Der Abschluss von 2.8 bündelt deinen fertigen Kunden-Pitch für die Fallstudie Weidner.","chips":["Modul 2 · Kunden-Pitch","Lektion + Wissenscheck"]},"sections":[{"eyebrow":"Abschnitt 01","title":"Das fertige Kunden-Deck","pill":"01 · Das fertige Kunden-Deck","blocks":[{"t":"lead","text":"Hier liegen die Inhalte des Ordners „2.8 Kunden-Pitch“, chronologisch nach 2.8.5. Das vollständige finale Deck ist als PDF verlinkt."},{"t":"note","text":"Der Pitch spricht Jens Hartwig bei Weidner an und führt vom Messekontaktproblem zu Verantwortlichkeit, Follow-up und einem konkreten Demo-Termin. LeadPilot und die gezeigten Kundenfälle sind fiktives Projektmaterial."}]},{"eyebrow":"Abschnitt 02","title":"Die wirtschaftliche Argumentation","pill":"02 · Die wirtschaftliche Argumentation","blocks":[{"t":"lead","text":"Das Kunden-Deck rechnet mit drei Messen, zwei möglichen zusätzlichen Aufträgen je Messe und 25.000 € Erstumsatz pro Auftrag: 3 × 2 × 25.000 € = 150.000 €."},{"t":"note","text":"Diese Rechnung beschreibt mögliches Potenzial unter Annahmen. Sie ist weder ein nachgewiesener Verlust noch eine zugesicherte Umsatzsteigerung. Auch die im Deck gezeigte Kundengeschichte ist als Bestandteil der Fallstudie einzuordnen."}]},{"eyebrow":"Abschnitt 03","title":"Angebot und nächster Schritt","pill":"03 · Angebot und nächster Schritt","blocks":[{"t":"lead","text":"Das Deck zeigt für sieben Nutzer 343 € monatlich im Starter- und 623 € im Growth-Szenario. Diese historischen Fallpreise sind Material des Projekts und kein aktuelles Marktangebot."},{"t":"note","text":"Die Geschichte endet mit einer eigenen Messe-Liste als Grundlage für eine 30-minütige Demo und einen anschließenden 14-Tage-Teamtest. Prüfe, ob dein Vortrag genau auf diesen Schritt hinarbeitet."}]},{"eyebrow":"Abschnitt 04","title":"Mit dem Pitch-Cockpit arbeiten","pill":"04 · Mit dem Pitch-Cockpit arbeiten","blocks":[{"t":"lead","text":"Das Pitch-Cockpit ergänzt das Deck als lokales HTML-Werkzeug. Öffne es zur Vorbereitung und halte die finale Präsentation daneben bereit."},{"t":"note","text":"Prüfe vor dem Vortrag Deck-Version, Zeit und CTA. Bewahre die vollständigen Unterlagen zusammen mit den Feedbackbögen aus 2.8.5 auf."}]},{"eyebrow":"Zusammenfassung","title":"Recap & Aufgabe","pill":"Recap & Aufgabe","blocks":[{"t":"cards","cols":2,"items":[{"title":"Das fertige Kunden-Deck","text":"Hier liegen die Inhalte des Ordners „2.8 Kunden-Pitch“, chronologisch nach 2.8.5. Das vollständige finale Deck ist als PDF verlinkt."},{"title":"Die wirtschaftliche Argumentation","text":"Das Kunden-Deck rechnet mit drei Messen, zwei möglichen zusätzlichen Aufträgen je Messe und 25.000 € Erstumsatz pro Auftrag: 3 × 2 × 25.000 € = 150.000 €."},{"title":"Angebot und nächster Schritt","text":"Das Deck zeigt für sieben Nutzer 343 € monatlich im Starter- und 623 € im Growth-Szenario. Diese historischen Fallpreise sind Material des Projekts und kein aktuelles Marktangebot."},{"title":"Mit dem Pitch-Cockpit arbeiten","text":"Das Pitch-Cockpit ergänzt das Deck als lokales HTML-Werkzeug. Öffne es zur Vorbereitung und halte die finale Präsentation daneben bereit."}]},{"t":"task","label":"Deine Lernübung","title":"Deinen Abschluss prüfen","goals":["Öffne das komplette Deck und kontrolliere den Weg vom Problem zum CTA.","Erkläre die 150.000-€-Fallrechnung mit ihren Annahmen.","Halte die wichtigste Verbesserung für den Team-Pitch fest."]}]},{"eyebrow":"Projektarchiv","title":"LeadPilot-Projektdateien","pill":"Projektarchiv","blocks":[{"t":"button","label":"Komplettes Kunden-Pitchdeck ansehen · PDF","href":"assets/leadpilot/pitch/LeadPilot Final Pitch-Deck Weidner.pdf","download":false,"resourceLabel":"LeadPilot · PDF","sub":"Fiktives Unternehmensprojekt"},{"t":"button","label":"Pitch-Cockpit öffnen","href":"assets/leadpilot/pitch/pitch-cockpit.html","download":false,"resourceLabel":"LeadPilot · HTML","sub":"Fiktives Unternehmensprojekt"}]}]},"2.9.1":{"hero":{"eyebrow":"Kapitel 2.9.1 · Lektion 1","title":"Kickoff & Kundenverständnis","desc":"Ihr legt als Team die B2B-Idee, den Zielkunden und das gemeinsame Wertversprechen fest.","chips":["Modul 2 · Team-Pitch","Lektion + Wissenscheck"]},"sections":[{"eyebrow":"Abschnitt 01","title":"Das Team organisiert die Projektwoche","pill":"01 · Das Team organisiert die Projektwoche","blocks":[{"t":"lead","text":"Die Kursaufgabe sieht Teams mit drei bis vier Personen vor. Ihr entwickelt eine B2B-Idee und zeigt im rund 15-minütigen Team-Pitch eine zusammenhängende digitale Vertriebsstrategie mit gleichen Redeanteilen."},{"t":"note","text":"Legt Moderation und Dokumentation fest. Das gemeinsame Dossier sammelt Entscheidungen; das Deck wächst täglich um die passenden Folien."}]},{"eyebrow":"Abschnitt 02","title":"Eine tragfähige Idee auswählen","pill":"02 · Eine tragfähige Idee auswählen","blocks":[{"t":"lead","text":"Sammelt zuerst Kundenprobleme und bewertet anschließend mögliche Lösungen. Prüft, ob das Problem spürbar ist, die Käufer Unternehmen sind und ein relevanter Unterschied zu Alternativen erkennbar wird."},{"t":"note","text":"Die Idee muss in der Projektwoche nachvollziehbar pitchbar sein und vom ganzen Team getragen werden. Ein klar erklärtes Problem ist wertvoller als Originalität ohne Bedarf."}]},{"eyebrow":"Abschnitt 03","title":"ICP und Persona trennen","pill":"03 · ICP und Persona trennen","blocks":[{"t":"lead","text":"Das ICP beschreibt das passende Unternehmen: Branche, Größe, Situation und erkennbaren Fit. Die Persona beschreibt die Person darin mit Alltag, Entscheidungsrolle, Zielen und Problemen."},{"t":"note","text":"Geht über eine Stellenbezeichnung hinaus. Was steht für diese Person auf dem Spiel? Im LeadPilot-Projekt ist Jens Hartwig eine fiktive Vertriebsleiter-Persona, kein dokumentierter realer Kunde."}]},{"eyebrow":"Abschnitt 04","title":"Hero Statement, USP und erste Folien","pill":"04 · Hero Statement, USP und erste Folien","blocks":[{"t":"lead","text":"Ein Hero Statement benennt Zielgruppe, Problem und Nutzen. Der USP erklärt einen für die Persona relevanten Unterschied zu Alternativen, einschließlich des heutigen Status quo wie Excel und E-Mail."},{"t":"note","text":"Zum Start gehören Titel, Persona mit ICP-Zeile, Problem sowie Lösung und Nutzen ins Deck. Produkt und Preismodell werden knapp eingeordnet; die folgenden Tage ergänzen die Vertriebsstrategie."}]},{"eyebrow":"Zusammenfassung","title":"Recap & Aufgabe","pill":"Recap & Aufgabe","blocks":[{"t":"cards","cols":2,"items":[{"title":"Das Team organisiert die Projektwoche","text":"Die Kursaufgabe sieht Teams mit drei bis vier Personen vor. Ihr entwickelt eine B2B-Idee und zeigt im rund 15-minütigen Team-Pitch eine zusammenhängende digitale Vertriebsstrategie mit gleichen Redeanteilen."},{"title":"Eine tragfähige Idee auswählen","text":"Sammelt zuerst Kundenprobleme und bewertet anschließend mögliche Lösungen. Prüft, ob das Problem spürbar ist, die Käufer Unternehmen sind und ein relevanter Unterschied zu Alternativen erkennbar wird."},{"title":"ICP und Persona trennen","text":"Das ICP beschreibt das passende Unternehmen: Branche, Größe, Situation und erkennbaren Fit. Die Persona beschreibt die Person darin mit Alltag, Entscheidungsrolle, Zielen und Problemen."},{"title":"Hero Statement, USP und erste Folien","text":"Ein Hero Statement benennt Zielgruppe, Problem und Nutzen. Der USP erklärt einen für die Persona relevanten Unterschied zu Alternativen, einschließlich des heutigen Status quo wie Excel und E-Mail."}]},{"t":"task","label":"Deine Lernübung","title":"Euer Fundament abstimmen","goals":["Beschreibt die gemeinsame Idee in zwei Sätzen.","Trennt ICP und Persona und kennzeichnet Annahmen.","Formuliert Hero Statement und USP und baut die ersten Folien."]}]},{"eyebrow":"Projektarchiv","title":"LeadPilot-Projektdateien","pill":"Projektarchiv","blocks":[{"t":"button","label":"2.9.1 Recap – Idee, Zielkunde & Wertversprechen - Lösungen","href":"assets/leadpilot/lektionen/2.9.1/2.9.1 Recap – Idee, Zielkunde & Wertversprechen - Lösungen.pdf","download":false,"resourceLabel":"LeadPilot · PDF","sub":"Fiktives Unternehmensprojekt"}]}]},"2.9.2":{"hero":{"eyebrow":"Kapitel 2.9.2 · Lektion 2","title":"Content-Strategie entlang der Customer Journey","desc":"Ihr plant Inhalte für unterschiedliche Entscheidungsphasen und macht daraus konkrete Prototypen.","chips":["Modul 2 · Team-Pitch","Lektion + Wissenscheck"]},"sections":[{"eyebrow":"Abschnitt 01","title":"Jede Phase braucht eine andere Hilfe","pill":"01 · Jede Phase braucht eine andere Hilfe","blocks":[{"t":"lead","text":"In Awareness erkennt die Persona ihr Problem, in Consideration vergleicht sie Lösungswege und in Decision prüft sie eine konkrete Entscheidung. Ein Inhalt muss zur Frage in dieser Phase passen."},{"t":"table","head":["Phase","Frage der Persona","Mögliches Format"],"rows":[["Awareness","Habe ich dieses Problem überhaupt?","Problemorientierte Infografik oder Post"],["Consideration","Wie könnte ein besserer Ablauf aussehen?","Workflow-Grafik oder Checkliste"],["Decision","Passt diese Lösung zu meinem Team?","Demo mit eigener Liste oder nachvollziehbare Fallstudie"]]}]},{"eyebrow":"Abschnitt 02","title":"Ideen sammeln und auswählen","pill":"02 · Ideen sammeln und auswählen","blocks":[{"t":"lead","text":"Sammelt zunächst zwei bis drei Ideen je Phase und wählt dann pro Phase eine aus. Legt Format, Kanal und Zweck fest, statt nur „wir posten auf LinkedIn“ zu schreiben."},{"t":"note","text":"Prüft jede Idee gegen die Persona: Erkennt sie ihr Problem, versteht sie die Sprache und erreicht ihr sie über diesen Kanal?"}]},{"eyebrow":"Abschnitt 03","title":"Prototypen machen die Idee sichtbar","pill":"03 · Prototypen machen die Idee sichtbar","blocks":[{"t":"lead","text":"Ein Prototyp enthält Headline, Kernaussage und Bildidee. Es genügt ein verständlicher Entwurf, der die spätere Wirkung diskutierbar macht."},{"t":"note","text":"Sales Enablement bedeutet hier: Marketing und Vertrieb nutzen aufeinander abgestimmte Inhalte, damit der nächste Kundenschritt unterstützt wird. Die Gestaltung allein ersetzt keinen Zweck."}]},{"eyebrow":"Abschnitt 04","title":"Content-Folie und Dossier ergänzen","pill":"04 · Content-Folie und Dossier ergänzen","blocks":[{"t":"lead","text":"Die Content-Folie ordnet die ausgewählten Inhalte den Phasen zu. Im Dossier bleiben Ideen, Formate, Arbeitstitel und Begründungen nachvollziehbar."},{"t":"note","text":"Im LeadPilot-Teamdeck führen Infografik, Workflow und Demo-Angebot durch die Entscheidung. Das ist die Strategie des fiktiven Projekts, kein nachgewiesener Kampagnenerfolg."}]},{"eyebrow":"Zusammenfassung","title":"Recap & Aufgabe","pill":"Recap & Aufgabe","blocks":[{"t":"cards","cols":2,"items":[{"title":"Jede Phase braucht eine andere Hilfe","text":"In Awareness erkennt die Persona ihr Problem, in Consideration vergleicht sie Lösungswege und in Decision prüft sie eine konkrete Entscheidung. Ein Inhalt muss zur Frage in dieser Phase passen."},{"title":"Ideen sammeln und auswählen","text":"Sammelt zunächst zwei bis drei Ideen je Phase und wählt dann pro Phase eine aus. Legt Format, Kanal und Zweck fest, statt nur „wir posten auf LinkedIn“ zu schreiben."},{"title":"Prototypen machen die Idee sichtbar","text":"Ein Prototyp enthält Headline, Kernaussage und Bildidee. Es genügt ein verständlicher Entwurf, der die spätere Wirkung diskutierbar macht."},{"title":"Content-Folie und Dossier ergänzen","text":"Die Content-Folie ordnet die ausgewählten Inhalte den Phasen zu. Im Dossier bleiben Ideen, Formate, Arbeitstitel und Begründungen nachvollziehbar."}]},{"t":"task","label":"Deine Lernübung","title":"Drei passende Content-Stücke planen","goals":["Wählt je Phase einen Inhalt mit klarer Aufgabe.","Skizziert Headline, Aussage und Bildidee.","Prüft, ob die Content-Folie den Weg zur Entscheidung zeigt."]}]},{"eyebrow":"Projektarchiv","title":"LeadPilot-Projektdateien","pill":"Projektarchiv","blocks":[{"t":"button","label":"2.9.2 Recap – Sichtbar werden Inbound & Content - Lösungen","href":"assets/leadpilot/lektionen/2.9.2/2.9.2 Recap – Sichtbar werden Inbound & Content - Lösungen.pdf","download":false,"resourceLabel":"LeadPilot · PDF","sub":"Fiktives Unternehmensprojekt"}]}]},"2.9.3":{"hero":{"eyebrow":"Kapitel 2.9.3 · Lektion 3","title":"Digitale Ansprache & Outreach-Kampagnen","desc":"Ihr verbindet passende Kanäle, konkrete Nachrichten und eine nachvollziehbare Priorisierung.","chips":["Modul 2 · Team-Pitch","Lektion + Wissenscheck"]},"sections":[{"eyebrow":"Abschnitt 01","title":"Kanäle aus der Persona ableiten","pill":"01 · Kanäle aus der Persona ableiten","blocks":[{"t":"lead","text":"Wählt zwei bis drei Kanäle, über die ihr die Persona sinnvoll erreicht, und begründet jeden. E-Mail kann Inhalte erklären, LinkedIn einen Gesprächsanlass schaffen und ein Anruf direkte Klärung ermöglichen."},{"t":"note","text":"Entscheidet, wie Inbound und Outbound zusammenspielen. Ein Kanal-Mix ist nur dann eine Strategie, wenn Zweck, Reihenfolge und Bearbeitung zusammenpassen."}]},{"eyebrow":"Abschnitt 02","title":"Eine Sequenz mit Stopps planen","pill":"02 · Eine Sequenz mit Stopps planen","blocks":[{"t":"lead","text":"Eine Sequenz legt Reihenfolge, Abstände und Zahl der Versuche fest. Im finalen LeadPilot-Teamdeck stehen Tag 1 E-Mail, Tag 4 LinkedIn, Tag 8 Telefon und Tag 12 E-Mail."},{"t":"note","text":"Bei Antwort, Buchung oder Absage stoppt die automatische Folge. Danach entscheidet der tatsächliche Gesprächsstand über den nächsten Schritt. Das Portal beschreibt die Kursplanung; es startet keine Kontaktaufnahme."}]},{"eyebrow":"Abschnitt 03","title":"Nachrichten wirklich ausformulieren","pill":"03 · Nachrichten wirklich ausformulieren","blocks":[{"t":"lead","text":"Die erste Nachricht braucht einen konkreten Empfängerbezug, ein relevantes Problem, verständlichen Nutzen und eine einfache Frage. Ein Follow-up liefert einen neuen hilfreichen Gedanken statt bloß „Haben Sie gelesen?“."},{"t":"note","text":"Personalisierungs-Test: Könntest du den Text unverändert an jede andere Firma schicken? Dann ist er zu allgemein. Im Dossier bleiben erste Nachricht und Follow-up wörtlich erhalten."}]},{"eyebrow":"Abschnitt 04","title":"Priorität und Deck zusammenführen","pill":"04 · Priorität und Deck zusammenführen","blocks":[{"t":"lead","text":"Legt drei bis vier Kriterien für die Lead-Passung fest und beschreibt hohe, mittlere und niedrige Priorität samt Bearbeitungszeit. Fit und echtes Interesse dürfen nicht beliebig gleichgesetzt werden."},{"t":"note","text":"Die Outreach-Folie zeigt eine Timeline und eine konkrete Beispielnachricht. Prüft den Übergang zur Content-Folie: Warum folgt dieser Kontakt auf diese Information?"}]},{"eyebrow":"Zusammenfassung","title":"Recap & Aufgabe","pill":"Recap & Aufgabe","blocks":[{"t":"cards","cols":2,"items":[{"title":"Kanäle aus der Persona ableiten","text":"Wählt zwei bis drei Kanäle, über die ihr die Persona sinnvoll erreicht, und begründet jeden. E-Mail kann Inhalte erklären, LinkedIn einen Gesprächsanlass schaffen und ein Anruf direkte Klärung ermöglichen."},{"title":"Eine Sequenz mit Stopps planen","text":"Eine Sequenz legt Reihenfolge, Abstände und Zahl der Versuche fest. Im finalen LeadPilot-Teamdeck stehen Tag 1 E-Mail, Tag 4 LinkedIn, Tag 8 Telefon und Tag 12 E-Mail."},{"title":"Nachrichten wirklich ausformulieren","text":"Die erste Nachricht braucht einen konkreten Empfängerbezug, ein relevantes Problem, verständlichen Nutzen und eine einfache Frage. Ein Follow-up liefert einen neuen hilfreichen Gedanken statt bloß „Haben Sie gelesen?“."},{"title":"Priorität und Deck zusammenführen","text":"Legt drei bis vier Kriterien für die Lead-Passung fest und beschreibt hohe, mittlere und niedrige Priorität samt Bearbeitungszeit. Fit und echtes Interesse dürfen nicht beliebig gleichgesetzt werden."}]},{"t":"task","label":"Deine Lernübung","title":"Eine Outreach-Sequenz prüfen","goals":["Wählt Kanäle mit Begründung aus der Persona.","Schreibt Erstnachricht und Follow-up aus.","Legt Abstände, Stopp-Regeln und Prioritätsstufen fest."]}]},{"eyebrow":"Projektarchiv","title":"LeadPilot-Projektdateien","pill":"Projektarchiv","blocks":[{"t":"button","label":"2.9.3 Digitale Ansprache & Outreach-Kampagnen - Lösungen","href":"assets/leadpilot/lektionen/2.9.3/2.9.3 Digitale Ansprache & Outreach-Kampagnen - Lösungen.pdf","download":false,"resourceLabel":"LeadPilot · PDF","sub":"Fiktives Unternehmensprojekt"}]}]},"2.9.4":{"hero":{"eyebrow":"Kapitel 2.9.4 · Lektion 4","title":"Lead Management & Erfolgsmessung","desc":"Ihr verknüpft Content und Ansprache mit einem klar definierten Funnel und messbaren Übergängen.","chips":["Modul 2 · Team-Pitch","Lektion + Wissenscheck"]},"sections":[{"eyebrow":"Abschnitt 01","title":"Funnel-Stufen mit Bedeutung füllen","pill":"01 · Funnel-Stufen mit Bedeutung füllen","blocks":[{"t":"lead","text":"Ein möglicher Projektfunnel lautet Lead → MQL → SQL → Opportunity → Abschluss. Definiert für jede Stufe, welche Kriterien erfüllt sind und welcher Baustein den nächsten Schritt unterstützt."},{"t":"note","text":"Ein anonymer Seitenaufruf ist noch kein identifizierter Kontakt. Im Team-Dossier gilt ein MQL als passend und aktiv interessiert; bei einem SQL sind Bedarf und ein Erstgespräch oder eine Demo bestätigt."}]},{"eyebrow":"Abschnitt 02","title":"Prozess und Funnel unterscheiden","pill":"02 · Prozess und Funnel unterscheiden","blocks":[{"t":"lead","text":"Der Prozess beschreibt, was euer Team tut. Der Funnel zeigt, in welchem Zustand der Lead steht. Beide müssen über klare Übergabekriterien verbunden sein."},{"t":"note","text":"Ordnet Awareness-Inhalte am Einstieg ein, Content und Outreach in der Qualifizierung sowie Demo, Teamtest und Angebot später. Dokumentiert die Zuständigkeit an den Übergaben."}]},{"eyebrow":"Abschnitt 03","title":"Kennzahlen richtig definieren","pill":"03 · Kennzahlen richtig definieren","blocks":[{"t":"lead","text":"Conversion = Zahl in der Folgestufe / Zahl in der Ausgangsstufe × 100. Nenner, Zeitraum und betrachtete Kontaktgruppe gehören zur Definition."},{"t":"note","text":"Beispiel aus dem finalen Teamdeck, Q3-Szenario: 650 Leads, 210 MQL, 75 SQL, 36 Angebote und 16 Neukunden. Die Angebotsabschlussquote beträgt 16 / 36 ≈ 44,4 %, nicht 16 / 650. Das sind fiktive Projektzahlen."}]},{"eyebrow":"Abschnitt 04","title":"Zielhypothese und wichtigste Zahl","pill":"04 · Zielhypothese und wichtigste Zahl","blocks":[{"t":"lead","text":"Wählt je Übergang eine Kennzahl mit begründetem Zielwert und Messquelle. Eine Zielhypothese ist noch kein Ist-Ergebnis. Haltet fest, wie die Zahl eine Entscheidung auslöst."},{"t":"note","text":"Im Teamdeck wird die Abschlussrate hervorgehoben. Trial-to-Paid nutzt dagegen die 58 gestarteten Teamtests als Nenner: 16 / 58 ≈ 27,6 %. Beide Zahlen messen verschiedene Übergänge."}]},{"eyebrow":"Abschnitt 05","title":"Ins Deck und Lücken prüfen","pill":"05 · Ins Deck und Lücken prüfen","blocks":[{"t":"lead","text":"Baut eine Funnel- und eine KPI-Folie. Klickt anschließend das ganze Deck durch und notiert fehlende Inhalte, unklare Übergänge und abweichende Gestaltung als Arbeitsliste für das Finale."},{"t":"note","text":"Der Lösungstext in diesem Ordner trägt außen noch „Pitch Day Präsentieren & Feedback“, behandelt im Dokument aber ausdrücklich Task Sheet 2.9.4 „Lead Management und Erfolgsmessung“. Er ist hier nach dem Dokumentinhalt zugeordnet."}]},{"eyebrow":"Zusammenfassung","title":"Recap & Aufgabe","pill":"Recap & Aufgabe","blocks":[{"t":"cards","cols":2,"items":[{"title":"Funnel-Stufen mit Bedeutung füllen","text":"Ein möglicher Projektfunnel lautet Lead → MQL → SQL → Opportunity → Abschluss. Definiert für jede Stufe, welche Kriterien erfüllt sind und welcher Baustein den nächsten Schritt unterstützt."},{"title":"Prozess und Funnel unterscheiden","text":"Der Prozess beschreibt, was euer Team tut. Der Funnel zeigt, in welchem Zustand der Lead steht. Beide müssen über klare Übergabekriterien verbunden sein."},{"title":"Kennzahlen richtig definieren","text":"Conversion = Zahl in der Folgestufe / Zahl in der Ausgangsstufe × 100. Nenner, Zeitraum und betrachtete Kontaktgruppe gehören zur Definition."},{"title":"Zielhypothese und wichtigste Zahl","text":"Wählt je Übergang eine Kennzahl mit begründetem Zielwert und Messquelle. Eine Zielhypothese ist noch kein Ist-Ergebnis. Haltet fest, wie die Zahl eine Entscheidung auslöst."}]},{"t":"task","label":"Deine Lernübung","title":"Euren Funnel erklären","goals":["Definiert Übergänge zu MQL und SQL mit überprüfbaren Kriterien.","Berechnet eine Conversion mit eindeutigem Nenner.","Notiert Ziel, Quelle und Handlung je KPI und erstellt eine Lückenliste."]}]},{"eyebrow":"Projektarchiv","title":"LeadPilot-Projektdateien","pill":"Projektarchiv","blocks":[{"t":"button","label":"2.9.4 Pitch Day Präsentieren & Feedback - Lösungen","href":"assets/leadpilot/lektionen/2.9.4/2.9.4 Pitch Day Präsentieren & Feedback - Lösungen.pdf","download":false,"resourceLabel":"LeadPilot · PDF","sub":"Fiktives Unternehmensprojekt"}]}]},"2.9.5":{"hero":{"eyebrow":"Kapitel 2.9.5 · Lektion 5","title":"Pitch-Day 2","desc":"Finalisierung, Generalprobe und der komplette Team-Pitch bilden gemeinsam den Abschluss von 2.9.","chips":["Modul 2 · Team-Pitch","Lektion + Wissenscheck"]},"sections":[{"eyebrow":"Abschnitt 01","title":"Finalisierung aus der Lückenliste","pill":"01 · Finalisierung aus der Lückenliste","blocks":[{"t":"lead","text":"Die Vorbereitung aus „Finalisierung & Generalprobe“ ist hier mit dem Pitch-Day zusammengeführt. Arbeitet die Lückenliste aus 2.9.4 ab und prüft die Geschichte vom Kundenproblem bis zur Vertriebssteuerung."},{"t":"note","text":"Sind Idee, ICP, Persona, Nutzen, USP, Content, Outreach, Funnel und KPIs verbunden? Jede Zahl benötigt eine erkennbare Bedeutung; Originaldeck und Dossier bleiben vollständig verfügbar."}]},{"eyebrow":"Abschnitt 02","title":"Die gemeinsame Generalprobe","pill":"02 · Die gemeinsame Generalprobe","blocks":[{"t":"lead","text":"Plant den rund 15-minütigen Vortrag mit gleichen Redeanteilen. Das Team-Dossier sieht für Patrick, André und Marc je fünf Minuten vor. Übt Übergaben und kontrolliert die tatsächliche Dauer, statt Redezeit nur über Folienzahlen zu schätzen."},{"t":"note","text":"Prüft Technik, Bildschirmfreigabe, lokale Dateien und Einstieg. Notiert gezielte Verbesserungen und friert anschließend eine gemeinsame finale Fassung ein."}]},{"eyebrow":"Abschnitt 03","title":"Deck, Dossier und Hilfsmittel","pill":"03 · Deck, Dossier und Hilfsmittel","blocks":[{"t":"lead","text":"Hier liegen die Materialien aus „2.9 Team-Pitch“: das finale Deck mit Schlussfolie, das vollständige Team-Dossier, der Teleprompter und der Zoom-Hintergrund. Die Präsentations-Entwurfsskizzen sind zusätzlich als Entwurfsstand gekennzeichnet."},{"t":"note","text":"Das finale Deck umfasst zwölf Folien. Im Dossier steht noch eine frühere Planung mit 15 Folien. Nutze für den Auftritt die tatsächlich vorliegende finale Deck-Version."}]},{"eyebrow":"Abschnitt 04","title":"Mit Unterschieden transparent umgehen","pill":"04 · Mit Unterschieden transparent umgehen","blocks":[{"t":"lead","text":"Die wirtschaftliche Rechnung unterscheidet sich: Das Kunden-Deck und das Dossier verwenden 3 × 2 × 25.000 €; das finale Teamdeck verwendet 60 offene Kontakte × 25 % × 10.000 €. Beides ergibt 150.000 €, beruht aber auf verschiedenen Annahmen."},{"t":"note","text":"Behandle die Beträge als Fallpotenzial. Die finalen Decks zeigen fiktive Produktkonzepte und historische Szenariodaten, keine verifizierten Kundenresultate oder bestätigten aktuellen Integrationen."}]},{"eyebrow":"Abschnitt 05","title":"Pitch und anschließende Reflexion","pill":"05 · Pitch und anschließende Reflexion","blocks":[{"t":"lead","text":"Die Jury soll eine zusammenhängende B2B-Vertriebsstrategie verstehen. Erklärt den Zusammenhang und die Annahmen, statt nur Folientexte vorzulesen."},{"t":"note","text":"Sichert nach dem Vortrag Rückfragen und Feedback. Welche Annahme war unklar, welche Folie half bei der Entscheidung und was würdet ihr als nächsten Test planen?"}]},{"eyebrow":"Zusammenfassung","title":"Recap & Aufgabe","pill":"Recap & Aufgabe","blocks":[{"t":"cards","cols":2,"items":[{"title":"Finalisierung aus der Lückenliste","text":"Die Vorbereitung aus „Finalisierung & Generalprobe“ ist hier mit dem Pitch-Day zusammengeführt. Arbeitet die Lückenliste aus 2.9.4 ab und prüft die Geschichte vom Kundenproblem bis zur Vertriebssteuerung."},{"title":"Die gemeinsame Generalprobe","text":"Plant den rund 15-minütigen Vortrag mit gleichen Redeanteilen. Das Team-Dossier sieht für Patrick, André und Marc je fünf Minuten vor. Übt Übergaben und kontrolliert die tatsächliche Dauer, statt Redezeit nur über Folienzahlen zu schätzen."},{"title":"Deck, Dossier und Hilfsmittel","text":"Hier liegen die Materialien aus „2.9 Team-Pitch“: das finale Deck mit Schlussfolie, das vollständige Team-Dossier, der Teleprompter und der Zoom-Hintergrund. Die Präsentations-Entwurfsskizzen sind zusätzlich als Entwurfsstand gekennzeichnet."},{"title":"Mit Unterschieden transparent umgehen","text":"Die wirtschaftliche Rechnung unterscheidet sich: Das Kunden-Deck und das Dossier verwenden 3 × 2 × 25.000 €; das finale Teamdeck verwendet 60 offene Kontakte × 25 % × 10.000 €. Beides ergibt 150.000 €, beruht aber auf verschiedenen Annahmen."}]},{"t":"task","label":"Deine Lernübung","title":"Das Team-Finale proben","goals":["Prüft alle Bausteine anhand der Lückenliste.","Probt den gesamten Vortrag mit Zeitmessung und Übergaben.","Gleicht Rechnungen und Deck-Version ab und notiert offene Annahmen.","Sichert die finale Fassung und reflektiert das Juryfeedback."]}]},{"eyebrow":"Projektarchiv","title":"LeadPilot-Projektdateien","pill":"Projektarchiv","blocks":[{"t":"button","label":"Komplettes finales Team-Pitchdeck herunterladen · PowerPoint","href":"assets/leadpilot/pitch/Teampitch-Deck final mit Schlussfolie.pptx","download":true,"resourceLabel":"LeadPilot · PPTX","sub":"Fiktives Unternehmensprojekt"},{"t":"button","label":"Vollständiges Team-Pitch-Dossier ansehen · PDF","href":"assets/leadpilot/pitch/Team-Pitch Dossier LeadPilot1.pdf","download":false,"resourceLabel":"LeadPilot · PDF","sub":"Fiktives Unternehmensprojekt"},{"t":"button","label":"LeadPilot-Teleprompter öffnen","href":"assets/leadpilot/pitch/Teleprompter LeadPilot.html","download":false,"resourceLabel":"LeadPilot · HTML","sub":"Fiktives Unternehmensprojekt"},{"t":"button","label":"Entwurfsskizzen herunterladen · PowerPoint","href":"assets/leadpilot/pitch/Präsentation-Entwurfsskizzen1.pptx","download":true,"resourceLabel":"LeadPilot · PPTX","sub":"Fiktives Unternehmensprojekt"},{"t":"button","label":"LeadPilot-Zoom-Hintergrund öffnen","href":"assets/leadpilot/pitch/LeadPilot Zoom-Hintergrund 1920x1080.png","download":false,"resourceLabel":"LeadPilot · PNG","sub":"Fiktives Unternehmensprojekt"}]}]},"3.2.1":{"hero":{"eyebrow":"Kapitel 3.2.1 · Lektion 1","title":"Produktvision & Wertversprechen","desc":"Zum Start der IHK-Vorbereitung legst du das Fundament deines Pitches: eine Vision als Nordstern, den Golden Circle und ein Wertversprechen, das den Nutzen für deine Zielkunden auf den Punkt bringt.","chips":["Modul 3 · Produkt & Zielgruppe","Lektion + Wissenscheck"]},"sections":[{"eyebrow":"Abschnitt 01","title":"Die IHK-Prüfung im Blick","pill":"01 · Die IHK-Prüfung im Blick","blocks":[{"t":"lead","text":"Modul 3 führt alles aus der Weiterbildung in einem eigenen Sales-Pitch zusammen. Am Ende präsentierst du deine B2B-Geschäftsidee zehn Minuten lang und beantwortest danach Fragen. Dozent und IHK-Prüfer bewerten gemeinsam."},{"t":"table","head":["Kriterium","Prüffrage"],"rows":[["Klarheit der Botschaft","Ist sofort verständlich, welches Problem du löst?"],["Struktur","Folgt der Pitch einer Logik: Hook → Problem → Lösung → Nutzen → Umsetzung → KPIs → Abschluss?"],["Zeitmanagement","Bleibst du in zehn Minuten und ist dein Fokus klar?"],["Storytelling","Wird der Kunde emotional abgeholt?"],["Auftreten","Wirkst du sicher, professionell und verständlich?"]]},{"t":"note","text":"Typische Schwachstellen: viele Features und wenig Nutzen, kein klarer Call-to-Action, zu schnelles Sprechen ohne Pausen und defensive statt strukturierte Antworten im Fachgespräch."}]},{"eyebrow":"Abschnitt 02","title":"Die Produktvision als Nordstern","pill":"02 · Die Produktvision als Nordstern","blocks":[{"t":"lead","text":"Eine Produktvision beschreibt einen erstrebenswerten Zustand in der Zukunft, den dein Produkt herbeiführen soll. Sie beantwortet, warum es das Produkt gibt und welchen positiven Fußabdruck es hinterlassen will."},{"t":"cards","cols":2,"items":[{"title":"Strategischer Kompass","text":"Jede neue Funktion und jede Investition muss sich fragen lassen: Bringt uns das dem Nordstern näher?"},{"title":"Fokus und Einheit","text":"Ein gemeinsames Zielbild verhindert, dass das Team in verschiedene Richtungen arbeitet."},{"title":"Außenwirkung","text":"Kunden und Partner sehen, wofür das Unternehmen langfristig steht. Das schafft Vertrauen."},{"title":"Konstanz","text":"Märkte und Wege ändern sich, die Vision bleibt und gibt in Krisen Halt."}]},{"t":"note","text":"Adidas will „die beste Sportmarke der Welt“ sein, Miele lebt seit 1899 „Immer besser“. Beide Visionen sind kurz, intern wie extern sofort verständlich und in ihrer Konsequenz kompromisslos."}]},{"eyebrow":"Abschnitt 03","title":"Der Golden Circle: Start with Why","pill":"03 · Der Golden Circle: Start with Why","blocks":[{"t":"lead","text":"Simon Sinek beschreibt drei Ebenen: das Warum im Kern, das Wie als Ansatz und das Was als greifbares Ergebnis. Die meisten Firmen kommunizieren von außen nach innen. Erfolgreiche Marken beginnen beim Warum."},{"t":"flow","cols":3,"steps":[{"num":"01","title":"Why · Zweck","text":"Welche Überzeugung treibt das Unternehmen jenseits des Profits an?"},{"num":"02","title":"How · Strategie","text":"Wie setzt du dein Warum besonders um, zum Beispiel durch Qualität oder Einfachheit?"},{"num":"03","title":"What · Produkt","text":"Was erhält der Kunde am Ende konkret: Software, Gerät oder Dienstleistung?"}]},{"t":"table","head":["Marke","Why","How","What"],"rows":[["Apple","Den Status quo herausfordern („Think Different“)","Schön gestaltete, einfach bedienbare Produkte","Computer, Smartphones, Uhren"],["Tesla","Den Übergang zu nachhaltiger Energie beschleunigen","Elektromobilität ohne Kompromisse bei Leistung und Design","Elektroautos, Batteriespeicher, Solarlösungen"]]},{"t":"note","text":"Das Warum spricht den Teil des Gehirns an, der Emotionen und Kaufentscheidungen steuert. Menschen kaufen nicht, was du tust, sondern warum du es tust."}]},{"eyebrow":"Abschnitt 04","title":"Das Wertversprechen formulieren","pill":"04 · Das Wertversprechen formulieren","blocks":[{"t":"lead","text":"Das Wertversprechen (Value Proposition) erklärt aus Kundensicht, welchen konkreten Mehrwert dein Angebot bringt und warum es besser ist als die Alternativen. Es ist die Brücke zwischen Produkt und Kundenproblem."},{"t":"checklist","items":[{"title":"Spezifität","text":"Konkrete Vorteile statt Floskeln: „spart zwei Stunden pro Woche“ statt „spart Zeit und Geld“."},{"title":"Problemfokus","text":"Das Versprechen adressiert einen klaren Pain Point der Zielgruppe."},{"title":"Einzigartigkeit","text":"Es wird klar, warum du für genau diesen Kunden die bessere Wahl bist."}]},{"t":"quote","text":"Für [Zielkunde] mit [Problem] ist [Produkt] die Lösung, die [Mehrwert] bietet."},{"t":"cards","cols":2,"items":[{"title":"Sodass-Methode","text":"Hänge an jedes Merkmal „…, sodass …“: „Offline-Modus, sodass Sie auch im Flugzeug arbeiten können.“"},{"title":"Praxisbeispiel dm","text":"„Hier bin ich Mensch, hier kauf ich ein“ verspricht Wertschätzung. Faire Dauerpreise und Beratung lösen das Versprechen im Alltag ein."}]}]},{"eyebrow":"Zusammenfassung","title":"Recap & Aufgabe","pill":"Recap & Aufgabe","blocks":[{"t":"cards","cols":2,"items":[{"title":"IHK-Pitch","text":"Zehn Minuten Pitch plus Fachgespräch. Bewertet werden Klarheit, Struktur, Zeit, Storytelling und Auftreten."},{"title":"Vision","text":"Der Nordstern: ein langfristiges Zielbild, an dem sich Entscheidungen im Tagesgeschäft messen lassen."},{"title":"Golden Circle","text":"Von innen nach außen kommunizieren: Why → How → What."},{"title":"Wertversprechen","text":"Zielkunde, Problem und konkreter Mehrwert in zwei bis drei klaren Sätzen."}]},{"t":"task","label":"Deine Lernübung","title":"Vision und Wertversprechen für deine Geschäftsidee","goals":["Formuliere eine Produktvision in höchstens zwei Sätzen, ohne Buzzwords wie „End-to-End“.","Wandle drei Merkmale deines Produkts mit der Sodass-Methode in Kundennutzen um.","Schreibe dein Wertversprechen nach der Vorlage und lass es von einer KI als kritischer Zielkunde prüfen.","Bonus: Stelle Vision und Wertversprechen auf einem visuellen One-Pager dar (max. zwei Schriften, drei Farben)."]}]},{"eyebrow":"Projektarchiv","title":"LeadPilot-Projektdateien","pill":"Projektarchiv","blocks":[{"t":"button","label":"3.2.1 Produktvision & Wertversprechen - Lösungen","href":"assets/leadpilot/lektionen/3.2.1/3.2.1 Produktvision & Wertversprechen - Lösungen.pdf","download":false,"resourceLabel":"LeadPilot · PDF","sub":"Fiktives Unternehmensprojekt"},{"t":"button","label":"3.2.1 Produktvision & Wertversprechen - One-Pager","href":"assets/leadpilot/lektionen/3.2.1/3.2.1 Produktvision & Wertversprechen - One-Pager.pdf","download":false,"resourceLabel":"LeadPilot · PDF","sub":"Fiktives Unternehmensprojekt"}]}]},"3.2.2":{"hero":{"eyebrow":"Kapitel 3.2.2 · Lektion 2","title":"Ideal Customer Profile & Buyer Persona","desc":"Du definierst den wirtschaftlichen Sweet Spot deines Angebots: welches Unternehmen am meisten von deinem Produkt profitiert, welche Menschen darin entscheiden und welche Kunden du bewusst nicht ansprichst.","chips":["Modul 3 · Produkt & Zielgruppe","Lektion + Wissenscheck"]},"sections":[{"eyebrow":"Abschnitt 01","title":"ICP und Buyer Persona unterscheiden","pill":"01 · ICP und Buyer Persona unterscheiden","blocks":[{"t":"lead","text":"Das Ideal Customer Profile (ICP) beschreibt das Unternehmen oder Marktsegment, das den größten Nutzen aus deinem Produkt zieht. Diese Kunden konvertieren schneller, zahlen faire Preise und bleiben lange."},{"t":"table","head":["Ebene","Beschreibt","Bild"],"rows":[["ICP","Das ideale Unternehmen (B2B) oder Marktsegment (B2C)","Der Teich"],["Buyer Persona","Die konkrete Person im Zielunternehmen, etwa die Vertriebsleitung","Die Fische im Teich"]]},{"t":"cards","cols":2,"items":[{"title":"Fokus","text":"Zeit fließt nur in Leads mit hoher Abschlusswahrscheinlichkeit."},{"title":"Alignment","text":"Marketing erzeugt genau die Leads, die der Vertrieb abschließen kann."},{"title":"Kürzere Zyklen","text":"Passen Problem und Lösung, entfallen lange Überzeugungsphasen."},{"title":"Kosten","text":"Höhere Abschlussquote bei sinkenden Akquisekosten pro Kunde."}]},{"t":"note","text":"Erst das ICP, dann die Persona. Wer beides verwechselt, spricht die richtigen Rollen oft im falschen Unternehmen an."}]},{"eyebrow":"Abschnitt 02","title":"Merkmale und Datenquellen","pill":"02 · Merkmale und Datenquellen","blocks":[{"t":"lead","text":"Im B2B filtern firmografische Merkmale unpassende Organisationen früh heraus. Im B2C treten Lebensumstände und Werte an ihre Stelle."},{"t":"table","head":["B2B · Firmografie","B2C · Demografie"],"rows":[["Branche und Vertikale mit hohem Leidensdruck","Lebensphase und Einkommen"],["Unternehmensgröße nach Mitarbeitenden oder Umsatz","Interessen, Werte und Psychografie"],["Vorhandener Tool-Stack (Integrationen)","Geografie: Stadt oder ländlicher Raum"]]},{"t":"cards","cols":2,"items":[{"title":"Decision Maker","text":"Wer unterschreibt und gibt Budget frei, zum Beispiel Geschäftsführung oder CFO?"},{"title":"Champion und Gatekeeper","text":"Wer treibt das Projekt intern voran, wer könnte es blockieren?"},{"title":"Persönliche Ziele","text":"Kostensenkung, Zeitersparnis oder der nächste Karriereschritt."}]},{"t":"flow","cols":3,"steps":[{"num":"01","title":"Bestandskunden","text":"Was haben deine erfolgreichsten Kunden gemeinsam?"},{"num":"02","title":"CRM-Daten","text":"Welche Leads hatten die kürzeste Laufzeit und die höchste Conversion?"},{"num":"03","title":"Marktforschung","text":"LinkedIn Sales Navigator, Statista oder Google Trends für Einblicke von außen."}]}]},{"eyebrow":"Abschnitt 03","title":"B2B, B2C und das negative ICP","pill":"03 · B2B, B2C und das negative ICP","blocks":[{"t":"lead","text":"Im B2B entscheiden oft sechs bis zehn Beteiligte rational und über längere Zeit. Im B2C kauft meist eine Person oder ein Paar, häufiger emotional. B2B-Kunden haben in der Regel einen deutlich höheren Lifetime Value."},{"t":"lead","text":"Das negative ICP beschreibt Kunden, die du bewusst nicht gewinnen willst, etwa weil sie zu klein sind oder zu viel Support brauchen."},{"t":"cards","cols":2,"items":[{"title":"Ressourcenschutz","text":"Ein klares Nein bewahrt das Team vor unprofitablen Projekten und Überlastung."},{"title":"Markenklarheit","text":"Ein definiertes Nicht-Ziel schärft das Profil für die Kunden, die wirklich passen."}]},{"t":"note","text":"Zu wissen, wen man nicht bedient, ist oft wertvoller als die Beschreibung des Idealkunden."}]},{"eyebrow":"Abschnitt 04","title":"Die Persona lebendig machen","pill":"04 · Die Persona lebendig machen","blocks":[{"t":"lead","text":"Eine starke Buyer Persona hat Namen, Alter, Rolle und einen typischen Arbeitsalltag. Sie benennt mindestens drei konkrete Probleme, die Gefühlslage dahinter und was für sie wirklich auf dem Spiel steht."},{"t":"flow","cols":2,"steps":[{"num":"01","title":"Problem und Nutzen","text":"Welches brennende Problem löst du und wer leidet am stärksten?"},{"num":"02","title":"Segmentierung","text":"Branche, Region, Größe und Budget festlegen: der Teich."},{"num":"03","title":"Merkmale und Entscheider","text":"Rollen, Ziele, technischer Stand und typische Einwände."},{"num":"04","title":"Negatives Profil","text":"Red Flags für Kunden, die zu viel Support brauchen oder unprofitabel sind."}]},{"t":"note","text":"KI-Tipp aus dem Workshop: Lass eine KI die Persona spielen und interviewe sie. Ein wörtliches Zitat zum Problem macht die Persona greifbar."}]},{"eyebrow":"Zusammenfassung","title":"Recap & Aufgabe","pill":"Recap & Aufgabe","blocks":[{"t":"cards","cols":2,"items":[{"title":"ICP","text":"Das ideale Unternehmen, also der Teich, in dem du fischst."},{"title":"Buyer Persona","text":"Der konkrete Mensch im Zielunternehmen mit Zielen, Pain Points und Zitat."},{"title":"Daten statt Raten","text":"Bestandskunden, CRM-Auswertungen und Marktforschung stützen das Profil."},{"title":"Negatives ICP","text":"Klare Ausschlusskriterien schützen Profitabilität und Teamkapazität."}]},{"t":"task","label":"Deine Lernübung","title":"ICP, Persona und Anti-Profil für deinen Pitch","goals":["Lege drei bis fünf firmografische Merkmale für dein ICP fest, mit konkreten Ausprägungen.","Erstelle eine Buyer Persona mit Arbeitsalltag, drei Problemen, dem Pain hinter dem Pain und einem Zitat.","Notiere mindestens fünf Ausschlusskriterien für dein negatives ICP.","Fasse alles auf einem One-Pager zusammen, der in wenigen Sekunden verständlich ist."]}]},{"eyebrow":"Projektarchiv","title":"LeadPilot-Projektdateien","pill":"Projektarchiv","blocks":[{"t":"button","label":"3.2.2 Ideal Customer Profiles (ICP) & Buyer Persona - Lösungen","href":"assets/leadpilot/lektionen/3.2.2/3.2.2 Ideal Customer Profiles (ICP) & Buyer Persona - Lösungen.pdf","download":false,"resourceLabel":"LeadPilot · PDF","sub":"Fiktives Unternehmensprojekt"},{"t":"button","label":"3.2.2 Ideal Customer Profiles (ICP) & Buyer Persona - One-Pager","href":"assets/leadpilot/lektionen/3.2.2/3.2.2 Ideal Customer Profiles (ICP) & Buyer Persona - One-Pager.pdf","download":false,"resourceLabel":"LeadPilot · PDF","sub":"Fiktives Unternehmensprojekt"}]}]},"3.2.3":{"hero":{"eyebrow":"Kapitel 3.2.3 · Lektion 3","title":"Problemanalyse: Pain, Feature, Benefit","desc":"Kunden kaufen keine Features, sondern Lösungen für ihre Probleme. Du benennst die Pain Points deiner Zielkunden, ordnest ihnen Funktionen zu und übersetzt sie in Nutzen, der im Pitch trägt.","chips":["Modul 3 · Produkt & Zielgruppe","Lektion + Wissenscheck"]},"sections":[{"eyebrow":"Abschnitt 01","title":"Pain Points erkennen","pill":"01 · Pain Points erkennen","blocks":[{"t":"lead","text":"Pain Points sind die konkreten Herausforderungen, die Kunden „nachts wach halten“. Kunden kaufen keine Produkte, sie kaufen Ergebnisse (Outcomes)."},{"t":"table","head":["Art des B2B-Pains","Typisches Beispiel"],"rows":[["Finanziell","Zu hohe Kosten, ineffiziente Budgetnutzung"],["Operativ","Zeitfressende Prozesse, Ressourcenmangel"],["Technisch","Veraltete Software, fehlende Schnittstellen"],["Strategisch","Fehlender Wettbewerbsvorteil, Marktdruck"]]},{"t":"note","text":"Formuliere Pains aus Kundensicht: „Ich verliere Zeit, weil Kundendaten verstreut in Excel, E-Mails und Notizen liegen.“"}]},{"eyebrow":"Abschnitt 02","title":"Fragen statt sagen","pill":"02 · Fragen statt sagen","blocks":[{"t":"lead","text":"Echte Pains entdeckst du mit einer neugierigen, offenen Haltung. Die Fragen sollen klären, was das Problem auslöst und wie dringend es ist."},{"t":"flow","cols":3,"steps":[{"num":"01","title":"Neugierig fragen","text":"Offen nach dem Arbeitsalltag und den Hürden fragen, statt Funktionen aufzuzählen."},{"num":"02","title":"Konsequenzen erfragen","text":"Was passiert, wenn das Problem ungelöst bleibt?"},{"num":"03","title":"Dringlichkeit verstehen","text":"Wie viel kostet das Problem an Zeit, Geld oder Risiko und wann muss es gelöst sein?"}]},{"t":"note","text":"Findest du zu einem Pain kein passendes Feature, ist entweder der Pain falsch gewählt oder dein Produkt löst ihn nicht. Beides ist eine wichtige Erkenntnis für den Pitch."}]},{"eyebrow":"Abschnitt 03","title":"Vom Feature zum Benefit","pill":"03 · Vom Feature zum Benefit","blocks":[{"t":"lead","text":"Ein Feature beschreibt, was ein Produkt ist. Ein Benefit beschreibt, was es dem Kunden bringt. Features erklären, Benefits verkaufen."},{"t":"quote","text":"Weil [Feature], können Sie [Advantage], was bedeutet, dass [Benefit]."},{"t":"table","head":["Ebene","Bedeutung","Beispiel Smartphone im B2B"],"rows":[["Feature","Merkmal","5G und E-Mail-Push-Funktion"],["Advantage","Vorteil","Überall und sofort erreichbar"],["Benefit","Nutzen","Schnellere Reaktion erhöht die Kundenzufriedenheit"]]},{"t":"note","text":"Ein guter Benefit beantwortet die Frage „Und was bringt mir das?“ und wird konkret: Zeit, Kosten, Qualität, Sicherheit oder weniger Stress."}]},{"eyebrow":"Abschnitt 04","title":"Mapping, Emotion und KI","pill":"04 · Mapping, Emotion und KI","blocks":[{"t":"lead","text":"Das Pain-Feature-Benefit-Mapping bringt Struktur in dein Argumentarium: Problem definieren, passende Funktion wählen, konkreten Mehrwert formulieren. Jedes Feature im Pitch braucht einen Benefit als Daseinsberechtigung."},{"t":"table","head":["Rationale Benefits","Emotionale Benefits"],"rows":[["Kosten senken","Stress reduzieren"],["Zeit sparen","Sicherheit gewinnen"],["Prozesse beschleunigen","Karriere fördern, der „Held“ im Unternehmen sein"]]},{"t":"cards","cols":2,"items":[{"title":"KI als Pain-Detektiv","text":"KI erkennt Muster in CRM-Daten und hilft, personalisierte Pitches auf Basis individueller Pains zu erstellen."},{"title":"KI zur Priorisierung","text":"Prognosen zeigen, welche Kunden den größten Schmerz und die höchste Abschlusswahrscheinlichkeit haben."}]},{"t":"note","text":"B2B-Entscheider sind auch Menschen. Ein Pitch, der nur rational argumentiert, verschenkt Wirkung. Unnötige Features lässt du weg."}]},{"eyebrow":"Zusammenfassung","title":"Recap & Aufgabe","pill":"Recap & Aufgabe","blocks":[{"t":"cards","cols":2,"items":[{"title":"Pains","text":"Finanziell, operativ, technisch oder strategisch, formuliert aus Kundensicht."},{"title":"Fragetechnik","text":"Konsequenzen und Dringlichkeit erfragen, statt Lösungen aufzuzählen."},{"title":"FAB-Formel","text":"Weil [Feature], können Sie [Advantage], was bedeutet, dass [Benefit]."},{"title":"Mapping","text":"Jedes Feature im Pitch ist an einen Pain und einen Benefit gekoppelt, rational und emotional."}]},{"t":"task","label":"Deine Lernübung","title":"Dein Pain-Feature-Benefit-Mapping","goals":["Wähle auf Basis von ICP und Persona drei kaufrelevante Pain Points und formuliere sie aus Kundensicht.","Ordne jedem Pain mindestens ein Feature zu und beschreibe es sachlich, ohne Werbesprache.","Formuliere zu jedem Paar einen konkreten Benefit mit der Formel und ergänze einen emotionalen Nutzen.","Bringe das Mapping auf eine Folie, die du im Pitch verwenden kannst."]}]},{"eyebrow":"Projektarchiv","title":"LeadPilot-Projektdateien","pill":"Projektarchiv","blocks":[{"t":"button","label":"3.2.3 Problemanalyse der Zielkunden(Pain, Feature, Benefits) - Lösungen","href":"assets/leadpilot/lektionen/3.2.3/3.2.3 Problemanalyse der Zielkunden(Pain, Feature, Benefits) - Lösungen.pdf","download":false,"resourceLabel":"LeadPilot · PDF","sub":"Fiktives Unternehmensprojekt"},{"t":"button","label":"3.2.3 Problemanalyse der Zielkunden(Pain, Feature, Benefits) - One Pager","href":"assets/leadpilot/lektionen/3.2.3/3.2.3 Problemanalyse der Zielkunden(Pain, Feature, Benefits) - One Pager.pdf","download":false,"resourceLabel":"LeadPilot · PDF","sub":"Fiktives Unternehmensprojekt"}]}]},"3.2.4":{"hero":{"eyebrow":"Kapitel 3.2.4 · Lektion 4","title":"Wettbewerbsanalyse & USP","desc":"Im Wettbewerb gewinnt nicht das beste Produkt, sondern das klarste. Du findest die Anbieter, mit denen du aus Kundensicht wirklich konkurrierst, vergleichst sie strukturiert und formulierst einen USP, der im Pitch hängen bleibt.","chips":["Modul 3 · Produkt & Zielgruppe","Lektion + Wissenscheck"]},"sections":[{"eyebrow":"Abschnitt 01","title":"Relevante Wettbewerber finden","pill":"01 · Relevante Wettbewerber finden","blocks":[{"t":"lead","text":"Wettbewerber sind die Anbieter, zwischen denen dein Zielkunde tatsächlich wählt. Sie sprechen eine ähnliche Zielgruppe an und lösen ein vergleichbares Problem."},{"t":"cards","cols":2,"items":[{"title":"Direkte Wettbewerber","text":"Gleiche Zielgruppe, ähnliches Produkt, zum Beispiel ein anderes CRM für denselben Mittelstand."},{"title":"Indirekte Alternativen","text":"Andere Wege zum selben Ziel, etwa Excel, Outlook oder ein externer Dienstleister."},{"title":"Status quo","text":"Nichts zu ändern ist oft die stärkste Alternative. Auch dagegen muss dein Nutzen bestehen."},{"title":"Marktführer","text":"Sie sind nicht automatisch deine direkten Wettbewerber, wenn sie eine andere Zielgruppe bedienen."}]},{"t":"note","text":"Zwei reale Wettbewerber reichen für den Pitch, solange sie aus Kundensicht wirklich zur Wahl stehen."}]},{"eyebrow":"Abschnitt 02","title":"Strukturiert vergleichen","pill":"02 · Strukturiert vergleichen","blocks":[{"t":"lead","text":"Vergleiche Nutzen, nicht nur Features. Vier Kriterien machen die Unterschiede aus Kundensicht sichtbar."},{"t":"table","head":["Kriterium","Leitfrage"],"rows":[["Zielgruppe","Für welche Unternehmen und Rollen ist das Angebot gemacht?"],["Nutzenversprechen","Welches Ergebnis verspricht der Anbieter?"],["Preis und Kostenlogik","Lizenz pro Nutzer, Paketpreis, Einrichtungskosten, Mindestlaufzeit?"],["Fokus","Worauf konzentriert sich das Produkt, was lässt es bewusst weg?"]]},{"t":"lead","text":"In einer Wettbewerbsmatrix wählst du zwei dieser Kriterien als Achsen, zum Beispiel Einrichtungsaufwand und Funktionsumfang, und positionierst dich und die Wettbewerber darin. Eine freie Ecke zeigt eine mögliche Marktlücke."}]},{"eyebrow":"Abschnitt 03","title":"Positionierung ableiten","pill":"03 · Positionierung ableiten","blocks":[{"t":"lead","text":"Positionierung legt fest, wofür dein Produkt steht und wofür nicht. Sie beantwortet drei Fragen."},{"t":"flow","cols":3,"steps":[{"num":"01","title":"Für wen?","text":"Die Zielkunden aus deinem ICP."},{"num":"02","title":"Welches Problem?","text":"Der Pain, der im Fokus steht."},{"num":"03","title":"Warum du?","text":"Weshalb du für genau diese Kunden passender bist als der Wettbewerb."}]},{"t":"note","text":"Positionierung bedeutet auch, Nein zu sagen. Wer allen alles verspricht, ist für niemanden erste Wahl. Hier hilft dein negatives ICP aus Lektion 3.2.2."}]},{"eyebrow":"Abschnitt 04","title":"Den USP formulieren und testen","pill":"04 · Den USP formulieren und testen","blocks":[{"t":"lead","text":"Der USP (Unique Selling Proposition) ist das Alleinstellungsmerkmal: die eine klare Besonderheit, die dich vom Wettbewerb unterscheidet. Das Wertversprechen beschreibt den Nutzen insgesamt, der USP die Abgrenzung."},{"t":"quote","text":"Für [Zielkunde], die [Problem] haben, ist unser Produkt [klare Besonderheit]."},{"t":"checklist","items":[{"title":"Kurz","text":"Höchstens zwei Sätze."},{"title":"Verständlich","text":"Ohne zusätzliche Erklärung klar."},{"title":"Konkret und merkfähig","text":"Keine austauschbaren Aussagen wie „innovativ“ oder „kundenorientiert“."},{"title":"20-Sekunden-Test","text":"Laut vorlesen: Bleibt die Kernaussage hängen? Wenn nicht, vereinfachen."}]}]},{"eyebrow":"Zusammenfassung","title":"Recap & Aufgabe","pill":"Recap & Aufgabe","blocks":[{"t":"cards","cols":2,"items":[{"title":"Wettbewerb","text":"Direkte Anbieter, indirekte Alternativen und der Status quo aus Kundensicht."},{"title":"Vergleich","text":"Zielgruppe, Nutzenversprechen, Kostenlogik und Fokus gegenüberstellen."},{"title":"Positionierung","text":"Für wen, welches Problem, warum du und wofür bewusst nicht."},{"title":"USP","text":"Eine klare Besonderheit in höchstens zwei Sätzen, im 20-Sekunden-Test geprüft."}]},{"t":"task","label":"Deine Lernübung","title":"Wettbewerbsmatrix und USP-Folie","goals":["Wähle zwei reale Wettbewerber mit ähnlicher Zielgruppe und vergleichbarem Problem.","Vergleiche sie anhand der vier Kriterien und zeichne eine Matrix mit zwei Achsen.","Formuliere zwei bis drei Positionierungsaussagen, einschließlich dessen, was du nicht bietest.","Schreibe deinen USP nach der Vorlage und teste ihn laut in 20 Sekunden."]}]},{"eyebrow":"Projektarchiv","title":"LeadPilot-Projektdateien","pill":"Projektarchiv","blocks":[{"t":"button","label":"3.2.4 LeadPilot USP-Pitchfolie","href":"assets/leadpilot/lektionen/3.2.4/3.2.4 LeadPilot USP-Pitchfolie.pdf","download":false,"resourceLabel":"LeadPilot · PDF","sub":"Fiktives Unternehmensprojekt"},{"t":"button","label":"3.2.4 Wettbewerbsanalyse und USP - Lösungen","href":"assets/leadpilot/lektionen/3.2.4/3.2.4 Wettbewerbsanalyse und USP - Lösungen.pdf","download":false,"resourceLabel":"LeadPilot · PDF","sub":"Fiktives Unternehmensprojekt"}]}]},"3.2.5":{"hero":{"eyebrow":"Kapitel 3.2.5 · Lektion 5","title":"Power Freitag: Produkt-One-Pager","desc":"Am ersten Power Freitag verdichtest du Zielkunde, Pain Points, Lösung und USP auf eine Seite. Der One-Pager ist die Grundlage für die Vertriebsstrategie und den Pitch in Woche 2.","chips":["Modul 3 · Produkt & Zielgruppe","Lektion + Wissenscheck"]},"sections":[{"eyebrow":"Abschnitt 01","title":"Warum ein One-Pager?","pill":"01 · Warum ein One-Pager?","blocks":[{"t":"lead","text":"Ein One-Pager zwingt zur Verdichtung. Was nicht auf eine Seite passt, ist für einen Zehn-Minuten-Pitch meist zu viel. Er sammelt die Ergebnisse der ersten Woche an einem Ort."},{"t":"flow","cols":2,"steps":[{"num":"01","title":"Vision und Wertversprechen","text":"Lektion 3.2.1"},{"num":"02","title":"ICP und Persona","text":"Lektion 3.2.2"},{"num":"03","title":"Pain, Feature, Benefit","text":"Lektion 3.2.3"},{"num":"04","title":"Wettbewerb und USP","text":"Lektion 3.2.4"}]},{"t":"note","text":"Kein Marketingtext und kein Blabla: Auf den One-Pager gehört nur, was du später im Pitch auch sagen kannst."}]},{"eyebrow":"Abschnitt 02","title":"Zielkunde und Pain Points","pill":"02 · Zielkunde und Pain Points","blocks":[{"t":"lead","text":"Der obere Teil zeigt, dass du genau weißt, für wen dein Produkt gedacht ist. Beschreibe Rolle, Unternehmen und Kontext und nenne die zwei bis drei wichtigsten Pain Points."},{"t":"checklist","items":[{"title":"Entscheidung","text":"Wer entscheidet am Ende über den Kauf?"},{"title":"Verlust","text":"Wo verliert diese Person Zeit, Geld oder Übersicht?"},{"title":"Kaufrelevanz","text":"Welcher Pain ist tatsächlich kaufentscheidend?"}]},{"t":"note","text":"Pain Points aus Kundensicht formulieren: „Ich habe das Problem, dass …“."}]},{"eyebrow":"Abschnitt 03","title":"Lösung und USP","pill":"03 · Lösung und USP","blocks":[{"t":"lead","text":"Im mittleren Teil wählst du zwei bis drei zentrale Features und ordnest jedem einen klaren Benefit zu. Darunter steht dein USP."},{"t":"table","head":["Baustein","Inhalt"],"rows":[["Feature","Was kann das Produkt konkret?"],["Benefit","Was verbessert sich dadurch für den Kunden?"],["USP","Für [Zielkunde], die [Problem] haben, ist unser Produkt [klare Besonderheit]."]]},{"t":"note","text":"Zwei reale Wettbewerber im Kopf reichen, um den USP zu schärfen. Er muss ohne Erklärung verständlich sein."}]},{"eyebrow":"Abschnitt 04","title":"Der Pitch-Tauglichkeits-Check","pill":"04 · Der Pitch-Tauglichkeits-Check","blocks":[{"t":"lead","text":"Bevor der One-Pager in Woche 2 zur Grundlage wird, prüfst du ihn wie ein Zuhörer."},{"t":"checklist","items":[{"title":"Frei erklären","text":"Kannst du den One-Pager ohne Ablesen erklären?"},{"title":"Logische Geschichte","text":"Führen Zielkunde, Problem, Lösung und USP schlüssig auseinander hervor?"},{"title":"Relevanz","text":"Wird klar, warum das Produkt für genau diese Kunden wichtig ist?"},{"title":"Gestaltung","text":"Wenig Text, klare Hierarchie, Icons statt langer Absätze."}]},{"t":"note","text":"Werden alle Fragen mit Ja beantwortet, ist der One-Pager eine tragfähige Basis für Vertriebsstrategie und Pitch."}]},{"eyebrow":"Zusammenfassung","title":"Recap & Aufgabe","pill":"Recap & Aufgabe","blocks":[{"t":"cards","cols":2,"items":[{"title":"Verdichtung","text":"Eine Seite mit Zielkunde, Pains, Lösung und USP."},{"title":"Kundensicht","text":"Pains in Ich-Form formulieren und den kaufentscheidenden Pain benennen."},{"title":"Features → Benefits","text":"Zwei bis drei Features, jedes mit konkretem Kundennutzen."},{"title":"Pitch-Check","text":"Frei erklärbar, logisch und relevant, sonst kürzen."}]},{"t":"task","label":"Deine Lernübung","title":"Deinen Produkt-One-Pager fertigstellen","goals":["Beschreibe deinen Zielkunden mit Rolle, Unternehmen und Kontext.","Nenne die zwei bis drei wichtigsten Pain Points in Ich-Form.","Ordne zwei bis drei Features je einen Benefit zu und ergänze deinen USP.","Erkläre den One-Pager einer anderen Person frei und kürze alles, was nicht hängen bleibt."]}]},{"eyebrow":"Projektarchiv","title":"LeadPilot-Projektdateien","pill":"Projektarchiv","blocks":[{"t":"button","label":"3.2.5 LeadPilot Produkt-One-Pager","href":"assets/leadpilot/lektionen/3.2.5/3.2.5 LeadPilot Produkt-One-Pager.pdf","download":false,"resourceLabel":"LeadPilot · PDF","sub":"Fiktives Unternehmensprojekt"}]}]},"3.2.6":{"hero":{"eyebrow":"Kapitel 3.2.6 · Lektion 6","title":"Digitale Vertriebsstrategie","desc":"Du frischst auf, wie Kunden über Inbound und Outbound zu dir finden, was bei der Ansprache rechtlich erlaubt ist und wie Kundensprache, Keywords und emotionale Trigger wirksame Botschaften für deinen Pitch ergeben.","chips":["Modul 3 · Vertrieb & Pitch","Lektion + Wissenscheck"]},"sections":[{"eyebrow":"Abschnitt 01","title":"Digital Sales verstehen","pill":"01 · Digital Sales verstehen","blocks":[{"t":"lead","text":"Kaufentscheidungen beginnen online. Entscheider informieren sich, bevor sie reagieren, und Vertrauen entsteht digital, lange vor dem ersten Gespräch. Wer digital nicht sichtbar ist, findet nicht statt."},{"t":"table","head":["Entwicklungsstufe","Merkmal","Grenze"],"rows":[["Vertrieb 1.0","Persönlich und lokal über Netzwerke","Wenig Skalierung, hoher Zeitaufwand"],["Vertrieb 2.0","Telefon und E-Mail, Kaltakquise wird skalierbar","Massenansprache, sinkende Aufmerksamkeit"],["Vertrieb 3.0 und 4.0","Digital und datenbasiert: CRM, Zielgruppen, Personalisierung","Braucht Planung und saubere Daten"]]},{"t":"cards","cols":3,"items":[{"title":"Reichweite","text":"Mehr Kontakte, unabhängig vom Ort."},{"title":"Messbarkeit","text":"Daten zeigen, was funktioniert."},{"title":"Personalisierung","text":"Die Ansprache passt zur Person."}]},{"t":"note","text":"Marketing erzeugt Nachfrage, Vertrieb startet Dialoge und führt zum Abschluss. Digitaler Vertrieb nutzt Marketing, ersetzt es aber nicht."}]},{"eyebrow":"Abschnitt 02","title":"Inbound und Outbound","pill":"02 · Inbound und Outbound","blocks":[{"t":"table","head":["","Inbound (Pull)","Outbound (Push)"],"rows":[["Prinzip","Der Kunde sucht und findet dich.","Du sprichst den Kunden aktiv an."],["Beispiele","Website, Content, SEO, SEA","Telefon, E-Mail, LinkedIn"]]},{"t":"lead","text":"Guter digitaler Vertrieb verbindet beide Wege. Zielgerichteter Outreach heißt: nicht alle ansprechen (Fokus auf ICP und Entscheider), nicht überall aktiv sein (der Kanal folgt dem Ziel) und nicht sofort verkaufen (erst Relevanz, dann Angebot)."},{"t":"table","head":["Kanal","Rechtlicher Rahmen im Überblick"],"rows":[["E-Mail im B2B","Nur bei mutmaßlichem Interesse des Empfängers"],["LinkedIn","Kontaktaufnahme erlaubt, ein sofortiger Pitch ist riskant"],["WhatsApp Business","Nur mit Einwilligung"]]},{"t":"note","text":"DSGVO und UWG einfach erklärt: Daten nur für einen klaren Zweck (Zweckbindung), so wenig wie nötig (Datensparsamkeit) und transparent sagen, warum du dich meldest. Rechtssicherheit schafft Vertrauen."}]},{"eyebrow":"Abschnitt 03","title":"Gefunden werden: Keywords, SEO und SEA","pill":"03 · Gefunden werden: Keywords, SEO und SEA","blocks":[{"t":"lead","text":"Keywords spiegeln echte Probleme in der Sprache des Kunden. Davon profitiert nicht nur die Suchmaschine, sondern auch der Vertrieb, denn interne Fachbegriffe versteht der Kunde oft nicht."},{"t":"table","head":["","SEO","SEA"],"rows":[["Bedeutung","Search Engine Optimization: organische, unbezahlte Treffer durch gute Inhalte","Search Engine Advertising: bezahlte Suchanzeigen, meist Kosten pro Klick"],["Wirkung","Langfristig, baut sich langsam auf","Sofort, solange Budget läuft"]]},{"t":"note","text":"Beide beginnen beim Keyword des Kunden. Braucht ein Anbieter in vier Wochen erste Anfragen, ist SEA der schnellere Hebel. SEO lohnt sich für dauerhafte Sichtbarkeit."}]},{"eyebrow":"Abschnitt 04","title":"Sprache und Psychologie","pill":"04 · Sprache und Psychologie","blocks":[{"t":"lead","text":"Online wird gescannt statt gelesen. Gute Texte nennen den Nutzen vor dem Produkt, das Ergebnis vor der Funktion, und arbeiten mit kurzen Absätzen und klaren Aussagen."},{"t":"lead","text":"Das limbische System ist der Teil des Gehirns, der Gefühle steuert. Menschen suchen Belohnung und vermeiden Verlust. Emotion entscheidet, Logik rechtfertigt."},{"t":"cards","cols":2,"items":[{"title":"Belohnung versprechen","text":"Sicherheit, Zeitgewinn, Einfachheit, Anerkennung, Kontrolle oder Entlastung in Aussicht stellen."},{"title":"Verlust vermeiden","text":"Zeigen, was ohne Lösung verloren geht, etwa liegen gebliebene Anfragen."}]},{"t":"quote","text":"Statt „automatische Ablage“: „Feierabend ohne Zettelsuche.“"},{"t":"note","text":"Beschreibe das Ergebnis, statt das Gefühl zu benennen. Eine gute Prüfungsantwort besteht aus Definition, Beispiel und Bezug zu deinem Produkt."}]},{"eyebrow":"Zusammenfassung","title":"Recap & Aufgabe","pill":"Recap & Aufgabe","blocks":[{"t":"cards","cols":2,"items":[{"title":"Digital Sales","text":"Reichweite, Messbarkeit und Personalisierung. Vertrieb beginnt vor dem Gespräch."},{"title":"Inbound und Outbound","text":"Pull und Push gehören zusammen. Outbound gezielt und rechtssicher."},{"title":"SEO und SEA","text":"Organisch und langfristig gegenüber bezahlt und sofort. Beide starten beim Keyword."},{"title":"Limbisches System","text":"Belohnung versprechen oder Verlust vermeiden, mit konkretem Ergebnis statt Gefühlswort."}]},{"t":"task","label":"Deine Lernübung","title":"Kundensprache und Botschaften für deinen Pitch","goals":["Sammle fünf bis sieben Keywords, mit denen deine Zielkunden ihr Problem selbst beschreiben.","Formuliere zu drei Keywords je einen Satz mit Belohnung und einen mit Verlustvermeidung.","Sichere die zwei bis drei stärksten Sätze und ordne sie Einstieg, Nutzenargument oder Erstkontakt zu.","Beantworte die Prüfungsfragen des Tages in zwei bis drei Sätzen: Definition, Beispiel, Bezug zum Produkt."]}]},{"eyebrow":"Projektarchiv","title":"LeadPilot-Projektdateien","pill":"Projektarchiv","blocks":[{"t":"button","label":"3.2.6 Digitale Vertriebsstrategie - Lösungen","href":"assets/leadpilot/lektionen/3.2.6/3.2.6 Digitale Vertriebsstrategie - Lösungen.pdf","download":false,"resourceLabel":"LeadPilot · PDF","sub":"Fiktives Unternehmensprojekt"}]}]},"3.2.7":{"hero":{"eyebrow":"Kapitel 3.2.7 · Lektion 7","title":"Go-to-Market-Plan & Kanäle","desc":"Du verstehst die Customer Journey im modernen B2B-Vertrieb, wählst zwei bis drei Kanäle passend zu Produkt und Persona und planst deinen ersten Outreach-Schritt als Teil eines einfachen Go-to-Market-Plans.","chips":["Modul 3 · Vertrieb & Pitch","Lektion + Wissenscheck"]},"sections":[{"eyebrow":"Abschnitt 01","title":"Customer Journey 4.0","pill":"01 · Customer Journey 4.0","blocks":[{"t":"lead","text":"Entscheider recherchieren, vergleichen und bewerten selbst, bevor sie reagieren. Der erste Kontakt entsteht oft ohne direkten Einfluss des Vertriebs, und viele kleine Touchpoints führen zur Entscheidung."},{"t":"table","head":["Früher","Heute"],"rows":[["Linear: Kontakt → Gespräch → Angebot → Abschluss","Nicht linear: Recherche, Social Media, Empfehlungen und Gespräche wechseln sich ab"],["Der Vertrieb führt","Der Vertrieb begleitet, Kunden bestimmen Tempo und Reihenfolge"]]},{"t":"cards","cols":3,"items":[{"title":"Digitale Touchpoints","text":"LinkedIn-Profil, Website, E-Mail und Inhalte."},{"title":"Persönliche Touchpoints","text":"Telefonat, Videocall und Meeting."},{"title":"Zwischenräume","text":"Nachdenken, Vergleichen, Abwarten. Auch hier wirkt Vertrieb, etwa über Inhalte."}]}]},{"eyebrow":"Abschnitt 02","title":"Kanäle strategisch kombinieren","pill":"02 · Kanäle strategisch kombinieren","blocks":[{"t":"lead","text":"Kanäle sind Werkzeuge, keine Strategie. Kein Kanal funktioniert allein, nicht jeder passt immer, und für den Start reichen zwei bis drei Hauptkanäle."},{"t":"table","head":["Kanal","Stärke"],"rows":[["LinkedIn","Beziehung, Sichtbarkeit, Vertrauen"],["E-Mail","Struktur, Argumente, Nachvollziehbarkeit"],["WhatsApp Business","Nähe und Tempo, vor allem bei Bestandskunden"],["Telefon und Videocall","Persönlicher Austausch, Bedarf klären"],["Meetings","Vertrauen vertiefen, Entscheidungen vorbereiten"],["Empfehlungen","Stärkster, aber kaum planbarer Kanal"]]},{"t":"flow","cols":3,"steps":[{"num":"01","title":"Frühe Phase","text":"LinkedIn und Sichtbarkeit"},{"num":"02","title":"Mittlere Phase","text":"E-Mail und Argumentation"},{"num":"03","title":"Späte Phase","text":"Gespräch und Entscheidung"}]},{"t":"note","text":"Jeder Kanal erfüllt eine andere Aufgabe. Abgestimmt über die Journey hinweg spricht man von Omnichannel-Outreach. Offline-Kanäle verstärken die digitalen."}]},{"eyebrow":"Abschnitt 03","title":"Persona und digitale Affinität","pill":"03 · Persona und digitale Affinität","blocks":[{"t":"lead","text":"Alter, Rolle und Erfahrung beeinflussen, wie digital eine Persona reagiert. Auch gute Produkte scheitern am falschen Ton oder am falschen Kanal."},{"t":"table","head":["Persona","Passende Ansprache"],"rows":[["Digital affin","LinkedIn, kurze Texte, schneller Einstieg"],["Weniger affin","E-Mail mit klarer Struktur und mehr Kontext, Telefon"],["Entscheider vs. Nutzer","Unterschiedliche Bedürfnisse auf derselben Journey"]]},{"t":"note","text":"Kanalwahl ist Personasache. Kundensprache und emotionale Trigger aus Lektion 3.2.6 gehören in jede Nachricht."}]},{"eyebrow":"Abschnitt 04","title":"Go-to-Market planen","pill":"04 · Go-to-Market planen","blocks":[{"t":"lead","text":"Ein Go-to-Market-Plan (GTM) ist kein perfekter Masterplan, sondern ein klarer Startpunkt: wer, wo, wie und womit. Tools und KPIs folgen später."},{"t":"flow","cols":3,"steps":[{"num":"01","title":"Zielkunde (ICP)","text":"Wen willst du erreichen?"},{"num":"02","title":"Hauptkanäle","text":"Wo erreichst du ihn am besten? Zwei bis drei Kanäle."},{"num":"03","title":"Erste Schritte","text":"Wie startest du den Kontakt und mit welchem Ziel?"}]},{"t":"checklist","items":[{"title":"Kein Pitch","text":"Der erste Kontakt verkauft nicht, er öffnet die Tür zum nächsten Schritt."},{"title":"Kein Produktdump","text":"Keine Feature-Liste in der ersten Nachricht."},{"title":"Bezug zur Situation","text":"Anlass oder Problem des Kunden aufgreifen."},{"title":"Klare Sprache","text":"Einfach, kurz und mit einer Frage oder einem nächsten Schritt."}]}]},{"eyebrow":"Zusammenfassung","title":"Recap & Aufgabe","pill":"Recap & Aufgabe","blocks":[{"t":"cards","cols":2,"items":[{"title":"Journey","text":"Nicht linear: Kunden bestimmen Tempo, Reihenfolge und Kanäle."},{"title":"Fokus","text":"Zwei bis drei Hauptkanäle mit klarer Aufgabe je Phase."},{"title":"Persona","text":"Die digitale Affinität steuert Kanal, Tonalität und Kontext."},{"title":"GTM-Plan","text":"Wer, wo, wie: ein klarer Start statt eines perfekten Masterplans."}]},{"t":"task","label":"Deine Lernübung","title":"Deine Outreach-Folie","goals":["Skizziere die Customer Journey deines Zielkunden mit digitalen und persönlichen Touchpoints.","Lege zwei bis drei Hauptkanäle fest und gib jedem eine Rolle entlang der Journey.","Beschreibe, wie digital affin deine Persona ist und was das für Ton und Kontext bedeutet.","Formuliere eine erste Kontaktnachricht ohne Pitch und bring alles auf eine Folie."]}]},{"eyebrow":"Projektarchiv","title":"LeadPilot-Projektdateien","pill":"Projektarchiv","blocks":[{"t":"button","label":"3.2.7 Go-to-Market-Plan und Kanäle - Lösungen","href":"assets/leadpilot/lektionen/3.2.7/3.2.7 Go-to-Market-Plan und Kanäle - Lösungen.pdf","download":false,"resourceLabel":"LeadPilot · PDF","sub":"Fiktives Unternehmensprojekt"},{"t":"button","label":"3.2.7 LeadPilot Outreach-Folie","href":"assets/leadpilot/lektionen/3.2.7/3.2.7 LeadPilot Outreach-Folie.pdf","download":false,"resourceLabel":"LeadPilot · PDF","sub":"Fiktives Unternehmensprojekt"}]}]},"3.2.8":{"hero":{"eyebrow":"Kapitel 3.2.8 · Lektion 8","title":"Vertriebsprozesse & Tools","desc":"Du machst aus dem Go-to-Market-Plan einen wiederholbaren Vertriebsprozess: mit Funnel-Phasen, CRM, wenigen aussagekräftigen KPIs, Social Selling auf LinkedIn und digitalen Kundengesprächen mit klarem nächsten Schritt.","chips":["Modul 3 · Vertrieb & Pitch","Lektion + Wissenscheck"]},"sections":[{"eyebrow":"Abschnitt 01","title":"Der Vertriebsprozess","pill":"01 · Der Vertriebsprozess","blocks":[{"t":"lead","text":"Ein Go-to-Market-Plan gibt die Richtung vor. Ohne konkrete Schritte und Zuständigkeiten bleibt er Theorie: Kontakte versanden, Nachfassen wird zur Glückssache. Vertrieb ist eine Abfolge, kein Einzelmoment."},{"t":"flow","cols":3,"steps":[{"num":"01","title":"Ansprache","text":"Erster Kontakt, Aufmerksamkeit wecken, zum Beispiel per kurzem, personalisiertem Anruf zum Hauptproblem."},{"num":"02","title":"Nachfassen","text":"Konsequente Follow-ups und Bedarf klären, etwa nach fünf bis sieben Tagen mit konkretem Nutzen."},{"num":"03","title":"Abschluss","text":"Entscheidung herbeiführen, etwa mit einer Einladung zur 20-minütigen Demo und festem Terminvorschlag."}]},{"t":"lead","text":"Im Funnel legst du drei bis fünf Phasen fest und definierst die Übergänge: Wann wird aus einem Interessenten ein Marketing Qualified Lead (MQL), wann ein Sales Qualified Lead (SQL), eine Opportunity und schließlich ein Kunde?"},{"t":"note","text":"Ein funktionierender Prozess hat klare Schritte mit definiertem Ziel und nächstem Schritt. Du weißt jederzeit, was als Nächstes zu tun ist."}]},{"eyebrow":"Abschnitt 02","title":"CRM und KPIs","pill":"02 · CRM und KPIs","blocks":[{"t":"cards","cols":3,"items":[{"title":"Kontaktverwaltung","text":"Ansprechpartner, Unternehmen und Kommunikationshistorie an einem Ort."},{"title":"Status je Kontakt","text":"Neu, kontaktiert, Gespräch vereinbart, Angebot versendet, Abschluss."},{"title":"Nächster Schritt","text":"Erinnerungen und Aufgaben: Was mache ich als Nächstes mit diesem Kontakt?"}]},{"t":"table","head":["Einstiegs-KPI","Zeigt"],"rows":[["Angeschriebene Kontakte pro Woche","Aktivität"],["Rückmeldungen auf die Ansprache","Resonanz, also wie relevant die Botschaft ist"],["Vereinbarte Gespräche","Fortschritt und Qualität der Qualifizierung"]]},{"t":"table","head":["Übergreifende KPI","Bedeutung"],"rows":[["Conversion Rate","Anteil der Kontakte, die in die nächste Phase wechseln, zum Beispiel 1 Antwort auf 50 Nachrichten = 2 %"],["CAC","Customer Acquisition Cost: Kosten, um einen Neukunden zu gewinnen"],["CLV","Customer Lifetime Value: Wert, den ein Kunde über die gesamte Beziehung bringt"]]},{"t":"note","text":"Ist die Conversion niedrig, prüfe drei Stellen: die Nachricht (zu werblich, zu lang, kein Nutzen?), die Zielgruppe (richtige Personen und Branchen?) und den Kanal (passt LinkedIn oder wären E-Mail oder Telefon besser?). Nicht viele KPIs machen den Vertrieb steuerbar, sondern die richtigen an den richtigen Stellen."}]},{"eyebrow":"Abschnitt 03","title":"Social Selling mit LinkedIn","pill":"03 · Social Selling mit LinkedIn","blocks":[{"t":"lead","text":"LinkedIn ist kein Werbekanal, sondern ein Beziehungskanal: Sichtbarkeit vor Kontakt, Vertrauen vor Pitch. Menschen kaufen von Menschen."},{"t":"checklist","items":[{"title":"Nutzen im Header","text":"Die Headline zeigt, wem du wie hilfst, etwa „Ich helfe Handwerksbetrieben, durch digitale Prozesse täglich zwei Stunden zu gewinnen“."},{"title":"Konkrete Beschreibung","text":"Keine Buzzwords wie „innovativ“ oder „führend“, sondern echte Sprache und Beispiele."},{"title":"Suchbegriffe","text":"Relevante Keywords der Zielgruppe im Profil."}]},{"t":"table","head":["Schwache Ansprache","Starke Ansprache"],"rows":[["„Wir sind führender Anbieter innovativer Dokumentenlösungen mit KI-Workflows …“","„Viele Handwerksbetriebe verlieren täglich Zeit durch Papierchaos. Wie lösen Sie das aktuell?“"],["Fokus auf Unternehmen und Produkt","Problemfokus, offene Frage, drei bis vier Sätze"]]}]},{"eyebrow":"Abschnitt 04","title":"Digitale Gespräche und das Fachgespräch","pill":"04 · Digitale Gespräche und das Fachgespräch","blocks":[{"t":"lead","text":"Im Videocall ersetzt die Kamera die Präsenz: Blickkontakt zur Kamera halten, mit der Stimme Energie transportieren und Ablenkungen schließen. Professionalität entsteht in der Vorbereitung."},{"t":"flow","cols":3,"steps":[{"num":"01","title":"Einstieg","text":"Kurzer Small Talk, dann das Gesprächsziel transparent nennen."},{"num":"02","title":"Bedarf verstehen","text":"Offene Fragen, aktiv zuhören, etwa 70 % zuhören und 30 % sprechen."},{"num":"03","title":"Nächster Schritt","text":"Kein „Wir melden uns“, sondern Demo-Termin, Angebot bis Datum X oder Follow-up-Call."}]},{"t":"cards","cols":3,"items":[{"title":"Qualifizieren","text":"„Ist Zeit das einzige Hindernis oder gibt es weitere Punkte?“"},{"title":"Verkleinern","text":"„Was wäre, wenn wir mit einem kleinen Pilotprojekt starten?“"},{"title":"Konkretisieren","text":"„Passt Ihnen der 25. September um 14 Uhr?“"}]},{"t":"note","text":"Fürs IHK-Fachgespräch: Bereite Antworten zu Fragen wie „Warum gerade jetzt?“, „Was ist ein MQL?“ oder „Was bedeuten BANT und MEDDIC?“ vor. Eine KI kann ein kritisches Fachgespräch simulieren, wenn sie immer nur eine Frage stellt und bei oberflächlichen Antworten nachhakt."}]},{"eyebrow":"Zusammenfassung","title":"Recap & Aufgabe","pill":"Recap & Aufgabe","blocks":[{"t":"cards","cols":2,"items":[{"title":"Prozess","text":"Ansprache, Nachfassen, Abschluss mit klaren Übergängen im Funnel."},{"title":"CRM und KPIs","text":"Status und nächster Schritt je Kontakt. Aktivität, Resonanz, Gespräche, CAC und CLV."},{"title":"Social Selling","text":"Nutzenorientiertes Profil und problemorientierte, kurze Ansprache."},{"title":"Gesprächsführung","text":"Ziel nennen, Bedarf verstehen, verbindlichen nächsten Schritt vereinbaren."}]},{"t":"task","label":"Deine Lernübung","title":"Funnel-und-KPI-Folie plus Q&A-Training","goals":["Lege drei bis fünf Funnel-Phasen fest und definiere die Übergänge vom Lead bis zum Kunden.","Wähle je Phase eine KPI und schätze die Conversion Rates zwischen den Phasen.","Ergänze CAC und CLV und notiere, was du änderst, wenn sich eine KPI verschlechtert.","Simuliere mit einer KI ein Fachgespräch zu MQL, SQL, BANT, SEO, SEA und deinem Vertriebsprozess."]}]},{"eyebrow":"Projektarchiv","title":"LeadPilot-Projektdateien","pill":"Projektarchiv","blocks":[{"t":"button","label":"3.2.8 LeadPilot Funnel und KPI-Folie","href":"assets/leadpilot/lektionen/3.2.8/3.2.8 LeadPilot Funnel und KPI-Folie.pdf","download":false,"resourceLabel":"LeadPilot · PDF","sub":"Fiktives Unternehmensprojekt"},{"t":"button","label":"3.2.8 Vertriebsprozesse und Tools - Lösungen","href":"assets/leadpilot/lektionen/3.2.8/3.2.8 Vertriebsprozesse und Tools - Lösungen.pdf","download":false,"resourceLabel":"LeadPilot · PDF","sub":"Fiktives Unternehmensprojekt"}]}]},"3.2.9":{"hero":{"eyebrow":"Kapitel 3.2.9 · Lektion 9","title":"Pitch-Struktur & Storytelling","desc":"Ein Pitch ist keine Feature-Liste, sondern eine Geschichte, in der der Kunde im Mittelpunkt steht. Du lernst die IHK-Pitch-Struktur, das einfache Story-Modell und Grundregeln für Slides und planst deinen Pitch als Strawman.","chips":["Modul 3 · Vertrieb & Pitch","Lektion + Wissenscheck"]},"sections":[{"eyebrow":"Abschnitt 01","title":"Warum ein Pitch eine Geschichte ist","pill":"01 · Warum ein Pitch eine Geschichte ist","blocks":[{"t":"lead","text":"Entscheider hören viele Pitches, ihre Zeit und Aufmerksamkeit sind knapp. Viele Pitches scheitern, weil sie mit Produktdetails beginnen, keinen roten Faden haben und keinen Bezug zum Kundenproblem herstellen."},{"t":"table","head":["Schwacher Einstieg","Starker Einstieg"],"rows":[["„Unsere Software hat viele Funktionen.“","„Sie verlieren Zeit und Geld. Wir zeigen, wie Sie das vermeiden.“"]]},{"t":"note","text":"Die zentrale Frage: Warum sollte ein Kunde zuhören, wenn er dein Produkt noch nicht kennt? Die Antwort: weil es um sein Problem geht, nicht um dein Produkt."}]},{"eyebrow":"Abschnitt 02","title":"Die Pitch-Struktur für die IHK","pill":"02 · Die Pitch-Struktur für die IHK","blocks":[{"t":"lead","text":"Struktur gibt Orientierung. Zuhörer wissen, wo sie stehen, und komplexe Inhalte werden verständlich. Für den IHK-Pitch wird die klassische Struktur um Umsetzung und KPIs erweitert."},{"t":"flow","cols":2,"steps":[{"num":"01","title":"Hook","text":"Womit holst du dein Gegenüber in den ersten Sekunden ab?"},{"num":"02","title":"Kundenproblem und Markt","text":"Wer ist der Kunde, welche Pains hat er, warum ist das relevant?"},{"num":"03","title":"Lösung und Nutzen","text":"Wie löst das Produkt das Problem, was bringt es, wie sieht das Angebot aus?"},{"num":"04","title":"USP und Wettbewerb","text":"Warum genau deine Lösung?"},{"num":"05","title":"Umsetzung","text":"Vertriebsstrategie, Outreach-Kanäle und Sales Funnel."},{"num":"06","title":"KPIs","text":"Mit welchen Kennzahlen steuerst du den Vertrieb und warum?"},{"num":"07","title":"Abschluss","text":"Call-to-Action: Was soll als Nächstes passieren?"}]},{"t":"table","head":["Problem","Lösung","Nutzen"],"rows":[["„Verträge verzögern Projekte.“","„Digitale Unterschrift per Klick.“","„Abschlüsse in Minuten statt Tagen.“"]]}]},{"eyebrow":"Abschnitt 03","title":"Storytelling: Der Kunde als Held","pill":"03 · Storytelling: Der Kunde als Held","blocks":[{"t":"lead","text":"Menschen merken sich Geschichten, Emotionen verstärken Aufmerksamkeit, und Komplexität wird reduziert. Das einfache Story-Modell hat drei Schritte."},{"t":"flow","cols":3,"steps":[{"num":"01","title":"Kunde hat ein Problem","text":"Eine HR-Leitung kämpft mit Papierverträgen: drucken, scannen, warten."},{"num":"02","title":"Lösung tritt auf","text":"Eine digitale Signatur ersetzt den Papierweg."},{"num":"03","title":"Kunde gewinnt","text":"Der Vertrag ist in wenigen Minuten erledigt."}]},{"t":"note","text":"Das Produkt ist das Werkzeug, nicht der Held. Ist das Produkt der Held, fühlt sich der Kunde nicht angesprochen und der Pitch wird zur Werbung."}]},{"eyebrow":"Abschnitt 04","title":"Pitch sichtbar machen: Slides und Strawman","pill":"04 · Pitch sichtbar machen: Slides und Strawman","blocks":[{"t":"lead","text":"Slides unterstützen den Sprecher, sie ersetzen ihn nicht. Klarheit schlägt Kreativität, weniger ist mehr."},{"t":"checklist","items":[{"title":"Eine Kernbotschaft pro Slide","text":"Jede Folie hat genau eine Aussage."},{"title":"Klare Überschrift","text":"Die Überschrift trägt die Botschaft."},{"title":"Wenig Text","text":"Stichworte statt Absätze."},{"title":"Visuelle Unterstützung","text":"Vorher-nachher-Grafik, Funnel, Prozess, Vergleich, Icon mit Schlagwort oder eine einzelne Kennzahl."}]},{"t":"lead","text":"Ein Strawman ist eine grobe, aber klare Struktur, auf der du den Pitch aufbaust: die Reihenfolge der Inhalte in Stichworten, eine Story-Idee und ein einheitliches Design mit Tool, Farben und Schriften."},{"t":"note","text":"Test: Wenn du deinen Pitch allein anhand des Slide-Plans erklären kannst, ist der Strawman bereit für den nächsten Schritt."}]},{"eyebrow":"Zusammenfassung","title":"Recap & Aufgabe","pill":"Recap & Aufgabe","blocks":[{"t":"cards","cols":2,"items":[{"title":"Geschichte","text":"Der Kunde und sein Problem stehen am Anfang, nicht das Produkt."},{"title":"IHK-Struktur","text":"Hook → Problem → Lösung und Nutzen → USP → Umsetzung → KPIs → Call-to-Action."},{"title":"Story-Modell","text":"Problem → Lösung tritt auf → Kunde gewinnt. Das Produkt ist das Werkzeug."},{"title":"Slides","text":"Eine Kernbotschaft pro Folie, klare Überschrift, wenig Text, starkes Visual."}]},{"t":"task","label":"Deine Lernübung","title":"Dein Pitch-Strawman","goals":["Lege die acht Bausteine deines Pitches in Stichworten und in logischer Reihenfolge fest.","Beschreibe deine Story mit je drei bis fünf Stichworten: Kunde, Herausforderung, Veränderung, positiver Ausgang.","Entscheide Tool, Vorlage, Farben und Schriftgrößen für ein ruhiges, einheitliches Design.","Erstelle einen Slide-Plan mit einer Kernaussage und einer Visual-Idee pro Folie."]}]},{"eyebrow":"Projektarchiv","title":"LeadPilot-Projektdateien","pill":"Projektarchiv","blocks":[{"t":"button","label":"3.2.9 Pitch-Struktur & Storytelling - Lösungen","href":"assets/leadpilot/lektionen/3.2.9/3.2.9 Pitch-Struktur & Storytelling - Lösungen.pdf","download":false,"resourceLabel":"LeadPilot · PDF","sub":"Fiktives Unternehmensprojekt"}]}]},"3.2.10":{"hero":{"eyebrow":"Kapitel 3.2.10 · Lektion 10","title":"Power Freitag: Pitch-Draft abgeben","desc":"Am zweiten Power Freitag bringst du deinen Pitch auf Prüfungsniveau: alle Elemente vollständig, auf höchstens zehn Minuten abgestimmt, frei geübt und in der Gruppe mit konkretem Feedback getestet.","chips":["Modul 3 · Vertrieb & Pitch","Lektion + Wissenscheck"]},"sections":[{"eyebrow":"Abschnitt 01","title":"Struktur vollständig prüfen","pill":"01 · Struktur vollständig prüfen","blocks":[{"t":"lead","text":"Für den Draft prüfst du, ob jedes Element der Pitch-Struktur klar erkennbar ist. Nichts wird nur angedeutet."},{"t":"checklist","items":[{"title":"Hook","text":"Ein klarer Einstieg, der in den ersten Sekunden abholt."},{"title":"Problem und Markt","text":"Kundenproblem und Kontext."},{"title":"Lösung","text":"Produkt, zentrale Benefits und Geschäftsmodell."},{"title":"USP","text":"Abgrenzung zum Wettbewerb."},{"title":"Story","text":"Optional eine Kundenstory oder ein Use Case."},{"title":"Vertrieb","text":"Digitale Vertriebsstrategie, Outreach-Kanäle und Sales Funnel."},{"title":"KPIs","text":"Erfolgsmessung mit den richtigen Kennzahlen."},{"title":"Call-to-Action","text":"Ein klarer nächster Schritt."}]}]},{"eyebrow":"Abschnitt 02","title":"Auf zehn Minuten abstimmen","pill":"02 · Auf zehn Minuten abstimmen","blocks":[{"t":"lead","text":"Der Pitch soll inhaltlich tragen und klar bleiben. Erweitere oder kürze gezielt ein bis zwei Elemente, die zu kurz, zu lang, oberflächlich oder überladen wirken."},{"t":"table","head":["Wenn der Pitch zu kurz ist","Wenn der Pitch zu lang ist"],"rows":[["Mehr Kontext zum Kundenproblem","Features ohne Benefit streichen"],["Ein konkreteres Nutzenbeispiel","Pro Folie nur eine Kernbotschaft"],["Klarere Abgrenzung zum Wettbewerb","Zahlen auf die wichtigsten KPIs reduzieren"],["Eine kurze Kundenstory oder ein Use Case","Wiederholungen zwischen Problem und Lösung entfernen"]]},{"t":"note","text":"In der Prüfung ist kein Überziehen möglich. Plane Puffer ein, statt die zehn Minuten exakt auszureizen."}]},{"eyebrow":"Abschnitt 03","title":"Allein üben","pill":"03 · Allein üben","blocks":[{"t":"lead","text":"Sicherheit entsteht durch lautes, vollständiges Üben: im Stehen, mit Slides und Notizen und mit Stoppuhr."},{"t":"cards","cols":2,"items":[{"title":"Ruhiges Tempo","text":"Pausen setzen, besonders nach Kernaussagen."},{"title":"Klare Übergänge","text":"Jeder Abschnitt leitet erkennbar zum nächsten über."},{"title":"Verständliche Sprache","text":"Kurze Sätze, Kundensprache statt Fachjargon."},{"title":"Aufnahme","text":"Eine Aufzeichnung zeigt, wo du stockst oder hetzt."}]},{"t":"note","text":"Ziel ist Sicherheit, nicht Perfektion. Übe holprige Stellen mehrfach hintereinander und halte das passende Wording fest."}]},{"eyebrow":"Abschnitt 04","title":"Feedback in der Gruppe","pill":"04 · Feedback in der Gruppe","blocks":[{"t":"lead","text":"In Gruppen von zwei bis vier Personen präsentiert jede Person, die anderen hören aktiv zu und geben Feedback entlang fester Kriterien."},{"t":"table","head":["Kriterium","Leitfrage"],"rows":[["Klarheit der Botschaft","Ist sofort klar, welches Problem gelöst wird?"],["Struktur und roter Faden","Folgen die Teile logisch aufeinander?"],["Zeit","Bleibt der Pitch im Rahmen?"],["Storytelling","Wird der Kunde emotional abgeholt?"],["Problem, Lösung, Nutzen","Ist die Kette nachvollziehbar?"],["USP","Ist die Abgrenzung klar?"],["Vertriebsprozess","Ist verständlich, wie aus einem Fremden ein Kunde wird?"]]},{"t":"note","text":"Gutes Feedback ist konkret, sachlich und konstruktiv: Was hat besonders gut funktioniert? Welche zwei Punkte sind aufgefallen, und wie lautet der Verbesserungsvorschlag?"}]},{"eyebrow":"Zusammenfassung","title":"Recap & Aufgabe","pill":"Recap & Aufgabe","blocks":[{"t":"cards","cols":2,"items":[{"title":"Vollständigkeit","text":"Alle acht Bausteine sind klar erkennbar."},{"title":"Zeit","text":"Gezielt kürzen oder erweitern, maximal zehn Minuten mit Puffer."},{"title":"Üben","text":"Laut, im Stehen, mit Stoppuhr und gern mit Aufnahme."},{"title":"Feedback","text":"Konkret und konstruktiv anhand der Prüfungskriterien."}]},{"t":"task","label":"Deine Lernübung","title":"Pitch-Draft prüfen, üben und reflektieren","goals":["Hake die acht Bausteine deines Pitches ab und ergänze, was nur angedeutet ist.","Halte den Pitch einmal vollständig mit Stoppuhr und kürze oder erweitere gezielt ein bis zwei Elemente.","Hol dir Feedback anhand der sieben Kriterien und notiere zwei konkrete Verbesserungen.","Beantworte für dich: Was funktioniert schon? Wo verliere ich Klarheit? Was übe ich bis zur Prüfung?"]}]},{"eyebrow":"Projektarchiv","title":"LeadPilot-Projektdateien","pill":"Projektarchiv","blocks":[{"t":"button","label":"3.2.10 LeadPilot Expo - Pitch-Draft","href":"assets/leadpilot/lektionen/3.2.10/3.2.10 LeadPilot Expo - Pitch-Draft.pptx","download":true,"resourceLabel":"LeadPilot · PPTX","sub":"Fiktives Unternehmensprojekt"},{"t":"button","label":"3.2.10 Power Freitag - Lösungen","href":"assets/leadpilot/lektionen/3.2.10/3.2.10 Power Freitag - Lösungen.pdf","download":false,"resourceLabel":"LeadPilot · PDF","sub":"Fiktives Unternehmensprojekt"}]}]},"3.2.11":{"hero":{"eyebrow":"Kapitel 3.2.11 · Lektion 11","title":"Kommunikations- & Präsentationstechnik","desc":"Gute Inhalte kommen nur an, wenn der Auftritt überzeugt. Du setzt Stimme und Körpersprache bewusst ein, passt Tonalität an verschiedene B2B-Rollen an und übst, mit eigenen Slides frei zu sprechen.","chips":["Modul 3 · Präsentation & Finale","Lektion + Wissenscheck"]},"sections":[{"eyebrow":"Abschnitt 01","title":"Wirkung schlägt Inhalt","pill":"01 · Wirkung schlägt Inhalt","blocks":[{"t":"lead","text":"Entscheider bilden sich in wenigen Sekunden einen Eindruck. Sympathie und Sicherheit wirken, bevor Argumente geprüft werden. Die Präsentation ist ein Filter: Unsicherheit überdeckt Kompetenz, Ablesen erzeugt Distanz."},{"t":"table","head":["Frage des Entscheiders","Worum es geht"],"rows":[["Wirkt die Person souverän und vorbereitet?","Glaubwürdigkeit"],["Fühlt sich der Pitch relevant für meine Situation an?","Anschlussfähigkeit"],["Würde ich dieser Person eine Entscheidung zutrauen?","Vertrauen"]]}]},{"eyebrow":"Abschnitt 02","title":"Stimme und Körpersprache","pill":"02 · Stimme und Körpersprache","blocks":[{"t":"cards","cols":3,"items":[{"title":"Sprechtempo","text":"Langsames Sprechen erhöht Verständlichkeit und Wirkung."},{"title":"Pausen","text":"Kurze Pausen geben Aussagen Gewicht und Raum."},{"title":"Betonung","text":"Betonte Kernpunkte bleiben besser im Gedächtnis."}]},{"t":"cards","cols":3,"items":[{"title":"Haltung","text":"Eine offene Körperhaltung signalisiert Sicherheit."},{"title":"Blickkontakt","text":"Verbindung entsteht durch echtes Ansprechen, im Videocall über die Kamera."},{"title":"Bewegung","text":"Ruhige Gesten wirken souverän, Unruhe wirkt unsicher."}]},{"t":"table","head":["Typischer Fehler","Wirkung"],"rows":[["Monotonie","Eine gleichbleibende Stimme ermüdet die Zuhörer."],["Hektik","Zu schnelles Sprechen wirkt unsicher."],["Abschottung","Verschränkte Arme oder der Blick nach unten schaffen Distanz."]]}]},{"eyebrow":"Abschnitt 03","title":"Tonalität und Personalisierung","pill":"03 · Tonalität und Personalisierung","blocks":[{"t":"lead","text":"Ein Pitch ist nie neutral. Was gesagt wird, bleibt gleich, wie es gesagt wird, nicht. Relevanz entsteht, wenn sich jemand gemeint fühlt."},{"t":"table","head":["Rolle im B2B","Hört vor allem auf"],"rows":[["Geschäftsführung","Ergebnis, Geschwindigkeit und Wirkung"],["Fachabteilung","Alltag, Entlastung und Prozesse"],["IT und Einkauf","Sicherheit, Integration und Kosten"]]},{"t":"checklist","items":[{"title":"Beispiele wählen","text":"Szenarien aus dem Alltag der Zielgruppe nutzen."},{"title":"Begriffe bewusst einsetzen","text":"Sprache schafft Nähe oder Distanz."},{"title":"Schwerpunkte verschieben","text":"Nicht alles gleich stark betonen."}]}]},{"eyebrow":"Abschnitt 04","title":"Frei sprechen mit Slides","pill":"04 · Frei sprechen mit Slides","blocks":[{"t":"lead","text":"Wer frei spricht, hält Blickkontakt, kann auf das Gegenüber eingehen und wirkt kompetenter. Slides sind Anker, kein Skript: Wenige Worte zwingen zur Klarheit und geben dir und dem Publikum Orientierung."},{"t":"flow","cols":3,"steps":[{"num":"01","title":"Kernaussage","text":"Ein Satz pro Slide, den du frei formulierst."},{"num":"02","title":"Beispiel","text":"Ein Bild oder Fall, den du mündlich erklärst."},{"num":"03","title":"Übergang","text":"Ein Satz, der zur nächsten Slide führt."}]},{"t":"note","text":"Notiere diese drei Punkte als Stichworte in der Notizfunktion deines Präsentationstools, nicht auf der Slide. Nicht auswendig lernen, sondern verstehen. Zum Aufwärmen: Erkläre dein Produkt in 30 Sekunden frei als Elevator Pitch."}]},{"eyebrow":"Zusammenfassung","title":"Recap & Aufgabe","pill":"Recap & Aufgabe","blocks":[{"t":"cards","cols":2,"items":[{"title":"Wirkung","text":"Der erste Eindruck filtert, ob Inhalte ankommen."},{"title":"Stimme und Haltung","text":"Ruhiges Tempo, Pausen, Betonung, offene Haltung und Blickkontakt."},{"title":"Personalisierung","text":"Geschäftsführung, Fachabteilung und IT oder Einkauf hören unterschiedlich zu."},{"title":"Freies Sprechen","text":"Slides als Anker, Notizen mit Kernaussage, Beispiel und Übergang."}]},{"t":"task","label":"Deine Lernübung","title":"Slides ausarbeiten und frei vortragen","goals":["Übertrage deinen Strawman in mindestens zwei ausgearbeitete Slides, etwa Hook und Kundenproblem.","Prüfe jede Slide auf eine Kernaussage, wenige Stichworte und ein passendes Visual.","Notiere pro Slide Kernaussage, Beispiel und Übergang in den Sprechernotizen.","Präsentiere zwei Slides frei vor einer Partnerin oder einem Partner und frage: verständlich, hilfreich, erklärt oder abgelesen?"]}]},{"eyebrow":"Projektarchiv","title":"LeadPilot-Projektdateien","pill":"Projektarchiv","blocks":[{"t":"button","label":"3.2.11 Kommunikation- & Präsentationstechnik - Lösungen","href":"assets/leadpilot/lektionen/3.2.11/3.2.11 Kommunikation- & Präsentationstechnik - Lösungen.pdf","download":false,"resourceLabel":"LeadPilot · PDF","sub":"Fiktives Unternehmensprojekt"},{"t":"button","label":"3.2.11 Kommunikations- & Präsentationstechnik - Pitchdeck","href":"assets/leadpilot/lektionen/3.2.11/3.2.11 Kommunikations- & Präsentationstechnik - Pitchdeck.pptx","download":true,"resourceLabel":"LeadPilot · PPTX","sub":"Fiktives Unternehmensprojekt"}]}]},"3.2.12":{"hero":{"eyebrow":"Kapitel 3.2.12 · Lektion 12","title":"Pitch-Deck Erstellung","desc":"Jede Slide im Pitch hat eine Funktion. Du lernst, was auf Hook-, Problem-, Lösungs-, Nutzen- und Abschluss-Slides gehört, vermeidest typische Fehler und arbeitest dein Pitch-Deck mit Notizen für den freien Vortrag fertig aus.","chips":["Modul 3 · Präsentation & Finale","Lektion + Wissenscheck"]},"sections":[{"eyebrow":"Abschnitt 01","title":"Einstieg & Hook-Slides","pill":"01 · Einstieg & Hook-Slides","blocks":[{"t":"lead","text":"Entscheider entscheiden in den ersten Sekunden, ob sie weiter zuhören. Der Einstieg öffnet einen Problemraum und erklärt noch keine Lösung. Ein guter Hook macht sofort klar: Das betrifft mich."},{"t":"table","head":["Einstieg","Wirkung"],"rows":[["Unternehmensvorstellung oder Produktbeschreibung ohne Kontext","Schwach: Das Publikum weiß nicht, warum es zuhören sollte."],["Konkretes Kundenproblem oder überraschende Beobachtung","Stark: Das Publikum erkennt seine eigene Situation wieder."]]},{"t":"cards","cols":2,"items":[{"title":"Do: Problem öffnen","text":"Eine Situation beschreiben, die das Zielpublikum wiedererkennt."},{"title":"Do: Konkret bleiben","text":"Je konkreter das Problem, desto höher die Aufmerksamkeit."},{"title":"Don't: Lösung spoilern","text":"Die Lösung kommt später, nicht auf der ersten Slide."},{"title":"Don't: Abstrakt bleiben","text":"Allgemeine Aussagen erzeugen keine Aufmerksamkeit."}]},{"t":"note","text":"Vergleiche: „Wir sind ein DMS-Anbieter mit moderner Technologie.“ gegen „Jede dritte Rechnung in KMUs geht mindestens einmal verloren.“ Der zweite Einstieg macht neugierig, weil er ein Problem öffnet."}]},{"eyebrow":"Abschnitt 02","title":"Kundenproblem & Lösung klar darstellen","pill":"02 · Kundenproblem & Lösung klar darstellen","blocks":[{"t":"lead","text":"Gute Problem-Slides zeigen mehr als Symptome. Sie machen die Auswirkungen auf Zeit, Kosten oder Risiko sichtbar und zeigen, was passiert, wenn das Problem ungelöst bleibt."},{"t":"cards","cols":3,"items":[{"title":"Problem einordnen","text":"In welchem Arbeitsalltag tritt das Problem auf?"},{"title":"Zielgruppe sichtbar machen","text":"Wer leidet konkret darunter und wann?"},{"title":"Konsequenzen zeigen","text":"Zum Beispiel: Suchzeiten und unklare Freigaben kosten täglich über 30 Minuten."}]},{"t":"flow","cols":3,"steps":[{"num":"01","title":"Problem","text":"Die Herausforderung klar benennen."},{"num":"02","title":"Lösung","text":"Die vorgeschlagene Maßnahme präsentieren."},{"num":"03","title":"Wirkung","text":"Ergebnis und Nutzen zeigen."}]},{"t":"note","text":"Jede Lösung zahlt direkt auf das vorherige Problem ein. Zeige, was sich verbessert, nicht wie die Technik funktioniert."}]},{"eyebrow":"Abschnitt 03","title":"Nutzenargumente & Differenzierung","pill":"03 · Nutzenargumente & Differenzierung","blocks":[{"t":"lead","text":"Ein Feature erklärt, was das Produkt kann. Ein Benefit erklärt, was sich für den Kunden konkret verbessert. Auf die Slide gehört der Benefit."},{"t":"table","head":["Feature","Benefit"],"rows":[["Volltextsuche über alle Dokumente","Dokumente finden statt suchen, in Sekunden statt Minuten."]]},{"t":"checklist","items":[{"title":"Kundensprache nutzen","text":"Benefits greifen die Worte des Kunden auf."},{"title":"Konkrete Wirkung zeigen","text":"Zeitersparnis, Risikoreduktion oder Effizienzgewinn."},{"title":"Messbar machen","text":"Zahlen erhöhen die Glaubwürdigkeit."}]},{"t":"note","text":"Ein USP funktioniert nur im Vergleich zum Markt. „Einfach, modern und flexibel“ ist eine Behauptung. Besser: „Während klassische DMS mehrere Wochen Setup brauchen, ist unser DMS in weniger als 60 Minuten einsatzbereit, ohne IT-Projekt.“"}]},{"eyebrow":"Abschnitt 04","title":"Use Case, Call-to-Action & Notizen","pill":"04 · Use Case, Call-to-Action & Notizen","blocks":[{"t":"lead","text":"Konkrete Geschichten wirken stärker als Behauptungen. Ein kurzer Use Case mit Vorher-Nachher-Logik macht den Nutzen greifbar. Am Ende steht ein klarer nächster Schritt."},{"t":"cards","cols":2,"items":[{"title":"Use Case","text":"Wer hatte das Problem und was hat sich geändert? Kurz und fokussiert, kein Referenzbericht."},{"title":"Call-to-Action","text":"„Vielen Dank“ ist kein CTA. Sag, was nach dem Pitch passieren soll, etwa eine gemeinsame Prüfung oder ein Demo-Termin."}]},{"t":"flow","cols":3,"steps":[{"num":"01","title":"Kernaussage","text":"Ein Satz als Intro zur Slide."},{"num":"02","title":"Beispiel","text":"Ein Vergleich, eine Zahl oder eine Erläuterung."},{"num":"03","title":"Übergang","text":"Ein Satz, der zur nächsten Slide führt."}]},{"t":"note","text":"Fazit: Jede Slide hat eine Funktion, Story schlägt Detailtiefe, und jede Slide bringt den Kunden einen Schritt weiter zur Entscheidung."}]},{"eyebrow":"Zusammenfassung","title":"Recap & Aufgabe","pill":"Recap & Aufgabe","blocks":[{"t":"cards","cols":2,"items":[{"title":"Hook","text":"Ein Problem öffnen, das das Publikum wiedererkennt, keine Firmenvorstellung."},{"title":"Problem und Lösung","text":"Auswirkungen zeigen, dann eine Lösung, die direkt darauf einzahlt."},{"title":"Nutzen und USP","text":"Benefits in Kundensprache, USP konkret im Vergleich zum Markt."},{"title":"Abschluss","text":"Kurzer Use Case, klarer Call-to-Action, Notizen statt Skript."}]},{"t":"task","label":"Deine Lernübung","title":"Pitch-Deck fertig ausarbeiten und frei vortragen","goals":["Ergänze die fehlenden Slides und prüfe jede: Welche eine Kernaussage hat sie, was erkläre ich mündlich, passt sie zur vorherigen und nächsten Slide?","Schreibe zu jeder Slide Notizen mit Kernaussage, einem Beispiel und dem Übergang in die Notizfunktion deines Präsentationstools.","Sprich den Pitch zwei- bis dreimal nur mit Slides und Notizen durch und stoppe die Zeit. Ziel sind zehn Minuten.","Reflektiere: Wo war ich souverän, wo unsicher, und welche Slide verbessere ich bis morgen?"]}]}]},"3.2.13":{"hero":{"eyebrow":"Kapitel 3.2.13 · Lektion 13","title":"Pitch-Proben & Feedback","desc":"Am Pitch-Tag hältst du deinen Pitch zehn Minuten vor der Gruppe, bekommst Feedback nach festen Kriterien und überarbeitest Deck und Vortrag. Zum Abschluss bereitest du dich auf das Fachgespräch der IHK-Prüfung vor.","chips":["Modul 3 · Präsentation & Finale","Lektion + Wissenscheck"]},"sections":[{"eyebrow":"Abschnitt 01","title":"Der Pitch-Tag","pill":"01 · Der Pitch-Tag","blocks":[{"t":"lead","text":"Jede Person präsentiert ihren Pitch in einem klaren Zeitrahmen von zehn Minuten vor der gesamten Gruppe. Es geht nicht um Perfektion, sondern um Wirkung, Klarheit und Weiterentwicklung."},{"t":"flow","cols":3,"steps":[{"num":"01","title":"Pitch vor der Gruppe","text":"Zehn Minuten, so prüfungsnah wie möglich."},{"num":"02","title":"Feedback in zwei Schritten","text":"Zuerst die Gruppe, danach ergänzt der Dozent."},{"num":"03","title":"Direkte Umsetzung","text":"Pitch-Deck und Präsentation gezielt überarbeiten."}]},{"t":"cards","cols":3,"items":[{"title":"Mut vor Perfektion","text":"Fehler sind erlaubt, Stillstand nicht."},{"title":"Feedback annehmen","text":"Jede Rückmeldung ist eine Chance, besser zu werden."},{"title":"Pitch als Prozess","text":"Die Probe ist ein wichtiger Schritt, nicht das Ende."}]}]},{"eyebrow":"Abschnitt 02","title":"Feedback geben als Zuhörer","pill":"02 · Feedback geben als Zuhörer","blocks":[{"t":"lead","text":"Als Zuhörer hörst du aktiv mit der Frage zu: Was kommt klar an und was nicht? Feedback bezieht sich auf feste Kriterien, nicht auf persönliche Vorlieben, und hilft beim Verbessern, statt die Person zu bewerten."},{"t":"table","head":["Kriterium","Leitfrage"],"rows":[["Klarheit der Botschaft","War jederzeit verständlich, worum es geht und warum es relevant ist?"],["Struktur und roter Faden","War der Pitch logisch aufgebaut und nachvollziehbar?"],["Umgang mit Zeit","Wurde der Zeitrahmen sinnvoll genutzt, ohne Hektik oder Leerlauf?"],["Storytelling-Effekt","Hat der Pitch Spannung erzeugt und Interesse gehalten?"],["Problem, Lösung, Nutzen","Wurde klar, welches Problem gelöst wird und welcher Nutzen entsteht?"],["Umsetzung und KPIs","War der Vertriebsprozess verständlich und wurden passende KPIs gezeigt?"]]}]},{"eyebrow":"Abschnitt 03","title":"Nach dem Feedback überarbeiten","pill":"03 · Nach dem Feedback überarbeiten","blocks":[{"t":"lead","text":"Nach der Probe sammelst du die Rückmeldungen aus Gruppe und Dozent und machst sie umsetzbar. Notiere konkret statt allgemein, etwa „Problem zu schnell“ statt „unverständlich“. Regel: Jede Änderung muss den Pitch klarer machen."},{"t":"checklist","items":[{"title":"Feedback ordnen","text":"Nach Klarheit, Struktur, Zeit, Storytelling, Problem–Lösung–Nutzen, USP und Vertriebsprozess sortieren."},{"title":"Deck überarbeiten","text":"Inhalte kürzen oder schärfen, Sprache vereinfachen, Reihenfolge und Übergänge anpassen, Lücken verstärken."},{"title":"Erneut frei sprechen","text":"Mit Slides und Notizen, bewusst auf Zeit und Übergänge achten."},{"title":"Reflektieren","text":"Ist die Botschaft klarer, fühlst du dich sicherer, was willst du weiter üben?"}]},{"t":"table","head":["Baustein des 10-Minuten-Pitches","Prüffrage"],"rows":[["Hook","Ist der Einstieg klar und aufmerksamkeitsstark?"],["Kundenproblem und Kontext","Wird der Markt und das Problem greifbar?"],["Lösung, Benefits und Geschäftsmodell","Ist klar, was das Produkt bringt und wie es Geld verdient?"],["USP","Grenzt sich das Angebot klar vom Wettbewerb ab?"],["Use Case (optional)","Gibt es eine kurze, greifbare Kundenstory?"],["Vertriebsstrategie, Kanäle und Funnel","Ist der Weg zum Kunden nachvollziehbar?"],["KPIs und Erfolgsmessung","Wird gezeigt, woran Erfolg gemessen wird?"],["Call-to-Action","Ist der nächste Schritt eindeutig?"]]},{"t":"note","text":"Kommst du noch nicht auf zehn Minuten, erweitere gezielt ein bis zwei Elemente: mehr Kontext zum Problem, ein konkreteres Nutzenbeispiel, eine klarere Abgrenzung oder eine kurze Kundenstory. Ein Teleprompter oder Sprechertext hilft beim Üben, in der Prüfung sprichst du frei."}]},{"eyebrow":"Abschnitt 04","title":"Das Fachgespräch vorbereiten","pill":"04 · Das Fachgespräch vorbereiten","blocks":[{"t":"lead","text":"Nach dem Pitch folgen etwa fünf Minuten Fachgespräch. Die Fragen beziehen sich auf deinen Pitch und auf Kernbegriffe der gesamten Weiterbildung. Es geht um sicheres Verständnis, nicht um Detailwissen."},{"t":"cards","cols":2,"items":[{"title":"Inbound und Outbound","text":"Wie unterscheiden sie sich und wofür eignen sich welche Kanäle?"},{"title":"KPIs","text":"Was bedeuten Conversion Rate, CAC und CLV, und wie interpretierst du sie?"},{"title":"Sales Funnel","text":"Wie sieht ein klassischer Funnel aus und wo greifen welche Maßnahmen?"},{"title":"CRM und Automation","text":"Welche Rolle spielen CRM, Marketing Automation und Lead Scoring?"}]},{"t":"note","text":"Begründe jede Entscheidung im Pitch nachvollziehbar und antworte strukturiert statt defensiv: Definition, Beispiel, Bezug zu deinem Produkt. Wiederhole vorher Glossar und Skripte aus allen Modulen."}]},{"eyebrow":"Zusammenfassung","title":"Recap & Aufgabe","pill":"Recap & Aufgabe","blocks":[{"t":"cards","cols":2,"items":[{"title":"Pitch-Tag","text":"Zehn Minuten vor der Gruppe, Lernen vor Perfektion."},{"title":"Feedback","text":"Sechs feste Kriterien von Klarheit bis Umsetzung und KPIs."},{"title":"Überarbeiten","text":"Feedback konkret ordnen, Deck schärfen und alle acht Pitch-Bausteine prüfen."},{"title":"Fachgespräch","text":"Kernbegriffe sicher erklären und Entscheidungen begründen."}]},{"t":"task","label":"Deine Lernübung","title":"Generalprobe mit Fachgespräch","goals":["Halte deinen Pitch vollständig vor mindestens einer Person und stoppe die Zeit.","Notiere das Feedback konkret nach Klarheit, Struktur, Zeit, Storytelling, Problem–Lösung–Nutzen, USP und Vertriebsprozess.","Überarbeite dein Deck so, dass jede Änderung den Pitch klarer macht, und prüfe alle acht Bausteine vom Hook bis zum Call-to-Action.","Beantworte fünf typische Fachfragen laut in je zwei bis drei Sätzen: Definition, Beispiel, Bezug zum Produkt."]}]},{"eyebrow":"Projektarchiv","title":"LeadPilot-Projektdateien","pill":"Projektarchiv","blocks":[{"t":"button","label":"3.2.13 LeadPilot - IHK-Unternehmenspitch - Pitch-Probe","href":"assets/leadpilot/lektionen/3.2.13/3.2.13 LeadPilot - IHK-Unternehmenspitch - Pitch-Probe.pptx","download":true,"resourceLabel":"LeadPilot · PPTX","sub":"Fiktives Unternehmensprojekt"},{"t":"button","label":"3.2.13 LeadPilot - Prompter","href":"assets/leadpilot/lektionen/3.2.13/3.2.13 LeadPilot - Prompter.md","download":true,"resourceLabel":"LeadPilot · MD","sub":"Fiktives Unternehmensprojekt"},{"t":"button","label":"3.2.13 LeadPilot - Sprechertext mit Regie","href":"assets/leadpilot/lektionen/3.2.13/3.2.13 LeadPilot - Sprechertext mit Regie.md","download":true,"resourceLabel":"LeadPilot · MD","sub":"Fiktives Unternehmensprojekt"}]}]},"4.1.1":{"hero":{"eyebrow":"Kapitel 4.1.1 · Lektion 1","title":"CV-Basics und Aufbau","desc":"Baue deinen Lebenslauf so auf, dass Recruiter deine aktuelle Tätigkeit und die passenden Erfahrungen schnell finden.","chips":["Modul 4 · Lebenslauf & Sales-Karriere","Lektion + Wissenscheck"]},"sections":[{"eyebrow":"Abschnitt 01","title":"Der erste Blick","pill":"01 · Der erste Blick","blocks":[{"t":"lead","text":"Recruiter suchen zunächst Anhaltspunkte für die Passung zur Stelle. Die aktuelle Tätigkeit und relevante Erfahrung sollten auf den ersten Blick erkennbar sein."},{"t":"checklist","items":[{"title":"Gegenwart","text":"Was machst du aktuell?"},{"title":"Erfahrung","text":"Welche Stationen belegen die Anforderungen?"},{"title":"Rahmen","text":"Sind Aufgaben, Zeiträume und Arbeitgeber schnell zuzuordnen?"}]}]},{"eyebrow":"Abschnitt 02","title":"Stationen richtig ordnen","pill":"02 · Stationen richtig ordnen","blocks":[{"t":"lead","text":"Sortiere Berufserfahrung und Bildungsstationen innerhalb ihrer Rubriken von der neuesten zur ältesten. Gib Monat und Jahr in einem einheitlichen Format an."},{"t":"table","head":["Rubrik","Typischer Inhalt"],"rows":[["Berufserfahrung","Zeitraum, Rolle, Arbeitgeber und ausgewählte Tätigkeiten"],["Ausbildung und Weiterbildung","Berufsabschluss, relevante Weiterbildung und Status"],["Zusatzqualifikationen","IT, Sprachen und stellenrelevante Zertifikate"]]}]},{"eyebrow":"Abschnitt 03","title":"Angaben bewusst auswählen","pill":"03 · Angaben bewusst auswählen","blocks":[{"t":"lead","text":"Name und erreichbare Kontaktdaten gehören in den Kopf. Entscheide bei Foto und weiteren persönlichen Angaben anhand der Bewerbungssituation, was du aufnehmen möchtest."},{"t":"note","text":"Die Beispielvorlage zeigt eine mögliche Anordnung. Passe Rubriken und Umfang an deinen beruflichen Weg und die Anzeige an."}]},{"eyebrow":"Abschnitt 04","title":"Lesefluss prüfen","pill":"04 · Lesefluss prüfen","blocks":[{"t":"lead","text":"Verwende kurze Tätigkeitsbeschreibungen, deutliche Überschriften und ausreichend Abstand. Wiederhole den gleichen Aufbau für vergleichbare Stationen."},{"t":"checklist","items":[{"title":"Schnelltest","text":"Lass jemanden den CV überfliegen. Welche Rolle und welche zwei Stärken bleiben hängen?"},{"title":"Datei öffnen","text":"Prüfe nach dem Export, ob Umbrüche, Kontaktdaten und Zeiträume sauber dargestellt sind."}]}]},{"eyebrow":"Zusammenfassung","title":"Recap & Aufgabe","pill":"Recap & Aufgabe","blocks":[{"t":"cards","cols":2,"items":[{"title":"Der erste Blick","text":"Im oberen Teil des CV sollten Zielrichtung und aktuelle Station erkennbar sein."},{"title":"Stationen richtig ordnen","text":"Die jüngste Station steht innerhalb jeder Rubrik zuerst."},{"title":"Angaben bewusst auswählen","text":"Eine klare Kontaktzeile erleichtert Rückfragen."},{"title":"Lesefluss prüfen","text":"Ein Fremdcheck zeigt, ob Gewichtung und Reihenfolge funktionieren."}]},{"t":"task","label":"Deine Lernübung","title":"Einen Basis-CV strukturieren","goals":["Sortiere deine Stationen nach Datum.","Prüfe deine Kontaktdaten und kennzeichne eine laufende Weiterbildung.","Lass den ersten Eindruck von einer anderen Person testen."]}]}]},"4.1.2":{"hero":{"eyebrow":"Kapitel 4.1.2 · Lektion 2","title":"Sales-Karrierepfade zur Orientierung","desc":"Ordne Vertriebsstellen nach Produkt, Kundschaft und Verkaufsart ein und entwickle eine Hypothese für deinen Einstieg.","chips":["Modul 4 · Lebenslauf & Sales-Karriere","Lektion + Wissenscheck"]},"sections":[{"eyebrow":"Abschnitt 01","title":"Was den Vertriebsalltag prägt","pill":"01 · Was den Vertriebsalltag prägt","blocks":[{"t":"lead","text":"Die gleiche Stellenbezeichnung kann für sehr verschiedene Aufgaben stehen. Produktkomplexität, Verkaufszyklus, Kundengröße und Anzahl der Beteiligten verraten mehr über den Alltag."},{"t":"cards","cols":2,"items":[{"title":"Einfacher Kauf","text":"Ein überschaubares Produkt und wenige Entscheider erlauben oft kurze Gespräche."},{"title":"Komplexer Kauf","text":"Bei mehreren Beteiligten brauchst du Zeit für Bedarf, Nutzen und interne Abstimmung."}]}]},{"eyebrow":"Abschnitt 02","title":"Die vier Sales-Achsen","pill":"02 · Die vier Sales-Achsen","blocks":[{"t":"lead","text":"Ordne ein Angebot auf vier voneinander unabhängigen Achsen ein. Ein Startup kann zum Beispiel mit Enterprise-Kunden arbeiten und vor allem Inbound-Anfragen erhalten."},{"t":"table","head":["Achse","Worauf du achtest"],"rows":[["Startup und Corporate","Aufgabenbreite, Prozessreife und Abstimmung"],["SMB und Enterprise","Kundengröße, Entscheidungswege und Deal-Zyklus"],["Transaktional und strategisch","Taktung, Beratungstiefe und Lösungsumfang"],["Outbound und Inbound","Aktive Ansprache oder Bearbeitung eingehender Nachfrage"]]}]},{"eyebrow":"Abschnitt 03","title":"Eigene Vorlieben einordnen","pill":"03 · Eigene Vorlieben einordnen","blocks":[{"t":"lead","text":"Hunter-Rollen betonen häufig Neukundengewinnung und Abschlüsse. Farmer-Rollen setzen stärker auf Bestandsbeziehungen und deren Entwicklung. Viele Rollen mischen beides."},{"t":"note","text":"Erinnere dich an eine Situation mit Ablehnung und eine mit längerfristiger Betreuung. Welche hat dir Energie gegeben und warum?"}]},{"eyebrow":"Abschnitt 04","title":"Eine Rollen-Hypothese testen","pill":"04 · Eine Rollen-Hypothese testen","blocks":[{"t":"lead","text":"Kombiniere eine belegte Stärke mit einem gewünschten Lernfeld und einer passenden Umgebung. Prüfe die Hypothese anhand von Stellenbeschreibungen und Gesprächen."},{"t":"flow","cols":2,"steps":[{"num":"01","title":"Stärke","text":"Nenne ein Beispiel aus deiner Praxis."},{"num":"02","title":"Umfeld","text":"Wähle Tempo und Struktur, die zu dir passen."},{"num":"03","title":"Lernziel","text":"Benenne die Aufgabe, die du häufiger üben willst."},{"num":"04","title":"Abgleich","text":"Vergleiche die Hypothese mit konkreten Tätigkeiten."}]}]},{"eyebrow":"Zusammenfassung","title":"Recap & Aufgabe","pill":"Recap & Aufgabe","blocks":[{"t":"cards","cols":2,"items":[{"title":"Was den Vertriebsalltag prägt","text":"Vergleiche den konkreten Verkaufsprozess hinter dem Jobtitel."},{"title":"Die vier Sales-Achsen","text":"Unternehmensgröße, Kundensegment, Verkaufsart und Herkunft der Leads beschreiben unterschiedliche Dinge."},{"title":"Eigene Vorlieben einordnen","text":"Formuliere deine Vorlieben anhand konkreter Aufgaben."},{"title":"Eine Rollen-Hypothese testen","text":"Eine Rollen-Hypothese ist prüfbar und darf sich ändern."}]},{"t":"task","label":"Deine Lernübung","title":"Deinen Einstieg im Vertrieb begründen","goals":["Ordne zwei Beispielstellen auf den vier Achsen ein.","Formuliere eine Stärke und ein Lernziel.","Schreibe in zwei Sätzen, welche Startrolle du prüfen willst."]}]}]},"4.1.3":{"hero":{"eyebrow":"Kapitel 4.1.3 · Lektion 3","title":"CV-Lücken und Stellenanzeigen","desc":"Erkläre berufliche Übergänge knapp und nutze Muss- und Kann-Kriterien, um deinen Lebenslauf auf eine Stelle zuzuschneiden.","chips":["Modul 4 · Lebenslauf & Sales-Karriere","Lektion + Wissenscheck"]},"sections":[{"eyebrow":"Abschnitt 01","title":"Lücken nachvollziehbar machen","pill":"01 · Lücken nachvollziehbar machen","blocks":[{"t":"lead","text":"Prüfe deine Chronologie auf offen gebliebene Zeiträume. Beschreibe relevante Phasen kurz und wahrheitsgemäß, zum Beispiel als Weiterbildung oder berufliche Neuorientierung."},{"t":"table","head":["Situation","Mögliche Darstellung, wenn zutreffend"],"rows":[["Vollzeit-Weiterbildung","Titel, Anbieter, Zeitraum und relevante Inhalte"],["Neuorientierung","Zeitraum und sachliche Bezeichnung der Phase"],["Familienphase","Zeitraum und knappe Angabe in deinem gewählten Umfang"]]}]},{"eyebrow":"Abschnitt 02","title":"Den Übergang ins Heute erklären","pill":"02 · Den Übergang ins Heute erklären","blocks":[{"t":"lead","text":"Bereite bei Wechseln oder längeren Pausen einen kurzen, sachlichen Übergang zur Zielrolle vor. Du entscheidest, welche persönlichen Details du offenlegst."},{"t":"flow","cols":2,"steps":[{"num":"01","title":"Zeitraum benennen","text":"Beschreibe die Phase in einem Satz."},{"num":"02","title":"Relevanz herausarbeiten","text":"Nenne einen konkreten Baustein, etwa ein Kursprojekt."},{"num":"03","title":"Ausblick geben","text":"Verknüpfe ihn mit der Aufgabe, die du übernehmen willst."}]}]},{"eyebrow":"Abschnitt 03","title":"Muss und Kann unterscheiden","pill":"03 · Muss und Kann unterscheiden","blocks":[{"t":"lead","text":"Markiere ausdrücklich geforderte Voraussetzungen und zusätzlich gewünschte Merkmale getrennt. Achte auf den Wortlaut und die Aufgaben, denn manche Anzeigen formulieren Prioritäten indirekt."},{"t":"cards","cols":2,"items":[{"title":"Muss","text":"Beispiel: „Deutsch auf C1-Niveau erforderlich“. Suche einen ehrlichen Nachweis."},{"title":"Kann","text":"Beispiel: „Erfahrung mit Salesforce von Vorteil“. Prüfe, wie nah deine Erfahrung heranreicht."}]}]},{"eyebrow":"Abschnitt 04","title":"Passung mit Nachweisen zeigen","pill":"04 · Passung mit Nachweisen zeigen","blocks":[{"t":"lead","text":"Ordne jeder wichtigen Anforderung ein Beispiel aus Berufspraxis oder Weiterbildung zu. Kennzeichne Lernstand und Erfahrung präzise."},{"t":"table","head":["Anforderung","Beleg und Formulierung"],"rows":[["CRM-Pflege","Im Kurs Deals in HubSpot angelegt und ihren Status gepflegt."],["Angebote nachfassen","In einer früheren Rolle offene Angebote telefonisch geklärt und Folgetermine vereinbart."]]}]},{"eyebrow":"Zusammenfassung","title":"Recap & Aufgabe","pill":"Recap & Aufgabe","blocks":[{"t":"cards","cols":2,"items":[{"title":"Lücken nachvollziehbar machen","text":"Ein klar benannter Zeitraum erleichtert das Lesen."},{"title":"Den Übergang ins Heute erklären","text":"Ein plausibler Übergang verbindet Vergangenheit und heutige Motivation."},{"title":"Muss und Kann unterscheiden","text":"Muss-Kriterien zuerst bewerten. Kann-Kriterien können dein Profil stärken."},{"title":"Passung mit Nachweisen zeigen","text":"Ein Praxisbeispiel macht eine behauptete Stärke überprüfbar."}]},{"t":"task","label":"Deine Lernübung","title":"Eine Anzeige und deinen CV abgleichen","goals":["Markiere eine unklare Phase in deinem CV und formuliere eine sachliche Angabe.","Ordne vier Anforderungen als Muss oder Kann ein.","Schreibe zu zwei Anforderungen einen passenden Beleg."]}]}]},"4.1.4":{"hero":{"eyebrow":"Kapitel 4.1.4 · Lektion 4","title":"Rollen und Karrierepfade im Detail","desc":"Vergleiche die Verantwortung in Sales-Rollen und wähle eine Startposition, die zu deiner Lernkurve passt.","chips":["Modul 4 · Lebenslauf & Sales-Karriere","Lektion + Wissenscheck"]},"sections":[{"eyebrow":"Abschnitt 01","title":"Rollen im Verkaufszyklus","pill":"01 · Rollen im Verkaufszyklus","blocks":[{"t":"lead","text":"Sales Development gewinnt und qualifiziert Kontakte. Inbound Sales bearbeitet vorhandenes Interesse. Account Executives führen qualifizierte Chancen typischerweise bis zur Entscheidung."},{"t":"table","head":["Rolle","Typischer Schwerpunkt"],"rows":[["SDR / BDR","Prospecting, Qualifizierung und Übergabe"],["Inbound Sales","Anfragen einordnen und passende nächste Schritte klären"],["Account Executive","Discovery, Präsentation, Verhandlung und Abschluss"]]}]},{"eyebrow":"Abschnitt 02","title":"Bestand, Partner und Prozesse","pill":"02 · Bestand, Partner und Prozesse","blocks":[{"t":"lead","text":"Key Account Management entwickelt wichtige Kundenbeziehungen. Customer Success fördert Nutzung und Kundenerfolg. Partner Management befähigt Vertriebspartner, Sales Operations verbessert Prozesse und Daten."},{"t":"cards","cols":2,"items":[{"title":"KAM und Customer Success","text":"Account-Plan und Ausbau können mit Onboarding, Nutzung und Zielerreichung verzahnt sein."},{"title":"Partner Management und Sales Ops","text":"Ein Team arbeitet am Vertrieb über Partner, das andere an Abläufen, Werkzeugen und Auswertungen."}]}]},{"eyebrow":"Abschnitt 03","title":"Lernkurven und mögliche Pfade","pill":"03 · Lernkurven und mögliche Pfade","blocks":[{"t":"lead","text":"Ein Einstieg mit Qualifizierung kann in eine Abschlussrolle führen. Aus der Praxis sind auch Wege in Führung, Sales Operations, Customer Success oder das Partnergeschäft möglich."},{"t":"table","head":["Interesse","Frage im Interview"],"rows":[["Closing","Ab wann führe ich Deals bis zum Abschluss?"],["Sales Operations","Welche Pipeline- oder Datenprobleme soll das Team lösen?"],["Customer Success","Wie messen wir Kundennutzen nach dem Start?"]]}]},{"eyebrow":"Abschnitt 04","title":"Rollenpräferenz konkretisieren","pill":"04 · Rollenpräferenz konkretisieren","blocks":[{"t":"lead","text":"Der Rollenpräferenz-Canvas verbindet Tempo, Verantwortung, Abschlussart, Kundengröße und Kanal. Leite daraus eine plausible Startrolle ab."},{"t":"note","text":"Prüfe, ob du bei der Stelle das gewünschte Handwerk lernst. Frage nach Einarbeitung, Feedback und dem tatsächlichen Spielraum."}]},{"eyebrow":"Zusammenfassung","title":"Recap & Aufgabe","pill":"Recap & Aufgabe","blocks":[{"t":"cards","cols":2,"items":[{"title":"Rollen im Verkaufszyklus","text":"Kläre in der Anzeige, wer akquiriert, qualifiziert und abschließt."},{"title":"Bestand, Partner und Prozesse","text":"Bei einer hybriden Stelle lohnt sich eine Frage nach den Zuständigkeiten."},{"title":"Lernkurven und mögliche Pfade","text":"Suche nach Verantwortung, Coaching und Gelegenheiten für Wiederholung."},{"title":"Rollenpräferenz konkretisieren","text":"Formuliere, woran du eine geeignete Stelle erkennst."}]},{"t":"task","label":"Deine Lernübung","title":"Deine Startrolle auswählen","goals":["Notiere bevorzugtes Tempo, Kundengröße und Kanal.","Vergleiche zwei Rollen nach ihren typischen Ergebnissen.","Formuliere eine Frage zur Lernkurve für das Interview."]}]}]},"4.1.5":{"hero":{"eyebrow":"Kapitel 4.1.5 · Lektion 5","title":"Stärken und übertragbare Erfahrung","desc":"Übersetze Tätigkeiten in konkrete Fähigkeiten und zeige, wo deine Erfahrung der Zielrolle hilft.","chips":["Modul 4 · Lebenslauf & Sales-Karriere","Lektion + Wissenscheck"]},"sections":[{"eyebrow":"Abschnitt 01","title":"Tätigkeiten konkret formulieren","pill":"01 · Tätigkeiten konkret formulieren","blocks":[{"t":"lead","text":"„Kundenberatung“ lässt offen, welche Aufgaben du gelöst hast. Benenne die Situation und den konkreten Beitrag, zum Beispiel Bedarf erfragen, Optionen vergleichen und eine Empfehlung erklären."},{"t":"quote","text":"Beispiel: Kundenbedarf im Gespräch geklärt, passende Produkte verglichen und die Auswahl begründet."}]},{"eyebrow":"Abschnitt 02","title":"Übertragbare Fähigkeiten erkennen","pill":"02 · Übertragbare Fähigkeiten erkennen","blocks":[{"t":"lead","text":"Auch Service, Organisation oder Auftragsabwicklung können Erfahrungen für Sales liefern. Prüfe jeweils, welche Handlung aus der alten Rolle zu einer Aufgabe der Zielstelle passt."},{"t":"table","head":["Bisherige Aufgabe","Übertragbare Fähigkeit"],"rows":[["Reklamation aufnehmen","Ursache erfragen, Optionen klären und verbindlich nachhalten"],["Termine koordinieren","Priorisieren, Rückfragen beantworten und Zusagen verfolgen"]]}]},{"eyebrow":"Abschnitt 03","title":"Transfer-Checkliste anlegen","pill":"03 · Transfer-Checkliste anlegen","blocks":[{"t":"lead","text":"Trage eine Anforderung der Anzeige neben eine konkrete Situation, die zugehörige Fähigkeit und eine passende Formulierung ein. So erkennst du auch, wo du noch keinen belastbaren Beleg hast."},{"t":"flow","cols":2,"steps":[{"num":"01","title":"Anforderung","text":"Was braucht die Stelle?"},{"num":"02","title":"Erfahrung","text":"Wann hast du Vergleichbares getan?"},{"num":"03","title":"Fähigkeit","text":"Was zeigt dein Verhalten?"},{"num":"04","title":"CV-Punkt","text":"Wie beschreibst du es knapp?"}]}]},{"eyebrow":"Abschnitt 04","title":"Relevante Punkte auswählen","pill":"04 · Relevante Punkte auswählen","blocks":[{"t":"lead","text":"Gib passenden Stationen mehr Raum und kürze Details ohne Bezug zur Stelle. Für einen älteren Job kann eine Zeile genügen, wenn die neueren Stationen die Eignung bereits erklären."},{"t":"checklist","items":[{"title":"Gewichten","text":"Setze den relevantesten Tätigkeitsnachweis an den Anfang."},{"title":"Verdichten","text":"Streiche Wiederholungen und Formulierungen, die keine neue Information liefern."}]}]},{"eyebrow":"Zusammenfassung","title":"Recap & Aufgabe","pill":"Recap & Aufgabe","blocks":[{"t":"cards","cols":2,"items":[{"title":"Tätigkeiten konkret formulieren","text":"Ein aussagekräftiger CV-Punkt beginnt mit beobachtbarem Handeln."},{"title":"Übertragbare Fähigkeiten erkennen","text":"Ein Rollenwechsel wird mit passenden Handlungsbelegen verständlich."},{"title":"Transfer-Checkliste anlegen","text":"Eine Transfer-Checkliste verbindet Anforderung, Beleg und Formulierung."},{"title":"Relevante Punkte auswählen","text":"Die stärksten Belege stehen dort, wo man sie zuerst liest."}]},{"t":"task","label":"Deine Lernübung","title":"Deine Erfahrung neu beschreiben","goals":["Wähle drei Tätigkeiten aus deinem CV.","Mappe sie auf Aufgaben aus einer konkreten Anzeige.","Formuliere zwei relevante Bulletpoints mit aktivem Verb."]}]}]},"4.1.6":{"hero":{"eyebrow":"Kapitel 4.1.6 · Lektion 6","title":"Dein Lebenslauf für den Berufseinstieg","desc":"Vergleiche Arbeitgeber und Vertriebsaufgaben und bereite eine passende, versandfertige CV-Version vor.","chips":["Modul 4 · Lebenslauf & Sales-Karriere","Lektion + Wissenscheck"]},"sections":[{"eyebrow":"Abschnitt 01","title":"Arbeitgeber nach Vertriebsaufgaben vergleichen","pill":"01 · Arbeitgeber nach Vertriebsaufgaben vergleichen","blocks":[{"t":"lead","text":"Der Marktüberblick aus dem Kurs zeigt Vertriebsumfelder wie Software, Energie und Dienstleistungen. Vergleiche, was verkauft wird, wer kauft und wo im Verkaufsprozess die Rolle einsteigt."},{"t":"table","head":["Beispielumfeld","Frage für deinen Vergleich"],"rows":[["Softwareplattform","Wie werden Leads gewonnen und an den Abschluss übergeben?"],["Dienstleistung mit Beratung","Welche Fragen musst du vor einem Angebot klären?"],["Außendienst","Wie viel Zeit entfällt auf Termine vor Ort?"]]}]},{"eyebrow":"Abschnitt 02","title":"Partnernetzwerk einordnen","pill":"02 · Partnernetzwerk einordnen","blocks":[{"t":"lead","text":"Ein Vermittlungskontakt kann dir passende Rollen vorstellen. Im Kursmaterial genannte Firmen und Ausschreibungen gehören zum damaligen Stand."},{"t":"note","text":"Kläre vor einer Weitergabe deines CV, wer ihn erhält und welche Fassung du dafür verwenden willst."}]},{"eyebrow":"Abschnitt 03","title":"Eine zielgerichtete Version erstellen","pill":"03 · Eine zielgerichtete Version erstellen","blocks":[{"t":"lead","text":"Nutze deinen Basis-CV und priorisiere für jede ausgewählte Ausschreibung die passenden Tätigkeiten, Werkzeuge und Ergebnisse. Speichere die Fassung mit einem eindeutigen Dateinamen."},{"t":"flow","cols":2,"steps":[{"num":"01","title":"Ziel auswählen","text":"Lege die konkrete Rolle fest."},{"num":"02","title":"Anforderungen lesen","text":"Markiere die Kerntätigkeiten."},{"num":"03","title":"Belege zuordnen","text":"Schiebe passende Erfahrungen nach vorn."},{"num":"04","title":"Export prüfen","text":"Öffne die richtige Fassung vor dem Versand."}]}]},{"eyebrow":"Abschnitt 04","title":"Übergabe vorbereiten","pill":"04 · Übergabe vorbereiten","blocks":[{"t":"lead","text":"Prüfe Betreff, Empfänger, Anhang und gewünschtes Dateiformat. Halte in einer Bewerbungsliste fest, welche Fassung du wann an wen übermittelt hast."},{"t":"checklist","items":[{"title":"Anweisung lesen","text":"Richte deinen Versand nach der konkreten Ausschreibung oder Kursaufgabe."},{"title":"Gespräch vorbereiten","text":"Bewahre Anzeige und eingereichten CV für spätere Rückfragen auf."}]}]},{"eyebrow":"Zusammenfassung","title":"Recap & Aufgabe","pill":"Recap & Aufgabe","blocks":[{"t":"cards","cols":2,"items":[{"title":"Arbeitgeber nach Vertriebsaufgaben vergleichen","text":"Produkt, Kundentyp und Zuständigkeit erklären mehr als die Branche allein."},{"title":"Partnernetzwerk einordnen","text":"Prüfe das aktuelle Angebot beim Arbeitgeber oder beim vermittelnden Kontakt."},{"title":"Eine zielgerichtete Version erstellen","text":"Ein Basis-CV spart Arbeit. Der zugeschnittene CV zeigt relevante Belege zuerst."},{"title":"Übergabe vorbereiten","text":"Saubere Übergabe erleichtert Rückfragen und Nachfassen."}]},{"t":"task","label":"Deine Lernübung","title":"Eine Bewerbung versandfertig machen","goals":["Vergleiche zwei Rollen anhand der tatsächlichen Vertriebsaufgaben.","Erstelle eine passende CV-Version und prüfe die Datei.","Notiere Empfänger, Stelle und den vorgesehenen Versandweg."]}]}]},"4.1.7":{"hero":{"eyebrow":"Kapitel 4.1.7 · Lektion 7","title":"Erfolge sichtbar machen und ATS","desc":"Beschreibe überprüfbare Wirkung und gestalte deinen Lebenslauf so, dass Menschen und Bewerbermanagementsysteme ihn gut lesen können.","chips":["Modul 4 · Lebenslauf & Sales-Karriere","Lektion + Wissenscheck"]},"sections":[{"eyebrow":"Abschnitt 01","title":"Von der Aufgabe zur Wirkung","pill":"01 · Von der Aufgabe zur Wirkung","blocks":[{"t":"lead","text":"Eine Tätigkeit erklärt, wofür du zuständig warst. Mit Umfang, Häufigkeit oder Ergebnis zeigst du, wie groß dein Beitrag war und was sich durch ihn verändert hat."},{"t":"table","head":["Perspektive","Passende Angaben"],"rows":[["Umfang","Größe des Portfolios, Gebiets oder Projekts"],["Häufigkeit","Angebote, Beratungen oder Vorgänge pro Zeitraum"],["Wirkung","Zeitersparnis, gewonnene Kunden oder reduzierte Fehler"]]}]},{"eyebrow":"Abschnitt 02","title":"Zahlen ehrlich belegen","pill":"02 · Zahlen ehrlich belegen","blocks":[{"t":"lead","text":"Nutze nachvollziehbare Werte aus Berichten, Zählungen oder eigenen Unterlagen. Falls dir belastbare Zahlen fehlen, beschreibe Verantwortung, Komplexität und beobachtbares Ergebnis."},{"t":"cards","cols":2,"items":[{"title":"Mit Messung","text":"Beispiel: Die Antwortzeit sank im Pilotteam von zwei Tagen auf einen Tag."},{"title":"Ohne Messung","text":"Beispiel: Eine Vertretungsregel eingeführt und offene Anfragen bei der Übergabe zugeordnet."}]}]},{"eyebrow":"Abschnitt 03","title":"ATS-freundlich formatieren","pill":"03 · ATS-freundlich formatieren","blocks":[{"t":"lead","text":"Ein Applicant Tracking System verwaltet Bewerbungen und kann Angaben aus Lebensläufen auslesen. Standardüberschriften, echte Textzeichen und einheitliche Datumsformate erleichtern die Verarbeitung."},{"t":"checklist","items":[{"title":"Dateiformat","text":"Befolge die Vorgabe der Anzeige. Wenn ein PDF gewünscht ist, exportiere es mit auswählbarem Text."},{"title":"Lesereihenfolge","text":"Kopiere den Text probehalber in einen Editor und schau, ob Stationen und Datumsangaben zusammenbleiben."}]}]},{"eyebrow":"Abschnitt 04","title":"Suchbegriffe im Kontext verwenden","pill":"04 · Suchbegriffe im Kontext verwenden","blocks":[{"t":"lead","text":"Übernimm Begriffe aus der Ausschreibung, wenn sie zu deinen Erfahrungen passen. Nenne etwa „Lead-Qualifizierung“ dort, wo du erklären kannst, wie du tatsächlich qualifiziert hast."},{"t":"note","text":"Beschreibe Kurskenntnisse und Berufspraxis mit ihrem tatsächlichen Umfang. Der Lebenslauf sollte die gleichen Rückfragen aushalten wie dein Interview."}]},{"eyebrow":"Zusammenfassung","title":"Recap & Aufgabe","pill":"Recap & Aufgabe","blocks":[{"t":"cards","cols":2,"items":[{"title":"Von der Aufgabe zur Wirkung","text":"Wähle die Kennzahl, die den Beitrag verständlich macht."},{"title":"Zahlen ehrlich belegen","text":"Bei Prozenten gehören Bezugsgröße und Zeitraum zur Aussage."},{"title":"ATS-freundlich formatieren","text":"Ein einfacher Export verbessert die Voraussetzungen fürs Parsing. Systeme unterscheiden sich."},{"title":"Suchbegriffe im Kontext verwenden","text":"Ein passender Begriff wirkt stärker mit einem konkreten Beleg."}]},{"t":"task","label":"Deine Lernübung","title":"Zwei Ergebnisse und die Datei prüfen","goals":["Ergänze zwei Bulletpoints mit überprüfbarer Wirkung oder Verantwortung.","Vereinheitliche die Datumsangaben.","Kopiere den Text aus dem Export in einen Editor und prüfe die Reihenfolge."]}]}]},"4.2.1":{"hero":{"eyebrow":"Kapitel 4.2.1 · Lektion 1","title":"Jobinterview-Basics und Vertrauen","desc":"Bereite Rückfragen zu deiner Erfahrung vor und beantworte Zweifel mit Beispielen, die für die Stelle zählen.","chips":["Modul 4 · Sales-Interview","Lektion + Wissenscheck"]},"sections":[{"eyebrow":"Abschnitt 01","title":"Was die Gegenseite klären will","pill":"01 · Was die Gegenseite klären will","blocks":[{"t":"lead","text":"Im Interview prüft das Unternehmen, wie du mit Aufgaben, Kunden und Lernanforderungen umgehen wirst. Du prüfst gleichzeitig, ob Rolle, Team und Arbeitsweise zu dir passen."},{"t":"checklist","items":[{"title":"Leistung","text":"Welche konkrete Aufgabe hast du schon bewältigt?"},{"title":"Lernfähigkeit","text":"Wie hast du dir zuletzt etwas Neues erarbeitet?"}]}]},{"eyebrow":"Abschnitt 02","title":"Fragen beim Quereinstieg","pill":"02 · Fragen beim Quereinstieg","blocks":[{"t":"lead","text":"Wenn dir Branchenerfahrung fehlt, belege übertragbare Arbeitsschritte. Wer im Service eine Reklamation geklärt hat, kann daran Fragetechnik, Lösungsorientierung und Verbindlichkeit zeigen."},{"t":"quote","text":"In meiner Servicerolle habe ich erst das Anliegen geklärt, dann die Lösung mit dem Team abgestimmt und den Kunden über den nächsten Schritt informiert."}]},{"eyebrow":"Abschnitt 03","title":"Erfahrene Bewerber und Veränderungen","pill":"03 · Erfahrene Bewerber und Veränderungen","blocks":[{"t":"lead","text":"Bei langjähriger Erfahrung entstehen andere Rückfragen, etwa zu Motivation, Zusammenarbeit oder Anpassung an neue Prozesse. Nenne einen Fall, in dem du deine Arbeitsweise verändert und das Ergebnis überprüft hast."},{"t":"cards","cols":2,"items":[{"title":"Veränderung","text":"Welches Werkzeug oder Verfahren war für dich neu?"},{"title":"Umsetzung","text":"Wie hast du es gelernt und im Alltag eingesetzt?"}]}]},{"eyebrow":"Abschnitt 04","title":"Schwächen und Wissenslücken ansprechen","pill":"04 · Schwächen und Wissenslücken ansprechen","blocks":[{"t":"lead","text":"Benenne eine tatsächliche Entwicklungsaufgabe, erläutere deine nächsten Schritte und belege sie, wenn du bereits damit begonnen hast."},{"t":"flow","cols":2,"steps":[{"num":"01","title":"Einordnen","text":"Sag, welche Erfahrung du bereits hast."},{"num":"02","title":"Lücke benennen","text":"Grenze ab, was dir noch fehlt."},{"num":"03","title":"Lernschritt erklären","text":"Beschreibe, wie du dich einarbeitest."}]}]},{"eyebrow":"Zusammenfassung","title":"Recap & Aufgabe","pill":"Recap & Aufgabe","blocks":[{"t":"cards","cols":2,"items":[{"title":"Was die Gegenseite klären will","text":"Ein gutes Gespräch beantwortet Fragen auf beiden Seiten."},{"title":"Fragen beim Quereinstieg","text":"Bereite pro wichtiger Aufgabe ein passendes Beispiel vor."},{"title":"Erfahrene Bewerber und Veränderungen","text":"Auch viel Praxis braucht aktuelle Belege für Lernfähigkeit."},{"title":"Schwächen und Wissenslücken ansprechen","text":"Zeige, wo du heute stehst und wie du weiterlernst."}]},{"t":"task","label":"Deine Lernübung","title":"Drei Rückfragen vorbereiten","goals":["Leite aus der Anzeige zwei wahrscheinliche Rückfragen ab.","Wähle pro Frage einen Nachweis.","Übe eine Antwort auf eine Wissenslücke."]}]}]},"4.2.2":{"hero":{"eyebrow":"Kapitel 4.2.2 · Lektion 2","title":"Sales-Interviews und Auswahlformate","desc":"Erkenne, was Selbstpräsentation, Rollenspiel und Fallstudie im Vertriebsinterview jeweils sichtbar machen.","chips":["Modul 4 · Sales-Interview","Lektion + Wissenscheck"]},"sections":[{"eyebrow":"Abschnitt 01","title":"Ein Interview als Arbeitsprobe","pill":"01 · Ein Interview als Arbeitsprobe","blocks":[{"t":"lead","text":"Im Sales-Interview zeigt dein Verhalten, wie du mit Gesprächsdruck, unbekannten Informationen und einem klaren Ziel umgehst. Strukturiere deine Antworten und reagiere auf Rückfragen."},{"t":"cards","cols":2,"items":[{"title":"Struktur","text":"Mach es leicht, dem Gedankengang zu folgen."},{"title":"Haltung","text":"Höre zu, bleib verbindlich und frage nach, wenn etwas unklar bleibt."}]}]},{"eyebrow":"Abschnitt 02","title":"Argumentation in der Selbstpräsentation","pill":"02 · Argumentation in der Selbstpräsentation","blocks":[{"t":"lead","text":"Verbinde deinen beruflichen Hintergrund, ein belegbares Beispiel und den Nutzen für die Zielrolle. Eine kurze Pause nach dem Schluss gibt Raum für die nächste Frage."},{"t":"flow","cols":2,"steps":[{"num":"01","title":"Profil","text":"Sag, wofür du beruflich stehst."},{"num":"02","title":"Beispiel","text":"Nenne eine relevante Handlung mit Ergebnis."},{"num":"03","title":"Bezug","text":"Verbinde das Beispiel mit der Rolle."}]}]},{"eyebrow":"Abschnitt 03","title":"Bedarf im Rollenspiel erfragen","pill":"03 · Bedarf im Rollenspiel erfragen","blocks":[{"t":"lead","text":"Vereinbare einen kurzen Gesprächsrahmen und nutze offene Fragen. Fasse den Bedarf in eigenen Worten zusammen, bevor du eine Lösung vorschlägst."},{"t":"checklist","items":[{"title":"Eröffnen","text":"Kläre Ziel und verfügbare Zeit."},{"title":"Vertiefen","text":"Frage nach Anlass, Auswirkung und Entscheidung."},{"title":"Vereinbaren","text":"Fasse zusammen und schlage einen konkreten nächsten Schritt vor."}]}]},{"eyebrow":"Abschnitt 04","title":"Die Fallstudie strukturieren","pill":"04 · Die Fallstudie strukturieren","blocks":[{"t":"lead","text":"Kläre Auftrag und Erfolgskriterium. Trenne gegebene Informationen von Annahmen, entscheide dich für eine begründete Priorität und nenne, wie du sie prüfen würdest."},{"t":"note","text":"Wenn dir beispielsweise die Ausgangsquote eines Funnels fehlt, kennzeichne das bei der Diagnose und nenne die Daten, die du prüfen würdest."}]},{"eyebrow":"Zusammenfassung","title":"Recap & Aufgabe","pill":"Recap & Aufgabe","blocks":[{"t":"cards","cols":2,"items":[{"title":"Ein Interview als Arbeitsprobe","text":"Im Gespräch zählt auch, wie du zu einer Antwort kommst."},{"title":"Argumentation in der Selbstpräsentation","text":"Wähle Belege, die zur ausgeschriebenen Aufgabe passen."},{"title":"Bedarf im Rollenspiel erfragen","text":"Der passende nächste Schritt entsteht aus dem bestätigten Bedarf."},{"title":"Die Fallstudie strukturieren","text":"Eine Fallstudie macht Annahmen und Entscheidungen transparent."}]},{"t":"task","label":"Deine Lernübung","title":"Eine kurze Arbeitsprobe vorbereiten","goals":["Schreibe eine Vorstellung für eine Zielrolle.","Formuliere vier offene Fragen für ein Discovery-Rollenspiel.","Erkläre in einer Fallstudie eine Annahme und ihren Prüfweg."]}]}]},"4.2.3":{"hero":{"eyebrow":"Kapitel 4.2.3 · Lektion 3","title":"Selbstpräsentation mit Nutzenbezug","desc":"Wähle passende Erfahrungen aus und verbinde sie mit dem Beitrag, den du in der ausgeschriebenen Rolle leisten kannst.","chips":["Modul 4 · Sales-Interview","Lektion + Wissenscheck"]},"sections":[{"eyebrow":"Abschnitt 01","title":"Die Zielrolle zuerst lesen","pill":"01 · Die Zielrolle zuerst lesen","blocks":[{"t":"lead","text":"Beginne mit den wichtigsten Tätigkeiten aus der Anzeige. Wenn ein Inside-Sales-Team viele Angebote nachfasst, ist ein belegbares Beispiel zu Wiedervorlagen und Kundengesprächen relevant."},{"t":"table","head":["Mögliche Aufgabe","Geeignete Erfahrung"],"rows":[["Angebote nachfassen","Offene Rückfragen klären und Folgetermine abstimmen"],["Bestand entwickeln","Bedarf wiederkehrender Kunden erkennen und passende Ergänzungen anbieten"],["Reklamationen bearbeiten","Ursache erheben, internen Lösungsweg abstimmen und Rückmeldung geben"]]}]},{"eyebrow":"Abschnitt 02","title":"Erfahrung und Stärke verbinden","pill":"02 · Erfahrung und Stärke verbinden","blocks":[{"t":"lead","text":"Beschreibe, was du in einer konkreten Situation getan hast. Leite die Stärke aus der Handlung ab, zum Beispiel Organisation aus einer verlässlichen Nachverfolgung mehrerer Vorgänge."},{"t":"cards","cols":2,"items":[{"title":"Ausgangslage","text":"Welche Aufgabe hat dich gefordert?"},{"title":"Beitrag","text":"Welche Handlung würde eine andere Person aus dem Team bestätigen?"}]}]},{"eyebrow":"Abschnitt 03","title":"Nutzen für den Arbeitgeber erklären","pill":"03 · Nutzen für den Arbeitgeber erklären","blocks":[{"t":"lead","text":"Mach den Bezug zur Zielrolle ausdrücklich. Aus „Ich habe Angebote nachgefasst“ wird ein Beitrag zur Pflege offener Chancen, wenn die ausgeschriebene Rolle genau das braucht."},{"t":"flow","cols":2,"steps":[{"num":"01","title":"Erfahrung","text":"In welchem Umfeld hast du gearbeitet?"},{"num":"02","title":"Stärke","text":"Was hast du nachweislich gut gelöst?"},{"num":"03","title":"Nutzen","text":"Bei welcher Zielaufgabe hilft dieser Beitrag?"}]}]},{"eyebrow":"Abschnitt 04","title":"Die Kurzvorstellung laut üben","pill":"04 · Die Kurzvorstellung laut üben","blocks":[{"t":"lead","text":"Schreibe Stichpunkte und sprich die Vorstellung frei. Kürze Lebenslaufdetails, die deinen Kernpunkt verwässern, und teste, ob jemand den Nutzen in eigenen Worten wiedergeben kann."},{"t":"checklist","items":[{"title":"Einstieg","text":"Nenne kurz deinen Hintergrund und die Zielrichtung."},{"title":"Schluss","text":"Mach den Bezug zur Aufgabe hörbar und lass Raum für eine Rückfrage."}]}]},{"eyebrow":"Zusammenfassung","title":"Recap & Aufgabe","pill":"Recap & Aufgabe","blocks":[{"t":"cards","cols":2,"items":[{"title":"Die Zielrolle zuerst lesen","text":"Die Aufgaben der Zielrolle bestimmen deine Schwerpunkte."},{"title":"Erfahrung und Stärke verbinden","text":"Ein konkretes Beispiel macht die Stärke glaubwürdig."},{"title":"Nutzen für den Arbeitgeber erklären","text":"Beende das Beispiel mit seiner Bedeutung für die Rolle."},{"title":"Die Kurzvorstellung laut üben","text":"Eine Probe zeigt, welche Details du kürzen kannst."}]},{"t":"task","label":"Deine Lernübung","title":"Eine eigene Selbstpräsentation schreiben","goals":["Wähle drei Schwerpunkte aus der Anzeige.","Ordne jedem Schwerpunkt eine konkrete Erfahrung zu.","Sprich deinen Entwurf frei und kürze nach Feedback."]}]}]},"4.2.4":{"hero":{"eyebrow":"Kapitel 4.2.4 · Lektion 4","title":"Interview-Training und Auswahlverfahren","desc":"Bereite dich auf die einzelnen Auswahlrunden vor und trainiere Kurzvorstellung, Stressfragen und eigene Rückfragen.","chips":["Modul 4 · Sales-Interview","Lektion + Wissenscheck"]},"sections":[{"eyebrow":"Abschnitt 01","title":"Auswahlrunden unterscheiden","pill":"01 · Auswahlrunden unterscheiden","blocks":[{"t":"lead","text":"Ein erstes Gespräch klärt Grundlagen. Das Fachgespräch prüft Arbeitsweise und Leistungen. Rollenspiel oder Fallstudie können hinzukommen, bevor das Unternehmen eine Entscheidung und ein Angebot bespricht."},{"t":"flow","cols":2,"steps":[{"num":"01","title":"Screening","text":"Rolle, Motivation und Rahmenbedingungen klären."},{"num":"02","title":"Fachrunde","text":"Erfahrungen und Herangehensweise anhand von Beispielen erläutern."},{"num":"03","title":"Arbeitsprobe","text":"Verkaufsgespräch oder Fallaufgabe durchführen."},{"num":"04","title":"Abschlussrunde","text":"Zusammenarbeit und nächste Schritte besprechen."}]}]},{"eyebrow":"Abschnitt 02","title":"Den 60-Sekunden-Pitch aufbauen","pill":"02 · Den 60-Sekunden-Pitch aufbauen","blocks":[{"t":"lead","text":"Nenne deinen Hintergrund, eine belegbare Stärke und deinen Bezug zur ausgeschriebenen Stelle. Übe einen Einstieg, der auch nach einer Unterbrechung verständlich bleibt."},{"t":"note","text":"Stoppe die Zeit beim Lautsprechen. Kürze zuerst Stationen und Details, die dein stärkstes Beispiel nicht erklären."}]},{"eyebrow":"Abschnitt 03","title":"Unter Druck sachlich bleiben","pill":"03 · Unter Druck sachlich bleiben","blocks":[{"t":"lead","text":"Nimm dir bei einer Stressfrage einen Moment Zeit. Kläre die Frage bei Bedarf und antworte mit einem konkreten Beispiel oder einem begründeten Vorgehen."},{"t":"quote","text":"Bei „Verkaufe mir diesen Stift“ könntest du fragen, wofür die Person einen Stift braucht und was am bisherigen Modell stört."}]},{"eyebrow":"Abschnitt 04","title":"Eigene Fragen stellen und nachfassen","pill":"04 · Eigene Fragen stellen und nachfassen","blocks":[{"t":"lead","text":"Frage nach Einarbeitung, Zielmessung und Zusammenarbeit. Am Ende klärst du den nächsten Schritt und hältst unmittelbar danach fest, was du gelernt hast."},{"t":"checklist","items":[{"title":"Einarbeitung","text":"Was soll ich nach den ersten drei Monaten eigenständig können?"},{"title":"Ziele","text":"Welche Ergebnisse erwartet ihr und an welchen Daten messt ihr sie?"}]}]},{"eyebrow":"Zusammenfassung","title":"Recap & Aufgabe","pill":"Recap & Aufgabe","blocks":[{"t":"cards","cols":2,"items":[{"title":"Auswahlrunden unterscheiden","text":"Bereite pro Runde die passenden Belege vor."},{"title":"Den 60-Sekunden-Pitch aufbauen","text":"Ein kurzer Pitch braucht einen klaren Schwerpunkt."},{"title":"Unter Druck sachlich bleiben","text":"Der Gesprächspartner kann deine Ruhe und Struktur beobachten."},{"title":"Eigene Fragen stellen und nachfassen","text":"Gute Rückfragen helfen dir, die tatsächliche Arbeitsweise zu beurteilen."}]},{"t":"task","label":"Deine Lernübung","title":"Eine Interviewrunde simulieren","goals":["Übe deine Vorstellung in 60 Sekunden.","Beantworte eine Stressfrage in zwei oder drei Sätzen.","Formuliere zwei eigene Fragen zum Team und zur Zielmessung."]}]}]},"4.2.5":{"hero":{"eyebrow":"Kapitel 4.2.5 · Lektion 5","title":"STAR-Methode für Interviewantworten","desc":"Strukturiere Beispiele mit Situation, Aufgabe, Handlung und Ergebnis, damit dein eigener Beitrag nachvollziehbar wird.","chips":["Modul 4 · Sales-Interview","Lektion + Wissenscheck"]},"sections":[{"eyebrow":"Abschnitt 01","title":"Verhaltensfragen erkennen","pill":"01 · Verhaltensfragen erkennen","blocks":[{"t":"lead","text":"Fragen wie „Erzähl von einer schwierigen Kundensituation“ verlangen ein konkretes Erlebnis. Wähle eine Episode, die die gefragte Fähigkeit sichtbar macht."},{"t":"checklist","items":[{"title":"Kundenkonflikt","text":"Wann hast du zuerst die Ursache geklärt?"},{"title":"Zeitdruck","text":"Wie hast du Aufgaben neu priorisiert?"},{"title":"Lernen","text":"Wie hast du eine Rückmeldung umgesetzt?"}]}]},{"eyebrow":"Abschnitt 02","title":"Situation und Aufgabe trennen","pill":"02 · Situation und Aufgabe trennen","blocks":[{"t":"lead","text":"Situation beschreibt den Rahmen. Task benennt, was du darin erreichen oder lösen solltest. Beides bleibt kurz, damit Zeit für deine Handlung und das Ergebnis bleibt."},{"t":"table","head":["STAR-Teil","Leitfrage"],"rows":[["Situation","Was war passiert und unter welchen Bedingungen?"],["Task","Welches Ziel oder Problem lag in deiner Verantwortung?"]]}]},{"eyebrow":"Abschnitt 03","title":"Handlung und Ergebnis belegen","pill":"03 · Handlung und Ergebnis belegen","blocks":[{"t":"lead","text":"Unter Action beschreibst du deine eigenen Entscheidungen und Schritte. Result erklärt die beobachtbare Wirkung und gegebenenfalls, was du daraus gelernt hast."},{"t":"flow","cols":2,"steps":[{"num":"01","title":"Situation","text":"Zwei dringende Aufträge fehlten in der Übergabeliste."},{"num":"02","title":"Task","text":"Die Bearbeitung bis Feierabend absichern."},{"num":"03","title":"Action","text":"Status geklärt, Zuständigkeiten abgestimmt und die Übergabeliste ergänzt."},{"num":"04","title":"Result","text":"Beide Aufträge wurden übernommen und am selben Tag bestätigt."}]}]},{"eyebrow":"Abschnitt 04","title":"Antworten eingrenzen und vertiefen","pill":"04 · Antworten eingrenzen und vertiefen","blocks":[{"t":"lead","text":"Übe deine Beispiele in kurzer Form. Wenn eine Frage sehr persönlich oder unklar ist, kannst du höflich nach dem Bezug zur Position fragen und selbst entscheiden, wie viel du erläuterst."},{"t":"note","text":"Ein glaubwürdiges Resultat kann ein bestätigter Folgetermin, ein vermiedener Fehler oder eine beobachtbare Verbesserung sein."}]},{"eyebrow":"Zusammenfassung","title":"Recap & Aufgabe","pill":"Recap & Aufgabe","blocks":[{"t":"cards","cols":2,"items":[{"title":"Verhaltensfragen erkennen","text":"Bau dir einen Vorrat an tatsächlichen Situationen auf."},{"title":"Situation und Aufgabe trennen","text":"Kontext und Verantwortung beantworten verschiedene Fragen."},{"title":"Handlung und Ergebnis belegen","text":"Dein Beitrag und seine Wirkung sollen getrennt erkennbar sein."},{"title":"Antworten eingrenzen und vertiefen","text":"Eine klare Antwort lässt sich auf Nachfrage mit Details vertiefen."}]},{"t":"task","label":"Deine Lernübung","title":"Zwei STAR-Beispiele vorbereiten","goals":["Wähle eine Kunden- und eine Drucksituation.","Notiere Situation, Aufgabe, eigene Handlung und Ergebnis.","Sprich beide Antworten laut und lass dich zu deinem Beitrag befragen."]}]}]},"4.2.6":{"hero":{"eyebrow":"Kapitel 4.2.6 · Lektion 6","title":"Gehalt, Marktwert und Vergütungsmodelle","desc":"Vergleiche Gehaltsangebote anhand von Fixum, variabler Vergütung und Zielbedingungen und bereite eine begründete Verhandlung vor.","chips":["Modul 4 · Sales-Interview","Lektion + Wissenscheck"]},"sections":[{"eyebrow":"Abschnitt 01","title":"Fixgehalt, Variable und OTE verstehen","pill":"01 · Fixgehalt, Variable und OTE verstehen","blocks":[{"t":"lead","text":"Das Fixgehalt ist die feste Vergütung. Variable Zahlung hängt von vereinbarten Bedingungen ab. On-Target Earnings (OTE) bezeichnet die Gesamtvergütung bei 100 % Zielerreichung nach dem jeweiligen Modell."},{"t":"table","head":["Begriff","Beispielrechnung"],"rows":[["Fixgehalt","45.000 € pro Jahr"],["Variable bei 100 %","15.000 € pro Jahr"],["OTE","60.000 € pro Jahr bei 100 % Zielerreichung"]]}]},{"eyebrow":"Abschnitt 02","title":"Auszahlung und Zielbedingungen prüfen","pill":"02 · Auszahlung und Zielbedingungen prüfen","blocks":[{"t":"lead","text":"Erfrage Berechnungsgrundlage, Auszahlungszeitpunkt und Ramp-up in der Einarbeitung. Die Auszahlung kann von Schwellen, Staffelung und Deckelung abhängen."},{"t":"checklist","items":[{"title":"Quote","text":"Wie viele Personen im Team erreichen das Ziel und in welchem Zeitraum?"},{"title":"Mechanik","text":"Was genau löst eine Auszahlung aus und wann wird sie fällig?"}]}]},{"eyebrow":"Abschnitt 03","title":"Den eigenen Marktwert recherchieren","pill":"03 · Den eigenen Marktwert recherchieren","blocks":[{"t":"lead","text":"Vergleiche Quellen für ähnliche Rollen nach Region, Erfahrungsniveau, Segment und Aufgaben. Halte getrennt fest, ob eine Angabe nur das Fixum oder die Zielvergütung meint."},{"t":"note","text":"Nutze mehrere datierte Angaben und erkläre im Gespräch, welche Verantwortung und welchen nachweisbaren Beitrag du mitbringst."}]},{"eyebrow":"Abschnitt 04","title":"Mit drei Zielen verhandeln","pill":"04 · Mit drei Zielen verhandeln","blocks":[{"t":"lead","text":"Lege eine gewünschte Vergütung, deine interne Untergrenze und eine Alternative fest. Je nach Situation kommen ein früher Gehaltsreview, Weiterbildung oder ein anderes Fix-Variabel-Verhältnis infrage."},{"t":"flow","cols":2,"steps":[{"num":"01","title":"Wunschziel","text":"Formuliere und begründe deine Forderung."},{"num":"02","title":"Untergrenze","text":"Kläre vorab, welches Paket sich für dich rechnet."},{"num":"03","title":"Alternative","text":"Überlege, was bei kleinerem Spielraum einen Unterschied macht."}]}]},{"eyebrow":"Zusammenfassung","title":"Recap & Aufgabe","pill":"Recap & Aufgabe","blocks":[{"t":"cards","cols":2,"items":[{"title":"Fixgehalt, Variable und OTE verstehen","text":"OTE ist ein Zielwert. Frage, was das Team tatsächlich erreicht."},{"title":"Auszahlung und Zielbedingungen prüfen","text":"Vergleiche Angebote auch bei einer schwächeren Zielerreichung."},{"title":"Den eigenen Marktwert recherchieren","text":"Eine vergleichbare Rolle ist aussagekräftiger als das bisherige Gehalt allein."},{"title":"Mit drei Zielen verhandeln","text":"Deine Untergrenze dient deiner eigenen Entscheidung."}]},{"t":"task","label":"Deine Lernübung","title":"Zwei fiktive Angebote vergleichen","goals":["Berechne das OTE aus Fixum und Zielvariable.","Notiere zwei Fragen zur Auszahlung und Einarbeitung.","Lege Wunschziel, Untergrenze und Alternative für ein Übungsgespräch fest."]}]}]},"4.2.7":{"hero":{"eyebrow":"Kapitel 4.2.7 · Lektion 7","title":"Mock Interviews und Auswahl-Simulation","desc":"Übe ein Auswahlgespräch mit festen Rollen, kriterienbasiertem Feedback und einer zweiten Runde.","chips":["Modul 4 · Sales-Interview","Lektion + Wissenscheck"]},"sections":[{"eyebrow":"Abschnitt 01","title":"Die Simulation vorbereiten","pill":"01 · Die Simulation vorbereiten","blocks":[{"t":"lead","text":"Legt eine konkrete Zielrolle fest und verteilt die Rollen Bewerber, Interviewer und Beobachter. Erstellt einen kurzen Ablauf und wählt vorab, welche Verhaltensweisen ihr beobachten wollt."},{"t":"table","head":["Rolle","Verantwortung"],"rows":[["Bewerber","Kurzvorstellung, Beispiele und eigene Fragen vorbereiten"],["Interviewer","Nachfragen stellen und die Runde zeitlich steuern"],["Beobachter","Konkrete Aussagen und Reaktionen für das Feedback festhalten"]]}]},{"eyebrow":"Abschnitt 02","title":"Interview und Rolle spielen","pill":"02 · Interview und Rolle spielen","blocks":[{"t":"lead","text":"Startet mit der Vorstellung. Nutzt dann individuelle Rückfragen, eine Herausforderung aus dem Vertriebsalltag und Raum für Fragen zur Stelle."},{"t":"flow","cols":2,"steps":[{"num":"01","title":"Einstieg","text":"Stell deine Passung in kurzer Form vor."},{"num":"02","title":"Vertiefung","text":"Belege eine Erfahrung und reagiere auf Rückfragen."},{"num":"03","title":"Arbeitsprobe","text":"Kläre Bedarf in einem Gespräch oder strukturiere eine Fallfrage."},{"num":"04","title":"Abschluss","text":"Stell eine Rückfrage und vereinbare das Ende der Runde."}]}]},{"eyebrow":"Abschnitt 03","title":"Feedback anhand von Kriterien geben","pill":"03 · Feedback anhand von Kriterien geben","blocks":[{"t":"lead","text":"Unterscheidet Marktfit, Performance und Potenzial. Bewertet die erkennbare Passung, das Verhalten im Gespräch und die Lernfähigkeit anhand beobachtbarer Beispiele."},{"t":"table","head":["Kriterium","Beobachtungsfrage"],"rows":[["Marktfit","Passen Motivation und Beispiele zu den Aufgaben?"],["Performance","Sind Struktur, Fragen und Reaktionen verständlich?"],["Potenzial","Wie geht die Person mit Rückfragen und Entwicklungsimpulsen um?"]]}]},{"eyebrow":"Abschnitt 04","title":"Feedback in einen Versuch übersetzen","pill":"04 · Feedback in einen Versuch übersetzen","blocks":[{"t":"lead","text":"Vergleiche deine Selbsteinschätzung mit dem, was andere beobachtet haben. Wähle eine Änderung und teste sie in einer kurzen zweiten Runde."},{"t":"note","text":"Beispiel: Fasse vor dem Lösungsvorschlag den Bedarf in einem Satz zusammen und lass ihn im Rollenspiel bestätigen."}]},{"eyebrow":"Zusammenfassung","title":"Recap & Aufgabe","pill":"Recap & Aufgabe","blocks":[{"t":"cards","cols":2,"items":[{"title":"Die Simulation vorbereiten","text":"Alle Beteiligten brauchen die gleiche Stellenbeschreibung und klare Aufgaben."},{"title":"Interview und Rolle spielen","text":"Die Simulation soll eine echte Entscheidungssituation abbilden."},{"title":"Feedback anhand von Kriterien geben","text":"Belege Feedback mit einer konkreten Stelle aus dem Gespräch."},{"title":"Feedback in einen Versuch übersetzen","text":"Ein klarer Fokus erleichtert den Vergleich zwischen zwei Versuchen."}]},{"t":"task","label":"Deine Lernübung","title":"Ein Interview in Dreiergruppen üben","goals":["Legt Rolle und Bewertungskriterien fest.","Spielt Vorstellung, Rückfragen und Arbeitsprobe durch.","Wiederholt eine Stelle mit genau einer Änderung."]}]}]},"4.3.1":{"hero":{"eyebrow":"Kapitel 4.3.1 · Lektion 1","title":"Abschluss und finaler CV-Check","desc":"Prüfe vor der Bewerbung Zielrichtung, relevante Erfahrung, Erfolge, roten Faden und Lesbarkeit deines Lebenslaufs.","chips":["Modul 4 · Abschluss","Lektion + Wissenscheck"]},"sections":[{"eyebrow":"Abschnitt 01","title":"Zielposition und Erfahrung abgleichen","pill":"01 · Zielposition und Erfahrung abgleichen","blocks":[{"t":"lead","text":"Lies die Zielanzeige und dann deinen CV wie ein Recruiter. Markiere, wo die wichtigsten Anforderungen tatsächlich belegt sind und ob diese Stellen beim Überfliegen auffallen."},{"t":"checklist","items":[{"title":"Zielposition","text":"Ist die berufliche Richtung klar?"},{"title":"Passende Erfahrung","text":"Sind die wichtigsten Tätigkeiten ausreichend konkret beschrieben?"}]}]},{"eyebrow":"Abschnitt 02","title":"Transfer und roten Faden prüfen","pill":"02 · Transfer und roten Faden prüfen","blocks":[{"t":"lead","text":"Erkläre Wechsel und relevante Zeiträume sachlich. Bei einer neuen Branche sollte sichtbar sein, welche bisherigen Fähigkeiten dir bei den neuen Aufgaben helfen."},{"t":"cards","cols":2,"items":[{"title":"Zeitachse","text":"Stationen und Übergänge passen in eine verständliche Chronologie."},{"title":"Quereinstieg","text":"Ein Praxisbeispiel zeigt, wo eine vertraute Fähigkeit in der Zielrolle gebraucht wird."}]}]},{"eyebrow":"Abschnitt 03","title":"Nachvollziehbare Ergebnisse zeigen","pill":"03 · Nachvollziehbare Ergebnisse zeigen","blocks":[{"t":"lead","text":"Nutze Umfang, Häufigkeit, Eigenverantwortung, Schwierigkeit oder Wirkung, um einen Beitrag greifbar zu machen. Wähle die Angaben, die du sicher erläutern kannst."},{"t":"table","head":["Prüfpunkt","Frage"],"rows":[["Umfang und Häufigkeit","Wie viele Fälle, Kunden oder Vorgänge in welchem Zeitraum?"],["Verantwortung und Schwierigkeit","Was lag bei dir und was war anspruchsvoll?"],["Wirkung","Was hat sich verändert und woran erkennst du es?"]]}]},{"eyebrow":"Abschnitt 04","title":"Export und Abgabe prüfen","pill":"04 · Export und Abgabe prüfen","blocks":[{"t":"lead","text":"Öffne die Datei, die du tatsächlich versenden willst. Prüfe Kontaktzeile, Daten und Umbrüche, kontrolliere den Anschluss an die Stellenanzeige und teste bei einem Text-PDF die Kopierreihenfolge."},{"t":"flow","cols":2,"steps":[{"num":"01","title":"Passung","text":"Zielposition und Belege prüfen."},{"num":"02","title":"Fakten","text":"Daten, Aussagen und Kontaktdaten verifizieren."},{"num":"03","title":"Export","text":"Lesbarkeit, Seitenumbrüche und Dateiname kontrollieren."},{"num":"04","title":"Ablage","text":"Version zusammen mit der Ausschreibung speichern."}]}]},{"eyebrow":"Zusammenfassung","title":"Recap & Aufgabe","pill":"Recap & Aufgabe","blocks":[{"t":"cards","cols":2,"items":[{"title":"Zielposition und Erfahrung abgleichen","text":"Die angestrebte Rolle und passende Belege sollten schnell erkennbar sein."},{"title":"Transfer und roten Faden prüfen","text":"Der Leser soll deinen Weg ohne Rätsel nachvollziehen können."},{"title":"Nachvollziehbare Ergebnisse zeigen","text":"Ein guter Beleg erklärt den Beitrag, den du persönlich geleistet hast."},{"title":"Export und Abgabe prüfen","text":"Kontrolliere die tatsächliche Versandfassung."}]},{"t":"task","label":"Deine Lernübung","title":"Deinen finalen CV gegenlesen","goals":["Arbeite die sechs Punkte der Kurscheckliste ab.","Ändere zwei vage Aussagen in konkrete Belege.","Lass die fertige Fassung kurz von einer anderen Person prüfen."]}]}]}},"groups":[{"id":"2.8","code":"2.8","title":"Kunden-Pitch","lessons":[{"id":"2.8.1","title":"Grundlagen der Verkaufspräsentation"},{"id":"2.8.2","title":"Die Gestaltung deiner Botschaft"},{"id":"2.8.3","title":"Gestaltung der Präsentation mit Pitch"},{"id":"2.8.4","title":"Präsentationstechniken"},{"id":"2.8.5","title":"Pitch Day: Präsentieren & Feedback"},{"id":"2.8.6","title":"Pitch-Day 1"}]},{"id":"2.9","code":"2.9","title":"Team-Pitch","lessons":[{"id":"2.9.1","title":"Kickoff & Kundenverständnis"},{"id":"2.9.2","title":"Content-Strategie entlang der Customer Journey"},{"id":"2.9.3","title":"Digitale Ansprache & Outreach-Kampagnen"},{"id":"2.9.4","title":"Lead Management & Erfolgsmessung"},{"id":"2.9.5","title":"Pitch-Day 2"}]}],"kam":[{"id":"2.7.6","title":"Kommunikation & Konfliktmanagement im KAM"},{"id":"2.7.7","title":"Einsatz von KPIs im KAM"},{"id":"2.7.8","title":"Einführung in Customer Success"},{"id":"2.7.9","title":"Strukturierter Customer Service mit dem Help Desk"},{"id":"2.7.11","title":"Omnichannel-Kommunikation im Customer Support"},{"id":"2.7.12","title":"Ticketing und Fall-Management mit HubSpot"},{"id":"2.7.13","title":"Wissensdatenbank & Self-Service"},{"id":"2.7.14","title":"Kundenfeedback, Erfolgsmessung & Kundenbindung"},{"id":"2.7.15","title":"HubSpot Service Hub Prüfungsvorbereitung"}],"bedarf":{"id":"2.5","code":"2.5","title":"Bedarfsanalyse Deep Dive","lessons":[{"id":"2.5.1","title":"Fundament: Bedürfnis, Rapport & Opening"},{"id":"2.5.2","title":"Gesprächsphasen: Zuhören, Fragen & Give and Get"},{"id":"2.5.3","title":"SPIN Selling: Situation & Problem"},{"id":"2.5.4","title":"SPIN Deep Dive: Implication & Need-Payoff"}]},"recap":[{"id":"2.6.3","title":"Recap: Lead Management"}],"project":[{"eyebrow":"Pitch-Entwicklung · 2.8","title":"Kunden-Pitch: Weidner","pill":"12 · Kunden-Pitch","blocks":[{"t":"lead","text":"Die Verkaufspräsentation verdichtet das Projekt auf die Sicht von Jens Hartwig: liegen gebliebene Messekontakte, klare Zuständigkeiten und ein nächster Schritt im CRM. Der vollständige Kunden-Pitch schließt den Abschnitt 2.8 ab."},{"t":"flow","cols":2,"steps":[{"num":"01","title":"Fundament","text":"ICP, Persona und die stärksten Nutzenargumente sammeln."},{"num":"02","title":"Geschichte","text":"Situation, Complication und Resolution zum Drehbuch verbinden."},{"num":"03","title":"Deck und Probe","text":"Action Titles, klare Visuals und ein gemessener Probelauf."},{"num":"04","title":"Pitch-Day 1","text":"Feedback nutzen und das finale Deck ablegen."}]},{"t":"button","label":"Komplettes Kunden-Pitchdeck ansehen · PDF","href":"assets/leadpilot/pitch/LeadPilot Final Pitch-Deck Weidner.pdf","download":false,"resourceLabel":"LeadPilot · PDF","sub":"Fiktives Unternehmensprojekt"},{"t":"golink","to":"2.8.6","label":"Zu 2.8.6 Pitch-Day 1","sub":"Deck, Pitch-Cockpit und Wissenscheck"}]},{"eyebrow":"Pitch-Entwicklung · 2.9","title":"Die gemeinsame Vertriebsstrategie","pill":"13 · Team-Strategie","blocks":[{"t":"lead","text":"Im Team-Projekt führen Patrick, André und Marc die Idee mit Content, Outreach, Priorisierung und Erfolgsmessung zusammen. Persona und Zielunternehmen sind Teil der fiktiven Fallstudie Weidner."},{"t":"table","head":["Etappe","Ergebnis im Projekt"],"rows":[["2.9.1 · Kickoff","Gemeinsame B2B-Idee, ICP, Persona Jens Hartwig, Hero Statement und USP."],["2.9.2 · Content","Infografik für Awareness, Workflow für Consideration, Demo-Angebot für Decision."],["2.9.3 · Outreach","Sequenz über E-Mail, LinkedIn und Telefon samt Nachrichten, Prioritäten und Stopp-Regeln."],["2.9.4 · Funnel & KPIs","Definierte Übergänge und Kennzahlen mit Zeitraum, Nenner und Messplan."],["2.9.5 · Pitch-Day 2","Deck finalisieren, gemeinsam proben und die Strategie vor der Jury erklären."]]},{"t":"note","text":"Die Q3-Zahlen im Teamdeck sind Szenariodaten: 650 Leads, 210 MQL, 75 SQL, 36 Angebote und 16 Neukunden. 16/36 ergeben rund 44,4 % Angebotsabschlussquote. 16/58 gestarteten Teamtests ergeben rund 27,6 % Trial-to-Paid. Sie belegen keinen realen Geschäftsbetrieb."}]},{"eyebrow":"Projektarchiv · 2.9","title":"Vollständiges Teamdeck & Dossier","pill":"14 · Team-Pitch","blocks":[{"t":"lead","text":"Das finale Deck mit Schlussfolie zeigt die verdichtete Geschichte. Das vollständige Dossier bewahrt die Herleitung zu Persona, Content, Nachrichten, Lead-Priorisierung, Funnel, KPIs und Design. Im Abschluss findest du zusätzlich Teleprompter, Hintergrund und Entwurfsskizzen."},{"t":"button","label":"Komplettes finales Team-Pitchdeck herunterladen · PowerPoint","href":"assets/leadpilot/pitch/Teampitch-Deck final mit Schlussfolie.pptx","download":true,"resourceLabel":"LeadPilot · PPTX","sub":"Fiktives Unternehmensprojekt"},{"t":"button","label":"Vollständiges Team-Pitch-Dossier ansehen · PDF","href":"assets/leadpilot/pitch/Team-Pitch Dossier LeadPilot1.pdf","download":false,"resourceLabel":"LeadPilot · PDF","sub":"Fiktives Unternehmensprojekt"},{"t":"golink","to":"2.9.5","label":"Zu 2.9.5 Pitch-Day 2","sub":"Finalisierung, Generalprobe, vollständige Materialien und Quiz"},{"t":"heading","text":"Versionen und Rechenannahmen"},{"t":"note","text":"Das finale Teamdeck hat zwölf Folien; im Dossier steht noch die frühere Planung mit 15. Die 150.000-€-Rechnung nutzt ebenfalls verschiedene Annahmen: Kunden-Deck und Dossier rechnen 3 Messen × 2 mögliche Aufträge × 25.000 €, das Teamdeck 60 offene Kontakte × 25 % × 10.000 €. Die Originale bleiben unverändert. Das Ergebnis ist Fallpotenzial, kein nachgewiesener Verlust."},{"t":"note","text":"Preise, Referenzgeschichten und Funktionsbeschreibungen gehören zum jeweiligen historischen Projektstand. Sie bestätigen weder aktuelle Produktpreise noch geprüfte Integrationen."}]}],"ihk":{"id":"m3","label":"Modul 3","title":"IHK-Zertifizierung","weeks":"3 Wochen","groups":[{"id":"3.2-w1","code":"W1","title":"Produkt & Zielgruppe","lessons":[{"id":"3.2.1","title":"Produktvision & Wertversprechen"},{"id":"3.2.2","title":"Ideal Customer Profile & Buyer Persona"},{"id":"3.2.3","title":"Problemanalyse: Pain, Feature, Benefit"},{"id":"3.2.4","title":"Wettbewerbsanalyse & USP"},{"id":"3.2.5","title":"Power Freitag: Produkt-One-Pager"}]},{"id":"3.2-w2","code":"W2","title":"Vertrieb & Pitch","lessons":[{"id":"3.2.6","title":"Digitale Vertriebsstrategie"},{"id":"3.2.7","title":"Go-to-Market-Plan & Kanäle"},{"id":"3.2.8","title":"Vertriebsprozesse & Tools"},{"id":"3.2.9","title":"Pitch-Struktur & Storytelling"},{"id":"3.2.10","title":"Power Freitag: Pitch-Draft abgeben"}]},{"id":"3.2-w3","code":"W3","title":"Präsentation & Finale","lessons":[{"id":"3.2.11","title":"Kommunikations- & Präsentationstechnik"},{"id":"3.2.12","title":"Pitch-Deck Erstellung"},{"id":"3.2.13","title":"Pitch-Proben & Feedback"}]}]},"job":{"id":"m4","label":"Modul 4","title":"Arbeitsmarktvorbereitung","weeks":"","groups":[{"id":"4.1","code":"4.1","title":"Lebenslauf & Sales-Karriere","lessons":[{"id":"4.1.1","title":"CV-Basics und Aufbau"},{"id":"4.1.2","title":"Sales-Karrierepfade zur Orientierung"},{"id":"4.1.3","title":"CV-Lücken und Stellenanzeigen"},{"id":"4.1.4","title":"Rollen und Karrierepfade im Detail"},{"id":"4.1.5","title":"Stärken und übertragbare Erfahrung"},{"id":"4.1.6","title":"Dein Lebenslauf für den Berufseinstieg"},{"id":"4.1.7","title":"Erfolge sichtbar machen und ATS"}]},{"id":"4.2","code":"4.2","title":"Sales-Interview","lessons":[{"id":"4.2.1","title":"Jobinterview-Basics und Vertrauen"},{"id":"4.2.2","title":"Sales-Interviews und Auswahlformate"},{"id":"4.2.3","title":"Selbstpräsentation mit Nutzenbezug"},{"id":"4.2.4","title":"Interview-Training und Auswahlverfahren"},{"id":"4.2.5","title":"STAR-Methode für Interviewantworten"},{"id":"4.2.6","title":"Gehalt, Marktwert und Vergütungsmodelle"},{"id":"4.2.7","title":"Mock Interviews und Auswahl-Simulation"}]},{"id":"4.3","code":"4.3","title":"Abschluss","lessons":[{"id":"4.3.1","title":"Abschluss und finaler CV-Check"}]}]},"compact":[{"title":"Key Accounts, Customer Support & Pitch","blocks":[{"t":"heading","text":"Key Accounts entwickeln"},{"t":"checklist","items":[{"title":"Account-Plan","text":"Bewerte Umsatzpotenzial, strategische Passung und Risiko. Halte Ziele, Beteiligte, Maßnahmen und Reviewtermine fest."},{"title":"Erwartungen","text":"Kläre Zuständigkeiten, Entscheidungsspielraum und Fristen. SCQA hilft, Sachlage, Problem, Frage und Antwort zu ordnen."},{"title":"Kennzahlen","text":"Definiere Zeitraum und Basis für Bestandserlöse, Ausbau und Abwanderung. Prüfe Nutzung und offene Risiken als frühe Signale."}]},{"t":"golink","to":"2.7.7","label":"2.7.7 · KPIs im KAM","sub":"Kennzahlen, Ziele und Maßnahmen im Account-Plan"},{"t":"heading","text":"Service und Customer Success"},{"t":"table","head":["Bereich","Was du prüfst"],"rows":[["Help Desk und Ticketing","Kanal, Ursache, Dringlichkeit, zugewiesene Person und nächstes Update im selben Vorgang dokumentieren."],["Wissensdatenbank","Häufige Fragen in getestete Anleitungen überführen, Verantwortliche festlegen und Artikel aktuell halten."],["Customer Success","Beim Start Kundenziele vereinbaren, Nutzung beobachten und rechtzeitig bei Abweichungen unterstützen."],["Feedback","CSAT erfasst Zufriedenheit nach einer Interaktion, CES den empfundenen Aufwand. NPS erfasst die Bereitschaft zur Weiterempfehlung."]]},{"t":"golink","to":"2.7.12","label":"2.7.12 · Ticketing und Fall-Management","sub":"Zuständigkeit, Status und Eskalation im Help Desk"},{"t":"golink","to":"2.7.14","label":"2.7.14 · Kundenfeedback und Erfolgsmessung","sub":"Service- und Bindungskennzahlen einordnen"},{"t":"heading","text":"Kunden-Pitch und Team-Pitch"},{"t":"flow","cols":2,"steps":[{"num":"01","title":"Kundenproblem","text":"Ausgangslage und Entscheidungshürde mit der Zielgruppe abgleichen."},{"num":"02","title":"Botschaft","text":"Mit Situation, Complication und Resolution eine Lösung herleiten."},{"num":"03","title":"Präsentation","text":"Pro Folie eine Aussage belegen, den Vortrag proben und den nächsten Schritt benennen."},{"num":"04","title":"Vertriebsstrategie","text":"Content, Outreach und Funnel-Übergänge verzahnen. Jede Kennzahl braucht Zeitraum, Zähler und Bezugsgröße."}]},{"t":"golink","to":"2.8.3","label":"2.8.3 · Die Präsentation gestalten","sub":"Storyline, Folien und Handlungsaufforderung"},{"t":"golink","to":"2.9.4","label":"2.9.4 · Lead Management und Erfolgsmessung","sub":"Funnel-Übergänge und Kennzahlen im Team-Pitch"}]},{"title":"IHK-Zertifizierung & Unternehmenspitch","blocks":[{"t":"heading","text":"Prüfungsformat"},{"t":"table","head":["Baustein","Inhalt"],"rows":[["Pitch","Zehn Minuten Präsentation der eigenen B2B-Geschäftsidee, ohne Überziehen."],["Fachgespräch","Etwa fünf Minuten Fragen zum Pitch und zu Kernbegriffen der Weiterbildung."],["Bewertung","Klarheit, Struktur, Zeit, Storytelling und Auftreten."]]},{"t":"golink","to":"3.2.1","label":"3.2.1 · Produktvision & Wertversprechen","sub":"Prüfungskriterien, Golden Circle und Wertversprechen"},{"t":"heading","text":"Vom Produkt zum Pitch"},{"t":"flow","cols":2,"steps":[{"num":"01","title":"Zielkunde","text":"ICP, Buyer Persona und negatives ICP."},{"num":"02","title":"Problem und Nutzen","text":"Pain → Feature → Benefit, rational und emotional."},{"num":"03","title":"Abgrenzung","text":"Wettbewerbsvergleich und USP in zwei Sätzen."},{"num":"04","title":"Vertrieb","text":"Inbound und Outbound, Kanäle, Funnel und KPIs wie CAC und CLV."}]},{"t":"golink","to":"3.2.8","label":"3.2.8 · Vertriebsprozesse & Tools","sub":"Funnel, KPIs, Social Selling und Q&A-Vorbereitung"},{"t":"heading","text":"Pitch-Struktur und Auftritt"},{"t":"checklist","items":[{"title":"Struktur","text":"Hook → Problem → Lösung und Nutzen → USP → Umsetzung → KPIs → Call-to-Action."},{"title":"Story","text":"Der Kunde ist der Held, das Produkt ist das Werkzeug."},{"title":"Auftritt","text":"Ruhiges Tempo, Pausen, Blickkontakt und Slides als Anker statt Skript."}]},{"t":"golink","to":"3.2.9","label":"3.2.9 · Pitch-Struktur & Storytelling","sub":"IHK-Struktur, Story-Modell und Strawman"},{"t":"golink","to":"3.2.13","label":"3.2.13 · Pitch-Proben & Feedback","sub":"Feedback-Kriterien und Vorbereitung aufs Fachgespräch"}]},{"title":"Lebenslauf & Sales-Karriere","blocks":[{"t":"heading","text":"Sales-Rollen vergleichen"},{"t":"table","head":["Frage","Woran du es erkennst"],"rows":[["Welches Umfeld passt?","Startup und Corporate unterscheiden sich häufig bei Aufgabenbreite und Prozessreife."],["Wer kauft?","SMB und Enterprise unterscheiden sich oft bei Entscheidungswegen und Verkaufszyklus."],["Wie wird verkauft?","Transaktional oder strategisch beschreibt Beratungstiefe. Outbound oder Inbound beschreibt, woher das Interesse kommt."],["Wofür bin ich verantwortlich?","SDR/BDR qualifizieren, AE führen zum Abschluss, KAM entwickeln Schlüsselkunden, Customer Success begleitet Kundenerfolg. Aufgaben variieren je Stelle."]]},{"t":"golink","to":"4.1.4","label":"4.1.4 · Rollen und Karrierepfade im Detail","sub":"Verantwortung, Lernkurve und Rollenpräferenz"},{"t":"heading","text":"Eine Stellenanzeige in CV-Belege übersetzen"},{"t":"flow","cols":2,"steps":[{"num":"01","title":"Anforderungen","text":"Muss und Kann markieren und die wichtigsten Aufgaben priorisieren."},{"num":"02","title":"Transfer","text":"Pro Aufgabe einen belegbaren Beitrag aus Beruf oder Weiterbildung auswählen."},{"num":"03","title":"Wirkung","text":"Tätigkeit mit Umfang, Häufigkeit, Verantwortung oder Ergebnis konkretisieren."},{"num":"04","title":"Versandfassung","text":"Jüngste Station zuerst, Übergänge verständlich, wichtige Punkte schnell sichtbar."}]},{"t":"golink","to":"4.1.3","label":"4.1.3 · CV-Lücken und Stellenanzeigen","sub":"Chronologie, Muss- und Kann-Kriterien"},{"t":"golink","to":"4.1.5","label":"4.1.5 · Stärken und übertragbare Erfahrung","sub":"Die Transfer-Checkliste anwenden"},{"t":"heading","text":"ATS und Lesbarkeit prüfen"},{"t":"note","text":"Verwende klare Abschnittsüberschriften, einheitliche Datumsangaben und relevante Suchbegriffe im Zusammenhang. Prüfe das Dateiformat der Anzeige. Bei einem Text-PDF hilft Kopieren in einen Editor, um die Reihenfolge zu kontrollieren."},{"t":"golink","to":"4.1.7","label":"4.1.7 · Erfolge sichtbar machen und ATS","sub":"Zahlen belegen und maschinelle Lesbarkeit verbessern"}]},{"title":"Sales-Interview & Gehalt","blocks":[{"t":"heading","text":"Selbstpräsentation und STAR"},{"t":"table","head":["Format","Aufbau"],"rows":[["Selbstpräsentation","Beruflicher Hintergrund → konkrete Stärke oder Erfahrung → Nutzen für die Zielrolle."],["STAR-Antwort","Situation → eigene Aufgabe (Task) → eigene Handlung (Action) → beobachtbares Ergebnis (Result)."],["Entwicklungsfeld","Lernstand ehrlich benennen und einen konkreten nächsten Entwicklungsschritt erklären."]]},{"t":"golink","to":"4.2.3","label":"4.2.3 · Selbstpräsentation mit Nutzenbezug","sub":"Passende Belege auswählen und laut üben"},{"t":"golink","to":"4.2.5","label":"4.2.5 · STAR-Methode für Interviewantworten","sub":"Verhaltensfragen anhand eines konkreten Beispiels beantworten"},{"t":"heading","text":"Auswahlrunden und Rollenspiele"},{"t":"checklist","items":[{"title":"Screening und Fachrunde","text":"Rahmen, Motivation und Fachbelege vorbereiten. Eigene Fragen zu Einarbeitung und Zielen stellen."},{"title":"Rollenspiel","text":"Rahmen setzen, offen fragen, Bedarf zusammenfassen und nächsten Schritt vereinbaren."},{"title":"Fallstudie","text":"Auftrag klären, Annahmen benennen, Empfehlung begründen und Erfolgskriterium festlegen."},{"title":"Mock Interview","text":"Passung, Auftreten und Lernfähigkeit anhand beobachtbarer Situationen besprechen. Eine Änderung im zweiten Versuch testen."}]},{"t":"golink","to":"4.2.7","label":"4.2.7 · Mock Interviews und Auswahl-Simulation","sub":"Feste Rollen, Beobachtung und zweite Runde"},{"t":"heading","text":"Vergütung vergleichen und verhandeln"},{"t":"note","text":"OTE bezeichnet Fixum plus variable Vergütung bei 100 % Zielerreichung. Frage nach Auszahlungsregeln, Einarbeitung und tatsächlicher Zielerreichung. Recherchiere vergleichbare Rollen und lege Wunschziel, persönliche Untergrenze und Alternative fest."},{"t":"golink","to":"4.2.6","label":"4.2.6 · Gehalt, Marktwert und Vergütungsmodelle","sub":"Angebote berechnen und Gehaltsgespräch vorbereiten"}]},{"title":"Finaler Bewerbungscheck","blocks":[{"t":"heading","text":"Sechs Fragen zum CV"},{"t":"checklist","items":[{"title":"Zielposition","text":"Erkennt man, welche Rolle du anstrebst?"},{"title":"Passung","text":"Stehen die Belege für die wichtigsten Aufgaben weit genug vorn?"},{"title":"Transfer","text":"Wird klar, welche Erfahrungen beim Wechsel ins neue Aufgabenfeld helfen?"},{"title":"Erfolge","text":"Sind Beitrag und Wirkung belegt?"},{"title":"Roter Faden","text":"Sind Stationen, Übergänge und Zeiträume verständlich?"},{"title":"Übersicht","text":"Sind Überschriften, Datumsangaben und Seitenumbrüche gut lesbar?"}]},{"t":"heading","text":"Vor dem Gespräch und Versand"},{"t":"checklist","items":[{"title":"Versand","text":"Empfänger, Dateiformat und tatsächlich angehängte Fassung kontrollieren."},{"title":"Gespräch","text":"Kurzvorstellung, zwei STAR-Beispiele, eigene Fragen und nächsten Schritt vorbereiten."},{"title":"Ablage","text":"Anzeige und eingereichte Fassung zur späteren Vorbereitung zusammen ablegen."}]},{"t":"golink","to":"4.3.1","label":"4.3.1 · Abschluss und finaler CV-Check","sub":"Schlussprüfung, Kurscheckliste und Wissenscheck"}]}],"glossary":{"Definitionen":[["Account-Plan","Arbeitsplan für einen Schlüsselkunden mit Zielen, Entscheidern, Chancen, Risiken, Verantwortlichen und Überprüfungsterminen."],["Action Title","Folienüberschrift, die die Aussage der Folie in einem Satz auf den Punkt bringt."],["ATS (Applicant Tracking System)","System zur Verwaltung von Bewerbungen. Je nach Produkt kann es Angaben aus Lebensläufen auslesen und für die Suche aufbereiten."],["Customer Success","Proaktive Begleitung nach dem Kauf. Das Team vereinbart Kundenziele, fördert die Nutzung und reagiert früh auf Risiken."],["Help Desk und Ticket","Der Help Desk bündelt Serviceanfragen. Ein Ticket hält Anliegen, Priorität, Status, Zuständigkeit und den nächsten Schritt fest."],["Inbound und Outbound","Inbound bearbeitet eingehendes Interesse. Outbound spricht ausgewählte potenzielle Kunden aktiv an."],["Key Account Management (KAM)","Planung und Entwicklung der Beziehungen zu ausgewählten Schlüsselkunden."],["Mock Interview","Übungsgespräch mit Bewerber, Interviewer und Beobachter. Rückmeldungen beziehen sich auf konkrete Situationen und liefern einen Ansatz für die Wiederholung."],["Muss- und Kann-Kriterien","Muss-Kriterien sind ausdrücklich geforderte Voraussetzungen. Kann-Kriterien sind erwünscht und können die Bewerbung stärken."],["Omnichannel-Support","Kundenservice über mehrere verbundene Kanäle. Der Fallverlauf bleibt bei einem Kanalwechsel für das Team verfügbar."],["Partner Management","Vertriebspartner gewinnen, befähigen und bei der gemeinsamen Marktbearbeitung unterstützen."],["Sales Operations","Unterstützt den Vertrieb bei Prozessen, Systemen, Datenqualität und Auswertungen."],["Sales Pipeline","Übersicht der Verkaufschancen nach Phase. Betrag, erwartetes Abschlussdatum und nächster Schritt helfen bei der Steuerung."],["Screening","Erste Auswahlrunde, in der Unternehmen und Bewerber meist Motivation, Profil und Rahmenbedingungen abgleichen."],["SMB und Enterprise","SMB bezeichnet kleine und mittlere Unternehmen. Enterprise bezeichnet Großkunden, bei denen typischerweise mehr Beteiligte am Kauf mitwirken."],["Verkaufs-Arbeitsprobe","Rollenspiel oder Fallstudie im Auswahlverfahren. Sichtbar werden etwa Fragetechnik, Gesprächsführung und der Umgang mit unvollständigen Informationen."],["Wissensdatenbank und Self-Service","Eine Wissensdatenbank sammelt geprüfte Anleitungen und Antworten. Self-Service hilft Kunden, häufige Anliegen selbst zu lösen."],["Impliziter und expliziter Pain","Ein impliziter Pain beschreibt einen Zustand oder ein Gefühl („läuft nicht optimal“). Ein expliziter Pain nennt eine messbare Konsequenz in Euro, Zeit oder Zahl und treibt Kaufentscheidungen."],["Give & Get","Prinzip für verbindliche nächste Schritte: Der Verkäufer gibt etwas, etwa eine Custom Demo oder ROI-Analyse, und der Kunde investiert ebenfalls, etwa mit internen Zahlen oder Zugang zu Entscheidern."]],"Modelle":[["Customer Journey für Content","Awareness macht ein Problem sichtbar. Consideration hilft beim Vergleich möglicher Lösungen. In der Decision-Phase unterstützt Content eine konkrete Entscheidung."],["Die vier Sales-Achsen","Startup oder Corporate, SMB oder Enterprise, transaktional oder strategisch sowie Outbound oder Inbound. Die vier Achsen beschreiben das Vertriebsumfeld unabhängig voneinander."],["Drei Ziele im Gehaltsgespräch","Wunschziel begründen, die persönliche Untergrenze für die eigene Entscheidung kennen und eine Alternative vorbereiten, etwa einen frühen Gehaltsreview."],["Health Score","Zusammengesetzter Indikator für den Zustand einer Kundenbeziehung. Nutzung, Feedback, Supportsignale oder Vertragsdaten können einfließen. Gewichte und Schwellenwerte legt das Team fest."],["Lead-Scoring und Routing","Scoring priorisiert Leads anhand definierter Signale wie Passung und Verhalten. Routing weist Leads nach Regeln einer zuständigen Person oder einem Team zu."],["Rollenpräferenz-Canvas","Tempo, Verantwortung, Abschlussart, Kundengröße und Vertriebskanal vergleichen, um eine konkrete Startrolle zu prüfen."],["SCQA","Situation beschreibt die Ausgangslage, Complication die Hürde, Question die daraus folgende Frage und Answer die vorgeschlagene Antwort."],["SCR für den Pitch","Situation, Complication, Resolution. Der Pitch führt von der Ausgangslage über die zentrale Hürde zur Lösung."],["Selbstpräsentation im Interview","Beruflichen Hintergrund, belegbare Erfahrung oder Stärke und ihren Nutzen für die Zielrolle verbinden."],["STAR-Methode","Situation, Task, Action, Result. Nenne Rahmen, eigene Aufgabe, eigene Handlung und beobachtbares Ergebnis."],["Transfer-Checkliste","Anforderung der Stelle, belegte Erfahrung, daraus erkennbare Fähigkeit und passende CV-Formulierung einander zuordnen."],["SPIN Selling","Fragetechnik nach Neil Rackham mit vier Fragearten: Situation, Problem, Implication und Need-Payoff. SPIN entwickelt im Gespräch Bedarf und Kaufbereitschaft und ergänzt Qualifizierungsframeworks wie BANT."]],"Kennzahlen":[["Angebotsabschlussquote","Gewonnene Angebote ÷ alle gewerteten Angebote × 100. Lege Zeitraum, Angebotsgruppe und den Umgang mit offenen Angeboten fest."],["Customer Effort Score (CES)","Erfasst den empfundenen Aufwand für ein Kundenanliegen. Dokumentiere Skala und Auswertungsregel, damit die Richtung des Werts eindeutig ist."],["Customer Satisfaction Score (CSAT)","Misst Zufriedenheit, oft nach einer konkreten Interaktion. Bei einer Top-Box-Auswertung teilst du die Anzahl als zufrieden gewerteter Antworten durch alle gültigen Antworten und multiplizierst mit 100."],["Erstreaktionszeit","Zeit vom Eingang eines Tickets bis zur ersten qualifizierten Antwort. Lege fest, ob die Messung nach Kalender- oder Servicezeiten erfolgt."],["Gewichtete Pipeline","Summe aus Dealbetrag × Abschlusswahrscheinlichkeit je offener Verkaufschance im betrachteten Zeitraum."],["Gross Revenue Retention (GRR)","Wiederkehrender Startumsatz abzüglich Kündigungen und Reduktionen, geteilt durch den Startumsatz derselben Kundengruppe × 100."],["Lösungszeit","Zeit vom Eingang eines Tickets bis zu seiner Lösung. Definiere, wie Warte- oder Pausenstatus behandelt werden."],["Net Promoter Score (NPS)","Anteil der Promotoren (9–10) minus Anteil der Detraktoren (0–6). Passive (7–8) zählen bei beiden Anteilen zur Basis aller gültigen Antworten. Die Skala reicht von −100 bis +100."],["Net Revenue Retention (NRR)","Wie GRR gerechnet, zusätzlich mit Expansion aus derselben Ausgangskundengruppe im Zähler. Neukundenumsatz bleibt außerhalb der Berechnung."],["On-Target Earnings (OTE)","Fixgehalt plus variable Vergütung bei 100 % Zielerreichung, jeweils für denselben Zeitraum."],["Pipeline Coverage","Offener Pipeline-Wert ÷ Umsatzziel für denselben Zeitraum. Der Wert zeigt, wie viel offene Pipeline im Verhältnis zum Ziel vorhanden ist."],["Win Rate","Gewonnene Deals ÷ (gewonnene + verlorene Deals) × 100. Offene Deals bleiben bei dieser Definition außerhalb des Nenners."],["Zielerreichung","Tatsächliches Ergebnis ÷ vereinbartes Ziel × 100. Wie daraus Provision entsteht, hängt von den Auszahlungsregeln ab."]]}};
    const moduleTwo = CURR.find(m => m.id === 'm2');
    moduleTwo.groups.find(g => g.id === '2.7').lessons.push(...continuation.kam);
    moduleTwo.groups.push(...continuation.groups);
    // 2.5 vor die HubSpot-Prüfungsvorbereitung, 2.6.3 zwischen 2.6.2 und 2.6.4 einsortieren.
    const recapIndex = moduleTwo.groups.findIndex(g => g.id === '2.6');
    moduleTwo.groups.splice(recapIndex, 0, continuation.bedarf);
    const recapLessons = moduleTwo.groups[recapIndex + 1].lessons;
    for (const l of continuation.recap) {
      const at = recapLessons.findIndex(x => x.id > l.id);
      recapLessons.splice(at < 0 ? recapLessons.length : at, 0, l);
    }
    Object.assign(CONTENT, continuation.lessons);
    CONTENT.projekt.sections.push(...continuation.project);
    CONTENT.projekt.hero.desc += ' Die abschließenden Projektetappen zeigen den Kunden-Pitch und die gemeinsame Team-Vertriebsstrategie mit vollständigen Decks und Dossier.';
    CURR.push(continuation.ihk, continuation.job);
    const compact = CONTENT.kompakt;
    const glossary = compact.sections.pop();
    COMPACT.pop();
    for (const { title, blocks } of continuation.compact) {
      const index = compact.sections.length;
      const code = String(index + 1).padStart(2, '0');
      const label = code + ' · ' + title;
      compact.sections.push({ title, blocks, eyebrow: label, pill: label });
      COMPACT.push({ id: 'sec' + index, code, title, subs: blocks.filter(b => b.t === 'heading').map(b => b.text) });
    }
    const compactCount = compact.sections.length;
    compact.hero.desc = compactCount + ' aufklappbare Abschnitte und ein Glossar zum Nachschlagen vor Prüfungen und Bewerbungsgesprächen.';
    compact.hero.chips[0] = compactCount + ' Abschnitte + Glossar';
    const glossaryHeadings = glossary.blocks.filter(b => b.t === 'heading');
    const glossaryLists = glossary.blocks.filter(b => b.items);
    for (const [index, [title, entries]] of Object.entries(continuation.glossary).entries()) {
      glossaryHeadings[index].text = title;
      const list = glossaryLists[index];
      list.items.push(...entries.map(([entry, text]) => ({ title: entry, text })));
      list.items.sort((a, b) => a.title.localeCompare(b.title, 'de'));
    }
    compact.sections.push({ ...glossary, title: 'Glossar', eyebrow: '', pill: 'Glossar', glossary: true });
    COMPACT.push({ id: 'sec' + compactCount, code: '', title: 'Glossar', glossary: true, subs: glossaryHeadings.map(b => b.text) });
    const overview = compact.sections[0].blocks.find(b => b.t === 'checklist');
    overview.items.push(
      { title: 'Key Accounts, Customer Support & Pitch', text: 'Bestandskunden entwickeln, Support organisieren und eine Vertriebsstrategie präsentieren.' },
      { title: 'IHK-Zertifizierung', text: 'Die eigene B2B-Geschäftsidee in einem Zehn-Minuten-Pitch mit Fachgespräch präsentieren.' },
      { title: 'Arbeitsmarktvorbereitung', text: 'Sales-Rollen vergleichen, Lebenslauf zuschneiden und Vorstellungsgespräche vorbereiten.' }
    );
    // END KURS-FORTSETZUNG
    return { CURR, HUB, COMPACT, CONTENT };
};
