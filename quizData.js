// Zentrale Quiz-Datenquelle, ein Eintrag pro Lektions-ID.
// Schema:
// LessonQuiz = { title?: string, intro?: string, questions: QuizQuestion[] }
// QuizQuestion = { question: string, options: {id:'A'|'B'|'C'|'D', text:string}[], correctAnswer: 'A'|'B'|'C'|'D', hint: string }
window.QUIZ_DATA = {
  '1.1.2': {
    title: 'Wissenscheck',
    intro: 'Teste dein Wissen zu SaaS und dem Tech-Ökosystem.',
    questions: [
      {
        question: 'Was ist das grundlegende Konzept von Software-as-a-Service (SaaS)?',
        options: [
          { id: 'A', text: 'Software, die physisch auf Datenträgern geliefert und lokal installiert wird' },
          { id: 'B', text: 'Software, die in der Cloud gehostet und über das Internet als Service bereitgestellt wird' },
          { id: 'C', text: 'Ein Modell, bei dem Hardware-Komponenten gemietet werden' },
          { id: 'D', text: 'Eine Programmiersprache zur Entwicklung von Datenbanken' },
        ],
        correctAnswer: 'B',
        hint: 'Denke an den Unterschied zu Programmen, die du auf deinem eigenen Computer installieren musst.',
      },
      {
        question: 'Wer übernimmt beim Software-as-a-Service (SaaS)-Modell standardmäßig die Aufgaben für Updates, Wartung und Speicherplatz?',
        options: [
          { id: 'A', text: 'Der Benutzer selbst auf seinem PC' },
          { id: 'B', text: 'Der IT-Leiter des Kundenunternehmens' },
          { id: 'C', text: 'Der Anbieter der Software über die Cloud' },
          { id: 'D', text: 'Ein externer IT-Dienstleister vor Ort' },
        ],
        correctAnswer: 'C',
        hint: 'Einer der größten Vorteile von SaaS ist, dass der Kunde keine administrative Verantwortung für die Infrastruktur tragen muss.',
      },
      {
        question: 'Welche drei Geschäftsmodelle sind im SaaS-Bereich am weitesten verbreitet?',
        options: [
          { id: 'A', text: 'Einmalkauf, Tauschgeschäft und Hardware-Leasing' },
          { id: 'B', text: 'Freemium, Abonnement (Abo) und nutzungsbasierte Abrechnung' },
          { id: 'C', text: 'Barzahlung, Ratenzahlung und Miete von Serverräumen' },
          { id: 'D', text: 'Kostenlose Nutzung mit permanenter Fremdwerbung' },
        ],
        correctAnswer: 'B',
        hint: 'Überlege, wie moderne Software-Dienste im Internet ihre regelmäßigen Einnahmen generieren.',
      },
    ],
  },
  '1.1.3': {
    title: 'Wissenscheck',
    intro: 'Teste dein Wissen zu diesem Thema.',
    questions: [
      {
        question: 'Was ist laut Definition das übergeordnete Ziel im modernen Verkauf?',
        options: [
          { id: 'A', text: 'Produkte um jeden Preis an den Kunden zu bringen' },
          { id: 'B', text: 'Die Bedürfnisse, Probleme und Wünsche des Kunden zu verstehen und passende Lösungen anzubieten' },
          { id: 'C', text: 'Den Kunden durch Verkaufsdruck zu einer schnellen Entscheidung zu zwingen' },
          { id: 'D', text: 'Ausschließlich den eigenen Provisionsanspruch zu maximieren' },
        ],
        correctAnswer: 'B',
        hint: 'Ein nachhaltiger Verkaufsprozess basiert auf dem Lösen von echten Herausforderungen des Kunden.',
      },
      {
        question: 'Was unterscheidet Inbound Sales im Kern von Outbound Sales?',
        options: [
          { id: 'A', text: 'Inbound Sales nutzt ausschließlich Kaltakquise und persönliche Vor-Ort-Treffen' },
          { id: 'B', text: 'Inbound Sales zieht Kunden durch nützlichen Content an, während Outbound Sales aktiv auf potenzielle Kunden zugeht' },
          { id: 'C', text: 'Inbound Sales ist nur für B2C geeignet, Outbound Sales ausschließlich für B2B' },
          { id: 'D', text: 'Inbound Sales verzichtet vollständig auf die Nutzung von CRM-Systemen' },
        ],
        correctAnswer: 'B',
        hint: 'Überlege, wer den ersten Schritt zur Kontaktaufnahme macht – der Kunde oder der Vertriebler.',
      },
      {
        question: 'Welche Rolle hat die Marketing-Abteilung in der Zusammenarbeit mit dem Vertrieb?',
        options: [
          { id: 'A', text: 'Sie führt die finalen Vertragsverhandlungen und das Closing durch' },
          { id: 'B', text: 'Sie schafft Interesse und Bewusstsein für das Produkt, um Leads anzuziehen' },
          { id: 'C', text: 'Sie kümmert sich ausschließlich um Beschwerden nach dem Kauf' },
          { id: 'D', text: 'Sie installiert die Software beim Kunden vor Ort' },
        ],
        correctAnswer: 'B',
        hint: 'Denke an den Verkaufstrichter – das Marketing bereitet das Interesse vor, bevor der Vertrieb übernimmt.',
      },
    ],
  },
  '1.1.4': {
    title: 'Wissenscheck',
    intro: 'Teste dein Wissen zu diesem Thema.',
    questions: [
      {
        question: 'Welcher Punkt gilt im digitalen Vertrieb als zentraler Erfolgsfaktor für eine langfristige Kundenbeziehung?',
        options: [
          { id: 'A', text: 'Technische Merkmale auflisten statt echten Nutzen zu erklären' },
          { id: 'B', text: 'Dem Kunden individuelle Lösungen für seine Probleme zu verkaufen statt nur nackte Produkte zu erklären' },
          { id: 'C', text: 'Kundenbedürfnisse im Gespräch zu ignorieren, um schneller zu pitchen' },
          { id: 'D', text: 'Verträge ausschließlich über den günstigsten Preis abzuschließen' },
        ],
        correctAnswer: 'B',
        hint: 'Kunden kaufen selten reine technische Spezifikationen, sondern die Beseitigung ihrer Schmerzpunkte.',
      },
      {
        question: 'Was beschreibt den wesentlichen Unterschied zwischen den Aufgaben eines SDR und eines BDR im Vertrieb?',
        options: [
          { id: 'A', text: 'SDRs arbeiten nur im Außendienst, BDRs ausschließlich im Innendienst' },
          { id: 'B', text: 'SDRs konzentrieren sich auf Inbound-Leads (eingehende Kontakte), während BDRs proaktiv neue Kontakte via Outbound (Kaltakquise) suchen und ansprechen' },
          { id: 'C', text: 'SDRs verhandeln Verträge, während BDRs die technische Implementierung leiten' },
          { id: 'D', text: 'BDRs übernehmen erst nach dem Verkaufsabschluss die langfristige Kundenbetreuung' },
        ],
        correctAnswer: 'B',
        hint: 'Der eine reagiert auf Marketing-Aktivitäten, der andere sucht selbständig nach neuen Segmenten im Markt.',
      },
      {
        question: 'Wer ist im modernen Vertriebsteam für die langfristige Betreuung, Kundenzufriedenheit und das Up-/Cross-Selling nach dem Kauf verantwortlich?',
        options: [
          { id: 'A', text: 'Der Sales Development Representative (SDR)' },
          { id: 'B', text: 'Der Account Executive (AE)' },
          { id: 'C', text: 'Der Customer Success Manager (CSM)' },
          { id: 'D', text: 'Der IT-Support-Mitarbeiter des Anbieters' },
        ],
        correctAnswer: 'C',
        hint: 'Diese Rolle sichert die Kundentreue ab, damit Abonnements verlängert und ausgebaut werden.',
      },
    ],
  },
  '1.2.1': {
    title: 'Wissenscheck',
    intro: 'Teste dein Wissen zu diesem Thema.',
    questions: [
      {
        question: 'Was bedeutet "Resilienz" im Kontext des Vertriebsalltags?',
        options: [
          { id: 'A', text: 'Die Fähigkeit, Kunden ununterbrochen telefonisch zu kontaktieren' },
          { id: 'B', text: 'Die Fähigkeit, sich schnell von Rückschlägen und Ablehnungen zu erholen und sich anzupassen' },
          { id: 'C', text: 'Die starre Haltung, niemals von bestehenden Verkaufsskripten abzuweichen' },
          { id: 'D', text: 'Das Ignorieren von Feedback der Kollegen im Team' },
        ],
        correctAnswer: 'B',
        hint: 'Denke an psychologische Widerstandskraft und Flexibilität bei einem "Nein" des Kunden.',
      },
      {
        question: 'Welcher Glaubenssatz beschreibt ein "Growth Mindset" (Wachstums-Mindset)?',
        options: [
          { id: 'A', text: 'Meine Fähigkeiten sind angeboren und können nicht verändert werden' },
          { id: 'B', text: 'Meine Fähigkeiten und meine Intelligenz lassen sich durch kontinuierliche Anstrengung, Übung und Lernen entwickeln' },
          { id: 'C', text: 'Wenn ich in etwas nicht sofort gut bin, sollte ich es lieber lassen' },
          { id: 'D', text: 'Der Erfolg meiner Kollegen ist eine Bedrohung für mich' },
        ],
        correctAnswer: 'B',
        hint: 'Es ist die Überzeugung, dass man durch Training und Disziplin fast alles lernen kann.',
      },
      {
        question: 'Warum ist ein Growth Mindset für einen SDR im Vertrieb besonders wichtig?',
        options: [
          { id: 'A', text: 'Weil er dadurch garantiert jeden Kaltanruf erfolgreich abschließt' },
          { id: 'B', text: 'Weil er in einer schnelllebigen Industrie arbeitet, in der Ablehnung zum Alltag gehört und kontinuierliche Lernbereitschaft gefordert ist' },
          { id: 'C', text: 'Weil es ihm erlaubt, ohne Absprache mit dem AE Verträge abzuschließen' },
          { id: 'D', text: 'Weil es die Notwendigkeit von CRM-Einträgen überflüssig macht' },
        ],
        correctAnswer: 'B',
        hint: 'cold outreach bringt viel Ablehnung mit sich – wie geht man konstruktiv damit um?',
      },
    ],
  },
  '1.2.2': {
    title: 'Wissenscheck',
    intro: 'Teste dein Wissen zu diesem Thema.',
    questions: [
      {
        question: 'Was beschreibt das Konzept der "Selbstwirksamkeit" nach Albert Bandura?',
        options: [
          { id: 'A', text: 'Die Erwartung, dass alle Erfolge im Vertrieb rein auf Zufall und Glück basieren' },
          { id: 'B', text: 'Das Vertrauen in die eigenen Fähigkeiten, Handlungen erfolgreich zu planen und auszuführen, um gewünschte Ergebnisse zu erzielen' },
          { id: 'C', text: 'Die Unfähigkeit, kritisches Feedback von Kollegen anzunehmen' },
          { id: 'D', text: 'Die Angewohnheit, schwierige Aufgaben an andere zu delegieren' },
        ],
        correctAnswer: 'B',
        hint: 'Es geht um den inneren Glauben an die eigene Kompetenz bei der Bewältigung von Herausforderungen.',
      },
      {
        question: 'Was ist der erste wichtige Teilschritt in der Vorbereitung eines Feedbackgesprächs?',
        options: [
          { id: 'A', text: 'Dem Mitarbeiter direkt alle seine Fehler aufzuzählen' },
          { id: 'B', text: 'Sich einen objektiven Überblick über die Situation zu verschaffen und die eigene Motivation zu klären' },
          { id: 'C', text: 'Das Feedback sofort schriftlich an die Personalabteilung zu senden' },
          { id: 'D', text: 'Einen unruhigen Zeitpunkt zwischen zwei Kundentelefonaten zu wählen' },
        ],
        correctAnswer: 'B',
        hint: 'Ein konstruktives Gespräch beginnt mit einer objektiven Selbstreflexion und der Prüfung der eigenen Absichten.',
      },
      {
        question: 'Was beschreibt das "SARA-Modell" im Kontext von Feedback?',
        options: [
          { id: 'A', text: 'Die Phasen der Kundengewinnung im B2B-Vertrieb' },
          { id: 'B', text: 'Die emotionalen Reaktionen (Schock, Ärger, Widerstand, Akzeptanz) auf kritisches Feedback' },
          { id: 'C', text: 'Die vier Schritte einer erfolgreichen Produktpräsentation' },
          { id: 'D', text: 'Ein System zur Bewertung von CRM-Datenqualität' },
        ],
        correctAnswer: 'B',
        hint: 'Überlege, welche Phasen ein Mensch emotional durchläuft, wenn er mit unerwarteter Kritik konfrontiert wird.',
      },
    ],
  },
  '1.2.3': {
    title: 'Wissenscheck',
    intro: 'Teste dein Wissen zu diesem Thema.',
    questions: [
      {
        question: 'Was bedeutet "Metrik-Orientierung" im Berufsalltag eines Vertrieblers?',
        options: [
          { id: 'A', text: 'Seine Arbeitsleistung ausschließlich nach Bauchgefühl zu bewerten' },
          { id: 'B', text: 'Erfolge, Aktivitäten und Fortschritte durch konkrete, messbare Zahlen zu bewerten und zu steuern' },
          { id: 'C', text: 'Die Arbeitszeit möglichst minutengenau abzusitzen' },
          { id: 'D', text: 'Nur die Anzahl der gesendeten E-Mails zu zählen, ohne auf Ergebnisse zu achten' },
        ],
        correctAnswer: 'B',
        hint: 'Denke an datenbasierte Steuerung und wie man Erfolge im Lebenslauf überzeugend darstellt.',
      },
      {
        question: 'In welcher Phase des Tages sinkt die Konzentration und Produktivität der meisten Menschen natürlicherweise ab ("Schnitzelkoma")?',
        options: [
          { id: 'A', text: 'Am frühen Vormittag (8-11 Uhr)' },
          { id: 'B', text: 'Am späten Nachmittag (15-17 Uhr)' },
          { id: 'C', text: 'Direkt nach der Mittagspause (12-14 Uhr)' },
          { id: 'D', text: 'Am späten Abend (20-22 Uhr)' },
        ],
        correctAnswer: 'C',
        hint: 'Es ist das typische Leistungstief nach dem Mittagessen, in dem der Körper Energie für die Verdauung benötigt.',
      },
      {
        question: 'Wie ist ein einzelner Arbeitszyklus der "Pomodoro-Technik" aufgebaut?',
        options: [
          { id: 'A', text: '50 Minuten konzentrierte Arbeit, gefolgt von 10 Minuten Pause' },
          { id: 'B', text: '25 Minuten konzentrierte Arbeit, gefolgt von 5 Minuten Pause' },
          { id: 'C', text: '90 Minuten Arbeit, gefolgt von 15 Minuten Pause' },
          { id: 'D', text: '15 Minuten Arbeit, gefolgt von 15 Minuten Pause' },
        ],
        correctAnswer: 'B',
        hint: 'Es ist ein kurzes, hochfokussiertes Intervall, das den Geist schont und Ablenkungen minimiert.',
      },
    ],
  },
  '1.2.4': {
    title: 'Wissenscheck',
    intro: 'Teste dein Wissen zu diesem Thema.',
    questions: [
      {
        question: 'Was besagt das 80:20-Prinzip (Pareto-Prinzip) im Vertriebsalltag?',
        options: [
          { id: 'A', text: '80% des Aufwands führen immer zu genau 80% des Ergebnisses' },
          { id: 'B', text: 'Mit 20% des fokussierten Aufwands werden oft 80% der Ergebnisse erzielt' },
          { id: 'C', text: '80% der Verkäufer erzielen nur 20% des Umsatzes' },
          { id: 'D', text: 'Man sollte 80% seiner Arbeitszeit mit Pausen verbringen' },
        ],
        correctAnswer: 'B',
        hint: 'Es beschreibt das Ungleichgewicht von Aufwand und Ertrag und hilft bei der Effizienzsteigerung.',
      },
      {
        question: 'Wie sollten Aufgaben, die laut Eisenhower-Matrix "wichtig, aber nicht dringend" sind (z. B. Sport, Strategieplanung), behandelt werden?',
        options: [
          { id: 'A', text: 'Sofort selbst erledigen' },
          { id: 'B', text: 'Konsequent terminieren (einen festen Zeitpunkt im Kalender einplanen)' },
          { id: 'C', text: 'An ein Teammitglied delegieren' },
          { id: 'D', text: 'Sofort eliminieren oder ignorieren' },
        ],
        correctAnswer: 'B',
        hint: 'Da die Aufgabe wichtig ist, muss sie erledigt werden, aber da sie keine sofortige Deadline hat, benötigt sie einen festen Platz im Zeitplan.',
      },
      {
        question: 'Wie ist die klassische Gewohnheitsschleife (Kreislauf der Routine) nach Gerald Zaltman aufgebaut?',
        options: [
          { id: 'A', text: 'Ziel, Plan, Umsetzung, Kontrolle' },
          { id: 'B', text: 'Auslöser (Trigger), Handlung (Routine), Belohnung' },
          { id: 'C', text: 'Problem, Analyse, Lösung, Feedback' },
          { id: 'D', text: 'Absicht, Disziplin, Gewohnheit, Erfolg' },
        ],
        correctAnswer: 'B',
        hint: 'Es beginnt mit einem Reiz (Signal) und endet mit einem positiven Gefühl im Gehirn, das die Schleife speichert.',
      },
    ],
  },
  '1.3.1': {
    title: 'Wissenscheck',
    intro: 'Teste dein Wissen zu diesem Thema.',
    questions: [
      {
        question: 'Was unterscheidet den B2B-Kaufprozess im Kern vom B2C-Kaufprozess bezüglich der Entscheidungsträger?',
        options: [
          { id: 'A', text: 'Im B2B entscheidet immer nur eine einzelne Person rein emotional' },
          { id: 'B', text: 'Im B2B sind meist mehrere Entscheidungsträger (Buying Center) mit rationalen Abwägungen beteiligt' },
          { id: 'C', text: 'Im B2B entscheidet ausschließlich die IT-Abteilung eines Unternehmens' },
          { id: 'D', text: 'Im B2B gibt es keine festen Entscheidungsträger oder formellen Abläufe' },
        ],
        correctAnswer: 'B',
        hint: 'In Unternehmen müssen Investitionen meist von verschiedenen Rollen und Abteilungen freigegeben werden.',
      },
      {
        question: 'Welcher Schritt beschreibt die erste Phase des B2B-Kaufprozesses nach Gartner?',
        options: [
          { id: 'A', text: 'Lösungsfindung' },
          { id: 'B', text: 'Problemidentifikation' },
          { id: 'C', text: 'Anforderungserstellung' },
          { id: 'D', text: 'Lieferantenauswahl' },
        ],
        correctAnswer: 'B',
        hint: 'Bevor ein Unternehmen nach Anbietern sucht, muss es erst merken, dass eine operative Lücke oder ein Bedarf besteht.',
      },
      {
        question: 'Welche spezifische Rolle im "Buying Center" kontrolliert und steuert den Informationsfluss zu den eigentlichen Entscheidungsträgern?',
        options: [
          { id: 'A', text: 'Der User (Nutzer)' },
          { id: 'B', text: 'Der Gatekeeper' },
          { id: 'C', text: 'Der Initiator' },
          { id: 'D', text: 'Der Buyer (Einkäufer)' },
        ],
        correctAnswer: 'B',
        hint: 'Diese Person filtert Informationen und entscheidet oft, ob ein Verkäufer überhaupt Gehör findet.',
      },
    ],
  },
  '1.3.2': {
    title: 'Wissenscheck',
    intro: 'Teste dein Wissen zu diesem Thema.',
    questions: [
      {
        question: 'Wie unterscheidet sich der digitale B2B-Vertrieb im Kern vom traditionellen Vertrieb?',
        options: [
          { id: 'A', text: 'Er ist auf physische Standorte und persönliche Netzwerke beschränkt' },
          { id: 'B', text: 'Er nutzt digitale Kanäle (Video-Calls, E-Mail, Social Media) für weltweiten Zugriff und schnellere Prozesse' },
          { id: 'C', text: 'Er kommt vollständig ohne menschliche Verkäufer aus' },
          { id: 'D', text: 'Er verzichtet auf jegliche Strukturierung des Verkaufsprozesses' },
        ],
        correctAnswer: 'B',
        hint: 'Denke an die ortsunabhängige Kommunikation über das Internet und die Beschleunigung des Kaufprozesses.',
      },
      {
        question: 'Was ist das primäre Ziel des "Lead Scorings" im CRM-System?',
        options: [
          { id: 'A', text: 'Die automatische Berechnung der Provision für den Vertriebler' },
          { id: 'B', text: 'Die automatisierte Bewertung und Priorisierung von Leads nach festgelegten Kriterien' },
          { id: 'C', text: 'Das sofortige Löschen von inaktiven E-Mail-Adressen' },
          { id: 'D', text: 'Die Erstellung von ansprechenden Präsentationsfolien' },
        ],
        correctAnswer: 'B',
        hint: 'Es hilft dem SDR, schnell zu erkennen, welche Leads am kaufbereitesten sind und zuerst kontaktiert werden sollten.',
      },
      {
        question: 'Welcher vertriebliche Schritt folgt im 8-stufigen B2B-Verkaufsprozess unmittelbar auf den "Pitch"?',
        options: [
          { id: 'A', text: 'Discovery (Bedarfsanalyse)' },
          { id: 'B', text: 'Objection Handling (Einwandbehandlung)' },
          { id: 'C', text: 'Closing (Abschluss)' },
          { id: 'D', text: 'Follow-up (Kundennachbetreuung)' },
        ],
        correctAnswer: 'B',
        hint: 'Nachdem die Lösung präsentiert wurde, äußert der Kunde meist Bedenken oder Fragen, die gelöst werden müssen.',
      },
    ],
  },
  '1.3.3': {
    title: 'Wissenscheck',
    intro: 'Teste dein Wissen zu diesem Thema.',
    questions: [
      {
        question: 'Was untersucht das NLP-Konzept (Neurolinguistisches Programmieren) im Verkaufskontext?',
        options: [
          { id: 'A', text: 'Wie man Computerprogramme für den Vertrieb schreibt' },
          { id: 'B', text: 'Wie Denkprozesse durch Sprache strukturiert werden und wie sich diese Muster im Verkauf nutzen lassen' },
          { id: 'C', text: 'Die mathematische Berechnung von Verkaufsstatistiken im CRM' },
          { id: 'D', text: 'Die juristischen Richtlinien bei Verträgen' },
        ],
        correctAnswer: 'B',
        hint: 'Denke an die Verbindung zwischen Wahrnehmung, Wortwahl und unbewussten Mustern im Gespräch.',
      },
      {
        question: 'Was besagt der "Golden Circle" von Simon Sinek bezüglich erfolgreicher Kommunikation?',
        options: [
          { id: 'A', text: 'Man sollte immer mit dem "What" (Was tun wir) beginnen' },
          { id: 'B', text: 'Menschen kaufen nicht, was du tust, sondern warum du es tust' },
          { id: 'C', text: 'Jedes Kundengespräch sollte genau 30 Sekunden dauern' },
          { id: 'D', text: 'Der Preis steht immer im absoluten Mittelpunkt' },
        ],
        correctAnswer: 'B',
        hint: 'Werte und die tiefere Motivation überzeugen Menschen nachhaltiger als reine Produktmerkmale.',
      },
      {
        question: 'Warum spielen Emotionen im B2B-Verkaufsprozess eine wichtige Rolle, obwohl Entscheidungen oft rational begründet werden?',
        options: [
          { id: 'A', text: 'Weil B2B-Entscheider niemals rationale Daten analysieren' },
          { id: 'B', text: 'Weil auch B2B-Entscheider Menschen sind, deren Entscheidungen oft emotional (z.B. Sicherheitsbedürfnis) gelenkt und später rational begründet werden' },
          { id: 'C', text: 'Weil der Gesetzgeber emotionale Argumente vorschreibt' },
          { id: 'D', text: 'Weil emotionale Argumente die Notwendigkeit von Angeboten aufheben' },
        ],
        correctAnswer: 'B',
        hint: 'Denke an die Psychologie des Käufers, der Risiken für das Unternehmen vermeiden und seine eigene Position sichern möchte.',
      },
    ],
  },
  '1.3.4': {
    title: 'Wissenscheck',
    intro: 'Teste dein Wissen zu diesem Thema.',
    questions: [
      {
        question: 'Was beschreibt das VAK-Modell im Kontext der Verkaufspsychologie?',
        options: [
          { id: 'A', text: 'Ein System zur Berechnung von Vertriebsumsätzen' },
          { id: 'B', text: 'Die Klassifizierung von Kunden nach ihren drei primären Sinnespräferenzen (Visuell, Auditiv, Kinästhetisch)' },
          { id: 'C', text: 'Eine Methode zur Einwandbehandlung am Telefon' },
          { id: 'D', text: 'Die Strukturierung von Verträgen für SaaS-Modelle' },
        ],
        correctAnswer: 'B',
        hint: 'Es geht darum, wie Menschen Informationen über ihre verschiedenen Sinneskanäle wahrnehmen.',
      },
      {
        question: 'Welche Sinnespräferenz zeigt ein Kunde, der im Gespräch vorzugsweise Formulierungen wie „Das klingt interessant“ oder „Ich möchte mehr darüber hören“ nutzt?',
        options: [
          { id: 'A', text: 'Visuelle Präferenz' },
          { id: 'B', text: 'Auditive Präferenz' },
          { id: 'C', text: 'Kinästhetische Präferenz' },
          { id: 'D', text: 'Rationale Präferenz' },
        ],
        correctAnswer: 'B',
        hint: 'Achte auf die Wörter, die sich direkt auf das Hören beziehen.',
      },
      {
        question: 'Welche drei Mechanismen beschreiben die unbewussten Kommunikationsfilter, die die Wahrnehmung des Kunden beeinflussen?',
        options: [
          { id: 'A', text: 'BANT, CHAMP und MEDDIC' },
          { id: 'B', text: 'Löschung, Generalisierung und Verzerrung' },
          { id: 'C', text: 'Pacing, Leading und Mirroring' },
          { id: 'D', text: 'Vision, Ziel und Umsatzziel' },
        ],
        correctAnswer: 'B',
        hint: 'Menschen neigen dazu, Informationen auszublenden, zu verallgemeinern oder unbewusst abzuändern.',
      },
    ],
  },
  '1.3.6': {
    title: 'Wissenscheck',
    intro: 'Teste dein Wissen zu diesem Thema.',
    questions: [
      {
        question: 'Was bedeutet der Begriff „Rapport“ im Vertrieb?',
        options: [
          { id: 'A', text: 'Den Kunden mit technischen Spezifikationen zu überfordern' },
          { id: 'B', text: 'Der Aufbau einer harmonischen, vertrauensvollen Beziehungsbasis zwischen Verkäufer und Kunde' },
          { id: 'C', text: 'Das sofortige Anbieten von hohen Rabatten beim Erstkontakt' },
          { id: 'D', text: 'Die Erstellung eines schriftlichen Sitzungsprotokolls nach jedem Meeting' },
        ],
        correctAnswer: 'B',
        hint: 'Vertrauen und gegenseitiges Verständnis sind der Schlüssel für diese zwischenmenschliche Brücke.',
      },
      {
        question: 'Was beschreibt die Methode des „Spiegelns“ (Mirroring)?',
        options: [
          { id: 'A', text: 'Das laute Wiederholen der Gegenargumente des Kunden' },
          { id: 'B', text: 'Das subtile, zeitversetzte Nachahmen der Körpersprache, Tonalität und Sprechgeschwindigkeit des Kunden' },
          { id: 'C', text: 'Die aggressive Argumentation gegen Bedenken des Kunden' },
          { id: 'D', text: 'Die ausschließliche Präsentation von Video-Inhalten im Call' },
        ],
        correctAnswer: 'B',
        hint: 'Es ist ein nonverbales Signal, das unbewusst Symmetrie und Sympathie herstellt.',
      },
      {
        question: 'Welcher Zuhör-Typ gilt laut den Unterlagen als ideal für eine tiefgehende Bedarfsanalyse im Vertrieb?',
        options: [
          { id: 'A', text: 'Der Weghörer' },
          { id: 'B', text: 'Der bewertende Zuhörer' },
          { id: 'C', text: 'Der selektive Zuhörer' },
          { id: 'D', text: 'Der aktive Zuhörer' },
        ],
        correctAnswer: 'D',
        hint: 'Dieser Typ stoppt den inneren Monolog und schenkt dem Gesprächspartner die volle, empathische Aufmerksamkeit.',
      },
    ],
  },
  '1.3.7': {
    title: 'Wissenscheck',
    intro: 'Teste dein Wissen zu diesem Thema.',
    questions: [
      {
        question: 'Warum sollte das einschränkende Wort „aber“ in Verkaufsgesprächen nach Möglichkeit vermieden oder ersetzt werden?',
        options: [
          { id: 'A', text: 'Weil es grammatikalisch unhöflich ist' },
          { id: 'B', text: 'Weil es den positiven Teil der Aussage davor psychologisch auslöscht und das Negative betont' },
          { id: 'C', text: 'Weil es die Gesprächsdauer unnötig verlängert' },
          { id: 'D', text: 'Weil es nur im B2C-Bereich zulässig ist' },
        ],
        correctAnswer: 'B',
        hint: 'Überlege, welcher Teil eines Satzes im Gedächtnis haften bleibt, wenn du sagst: "Das ist eine gute Idee, aber..."',
      },
      {
        question: 'Welchen psychologischen Vorteil hat es, im Vertrieb das Wort „Herausforderung“ anstelle von „Problem“ zu verwenden?',
        options: [
          { id: 'A', text: '„Herausforderung“ klingt komplexer und teurer' },
          { id: 'B', text: '„Herausforderung“ ist lösungsorientiert und wirkt motivierend, während „Problem“ Unsicherheit wecken kann' },
          { id: 'C', text: 'Es gibt absolut keinen Unterschied in der Wahrnehmung' },
          { id: 'D', text: '„Problem“ ist rechtlich geschützt und darf im B2B nicht genutzt werden' },
        ],
        correctAnswer: 'B',
        hint: 'Sprache beeinflusst das Denken – ein Hindernis, das überwunden werden kann, spornt eher an.',
      },
      {
        question: 'Was ist der Kernunterschied zwischen den Techniken „Bedeutungsreframing“ und „Kontextreframing“?',
        options: [
          { id: 'A', text: 'Bedeutungsreframing verändert das physische Produkt, Kontextreframing nur den Preis' },
          { id: 'B', text: 'Bedeutungsreframing gibt einer Situation eine neue Interpretation; Kontextreframing zeigt, dass ein Verhalten je nach Rahmenbedingung vorteilhaft sein kann' },
          { id: 'C', text: 'Kontextreframing ist gesetzlich verboten, Bedeutungsreframing nicht' },
          { id: 'D', text: 'Es gibt keinen Unterschied, beide Begriffe beschreiben dieselbe Methode' },
        ],
        correctAnswer: 'B',
        hint: 'Beim einen fragen wir „Was kann das noch bedeuten?“, beim anderen „Wo wäre dieses Verhalten nützlich?“.',
      },
    ],
  },
  '1.3.8': {
    title: 'Wissenscheck',
    intro: 'Teste dein Wissen zu diesem Thema.',
    questions: [
      {
        question: 'Was beschreibt das Prinzip des „Pacing und Leading“ in der Gesprächsführung?',
        options: [
          { id: 'A', text: 'Den Kunden mit Informationen zu überhäufen, um ihn müde zu machen' },
          { id: 'B', text: 'Erstes Angleichen an die aktuelle Realität und Sprache des Kunden (Pacing), um ihn dann sanft zu einer Entscheidung zu führen (Leading)' },
          { id: 'C', text: 'Den Kunden sofort nach der Begrüßung nach seiner Kreditkartennummer zu fragen' },
          { id: 'D', text: 'Das Telefonat nach genau 5 Minuten ohne Ergebnis zu beenden' },
        ],
        correctAnswer: 'B',
        hint: 'Erst Vertrauens-Symmetrie herstellen, dann die Führung übernehmen.',
      },
      {
        question: 'Welche der folgenden Optionen beschreibt ein klassisches verbales Kaufsignal des Kunden?',
        options: [
          { id: 'A', text: 'Der Kunde fragt nach Lieferzeiten, Zahlungsmodalitäten oder zukünftiger Ersatzteilversorgung' },
          { id: 'B', text: 'Der Kunde lehnt sich verschränkt zurück und schaut auf die Uhr' },
          { id: 'C', text: 'Der Kunde bittet um das Zusenden von allgemeinen Flyern' },
          { id: 'D', text: 'Der Kunde schildert ein Problem mit einem Konkurrenzprodukt' },
        ],
        correctAnswer: 'A',
        hint: 'Achte darauf, ob der Kunde gedanklich bereits mit der Nutzung oder Abwicklung des Produkts beschäftigt ist.',
      },
      {
        question: 'Welche goldene Regel gilt für den Verkäufer unmittelbar nach dem Stellen der Abschlussfrage?',
        options: [
          { id: 'A', text: 'Weitere Produktvorteile aufzählen, um den Kunden zu überzeugen' },
          { id: 'B', text: 'Bewusst schweigen (Stille aushalten) und dem Kunden Zeit zum Nachdenken und Antworten geben' },
          { id: 'C', text: 'Den Kunden bitten, sich innerhalb von 10 Sekunden zu entscheiden' },
          { id: 'D', text: 'Die Tonalität ins Aggressive ändern, um Druck aufzubauen' },
        ],
        correctAnswer: 'B',
        hint: 'Wer jetzt zuerst spricht, unterbricht den Denkprozess des Kunden und verliert oft das Momentum.',
      },
    ],
  },
  '1.3.9': {
    title: 'Wissenscheck',
    intro: 'Teste dein Wissen zu diesem Thema.',
    questions: [
      {
        question: 'Was ist das primäre Ziel des 15-minütigen Erstgesprächs (Cold Call) von Pedro Suzan in den Clarity-Flow-Skripten?',
        options: [
          { id: 'A', text: 'Der direkte, sofortige Verkauf der Software am Telefon' },
          { id: 'B', text: 'Die Vereinbarung eines konkreten Folgetermins für einen tiefergehenden Austausch' },
          { id: 'C', text: 'Die Durchführung einer einstündigen technischen Live-Demo' },
          { id: 'D', text: 'Die Einholung einer rechtsverbindlichen Unterschrift auf dem Vertrag' },
        ],
        correctAnswer: 'B',
        hint: 'Bei der Kaltakquise am Telefon geht es im ersten Schritt ausschließlich darum, qualifizierte Zeit im Kalender des Leads zu sichern.',
      },
      {
        question: 'Mit welchem geschickten Satz eröffnet Pedro im zweiten Skript das Gespräch, um direkt eine professionelle und bedarfsorientierte Tonalität zu setzen?',
        options: [
          { id: 'A', text: '„Ich möchte Sie als strategischen Kunden gewinnen, aber nur wenn es für Sie relevant ist.“' },
          { id: 'B', text: '„Haben Sie gerade 5 Minuten Zeit, um über unsere Software zu sprechen?“' },
          { id: 'C', text: '„Unsere Software ist die beste auf dem Markt und Sie müssen sie unbedingt kaufen.“' },
          { id: 'D', text: '„Ich rufe an, weil Ihre aktuelle Software veraltet ist und nicht funktioniert.“' },
        ],
        correctAnswer: 'A',
        hint: 'Der Satz verbindet das klare Ziel der Kundengewinnung mit einer fairen Relevanz-Einschränkung.',
      },
      {
        question: 'Welches klassische Marketingmodell wird im Clarity Flow Fallbeispiel als Struktur für den Kunden-Funnel im Gruppen-Workshop vorgegeben?',
        options: [
          { id: 'A', text: 'Das BANT-Modell' },
          { id: 'B', text: 'Das AIDA-Modell' },
          { id: 'C', text: 'Das SARA-Modell' },
          { id: 'D', text: 'Die FORD-Methode' },
        ],
        correctAnswer: 'B',
        hint: 'Es handelt sich um ein stufenweises Werbewirkungsmodell: Attention, Interest, Desire, Action.',
      },
    ],
  },
  '1.4.1': {
    title: 'Wissenscheck',
    intro: 'Teste dein Wissen zu diesem Thema.',
    questions: [
      {
        question: 'Was beschreibt das Grundprinzip von Cloud Computing laut den Unterlagen?',
        options: [
          { id: 'A', text: 'Der Kauf von physischer Server-Hardware für den eigenen Keller' },
          { id: 'B', text: 'Die bedarfsgerechte Miete von IT-Ressourcen (Speicher, Rechenleistung) über das Internet statt lokaler Installation' },
          { id: 'C', text: 'Die Programmierung von eigenen Betriebssystemen ohne Internetzugang' },
          { id: 'D', text: 'Ein rein mobiles App-Geschäft für Smartphones' },
        ],
        correctAnswer: 'B',
        hint: 'Denke an das Mietmodell im Gegensatz zum Eigentum von Hardware.',
      },
      {
        question: 'Welchen zentralen Nutzen bietet Cloud Computing speziell für moderne Vertriebsteams?',
        options: [
          { id: 'A', text: 'Es erhöht die Anschaffungskosten für lokale Server-Hardware' },
          { id: 'B', text: 'Es ermöglicht ortsunabhängiges Remote Selling, CRM-Echtzeitanalysen und den zentralen Zugriff auf aktuelle Kundeninformationen von überall' },
          { id: 'C', text: 'Es macht das Vertriebsteam vollständig unabhängig vom Internet' },
          { id: 'D', text: 'Es automatisiert den eigentlichen Produktverkauf, sodass kein Vertriebsmitarbeiter mehr nötig ist' },
        ],
        correctAnswer: 'B',
        hint: 'Denke an die Flexibilität für Mitarbeiter, die viel unterwegs sind oder im Homeoffice arbeiten.',
      },
      {
        question: 'Welches IT-Bereitstellungsmodell entspricht im „Pizza as a Service“-Vergleich der Option, eine Tiefkühlpizza zu Hause selbst im eigenen Ofen zuzubereiten?',
        options: [
          { id: 'A', text: 'Infrastructure as a Service (IaaS)' },
          { id: 'B', text: 'Platform as a Service (PaaS)' },
          { id: 'C', text: 'Software as a Service (SaaS)' },
          { id: 'D', text: 'Traditionelles On-Premises (On Prem)' },
        ],
        correctAnswer: 'A',
        hint: 'Einige Zutaten und der Ofen sind vorhanden, aber die eigentliche Fertigstellung und Energie (Ofen anheizen) liegen in deiner Hand.',
      },
    ],
  },
  '1.4.2': {
    title: 'Wissenscheck',
    intro: 'Teste dein Wissen zu diesem Thema.',
    questions: [
      {
        question: 'Was unterscheidet eine Public Cloud im Kern von einer Private Cloud?',
        options: [
          { id: 'A', text: 'Public Clouds sind nur für Regierungen zugänglich' },
          { id: 'B', text: 'In der Public Cloud teilt man sich Ressourcen mit anderen Mandanten; in der Private Cloud gehören die Ressourcen exklusiv einem Unternehmen' },
          { id: 'C', text: 'Die Private Cloud ist immer kostenlos' },
          { id: 'D', text: 'Die Public Cloud erfordert die lokale Installation von Serverräumen' },
        ],
        correctAnswer: 'B',
        hint: 'Denke an den Unterschied zwischen einer öffentlichen Bibliothek und einem privaten Bücherregal zu Hause.',
      },
      {
        question: 'Was ist eine Hybrid Cloud?',
        options: [
          { id: 'A', text: 'Eine Cloud, die nur mit Hybrid-Fahrzeugen verbunden werden kann' },
          { id: 'B', text: 'Eine Kombination aus Public und Private Cloud, bei der Daten und Apps flexibel hin- und herbewegt werden können' },
          { id: 'C', text: 'Ein veraltetes System aus den 1980er-Jahren' },
          { id: 'D', text: 'Eine Cloud, die ohne Internetverbindung arbeitet' },
        ],
        correctAnswer: 'B',
        hint: 'Es ist ein Mischsystem, das Flexibilität und Sicherheit optimal kombiniert.',
      },
      {
        question: 'Wie wird der Unterschied zwischen hybridem Arbeiten und flexiblem Arbeiten in den Unterlagen beschrieben?',
        options: [
          { id: 'A', text: 'Hybrides Arbeiten bezieht sich nur auf den Arbeitsort (Büro/Homeoffice), während flexibles Arbeiten auch Arbeitszeiten und den Zeitpunkt der Arbeit umfasst' },
          { id: 'B', text: 'Flexibles Arbeiten beschreibt unbezahlte Überstunden, hybrides Arbeiten geregelte Schichten' },
          { id: 'C', text: 'Es gibt keinen Unterschied, beide Begriffe beschreiben exakt denselben Sachverhalt' },
          { id: 'D', text: 'Hybrides Arbeiten ist nur für Manager erlaubt, flexibles Arbeiten für alle Mitarbeiter' },
        ],
        correctAnswer: 'A',
        hint: 'Der eine Begriff betrifft nur den physischen Ort, der andere gibt dem Mitarbeiter weitreichendere zeitliche Freiheiten.',
      },
    ],
  },
  '1.4.3': {
    title: 'Wissenscheck',
    intro: 'Teste dein Wissen zu diesem Thema.',
    questions: [
      {
        question: 'Welche App der Microsoft 365 Suite ist im Vertriebsalltag primär für die E-Mail-Verwaltung und die Kalenderintegration zuständig?',
        options: [
          { id: 'A', text: 'Microsoft Excel' },
          { id: 'B', text: 'Microsoft Outlook' },
          { id: 'C', text: 'Microsoft PowerPoint' },
          { id: 'D', text: 'Microsoft OneNote' },
        ],
        correctAnswer: 'B',
        hint: 'Dieses Tool ist dein täglicher Begleiter für Posteingang und Terminplanung.',
      },
      {
        question: 'Was unterscheidet Microsoft OneDrive von Microsoft SharePoint im Vertriebsalltag?',
        options: [
          { id: 'A', text: 'OneNote ist ein Server-System, SharePoint eine reine Desktop-App' },
          { id: 'B', text: 'OneDrive dient primär der persönlichen Dateispeicherung; SharePoint ist eine umfassende Plattform für gemeinsame Dateiablage und Teamwork im Unternehmen' },
          { id: 'C', text: 'SharePoint ist ausschließlich für das Versenden von E-Mails gedacht' },
          { id: 'D', text: 'OneDrive funktioniert nur auf Apple-Geräten, SharePoint nur auf Windows' },
        ],
        correctAnswer: 'B',
        hint: 'Das eine ist deine persönliche Cloud-Festplatte, das andere das gemeinschaftliche Dokumentenmanagement des Teams.',
      },
      {
        question: 'Welches Microsoft-Tool ist der Standard für Tabellenkalkulationen, Datenanalysen und die Auswertung von Verkaufszahlen in größeren Unternehmen?',
        options: [
          { id: 'A', text: 'Microsoft Word' },
          { id: 'B', text: 'Microsoft PowerPoint' },
          { id: 'C', text: 'Microsoft Excel' },
          { id: 'D', text: 'Microsoft Access' },
        ],
        correctAnswer: 'C',
        hint: 'Denke an Pivot-Tabellen, mathematische Formeln und Daten-Diagramme.',
      },
    ],
  },
  '1.4.4': {
    title: 'Wissenscheck',
    intro: 'Teste dein Wissen zu diesem Thema.',
    questions: [
      {
        question: 'Wie wird die funktionelle Arbeitsteilung zwischen Microsoft Exchange und Microsoft Outlook beschrieben?',
        options: [
          { id: 'A', text: 'Outlook ist der zentrale Server; Exchange ist die Benutzeroberfläche auf dem Desktop' },
          { id: 'B', text: 'Exchange ist der E-Mail- und Kalenderserver im Hintergrund; Outlook ist die Client-App für den Endbenutzer' },
          { id: 'C', text: 'Beide Tools erfüllen exakt die gleichen Aufgaben und können nicht gemeinsam genutzt werden' },
          { id: 'D', text: 'Exchange ist ein Videokonferenz-Tool, Outlook ein reines Textverarbeitungsprogramm' },
        ],
        correctAnswer: 'B',
        hint: 'Eines der Systeme verwaltet die Daten zentral, das andere stellt sie dir auf dem Bildschirm visuell dar.',
      },
      {
        question: 'Welches Arbeitsverwaltungstool innerhalb von Microsoft 365 dient dazu, Aufgaben im Team visuell und kollaborativ (Karten-basiert) zu verteilen und zu managen?',
        options: [
          { id: 'A', text: 'Microsoft Bookings' },
          { id: 'B', text: 'Microsoft Project' },
          { id: 'C', text: 'Microsoft Planner' },
          { id: 'D', text: 'Microsoft Aufgaben (To-Do)' },
        ],
        correctAnswer: 'C',
        hint: 'Mit diesem Tool lassen sich Aufgaben in verschiedene Spalten ("Buckets") einsortieren und im Team verschieben (Kanban-Prinzip).',
      },
      {
        question: 'Für welche Aufgaben können Vertriebsmitarbeiter den integrierten KI-Assistenten „Microsoft Copilot“ im Sales-Alltag einsetzen?',
        options: [
          { id: 'A', text: 'Zur Programmierung von komplexen Netzwerkschnittstellen im Serverraum' },
          { id: 'B', text: 'Zum automatisierten Durchführen von Kaltakquise-Anrufen ohne Mitarbeiter' },
          { id: 'C', text: 'Zur schnellen Erstellung personalisierter Angebote, E-Mail-Entwürfe und zur Analyse von Kundeninformationen' },
          { id: 'D', text: 'Zur automatischen Kündigung von unprofitablen Verträgen' },
        ],
        correctAnswer: 'C',
        hint: 'Es ist ein smarter Schreib- und Analyse-Assistent direkt in Word, Outlook und Excel.',
      },
    ],
  },
  '1.5.1': {
    title: 'Wissenscheck',
    intro: 'Teste dein Wissen zu diesem Thema.',
    questions: [
      {
        question: 'Was ist die Kernphilosophie von „Social Selling“ auf LinkedIn im Vergleich zur traditionellen telefonischen Kaltakquise?',
        options: [
          { id: 'A', text: 'Potenzielle Kunden mit Werbebotschaften im ersten Satz zu überreden' },
          { id: 'B', text: 'Durch den systematischen Aufbau von Vertrauen und Beziehungen digitale Kontakte in „warme“ Leads zu verwandeln' },
          { id: 'C', text: 'Möglichst viele Kontakte zu adden, um eine gigantische Liste zu haben' },
          { id: 'D', text: 'LinkedIn ausschließlich zur passiven Jobsuche zu nutzen' },
        ],
        correctAnswer: 'B',
        hint: 'Es geht darum, eine vertrauensvolle Beziehungsbrücke zu bauen, bevor man ein Verkaufsgespräch führt.',
      },
      {
        question: 'Welche Interaktionsform auf LinkedIn gilt als der stärkste Hebel für den Algorithmus, um die Reichweite von Beiträgen zu steigern?',
        options: [
          { id: 'A', text: 'Reine Klicks auf „Gefällt mir“ (Likes)' },
          { id: 'B', text: 'Echte Kommentare und fachliche Diskussionen unter dem Beitrag' },
          { id: 'C', text: 'Das Teilen des Beitrags ohne eigenen Text' },
          { id: 'D', text: 'Das Hinzufügen von mehr als 20 Hashtags' },
        ],
        correctAnswer: 'B',
        hint: 'Der Algorithmus belohnt echten Austausch und Dialog im Kommentarbereich deutlich stärker als ein schnelles "Like".',
      },
      {
        question: 'Was besagt das „Give First“-Prinzip im Rahmen einer erfolgreichen Netzwerkstrategie auf LinkedIn?',
        options: [
          { id: 'A', text: 'Direkt beim ersten Kontakt ein kostenloses Produkt verschenken' },
          { id: 'B', text: 'Zuerst wertvolles Wissen, nützliche Kontakte oder Unterstützung anbieten, bevor man eine eigene geschäftliche Anfrage stellt' },
          { id: 'C', text: 'Dem Kunden alle Verhandlungspunkte sofort bedingungslos nachgeben' },
          { id: 'D', text: 'Alle Profilinformationen für Nicht-Kontakte sperren' },
        ],
        correctAnswer: 'B',
        hint: 'Beziehungen im Netzwerk basieren auf Gegenseitigkeit – säen kommt vor dem Ernten.',
      },
    ],
  },
  '1.5.2': {
    title: 'Wissenscheck',
    intro: 'Teste dein Wissen zu diesem Thema.',
    questions: [
      {
        question: 'Wie lautet die empfohlene Formel, um das eigene Nutzenversprechen im LinkedIn-Profil prägnant darzustellen?',
        options: [
          { id: 'A', text: '„Ich verkaufe Produkt X an Firma Y, weil wir die Besten sind“' },
          { id: 'B', text: '„Ich helfe X bei Y durch Z“ (Zielgruppe, gelöstes Problem, Methode)' },
          { id: 'C', text: 'Eine chronologische Auflistung aller historischen Jobtitel' },
          { id: 'D', text: '„Ich suche nach neuen Herausforderungen im Vertrieb“' },
        ],
        correctAnswer: 'B',
        hint: 'Besucher des Profils müssen in 3 Sekunden verstehen, wem du hilfst, welches Problem du löst und wie deine Methode aussieht.',
      },
      {
        question: 'Welcher Bereich deines LinkedIn-Profils hat für den Such-Algorithmus (LinkedIn-SEO) und die Auffindbarkeit durch Recruiter das allerhöchste Gewicht?',
        options: [
          { id: 'A', text: 'Die About-Sektion (Info)' },
          { id: 'B', text: 'Die Headline (Profilslogan direkt unter dem Namen)' },
          { id: 'C', text: 'Die Berufserfahrung' },
          { id: 'D', text: 'Die Bestätigung von Fähigkeiten (Skills)' },
        ],
        correctAnswer: 'B',
        hint: 'Dieser kurze Textbereich steht direkt neben deinem Namen und ist das Erste, was in jeder Suchergebnisliste ins Auge fällt.',
      },
      {
        question: 'Was gilt als stärkste Form von „Social Proof“ (digitalem Vertrauen) auf einem optimierten LinkedIn-Profil?',
        options: [
          { id: 'A', text: 'Eine hohe Anzahl von Beiträgen im Feed' },
          { id: 'B', text: 'Konkrete Kundenempfehlungen, sichtbare Projektnachweise und offizielle Zertifikate' },
          { id: 'C', text: 'Ein hochauflösendes, kreatives Hintergrundbanner ohne Text' },
          { id: 'D', text: 'Das tägliche Liken von 100 fremden Beiträgen' },
        ],
        correctAnswer: 'B',
        hint: 'Vertrauen entsteht, wenn nicht du dich selbst lobst, sondern ehemalige Kunden, Kollegen oder Prüfstellen deine Leistung belegen.',
      },
    ],
  },
  '1.5.3': {
    title: 'Wissenscheck',
    intro: 'Teste dein Wissen zu diesem Thema.',
    questions: [
      {
        question: 'Welche Netzwerkstrategie führt auf LinkedIn langfristig zu besseren Vertriebsergebnissen?',
        options: [
          { id: 'A', text: 'Quantität vor Qualität – je schneller du die Grenze von 30.000 Kontakten erreichst, desto besser' },
          { id: 'B', text: 'Qualität vor Quantität – ein fokussiertes Netzwerk mit relevanten Entscheidern und echtem Mehrwert' },
          { id: 'C', text: 'Nur Kontakte aus dem eigenen Unternehmen hinzufügen' },
          { id: 'D', text: 'Alle Anfragen von Personen außerhalb des eigenen Standorts ablehnen' },
        ],
        correctAnswer: 'B',
        hint: 'Ein unkontrolliertes Massennetzwerk führt zu inaktiven Kontakten; ein handverlesenes Branchennetzwerk führt zu echten Chancen.',
      },
      {
        question: 'Welches Beitragsformat erzielt auf LinkedIn laut Algorithmus-Forschung eine besonders hohe Reichweite (bis zu 2,3-mal mehr Reichweite)?',
        options: [
          { id: 'A', text: 'Kurze reine Textbeiträge ohne Bild' },
          { id: 'B', text: 'Dokumenten-Posts (PDF-Slides mit Checklisten oder Step-by-Step-Anleitungen)' },
          { id: 'C', text: 'Kurze YouTube-Link-Teilungen' },
          { id: 'D', text: 'Umfragen mit nur einer Antwortoption' },
        ],
        correctAnswer: 'B',
        hint: 'Es handelt sich um mehrseitige Dokumente, die der Nutzer direkt im Feed durchblättern kann und die hohen Nutzwert bieten.',
      },
      {
        question: 'Was ist das Ziel von Konsistenz (Themen, Stil) beim Aufbau einer Personal Brand auf LinkedIn?',
        options: [
          { id: 'A', text: 'Den LinkedIn-Algorithmus auszutricksen, um automatische Likes zu generieren' },
          { id: 'B', text: 'Wiedererkennbarkeit und Vertrauensaufbau bei der Zielgruppe zu fördern, um als Experte wahrgenommen zu werden' },
          { id: 'C', text: 'Jeden Tag ein neues, völlig anderes Fachgebiet abzudecken' },
          { id: 'D', text: 'Private Urlaubsbilder professionell zu vermarkten' },
        ],
        correctAnswer: 'B',
        hint: 'Menschen müssen dich und dein Profil sofort mit einem bestimmten Fachthema verknüpfen, wenn sie deinen Namen sehen.',
      },
    ],
  },
  '1.5.4': {
    title: 'Wissenscheck',
    intro: 'Teste dein Wissen zu diesem Thema.',
    questions: [
      {
        question: 'Wie ist eine personalisierte Erstnachricht auf LinkedIn idealerweise aufgebaut?',
        options: [
          { id: 'A', text: 'Produktvorstellung -> Preisliste -> Rabattangebot' },
          { id: 'B', text: 'Bezugspunkt (z. B. Profil- oder Beitragsreferenz) -> Kontext (Branchenproblem) -> Gesprächseinstieg (offene Frage)' },
          { id: 'C', text: 'Ausführlicher Lebenslauf -> Zeugnisse -> Bitte um ein Vorstellungsgespräch' },
          { id: 'D', text: 'Kompliment -> Produktpitch -> Direktes Senden eines Meeting-Links' },
        ],
        correctAnswer: 'B',
        hint: 'Beginne mit dem Empfänger und seiner Welt, stelle eine logische Brücke her und schließe mit einer simplen Frage, die das Gespräch startet.',
      },
      {
        question: 'Warum scheitern aggressive Produkt-Pitches in der allerersten LinkedIn-Nachricht im B2B-Vertrieb fast immer?',
        options: [
          { id: 'A', text: 'Weil Verkaufs-Pitches auf LinkedIn technisch blockiert werden' },
          { id: 'B', text: 'Weil sie sofortigen Verkaufsdruck erzeugen, noch bevor eine persönliche Beziehung oder Vertrauen aufgebaut wurde' },
          { id: 'C', text: 'Weil Direktnachrichten auf LinkedIn immer kostenpflichtig sind' },
          { id: 'D', text: 'Weil Pitches nur in englischer Sprache erfolgreich sein können' },
        ],
        correctAnswer: 'B',
        hint: 'Kaltakquise im ersten Satz ist wie ein Heiratsantrag beim ersten Blickkontakt – es wirkt aufdringlich.',
      },
      {
        question: 'Welche Kennzahl (KPI) im LinkedIn-Outreach zeigt dir an, ob dein Formulierungskonzept und deine Personalisierungsstrategie bei der Zielgruppe ankommen?',
        options: [
          { id: 'A', text: 'Die Anzahl deiner gesamten Profilaufrufe' },
          { id: 'B', text: 'Die Antwortrate (Reply Rate) auf deine gesendeten Nachrichten' },
          { id: 'C', text: 'Die Anzahl deiner wöchentlichen Feed-Impressionen' },
          { id: 'D', text: 'Die reine Anzahl deiner gesendeten Kontaktanfragen' },
        ],
        correctAnswer: 'B',
        hint: 'Wenn du viele Nachrichten verschickst, aber niemand zurückschreibt, stimmt der Bezugspunkt oder der Mehrwert deines Textes nicht.',
      },
    ],
  },
  '2.1.1': {
    title: 'Wissenscheck',
    intro: 'Teste dein Wissen zu diesem Thema.',
    questions: [
      {
        question: 'Was beschreibt die Kernphilosophie des modernen „Inbound Sales“-Ansatzes?',
        options: [
          { id: 'A', text: 'Potenzielle Kunden durch unaufgeforderte Massen-E-Mails zum Kauf drängen' },
          { id: 'B', text: 'Potenzielle Kunden durch wertvollen, nützlichen Content und SEO anzuziehen, sodass sie bei Bedarf von selbst auf das Unternehmen zukommen' },
          { id: 'C', text: 'Den Vertrieb vollständig auf persönliche Treffen vor Ort und Messen zu beschränken' },
          { id: 'D', text: 'Adresslisten von Branchenverzeichnissen zu kaufen und systematisch abzutelefonieren' },
        ],
        correctAnswer: 'B',
        hint: 'Anstatt Werbebotschaften laut in den Markt zu rufen (Outbound), baut man beim Inbound-Ansatz digitale Magnete auf, die interessierte Leads anlocken.',
      },
      {
        question: 'Was ist ein wesentlicher Vorteil von Outbound Sales gegenüber Inbound-Methoden?',
        options: [
          { id: 'A', text: 'Es ist völlig kostenlos und benötigt keine Arbeitszeit' },
          { id: 'B', text: 'Es ermöglicht die präzise Kontrolle über die Zielgruppenansprache und liefert schnelle, messbare Ergebnisse' },
          { id: 'C', text: 'Es zieht nur Kunden an, die bereits perfekt vorinformiert sind' },
          { id: 'D', text: 'Es erfordert keinerlei Kaltakquise oder proaktive Kontaktaufnahme' },
        ],
        correctAnswer: 'B',
        hint: 'Beim Outbound bestimmst du selbst, wen du wann kontaktierst, statt darauf zu warten, dass sich jemand bei dir meldet.',
      },
      {
        question: 'Welchen Ansatz wählen erfolgreiche B2B-Unternehmen in der Praxis bezüglich Inbound und Outbound?',
        options: [
          { id: 'A', text: 'Sie nutzen ausschließlich Inbound, da Outbound gesetzlich verboten ist' },
          { id: 'B', text: 'Sie kombinieren beide Ansätze parallel, um Synergieeffekte zu nutzen und verschiedene Marktsegmente optimal zu erreichen' },
          { id: 'C', text: 'Sie wechseln alle zwei Wochen die Strategie komplett' },
          { id: 'D', text: 'Sie verzichten auf beide Methoden und verlassen sich rein auf Mundpropaganda' },
        ],
        correctAnswer: 'B',
        hint: 'Die Kombination der schnellen Outbound-Ergebnisse mit den qualitativ hochwertigen Inbound-Leads bietet die beste Absicherung.',
      },
    ],
  },
  '2.1.2': {
    title: 'Wissenscheck',
    intro: 'Teste dein Wissen zu diesem Thema.',
    questions: [
      {
        question: 'Wie definieren die Unterlagen den Begriff „Sales Enablement“ (Vertriebsförderung)?',
        options: [
          { id: 'A', text: 'Die Erteilung von hohen Rabatten im Verkaufsgespräch zur schnellen Umsatzgenerierung' },
          { id: 'B', text: 'Die Bereitstellung von Prozessen, Inhalten und Technologien, die es Vertriebsteams ermöglichen, effizienter und schneller zu verkaufen' },
          { id: 'C', text: 'Die automatische Provisionsabrechnung für die Vertriebsmitarbeiter am Monatsende' },
          { id: 'D', text: 'Das Erstellen von reinen Kaltakquise-Anruflisten für das Callcenter' },
        ],
        correctAnswer: 'B',
        hint: 'Es geht darum, das Vertriebsteam systematisch zu befähigen und mit Materialien, Wissen und Tools auszustatten.',
      },
      {
        question: 'Welches sind die drei Säulen (Bestandteile) einer ganzheitlichen Sales Enablement-Strategie?',
        options: [
          { id: 'A', text: 'Rekrutierung, Training, Gehaltsabrechnung' },
          { id: 'B', text: 'Kaltakquise, Preisnachlässe, Closing' },
          { id: 'C', text: 'Prozesse, Inhalte (Content), Technologien' },
          { id: 'D', text: 'Leads, Opportunities, Kunden' },
        ],
        correctAnswer: 'C',
        hint: 'Du benötigst klar definierte Abläufe, zielgerichtete Informationsmaterialien für den Kunden und die unterstützende CRM- und Automatisierungs-Software.',
      },
      {
        question: 'Warum ist eine enge Verzahnung von Marketing und Vertrieb im Rahmen des Sales Enablement heute so erfolgskritisch?',
        options: [
          { id: 'A', text: 'Weil Vertriebsmitarbeiter keine Präsentationen mehr selbst erstellen dürfen' },
          { id: 'B', text: 'Weil die Customer Journey heute komplexer ist und Käufer sich intensiv online vorinformieren, bevor sie den Vertrieb kontaktieren' },
          { id: 'C', text: 'Weil das Marketing-Team direkt die Preisverhandlungen mit den Kunden führt' },
          { id: 'D', text: 'Weil dadurch die Kosten für CRM-Lizenzen vollständig entfallen' },
        ],
        correctAnswer: 'B',
        hint: 'Da der Kunde rund 70% des Weges alleine geht, müssen die Inhalte des Marketings perfekt auf die Fragen abgestimmt sein, die der Vertrieb später klärt.',
      },
    ],
  },
  '2.1.3': {
    title: 'Wissenscheck',
    intro: 'Teste dein Wissen zu diesem Thema.',
    questions: [
      {
        question: 'Was beschreibt die Hauptaufgabe der Lead-Qualifizierung im Vertrieb?',
        options: [
          { id: 'A', text: 'Möglichst viele E-Mail-Adressen von der Website zu sammeln' },
          { id: 'B', text: 'Zu bewerten, ob ein potenzieller Kunde einen echten Bedarf, das Budget und die Entscheidungsbefugnis für das Angebot hat' },
          { id: 'C', text: 'Dem Kunden direkt beim ersten Anruf ein Angebot zu schicken' },
          { id: 'D', text: 'Den Kunden in die Marketing-Datenbank für Newsletter einzutragen' },
        ],
        correctAnswer: 'B',
        hint: 'Es ist ein Filterprozess, der sicherstellt, dass die wertvolle Zeit des Vertriebs nicht an aussichtslose Kontakte verschwendet wird.',
      },
      {
        question: 'Welcher grundlegende Unterschied bezüglich der Zuständigkeit im Unternehmen besteht zwischen einem MQL und einem SQL?',
        options: [
          { id: 'A', text: 'Für MQLs ist der CEO zuständig, für SQLs das Produkt-Team' },
          { id: 'B', text: 'MQLs werden vom Marketing-Team generiert und übergeben; SQLs werden vom Vertriebsteam aktiv geprüft, qualifiziert und weitergeführt' },
          { id: 'C', text: 'Es gibt keine unterschiedlichen Zuständigkeiten, beide werden komplett von Werbeagenturen betreut' },
          { id: 'D', text: 'SQLs sind rechtlich bindende Kundenverträge, MQLs bloße Newsletter-Anmeldungen' },
        ],
        correctAnswer: 'B',
        hint: 'Das Marketing zieht den Lead an (MQL) und der Vertrieb prüft und übernimmt ihn in die aktive Pipeline (SQL).',
      },
      {
        question: 'Für welche vier harten Qualifizierungskriterien steht das klassische Framework-Akronym „BANT“?',
        options: [
          { id: 'A', text: 'Business, Activity, Network, Technology' },
          { id: 'B', text: 'Budget, Authority (Entscheidungsbefugnis), Need (Bedarf), Timeline (Zeitrahmen)' },
          { id: 'C', text: 'Buyer, Agent, Negotiator, Transaction' },
          { id: 'D', text: 'Brand, Awareness, Nurturing, Team' },
        ],
        correctAnswer: 'B',
        hint: 'Das Modell klärt ab, ob Geld vorhanden ist, wer entscheidet, ob ein echter Schmerz vorliegt und bis wann die Lösung stehen muss.',
      },
    ],
  },
  '2.1.4': {
    title: 'Wissenscheck',
    intro: 'Teste dein Wissen zu diesem Thema.',
    questions: [
      {
        question: 'Was regelt ein Service Level Agreement (SLA) zwischen den Marketing- und Vertriebsteams?',
        options: [
          { id: 'A', text: 'Den Urlaubsanspruch und die Kernarbeitszeiten der Mitarbeiter' },
          { id: 'B', text: 'Eine verbindliche Vereinbarung über die Anzahl der vom Marketing gelieferten Leads und die Nachfass-Geschwindigkeit (Speed to Lead) des Vertriebs' },
          { id: 'C', text: 'Die technischen Schnittstellen zwischen Mailserver und CRM-System' },
          { id: 'D', text: 'Die genaue farbliche Gestaltung von Broschüren und Präsentationen' },
        ],
        correctAnswer: 'B',
        hint: 'Es handelt sich um ein vertragsähnliches Abkommen, das die gegenseitigen Verpflichtungen zur Pipeline-Füllung regelt.',
      },
      {
        question: 'Was beschreibt die Kennzahl „Speed to Lead“?',
        options: [
          { id: 'A', text: 'Die Geschwindigkeit, mit der das Marketing-Team neue Werbekampagnen erstellt' },
          { id: 'B', text: 'Die Zeitspanne, die vergeht, bis der Vertrieb auf das Interesse eines neuen Inbound-Leads reagiert' },
          { id: 'C', text: 'Die durchschnittliche Dauer eines erfolgreichen Verkaufsgesprächs' },
          { id: 'D', text: 'Die Zeit, die ein Entwickler für die Implementierung der Software benötigt' },
        ],
        correctAnswer: 'B',
        hint: 'Hier tickt die Uhr – je schneller reagiert wird, desto frischer ist das Interesse des Leads.',
      },
      {
        question: 'Wofür stehen die Buchstaben im Smarketing-Besprechungsmodell „POP“, welches für hocheffiziente Meetings zwischen Marketing und Sales sorgt?',
        options: [
          { id: 'A', text: 'Plan, Organize, Perform' },
          { id: 'B', text: 'Purpose (Zweck), Outcomes (Ergebnisse), Process (Prozess)' },
          { id: 'C', text: 'Product, Offer, Pitch' },
          { id: 'D', text: 'People, Operations, Profit' },
        ],
        correctAnswer: 'B',
        hint: 'Jedes Smarketing-Meeting benötigt einen klaren Grund (Zweck), messbare Resultate am Ende (Ergebnisse) und eine exakt getaktete Agenda (Prozess).',
      },
    ],
  },
  '2.1.6': {
    title: 'Wissenscheck',
    intro: 'Teste dein Wissen zu diesem Thema.',
    questions: [
      {
        question: 'Was ist eine „Käufer-Persona“ laut Definition?',
        options: [
          { id: 'A', text: 'Eine gesetzliche Richtlinie für die Durchführung von Verkaufsgesprächen' },
          { id: 'B', text: 'Ein detailliertes, semi-fiktives Profil eines idealen Kundentyps basierend auf echten Daten und Marktforschung' },
          { id: 'C', text: 'Das Organigramm des Einkaufsabteilung eines Großkunden' },
          { id: 'D', text: 'Ein System zur automatischen Sortierung von Leads im CRM' },
        ],
        correctAnswer: 'B',
        hint: 'Es gibt deinem idealen Kunden einen Namen, ein Gesicht und konkrete demografische und psychografische Merkmale.',
      },
      {
        question: 'Welchen wesentlichen Vorteil bietet die Entwicklung von Käufer-Personas für das Marketing- und Vertriebsteam?',
        options: [
          { id: 'A', text: 'Es reduziert die Lizenzkosten für das CRM-System' },
          { id: 'B', text: 'Es ermöglicht eine maßgeschneiderte, hochgradig zielgerichtete Ansprache und verbessert die Kundenbindung' },
          { id: 'C', text: 'Es macht Kaltakquise-Anrufe rechtlich vollkommen unbedenklich' },
          { id: 'D', text: 'Es verkürzt die Einarbeitungszeit neuer Softwareentwickler' },
        ],
        correctAnswer: 'B',
        hint: 'Wenn du weißt, was dein Gegenüber nachts wachhält, kannst du seine Sprache sprechen und seine echten Schmerzen adressieren.',
      },
      {
        question: 'Was unterscheidet eine Käufer-Persona von einem Ideal Customer Profile (ICP)?',
        options: [
          { id: 'A', text: 'Personas sind nur für B2C relevant, das ICP nur für B2B' },
          { id: 'B', text: 'Das ICP beschreibt allgemeine Unternehmensmerkmale (z.B. Umsatz, Branche); eine Käufer-Persona fokussiert sich auf individuelle Merkmale der Personen in diesem Zielmarkt' },
          { id: 'C', text: 'Es gibt keinen Unterschied, beide Begriffe beschreiben dieselben Merkmale' },
          { id: 'D', text: 'Personas werden ausschließlich von externen Werbeagenturen gepflegt' },
        ],
        correctAnswer: 'B',
        hint: 'Das eine beschreibt die Ziel-Firma als Ganzes, das andere das menschliche Wesen darin, an das man letztlich verkauft.',
      },
    ],
  },
  '2.1.7': {
    title: 'Wissenscheck',
    intro: 'Teste dein Wissen zu diesem Thema.',
    questions: [
      {
        question: 'Was ist die Kernannahme des „Jobs to be Done“ (JTBD) Frameworks?',
        options: [
          { id: 'A', text: 'Kunden kaufen Produkte ausschließlich wegen deren technischer Features' },
          { id: 'B', text: 'Kunden „heuern“ Produkte an, um eine spezifische Aufgabe (Job) in ihrem Leben oder Geschäft zu erledigen' },
          { id: 'C', text: 'Unternehmen sollten nur noch Mitarbeiter einstellen, die bereits Erfahrung im Vertrieb haben' },
          { id: 'D', text: 'Jede Aufgabe im Vertrieb sollte vollständig automatisiert werden' },
        ],
        correctAnswer: 'B',
        hint: 'Denke an den tieferen funktionalen oder emotionalen Grund, warum jemand Geld für ein Produkt ausgibt.',
      },
      {
        question: 'Welchen überraschenden „Job“ (Aufgabe) hatten die morgendlichen Milchshake-Käufer in der berühmten McDonald\'s-Fallstudie?',
        options: [
          { id: 'A', text: 'Sie suchten nach einem gesunden, kalorienarmen Frühstück für ihre Kinder' },
          { id: 'B', text: 'Sie wollten die langweilige Autofahrt zur Arbeit angenehmer gestalten und sich bis zum Mittag satt fühlen' },
          { id: 'C', text: 'Sie wollten den günstigsten verfügbaren Nachtisch auf der Karte kaufen' },
          { id: 'D', text: 'Sie suchten nach einem schnellen Geschenk für Kollegen' },
        ],
        correctAnswer: 'B',
        hint: 'Der Shake war dickflüssig, hielt eine Hand am Steuer frei und beschäftigte den Pendler während der gesamten Fahrtzeit.',
      },
      {
        question: 'Welche drei Dimensionen eines „Jobs“ müssen laut dem JTBD-Framework analysiert werden?',
        options: [
          { id: 'A', text: 'Technische, finanzielle und operative Anforderungen' },
          { id: 'B', text: 'Funktionale, emotionale und soziale Anforderungen' },
          { id: 'C', text: 'Marketing-, Sales- und Support-Herausforderungen' },
          { id: 'D', text: 'Vergangene, gegenwärtige und zukünftige Trends' },
        ],
        correctAnswer: 'B',
        hint: 'Ein Produkt muss eine praktische Aufgabe lösen, dem Käufer ein gutes Gefühl geben, und bestimmen, wie er von anderen wahrgenommen werden möchte.',
      },
    ],
  },
  '2.1.8': {
    title: 'Wissenscheck',
    intro: 'Teste dein Wissen zu diesem Thema.',
    questions: [
      {
        question: 'Was ist ein „Hero Statement“?',
        options: [
          { id: 'A', text: 'Eine detaillierte Aufzählung aller geschäftlichen Erfolge des Vertrieblers' },
          { id: 'B', text: 'Ein kurzer, kraftvoller Satz, der zeigt, wie dein Produkt den wichtigsten Bedarf deiner Zielgruppe erfüllt, indem er Persona und JTBD kombiniert' },
          { id: 'C', text: 'Ein rechtlich bindender Vertrag zwischen zwei SaaS-Unternehmen' },
          { id: 'D', text: 'Ein Leitfaden zur Programmierung von CRM-Dashboards' },
        ],
        correctAnswer: 'B',
        hint: 'Es ist die messerscharfe Positionierung, die in einem Satz erklärt, für wen du mit welcher Methode ein „Held“ bist.',
      },
      {
        question: 'Warum warnen die Unterlagen ausdrücklich davor, im Vertrieb „für jeden ein Held sein zu wollen“?',
        options: [
          { id: 'A', text: 'Weil man dadurch zu schnell alle Produktbestände ausverkauft' },
          { id: 'B', text: 'Weil es zu Verzettelung, Qualitätsverlust und unzufriedenen Kunden führt, da man keine maßgeschneiderte Expertise mehr liefert' },
          { id: 'C', text: 'Weil B2B-Kunden keine selbstbewussten Verkäufer mögen' },
          { id: 'D', text: 'Weil dadurch die gesetzlichen DSGVO-Richtlinien verletzt werden' },
        ],
        correctAnswer: 'B',
        hint: 'Wer versucht, alles für jeden zu sein, ist am Ende nichts für niemanden. Spezialisierung schafft Vertrauen.',
      },
      {
        question: 'Wie lautet die empfohlene Strukturformel für den Aufbau eines Hero Statements?',
        options: [
          { id: 'A', text: '„Wir sind die Marktführer in der Branche X und verkaufen das beste Produkt Y“' },
          { id: 'B', text: '„Für [Käufer-Persona], die [Job to Be Done] benötigen, bieten wir [Produkt], damit [konkreter Nutzen]“' },
          { id: 'C', text: '„Als [Kunden-Rolle] möchte ich [Software-Funktion] nutzen, um [Umsatz] zu generieren“' },
          { id: 'D', text: '„Kaufen Sie [Produkt] heute und erhalten Sie [Rabatt]“' },
        ],
        correctAnswer: 'B',
        hint: 'Ein wirksames Hero Statement verbindet die Zielperson mit ihrer konkreten Aufgabe und deinem Produktnutzen in einem einzigen Satz.',
      },
    ],
  },
  '2.1.9': {
    title: 'Wissenscheck',
    intro: 'Teste dein Wissen zu diesem Thema.',
    questions: [
      {
        question: 'Was ist laut den Unterlagen das primäre Ziel des modernen Verkaufsansatzes bezüglich der Kundeninteraktion?',
        options: [
          { id: 'A', text: 'Den Kunden durch psychologische Tricks zum sofortigen Kauf zu drängen' },
          { id: 'B', text: 'Den Fokus mehr auf die Bildung und Unterstützung (Education) des Kunden zu legen als auf den direkten Verkauf' },
          { id: 'C', text: 'Die manuelle Datenpflege im CRM-System vollständig zu minimieren' },
          { id: 'D', text: 'Den Kundenwert künstlich aufzublähen' },
        ],
        correctAnswer: 'B',
        hint: 'Der moderne Verkäufer agiert als beratender Guide. Ein informierter Kunde kauft dort, wo er die kompetenteste Unterstützung erfährt.',
      },
      {
        question: 'Wie kann ein Vertriebsmitarbeiter nützlichen Content gezielt einsetzen, um ein „stockendes Gespräch“ (wenn der Kunde sich nicht mehr meldet) professionell wiederzubeleben?',
        options: [
          { id: 'A', text: 'Indem er täglich eine E-Mail mit der Frage „Haben Sie sich mein Angebot schon überlegt?“ schickt' },
          { id: 'B', text: 'Indem er dem Kunden wertvolle, thematisch passende Fachinformationen (z. B. einen Blogartikel mit Lösungsansätzen) ohne direkten Verkaufsdruck zusendet' },
          { id: 'C', text: 'Indem er dem Kunden ein unaufgefordertes Rabattangebot per SMS schickt' },
          { id: 'D', text: 'Indem er den Lead im CRM sofort als „verloren“ schließt' },
        ],
        correctAnswer: 'B',
        hint: 'Statt mit nervigen Nachfragen Druck aufzubauen, liefert man neuen Mehrwert, der das Vertrauen stärkt.',
      },
      {
        question: 'Welches Inbound-Content-Format eignet sich am besten, um hohe Autorität und fachliche Tiefe bei anspruchsvollen Entscheidungsträgern zu etablieren?',
        options: [
          { id: 'A', text: 'Kurze Social Media Posts' },
          { id: 'B', text: 'Whitepapers (Detaillierte Berichte zu Trends)' },
          { id: 'C', text: 'Infografiken zur visuellen Anziehung' },
          { id: 'D', text: 'Kurze Blog-Posts zu allgemeinen Themen' },
        ],
        correctAnswer: 'B',
        hint: 'Dieses Format hat zwar einen hohen Erstellungsaufwand, liefert dafür aber detaillierte Daten, Branchenanalysen und tiefe Analysen.',
      },
    ],
  },
  '2.1.11': {
    title: 'Wissenscheck',
    intro: 'Teste dein Wissen zu diesem Thema.',
    questions: [
      {
        question: 'Warum sollten Marketing und Vertrieb bei der Content-Erstellung im Unternehmen eine enge Einheit bilden?',
        options: [
          { id: 'A', text: 'Weil der Vertrieb sonst keine Erlaubnis hat, die Website zu besuchen' },
          { id: 'B', text: 'Damit der Content auf den tatsächlichen Fragen, Problemen und Bedürfnissen der Kunden aus dem Vertriebsalltag basiert' },
          { id: 'C', text: 'Um die Kosten für Marketing-Lizenzen vollständig einzusparen' },
          { id: 'D', text: 'Weil der Vertrieb die Blog-Artikel im HTML-Format selbst programmieren muss' },
        ],
        correctAnswer: 'B',
        hint: 'Der Vertrieb spricht täglich mit echten Interessenten und kennt deren Schmerzpunkte am besten.',
      },
      {
        question: 'Wie funktioniert der praxisnahe „BCC-Marketing“-Ansatz zur einfachen Gewinnung von Content-Ideen im Unternehmen?',
        options: [
          { id: 'A', text: 'Der Vertrieb sendet unaufgefordert Werbe-Mails an Tausende Kontakte im BCC-Feld' },
          { id: 'B', text: 'Vertriebsmitarbeiter setzen das Marketing bei E-Mails mit typischen Kundenfragen in BCC, damit das Marketing diese realen Fragen in Blog-Artikel umwandeln kann' },
          { id: 'C', text: 'Der Geschäftsführer wird bei allen Kundenbeschwerden heimlich in BCC gesetzt' },
          { id: 'D', text: 'Es handelt sich um ein automatisiertes Löschverfahren für Spam-E-Mails' },
        ],
        correctAnswer: 'B',
        hint: 'Auf diese Weise erfährt das Marketing direkt, welche echten Fragen die Kundschaft im Alltag beschäftigen.',
      },
      {
        question: 'Welche Bedingung muss laut Marcus Sheridan erfüllt sein, um im Unternehmen kontinuierlich hervorragenden Content in großen Mengen zu produzieren?',
        options: [
          { id: 'A', text: 'Die Erstellung muss als unbezahlte Überstunde an Praktikanten ausgelagert werden' },
          { id: 'B', text: 'Jemand muss die volle Verantwortung für den Content als Hauptaufgabe (Vollzeit-Rolle, z. B. Content Manager) übernehmen' },
          { id: 'C', text: 'Es darf kein festes Budget für Marketing eingeplant werden' },
          { id: 'D', text: 'Der Content muss ausschließlich durch künstliche Intelligenz generiert werden' },
        ],
        correctAnswer: 'B',
        hint: 'Sheridan betont: „Ohne volle Verantwortung wird keine großartige Arbeit geleistet“. Es braucht eine dedizierte Person dafür.',
      },
    ],
  },
  '2.1.12': {
    title: 'Wissenscheck',
    intro: 'Teste dein Wissen zu diesem Thema.',
    questions: [
      {
        question: 'Aus welchen drei Hauptteilen besteht der logische Aufbau eines Beitrags oder Blogartikels?',
        options: [
          { id: 'A', text: 'Titelblatt, Inhaltsverzeichnis, Literaturverzeichnis' },
          { id: 'B', text: 'Einleitung, Hauptteil und Schlussfolgerung' },
          { id: 'C', text: 'Einwandbehandlung, Pitch, Closing' },
          { id: 'D', text: 'Problemidentifikation, BANT-Prüfung, Unterschrift' },
        ],
        correctAnswer: 'B',
        hint: 'Denke an den klassischen Dreischritt: Leser fesseln, Argumente mit Belegen ausführen, und mit einer Zusammenfassung oder Handlungsaufforderung abschließen.',
      },
      {
        question: 'Welcher einfache Schreib-Tipp verbessert die Lesbarkeit und Dynamik von Vertriebs-Texten enorm?',
        options: [
          { id: 'A', text: 'Sätze konsequent im Passiv formulieren, um besonders distanziert zu wirken' },
          { id: 'B', text: 'Sätze in die aktive Stimme umwandeln, um direkt und überzeugend zu kommunizieren' },
          { id: 'C', text: 'Ausschließlich sehr lange Schachtelsätze mit vielen Adjektiven verwenden' },
          { id: 'D', text: 'Den Leser immer in der unpersönlichen dritten Person („Man“) anreisen' },
        ],
        correctAnswer: 'B',
        hint: 'Vergleiche „Der Vertrag wird von uns gesendet“ mit „Wir senden Ihnen den Vertrag“. Die aktive Variante transportiert mehr Energie.',
      },
      {
        question: 'Warum ist das bewusste Einfügen des Worts „weil“ in deinen Argumentationen psychologisch so wirkungsvoll?',
        options: [
          { id: 'A', text: 'Es verkürzt die Lesezeit um die Hälfte' },
          { id: 'B', text: 'Es liefert dem Gehirn eine sofortige, logische Begründung, was die Akzeptanz einer Behauptung stark erhöht' },
          { id: 'C', text: 'Es sorgt für ein besseres Suchmaschinen-Ranking bei Google' },
          { id: 'D', text: 'Es filtert automatisch grammatikalische Fehler aus dem Entwurf' },
        ],
        correctAnswer: 'B',
        hint: 'Menschen verlangen unbewusst nach Gründen. Eine Aussage wie „Unser Produkt ist ideal, weil es Ihnen Zeit spart...“ befriedigt dieses Bedürfnis sofort.',
      },
    ],
  },
  '2.1.13': {
    title: 'Wissenscheck',
    intro: 'Teste dein Wissen zu diesem Thema.',
    questions: [
      {
        question: 'Was bedeutet „Customer Enablement“ nach dem Verkaufsabschluss?',
        options: [
          { id: 'A', text: 'Die sofortige Preiserhöhung nach der Vertragsunterschrift' },
          { id: 'B', text: 'Die kontinuierliche Unterstützung und Bereitstellung von Ressourcen, damit der Kunde den größtmöglichen Nutzen aus dem Produkt zieht' },
          { id: 'C', text: 'Die automatische Kündigung von Kunden, die zu viele Fragen stellen' },
          { id: 'D', text: 'Das Auslagern des Kundenservice an externe Callcenter' },
        ],
        correctAnswer: 'B',
        hint: 'Es geht darum, den Kunden aktiv zu befähigen, mit deiner Software maximal erfolgreich zu werden, um Kündigungen zu verhindern.',
      },
      {
        question: 'Warum ist die Kundenbetreuung nach dem Verkauf im SaaS-Bereich finanziell so entscheidend?',
        options: [
          { id: 'A', text: 'Weil nach dem Kauf keine technischen Updates mehr nötig sind' },
          { id: 'B', text: 'Weil der größte Umsatz nach dem ersten Abschluss durch wiederkehrende Monatsabonnements (Abonnements) generiert wird' },
          { id: 'C', text: 'Weil Neukundenakquise im SaaS-Bereich völlig kostenlos ist' },
          { id: 'D', text: 'Weil dadurch der einmalige Deal-Wert (Deal Value) künstlich aufgebläht wird' },
        ],
        correctAnswer: 'B',
        hint: 'Im Abo-Modell verdient man Geld durch die Treue des Kunden über Monate und Jahre hinweg.',
      },
      {
        question: 'Was ist der Unterschied zwischen dem einmaligen Deal-Wert (Deal Value, DV) und dem Kundenlebenszeitwert (Customer Lifetime Value, CLV)?',
        options: [
          { id: 'A', text: 'Der DV ist immer deutlich höher als der CLV' },
          { id: 'B', text: 'Der DV beschreibt den einmaligen Vertragswert einer festen Laufzeit; der CLV erfasst den gesamten Umsatz über die komplette Dauer der Kundenbeziehung inklusive Up- und Cross-Selling' },
          { id: 'C', text: 'Der CLV misst nur die Kosten für das Marketing, während der DV den Reingewinn erfasst' },
          { id: 'D', text: 'Es gibt keinen Unterschied; beide Begriffe sind absolut identisch' },
        ],
        correctAnswer: 'B',
        hint: 'Ein Vertrag über 12 Monate für monatlich 100 Euro hat einen DV von 1.200 Euro. Bleibt der Kunde länger und kauft Upgrades, steigt der CLV.',
      },
    ],
  },
  '2.1.14': {
    title: 'Wissenscheck',
    intro: 'Teste dein Wissen zu diesem Thema.',
    questions: [
      {
        question: 'Was sind „digitale Tools“ im Vertrieb laut Definition?',
        options: [
          { id: 'A', text: 'Mechanische Werkzeuge für den Aufbau von Serverräumen' },
          { id: 'B', text: 'Digitale Werkzeuge, die einzelne Schritte im Verkaufsprozess übernehmen oder erleichtern, um die Produktivität zu steigern' },
          { id: 'C', text: 'Ausschließlich Social-Media-Plattformen für den privaten Gebrauch' },
          { id: 'D', text: 'No-Code-Datenbanken, die offline auf Papier geführt werden' },
        ],
        correctAnswer: 'B',
        hint: 'Sie optimieren den Vertriebszyklus und entlasten die Mitarbeiter von manueller Routinearbeit.',
      },
      {
        question: 'Wie funktionieren Workflow-Automatisierungstools wie Zapier oder Make?',
        options: [
          { id: 'A', text: 'Sie schreiben automatisch Code in Python, um Server abzusichern' },
          { id: 'B', text: 'Sie verbinden verschiedene Anwendungen über Auslöser (Trigger) und Aktionen (Actions) ganz ohne Programmierkenntnisse' },
          { id: 'C', text: 'Sie rufen Kunden automatisch mit synthetischen Stimmen an' },
          { id: 'D', text: 'Sie löschen inaktive Kontakte im CRM-System nach 30 Tagen' },
        ],
        correctAnswer: 'B',
        hint: 'Sie arbeiten im Hintergrund nach einer einfachen "Wenn-Dann-Logik" und übertragen Daten fehlerfrei von einer App in die andere.',
      },
      {
        question: 'In welchem Anwendungsszenario ist das Tool „Make“ gegenüber dem einfacheren Konkurrenten „Zapier“ im Vorteil?',
        options: [
          { id: 'A', text: 'Wenn man nur einen einzigen, simplen Zwischenschritt ohne Bedingungen automatisieren möchte' },
          { id: 'B', text: 'Bei komplexeren Workflows mit mehreren logischen Verzweigungen, Bedingungen und Schleifen, die visuell dargestellt werden sollen' },
          { id: 'C', text: 'Make ist das einzige Tool, das direkt offline auf dem Desktop-PC läuft' },
          { id: 'D', text: 'Make benötigt im Gegensatz zu Zapier zwingend Programmierkenntnisse in Python' },
        ],
        correctAnswer: 'B',
        hint: 'Zapier ist ideal für schnelle, einfache Kettenschritte; das andere Tool glänzt bei verschachtelten, grafisch gemappten Logikpfaden.',
      },
    ],
  },
  '2.2.3': {
    title: 'Wissenscheck',
    intro: 'Teste dein Wissen zu diesem Thema.',
    questions: [
      {
        question: 'Wie unterscheidet die „Nutzenbrücke“ zwischen den Begriffen Merkmal, Vorteil und Nutzen?',
        options: [
          { id: 'A', text: 'Es gibt keinen Unterschied; alle drei Wörter bedeuten das Gleiche' },
          { id: 'B', text: 'Merkmal ist die technische Eigenschaft (Fakt), Vorteil ist die funktionale Auswirkung, und Nutzen ist der persönliche Wert, der den spezifischen Kundenwunsch erfüllt' },
          { id: 'C', text: 'Nutzen ist nur der Preisnachlass, Vorteil das Produktfeature' },
          { id: 'D', text: 'Merkmal beschreibt das Firmenlogo, Vorteil die Konkurrenz, Nutzen den Vertrag' },
        ],
        correctAnswer: 'B',
        hint: '„Fahrrad mit starrer Gabel“ (Merkmal) -> „Fährt wartungsarm“ (Vorteil) -> „Bedeutet für Sie weniger Aufwand und mehr Abenteuerzeit“ (Nutzen).',
      },
      {
        question: 'Welche Rolle spielen emotionale Kaufmotive wie Sicherheit, Status oder Angst vor Verlusten bei B2B-Kaufentscheidungen?',
        options: [
          { id: 'A', text: 'Emotionen spielen im B2B-Bereich absolut keine Rolle, da Firmen rein rational nach Zahlen entscheiden' },
          { id: 'B', text: 'Eine weitreichende Rolle, da auch B2B-Entscheider Menschen sind, die Risiken vermeiden, Anerkennung suchen und Sicherheit anstreben' },
          { id: 'C', text: 'Emotionen sind gesetzlich nur im B2C-Verkauf zulässig' },
          { id: 'D', text: 'Sie dienen ausschließlich dazu, Preisverhandlungen komplett zu umgehen' },
        ],
        correctAnswer: 'B',
        hint: 'Rationale Argumente informieren zwar, aber die eigentliche Entscheidung wird auch im B2B-Bereich emotional getroffen und erst im Nachgang rational begründet.',
      },
      {
        question: 'Welchen Mindestanteil an Argumenten im Verkaufsgespräch muss sich laut der wissenschaftlichen Huthwaite-Studie auf den echten Kundennutzen fokussieren, damit Verkäufer signifikant erfolgreicher abschließen?',
        options: [
          { id: 'A', text: 'Mindestens 4%' },
          { id: 'B', text: 'Mindestens 9%' },
          { id: 'C', text: 'Mindestens 25%' },
          { id: 'D', text: 'Mindestens 50%' },
        ],
        correctAnswer: 'B',
        hint: 'Schon ein relativ kleiner, aber präziser Fokus auf den echten Nutzen (knapp unter 10%) entscheidet über den Erfolg. Sinkt der Anteil unter 4%, droht fast immer der Auftragsverlust.',
      },
    ],
  },
  '2.2.5': {
    title: 'Wissenscheck',
    intro: 'Teste dein Wissen zu diesem Thema.',
    questions: [
      {
        question: 'Welchen psychologischen Effekt nutzt die Abschlusstechnik der „Ja-Kette“?',
        options: [
          { id: 'A', text: 'Sie bringt den Kunden dazu, den Hörer aus Frustration aufzulegen' },
          { id: 'B', text: 'Mehrere kleine Zusagen („Ja“) im Gespräch schaffen ein starkes psychologisches Commitment und erleichtern das finale „Ja“ zum Abschluss ohne Druck' },
          { id: 'C', text: 'Sie beweist dem Kunden die logische Überlegenheit des Verkäufers' },
          { id: 'D', text: 'Sie umgeht die rechtliche Notwendigkeit einer schriftlichen Unterschrift' },
        ],
        correctAnswer: 'B',
        hint: 'Wenn der Kunde im Vorfeld bereits mehrfach zugestimmt hat (z. B. zu wichtigen Funktionen), ist die Hemmschwelle für die finale Kaufentscheidung gering.',
      },
      {
        question: 'Wie lautet die „goldene Regel“ des Schweigens (Stille) direkt nach dem Stellen der Abschlussfrage?',
        options: [
          { id: 'A', text: 'Sofort weiterreden, um peinliche Pausen im Gespräch zu vermeiden' },
          { id: 'B', text: 'Die Stille absolut aushalten, dem Kunden Zeit zum Nachdenken geben und geduldig auf seine Antwort warten' },
          { id: 'C', text: 'Den Kunden sofort bitten, sich innerhalb von 5 Sekunden zu entscheiden' },
          { id: 'D', text: 'Dem Kunden eine weitere E-Mail mit Produktvorteilen vorlesen' },
        ],
        correctAnswer: 'B',
        hint: 'Wer nach der Abschlussfrage zuerst spricht, verliert. Lass dem Käufer den Raum, seine Gedanken zu ordnen.',
      },
      {
        question: 'Wie verhält sich ein Verkäufer beim „Alternativabschluss“ taktisch klug?',
        options: [
          { id: 'A', text: 'Er bietet dem Kunden das Produkt eines Konkurrenten als Alternative an' },
          { id: 'B', text: 'Statt der Ja-Nein-Frage „Kaufen Sie?“ stellt er zwei konkrete Umsetzungs-Alternativen zur Auswahl, die beide zum Kauf führen' },
          { id: 'C', text: 'Er bietet dem Kunden das Produkt völlig kostenlos an' },
          { id: 'D', text: 'Er verlangt vom Kunden, sich zwischen Kauf und Kündigung zu entscheiden' },
        ],
        correctAnswer: 'B',
        hint: 'Mit Fragen wie „Bevorzugen Sie das Standard- oder Premium-Paket?“ lenkst du den Fokus weg von der Hürde des Kaufens hin zur konkreten Implementierung.',
      },
    ],
  },
  '2.3.2': {
    title: 'Wissenscheck',
    intro: 'Teste dein Wissen zu diesem Thema.',
    questions: [
      {
        question: 'Was zeichnet einen echten „Inbound Lead“ laut den Kernaussagen der Inbound-Lead-Strategie aus?',
        options: [
          { id: 'A', text: 'Er wurde kalt aus einem Branchenverzeichnis kopiert und hat kein Interesse gezeigt' },
          { id: 'B', text: 'Er kommt aktiv auf das Unternehmen zu (z. B. durch Downloads oder Formulare) und gibt freiwillig seine Kontaktdaten an' },
          { id: 'C', text: 'Er hat bereits das teurere Produkt eines direkten Wettbewerbers gekauft' },
          { id: 'D', text: 'Er ist ein anonymer Besucher der Website, der keine Daten hinterlässt' },
        ],
        correctAnswer: 'B',
        hint: 'Inbound-Leads zeigen Eigeninitiative, da sie durch hilfreiche Inhalte auf dich aufmerksam geworden sind.',
      },
      {
        question: 'Warum ist es für den Vertrieb so wertvoll, Inbound-Leads nach ihren konkreten „Käuferinteressen“ zu segmentieren?',
        options: [
          { id: 'A', text: 'Um die Lizenzgebühren des CRM-Systems zu senken' },
          { id: 'B', text: 'Um die echten Probleme des Kunden besser zu verstehen und den Outreach mit maßgeschneiderten Inhalten vorzubereiten' },
          { id: 'C', text: 'Um Leads automatisch an externe Callcenter auszulagern' },
          { id: 'D', text: 'Um unpassende Leads sofort und unwiderruflich zu löschen' },
        ],
        correctAnswer: 'B',
        hint: 'Eine personalisierte, interessenspezifische Ansprache erzielt deutlich höhere Antwortraten als eine Einheitslösung.',
      },
      {
        question: 'Welche Kanäle gelten laut den Marketing-Statistiken der Unterlagen als die effektivsten Quellen für Inbound-Leads?',
        options: [
          { id: 'A', text: 'Gekaufte E-Mail-Adressen und unaufgeforderte Briefpost' },
          { id: 'B', text: 'Die eigene Unternehmenswebsite, informative Blogs, Landing Pages und SEO' },
          { id: 'C', text: 'Telefonbücher und Branchenverzeichnisse vor Ort' },
          { id: 'D', text: 'Fernsehwerbung und Plakatwände an der Straße' },
        ],
        correctAnswer: 'B',
        hint: 'Denke an digitale Kanäle, auf denen potenzielle Kunden eigenständig recherchieren und nach Lösungen suchen.',
      },
    ],
  },
  '2.3.3': {
    title: 'Wissenscheck',
    intro: 'Teste dein Wissen zu diesem Thema.',
    questions: [
      {
        question: 'Welche Empfehlung geben die Unterlagen für den ersten Schritt bei der Erstellung eines Ideal Customer Profiles (ICP)?',
        options: [
          { id: 'A', text: 'Direkt 50 komplexe Kriterien definieren, um den Markt maximal einzuschränken' },
          { id: 'B', text: 'Es einfach halten und klein beginnen, indem man sich zunächst auf 2-3 Schlüsselmerkmale fokussiert' },
          { id: 'C', text: 'Eine teure externe Marktforschungsagentur mit der Analyse beauftragen' },
          { id: 'D', text: 'Firmengrafische Daten (wie Umsatz oder Mitarbeiterzahl) komplett ignorieren' },
        ],
        correctAnswer: 'B',
        hint: 'Beginne mit einem soliden Basisprofil (z. B. Branche und Unternehmensgröße) und verfeinere die Kriterien schrittweise.',
      },
      {
        question: 'Was ist der wesentliche Unterschied zwischen einem Ideal Customer Profile (ICP) und einer Buyer Persona?',
        options: [
          { id: 'A', text: 'Das ICP ist nur für Großkonzerne relevant, die Persona für Startups' },
          { id: 'B', text: 'Das ICP definiert ideale Unternehmensmerkmale; eine Buyer Persona beschreibt ein semi-fiktives Profil einer konkreten Person im Buying Center' },
          { id: 'C', text: 'Es gibt keinen Unterschied, beide Begriffe beschreiben dieselben Merkmale' },
          { id: 'D', text: 'Personas werden ausschließlich von externen Werbeagenturen gepflegt' },
        ],
        correctAnswer: 'B',
        hint: 'Das eine betrifft firmengrafische Daten der Firma, das andere die Ziele, Herausforderungen und demografischen Daten des menschlichen Entscheiders.',
      },
      {
        question: 'Warum sollten Unternehmen laut der Recap-Lektion mit einer geringen Anzahl an Personas (z. B. 1 bis 2) starten?',
        options: [
          { id: 'A', text: 'Weil HubSpot CRM technisch nicht mehr als zwei Personas verwalten kann' },
          { id: 'B', text: 'Weil zu viele Personas von Anfang an unübersichtlich sind und zu Unfokussiertheit im Team führen' },
          { id: 'C', text: 'Weil der Gesetzgeber die Anzahl der Personas streng begrenzt' },
          { id: 'D', text: 'Weil Personas nur für B2C-Kunden mit geringem Budget erstellt werden dürfen' },
        ],
        correctAnswer: 'B',
        hint: 'Fokussierung ist der Schlüssel – es ist besser, ein oder zwei Kundentypen perfekt anzusprechen, als sich zu verzetteln.',
      },
    ],
  },
  '2.3.4': {
    title: 'Wissenscheck',
    intro: 'Teste dein Wissen zu diesem Thema.',
    questions: [
      {
        question: 'Wie wird ein „Deal“ im HubSpot CRM definiert?',
        options: [
          { id: 'A', text: 'Ein rechtsgültig unterschriebener und bezahlter Kundenvertrag' },
          { id: 'B', text: 'Eine konkrete Verkaufschance (mögliches Geschäft) verknüpft mit einem Kontakt, mit eigenem Wert und Fortschritt' },
          { id: 'C', text: 'Ein einfaches Formularfeld auf der Website des Anbieters' },
          { id: 'D', text: 'Ein statistischer Bericht über die Marketingkosten der Kampagne' },
        ],
        correctAnswer: 'B',
        hint: 'Ein Deal repräsentiert das eigentliche wirtschaftliche Projekt in deiner Pipeline, das verschiedene Stufen durchläuft.',
      },
      {
        question: 'Was beschreibt die „Sales Pipeline“ im CRM-System?',
        options: [
          { id: 'A', text: 'Den logistischen Transportweg physischer Produkte zum Kunden' },
          { id: 'B', text: 'Die Abfolge von definierten Phasen, die ein Deal von der Erstellung bis zum Abschluss durchläuft' },
          { id: 'C', text: 'Das E-Mail-Postfach des zuständigen Vertriebsmitarbeiters' },
          { id: 'D', text: 'Eine Liste mit den Telefonnummern aller inaktiven Kontakte' },
        ],
        correctAnswer: 'B',
        hint: 'Sie zeigt dir visuell auf einen Blick, in welcher Stufe (z. B. „Termin vereinbart“, „Vertrag gesendet“) jede Verkaufschance gerade steht.',
      },
      {
        question: 'Was ist der funktionale Unterschied zwischen „Lifecycle-Phase“ und „Deal-Stage“ im CRM?',
        options: [
          { id: 'A', text: 'Deal-Stage ist nur für Marketing-Inhalte relevant, Lifecycle-Phase nur für Sales-Pitches' },
          { id: 'B', text: 'Die Lifecycle-Phase beschreibt die allgemeine Beziehung eines Kontakts zu deiner Firma; die Deal-Stage misst den Fortschritt eines konkreten Deals' },
          { id: 'C', text: 'Es gibt keinen Unterschied; beide Werte bewegen sich immer im absoluten Gleichschritt' },
          { id: 'D', text: 'Die Lifecycle-Phase läuft nur auf mobilen Endgeräten, die Deal-Stage nur am Desktop' },
        ],
        correctAnswer: 'B',
        hint: 'Ein Kontakt kann über Jahre hinweg ein „Kunde“ (Lifecycle-Phase) sein, während ein neues Upgrade-Geschäft dafür in der Stufe „Vertrag gesendet“ (Deal-Stage) steht.',
      },
    ],
  },
  '2.3.6': {
    title: 'Wissenscheck',
    intro: 'Teste dein Wissen zu diesem Thema.',
    questions: [
      {
        question: 'Wie viele Wörter sollte eine hochgradig effektive Cold E-Mail laut den Best Practices maximal umfassen?',
        options: [
          { id: 'A', text: 'Maximal 120 Wörter' },
          { id: 'B', text: 'Genau 250 Wörter' },
          { id: 'C', text: 'Mindestens 500 Wörter' },
          { id: 'D', text: 'Es gibt keine Begrenzung für B2B-Mails' },
        ],
        correctAnswer: 'B',
        hint: 'Halte deine Ansprache extrem prägnant, komm sofort auf den Punkt und vermeide unnötige Einleitungsschleifen.',
      },
      {
        question: 'Welcher Baustein steht am Ende einer starken Cold E-Mail, um die Antwortwahrscheinlichkeit zu maximieren?',
        options: [
          { id: 'A', text: 'Eine detaillierte Preisliste aller angebotenen Pakete' },
          { id: 'B', text: 'Genau eine konkrete, offene Call-to-Action-Frage zur Einleitung eines Gesprächs' },
          { id: 'C', text: 'Ein Link zur kompletten technischen Produktdokumentation' },
          { id: 'D', text: 'Drei verschiedene Terminvorschläge für ein einstündiges Meeting' },
        ],
        correctAnswer: 'B',
        hint: 'Wer am Ende der Mail zu viele Optionen bietet, verwirrt den Empfänger. Eine einfache, neugierig machende Frage startet den Dialog.',
      },
      {
        question: 'Was ist ein „Snippet“ in HubSpot CRM?',
        options: [
          { id: 'A', text: 'Ein Programm zur Erkennung von Spam-E-Mails' },
          { id: 'B', text: 'Ein vordefinierter Textbaustein zur schnellen, fehlerfreien Beantwortung wiederkehrender Kundenanfragen' },
          { id: 'C', text: 'Eine automatisierte E-Mail-Kampagne an Kaltlisten' },
          { id: 'D', text: 'Eine Grafik zur Verschönerung der E-Mail-Signatur' },
        ],
        correctAnswer: 'B',
        hint: 'Diese kleinen Bausteine lassen sich über Shortcuts (z. B. Hashtags) in Mails oder Notizen blitzschnell einfügen.',
      },
    ],
  },
  '2.3.7': {
    title: 'Wissenscheck',
    intro: 'Teste dein Wissen zu diesem Thema.',
    questions: [
      {
        question: 'Was ist das primäre, übergeordnete Ziel eines ersten Cold Calls (Kaltanrufs) am Telefon?',
        options: [
          { id: 'A', text: 'Der direkte Verkauf des Produkts im ersten Telefongespräch' },
          { id: 'B', text: 'Die Vereinbarung eines konkreten nächsten Schritts (z. B. eines Folgetermins)' },
          { id: 'C', text: 'Den Kunden vom Wechsel seines aktuellen Anbieters zu überzeugen' },
          { id: 'D', text: 'Das CRM-System auf Funktionsfähigkeit zu prüfen' },
        ],
        correctAnswer: 'B',
        hint: 'Ein Cold Call dauert meist weniger als 5 Minuten – es geht nur darum, Zeit im Kalender des Leads zu sichern, nicht das Geschäft abzuschließen.',
      },
      {
        question: 'Welche drei Schritte sollten in den ersten 20 Sekunden eines Kaltanrufs erfolgen, um eine professionelle Tonalität zu setzen?',
        options: [
          { id: 'A', text: 'Direkt pitchen, Preis nennen, nach dem Budget fragen' },
          { id: 'B', text: 'Klar sagen, wer man ist, die Erlaubnis für das Gespräch einholen, und einen konkreten Bezugspunkt nennen' },
          { id: 'C', text: 'Eine fiktive Person verlangen, Zeit schinden, die Sekretärin ablenken' },
          { id: 'D', text: 'Dem Kunden direkt die Unzuverlässigkeit seiner aktuellen Software vorwerfen' },
        ],
        correctAnswer: 'B',
        hint: 'Transparenz schafft Vertrauen – nenne Name und Firma, hole das erste „Ja“ mit einer Erlaubnisfrage ab und zeige, warum du anrufst.',
      },
      {
        question: 'Wie lautet die Elevator-Pitch-Formel laut den Kaltakquise-Unterlagen?',
        options: [
          { id: 'A', text: '„Wir sind das beste Unternehmen auf dem Markt und verkaufen Software X“' },
          { id: 'B', text: '„Ich helfe [Zielgruppe], die [Problem] hat, [Ergebnis] zu erreichen – mit [Angebot]“' },
          { id: 'C', text: '„Möchten Sie heute unsere Software kaufen, um 50% Zeit einzusparen?“' },
          { id: 'D', text: '„Ich bin seit 10 Jahren im Vertrieb und möchte Ihnen heute unsere Software vorstellen“' },
        ],
        correctAnswer: 'B',
        hint: 'Ein wirksamer Pitch nennt in 30 Sekunden die Zielgruppe, deren konkreten Schmerz, den messbaren Nutzen und deine Methode.',
      },
    ],
  },
  '2.3.8': {
    title: 'Wissenscheck',
    intro: 'Teste dein Wissen zu diesem Thema.',
    questions: [
      {
        question: 'Was ist eine „Sequenz“ im HubSpot CRM?',
        options: [
          { id: 'A', text: 'Ein Tool zur automatischen Generierung von E-Mails aus Google-Suchergebnissen' },
          { id: 'B', text: 'Eine geplante Abfolge von Schritten (E-Mails, Call-Tasks, To-dos, Wartezeiten), die HubSpot automatisch pro Kontakt steuert' },
          { id: 'C', text: 'Ein automatisches Wählsystem, das Telefonnummern im Hintergrund wählt' },
          { id: 'D', text: 'Ein Übersetzungsprogramm für eingehende Kunden-Mails' },
        ],
        correctAnswer: 'B',
        hint: 'Es ist deine in Software gegossene Kontaktstrecke, die dafür sorgt, dass kein Lead durch vergessenes Nachfassen verloren geht.',
      },
      {
        question: 'Welche kritische Funktion erfüllt die „Auto-Stopp“-Regel bei HubSpot-Sequenzen?',
        options: [
          { id: 'A', text: 'Sie sperrt das CRM-Konto bei Inaktivität des Mitarbeiters' },
          { id: 'B', text: 'Sie beendet die Sequenz für einen Kontakt sofort automatisch, sobald dieser antwortet oder ein Meeting bucht' },
          { id: 'C', text: 'Sie begrenzt die Anzahl gesendeter E-Mails pro Tag auf maximal 10 Stück' },
          { id: 'D', text: 'Sie verhindert das Anlegen von Duplikaten im System' },
        ],
        correctAnswer: 'B',
        hint: 'Diese Funktion verhindert den peinlichen Fehler, dass ein Lead eine automatisierte Nachfass-Mail erhält, obwohl er gerade zugesagt hat.',
      },
      {
        question: 'Wie reagiert ein Verkäufer in der Praxis professionell auf den Antworttyp „Melden Sie sich später“ (z. B. erst im Herbst)?',
        options: [
          { id: 'A', text: 'Er schließt den Lead sofort als verloren und löscht den Datensatz' },
          { id: 'B', text: 'Er vereinbart einen konkreten Termin (Wiedervorlage), holt das Einverständnis ein und legt sofort einen Task im CRM mit diesem Datum an' },
          { id: 'C', text: 'Er sendet dem Kunden weiterhin wöchentlich automatische E-Mails' },
          { id: 'D', text: 'Er ruft den Kunden am nächsten Tag erneut an, um nachzubohren' },
        ],
        correctAnswer: 'B',
        hint: 'Ein „Später“ ist ein „Ja mit Datum“. Vereinbare den konkreten Tag und lass dich vom CRM daran erinnern.',
      },
    ],
  },
  '2.3.9': {
    title: 'Wissenscheck',
    intro: 'Teste dein Wissen zu diesem Thema.',
    questions: [
      {
        question: 'Wofür stehen die drei Buchstaben „C“, „G“ und „P“ im modernen Qualifizierungs-Framework für B2B-Sales?',
        options: [
          { id: 'A', text: 'Contact, Greeting, Pitch (Erstkontakt, Begrüßung, Präsentation)' },
          { id: 'B', text: 'Challenge (Herausforderung), Goal (Ziel), Plan (Plan)' },
          { id: 'C', text: 'Customer, Growth, Profit (Kunde, Wachstum, Reingewinn)' },
          { id: 'D', text: 'Closing, Guarantee, Payment (Abschluss, Garantie, Bezahlung)' },
        ],
        correctAnswer: 'B',
        hint: 'Dieses Framework erforscht zuerst den genauen Schmerz des Kunden, das gewünschte messbare Ergebnis und seine bisherigen eigenen Lösungsansätze.',
      },
      {
        question: 'Welche zentralen Aspekte verbergen sich hinter den Buchstaben „C“ und „I“ im Teilbereich „TCI“ dieses Frameworks?',
        options: [
          { id: 'A', text: 'Company, Industry (Unternehmensdaten und Branche)' },
          { id: 'B', text: 'Consequences (Konsequenzen von Untätigkeit) und Implications (Implikationen von Erfolg)' },
          { id: 'C', text: 'Cost, Investment (Einführungskosten und Gesamteinsatz)' },
          { id: 'D', text: 'Compliance, Integration (Gesetzeskonformität und technische Einbindung)' },
        ],
        correctAnswer: 'B',
        hint: 'Es geht um die Dringlichkeit: Was passiert Negatives, wenn das Problem ungelöst bleibt, und welche positiven Effekte entstehen bei schnellem Erfolg?',
      },
      {
        question: 'Welche spezifische Rolle im rollenbasierten Buying Center trifft laut den Unterlagen die endgültige Kaufentscheidung und besitzt die formelle Befugnis, Verträge zu unterzeichnen?',
        options: [
          { id: 'A', text: 'Gatekeeper' },
          { id: 'B', text: 'User (Nutzer)' },
          { id: 'C', text: 'Decider (Entscheider)' },
          { id: 'D', text: 'Initiator' },
        ],
        correctAnswer: 'B',
        hint: 'Diese Person trägt die ultimative Budgetverantwortung im Unternehmen. Oft handelt es sich um Abteilungsleiter, IT-Leiter oder Geschäftsführer.',
      },
    ],
  },
  '2.3.11': {
    title: 'Wissenscheck',
    intro: 'Teste dein Wissen zu Solution Selling.',
    questions: [
      {
        question: 'Was unterscheidet Solution Selling vom klassischen Verkaufen?',
        options: [
          { id: 'A', text: 'Solution Selling beginnt mit der Frage „Wie kann ich helfen?" statt „Was kann ich verkaufen?"' },
          { id: 'B', text: 'Solution Selling verzichtet komplett auf Produktpräsentationen' },
          { id: 'C', text: 'Solution Selling richtet sich nur an Bestandskunden' },
          { id: 'D', text: 'Solution Selling ist nur bei sehr teuren Produkten sinnvoll' },
        ],
        correctAnswer: 'A',
        hint: 'Der Ausgangspunkt ist das Problem des Kunden, nicht das eigene Produkt.',
      },
      {
        question: 'Wozu dient die Recherche über LinkedIn, Unternehmenswebseiten oder ChatGPT vor einem Verkaufsgespräch?',
        options: [
          { id: 'A', text: 'Um die Telefonnummer des Kunden zu finden' },
          { id: 'B', text: 'Um Hintergrundwissen zu Branche, Projekten und Herausforderungen zu sammeln und das Gespräch gezielt vorzubereiten' },
          { id: 'C', text: 'Um den Preis der Konkurrenz zu ermitteln' },
          { id: 'D', text: 'Um die Recherche komplett zu ersetzen' },
        ],
        correctAnswer: 'B',
        hint: 'Je besser du die Ausgangslage des Kunden kennst, desto gezielter kannst du fragen.',
      },
      {
        question: 'Woran erkennst du ein Kaufsignal im Gespräch?',
        options: [
          { id: 'A', text: 'Der Kunde stellt konkrete Nachfragen, z. B. „Wie lange dauert die Einführung?"' },
          { id: 'B', text: 'Der Kunde beendet das Gespräch abrupt' },
          { id: 'C', text: 'Der Kunde bittet um einen späteren Termin ohne Begründung' },
          { id: 'D', text: 'Der Kunde stellt keine Fragen mehr' },
        ],
        correctAnswer: 'A',
        hint: 'Konkrete Nachfragen zeigen echtes Interesse – jetzt kannst du sanft in den Abschluss überleiten.',
      },
    ],
  },
  '2.3.12': {
    title: 'Wissenscheck',
    intro: 'Teste dein Wissen zu personalisierten Verkaufspräsentationen.',
    questions: [
      {
        question: 'Wie viel Prozent der Käufer möchten laut der Präsentation personalisierte Interaktionen von Unternehmen?',
        options: [
          { id: 'A', text: '21 %' },
          { id: 'B', text: '45 %' },
          { id: 'C', text: '71 %' },
          { id: 'D', text: '99 %' },
        ],
        correctAnswer: 'C',
        hint: 'Die Zahl stammt aus einer Erhebung zu Käufererwartungen (wisernotify.com).',
      },
      {
        question: 'Wofür steht die SCQA-Methode beim Aufbau einer kundenfokussierten Agenda?',
        options: [
          { id: 'A', text: 'Sales, Contact, Quality, Action' },
          { id: 'B', text: 'Situation, Complication, Question, Answer' },
          { id: 'C', text: 'Score, Check, Quote, Approve' },
          { id: 'D', text: 'Segment, Campaign, Qualify, Analyze' },
        ],
        correctAnswer: 'B',
        hint: 'Die Methode führt von der Ausgangssituation über das Problem und die Schlüsselfrage zur Lösung.',
      },
      {
        question: 'Welcher Handlungstipp wird für den Call-to-Action am Ende einer personalisierten Präsentation genannt?',
        options: [
          { id: 'A', text: 'Immer einen generischen Satz wie „Demo anfordern" verwenden' },
          { id: 'B', text: 'Auf einen Call-to-Action ganz verzichten' },
          { id: 'C', text: 'Einen konkreten, zum Kunden passenden nächsten Schritt vorschlagen' },
          { id: 'D', text: 'Den Call-to-Action erst nach dem Termin per E-Mail nachreichen' },
        ],
        correctAnswer: 'C',
        hint: 'Ein spezifischer nächster Schritt passt besser zum Anliegen des Kunden als eine generische Aufforderung.',
      },
    ],
  },
  '2.3.13': {
    title: 'Wissenscheck',
    intro: 'Teste dein Wissen zu Abschlusstechniken.',
    questions: [
      {
        question: 'Was ist eine Abschlusstechnik laut Definition?',
        options: [
          { id: 'A', text: 'Ein Druckmittel, um den Kunden zum Kauf zu zwingen' },
          { id: 'B', text: 'Eine gezielte Frage oder Aussage, die den Kunden aktiv zur Kaufentscheidung führt' },
          { id: 'C', text: 'Ein Rabatt, der am Ende des Gesprächs angeboten wird' },
          { id: 'D', text: 'Eine automatisierte E-Mail nach dem Gespräch' },
        ],
        correctAnswer: 'B',
        hint: 'Der richtige Moment und gutes Timing sind entscheidend – nicht Druck.',
      },
      {
        question: 'Welchen psychologischen Effekt nutzt die Abschlusstechnik der „Ja-Kette"?',
        options: [
          { id: 'A', text: 'Sie verwirrt den Kunden absichtlich' },
          { id: 'B', text: 'Mehrere kleine Zusagen im Gespräch schaffen ein psychologisches Commitment und erleichtern das finale „Ja"' },
          { id: 'C', text: 'Sie ersetzt jede weitere Bedarfsanalyse' },
          { id: 'D', text: 'Sie funktioniert nur am Telefon' },
        ],
        correctAnswer: 'B',
        hint: 'Kleine Zusagen bauen im Gesprächsverlauf ein Gefühl der Konsistenz auf.',
      },
      {
        question: 'Was solltest du direkt nach dem Stellen der Abschlussfrage tun?',
        options: [
          { id: 'A', text: 'Sofort ein neues Argument nachschieben' },
          { id: 'B', text: 'Die Stille aushalten und dem Kunden Raum zur Antwort lassen' },
          { id: 'C', text: 'Das Thema wechseln' },
          { id: 'D', text: 'Den Preis noch einmal senken' },
        ],
        correctAnswer: 'B',
        hint: 'Stille nach der Abschlussfrage ist ein einfaches, aber wirksames psychologisches Werkzeug.',
      },
    ],
  },
  '2.3.14': {
    title: 'Wissenscheck',
    intro: 'Teste dein Wissen zu KI-Tools im Vertrieb.',
    questions: [
      {
        question: 'Wie heißt die KI, unter der HubSpot seit 2024 seine KI-Funktionen bündelt?',
        options: [
          { id: 'A', text: 'Breeze' },
          { id: 'B', text: 'Copilot' },
          { id: 'C', text: 'Gamma' },
          { id: 'D', text: 'Fathom' },
        ],
        correctAnswer: 'A',
        hint: 'Breeze umfasst unter anderem einen Assistant, Agents und Intelligence – direkt an den CRM-Daten.',
      },
      {
        question: 'Was unterscheidet einen starken von einem schwachen KI-Prompt im Vertrieb?',
        options: [
          { id: 'A', text: 'Ein starker Prompt ist immer kürzer' },
          { id: 'B', text: 'Ein starker Prompt enthält Rolle, konkrete Aufgabe und Kontext statt einer vagen Anweisung' },
          { id: 'C', text: 'Ein starker Prompt braucht keine Angaben zum Empfänger' },
          { id: 'D', text: 'Es gibt keinen Unterschied' },
        ],
        correctAnswer: 'B',
        hint: 'Vergleiche „Schreib eine Mail" mit einem Prompt, der Rolle, Empfänger und Ziel benennt.',
      },
      {
        question: 'Welche Grenze von KI wird in der Lektion explizit genannt?',
        options: [
          { id: 'A', text: 'KI kann keine Texte schreiben' },
          { id: 'B', text: 'KI kann halluzinieren – also plausibel klingende, aber falsche Fakten erfinden' },
          { id: 'C', text: 'KI funktioniert nur auf Englisch' },
          { id: 'D', text: 'KI darf laut DSGVO im Vertrieb nicht eingesetzt werden' },
        ],
        correctAnswer: 'B',
        hint: 'Ergebnisse von KI-Tools sollten deshalb immer geprüft werden.',
      },
    ],
  },
  '2.4.1': {
    title: 'Wissenscheck',
    intro: 'Teste dein Wissen zur Einführung in das Lead Management.',
    questions: [
      {
        question: 'In welcher Reihenfolge laufen die Phasen des Lead Managements laut der Lektion ab?',
        options: [
          { id: 'A', text: 'Scoring → Nurturing → Qualifizierung → Generierung → Übergabe → Abschluss' },
          { id: 'B', text: 'Lead-Generierung → Qualifizierung → Lead Nurturing → Scoring → Übergabe an Sales → Abschluss' },
          { id: 'C', text: 'Abschluss → Übergabe → Scoring → Nurturing → Qualifizierung → Generierung' },
          { id: 'D', text: 'Qualifizierung → Abschluss → Generierung → Scoring → Nurturing → Übergabe' },
        ],
        correctAnswer: 'B',
        hint: 'Der Prozess führt einen Lead systematisch vom ersten Kontakt bis zum zahlenden Kunden.',
      },
      {
        question: 'Wofür steht die Staffellauf-Analogie im Lead Management?',
        options: [
          { id: 'A', text: 'Der Lead ist der Staffelstab, der gezielt durch jede Station bis zum Abschluss geführt wird' },
          { id: 'B', text: 'Jeder Vertriebler arbeitet komplett unabhängig' },
          { id: 'C', text: 'Der schnellste Anruf gewinnt automatisch den Deal' },
          { id: 'D', text: 'Leads werden zufällig verteilt' },
        ],
        correctAnswer: 'A',
        hint: 'Wie beim Staffellauf übergibt eine Station den „Stab" gezielt an die nächste.',
      },
      {
        question: 'Was änderte sich im Praxisbeispiel „ACME Cloud" nach der Einführung strukturierten Lead Managements mit HubSpot?',
        options: [
          { id: 'A', text: 'Es wurden keine neuen Leads mehr generiert' },
          { id: 'B', text: 'Jeder Lead wurde zentral erfasst, automatisch bewertet und schnellstmöglich weiterbetreut' },
          { id: 'C', text: 'Das Marketing-Team wurde abgeschafft' },
          { id: 'D', text: 'Alle Leads wurden ausschließlich telefonisch bearbeitet' },
        ],
        correctAnswer: 'B',
        hint: 'Klare Phasen und Zuständigkeiten im CRM lösten den vorherigen Frust im Team ab.',
      },
    ],
  },
  '2.4.2': {
    title: 'Wissenscheck',
    intro: 'Teste dein Wissen zur Übergabe und Qualifizierung von Leads.',
    questions: [
      {
        question: 'Was regelt ein Service Level Agreement (SLA) zwischen Marketing und Vertrieb?',
        options: [
          { id: 'A', text: 'Ausschließlich das Gehalt der Vertriebsmitarbeitenden' },
          { id: 'B', text: 'Wer welche Leistung liefert, wann und wie – z. B. Lead-Menge und Reaktionszeit' },
          { id: 'C', text: 'Die technische Konfiguration des CRM' },
          { id: 'D', text: 'Nur die Preisgestaltung für Kunden' },
        ],
        correctAnswer: 'B',
        hint: 'Ein SLA schafft eine gemeinsame Sprache und messbare Erwartungen zwischen beiden Teams.',
      },
      {
        question: 'Was unterscheidet einen MQL von einem SQL?',
        options: [
          { id: 'A', text: 'Ein MQL ist bereits ein zahlender Kunde' },
          { id: 'B', text: 'Ein MQL passt zur Zielgruppe und zeigt Interesse, ein SQL wurde vom Vertrieb geprüft und ist bereit für den aktiven Verkaufsprozess' },
          { id: 'C', text: 'Es gibt keinen Unterschied, beide Begriffe sind austauschbar' },
          { id: 'D', text: 'Ein SQL kommt ausschließlich aus Kaltakquise' },
        ],
        correctAnswer: 'B',
        hint: 'MQL steht für Marketing Qualified Lead, SQL für Sales Qualified Lead.',
      },
      {
        question: 'Innerhalb welcher Zeit sollte laut Beispiel-SLA ein neuer MQL kontaktiert werden?',
        options: [
          { id: 'A', text: 'Innerhalb von 1 Werktag' },
          { id: 'B', text: 'Innerhalb von 1 Monat' },
          { id: 'C', text: 'Nur bei Nachfrage des Kunden' },
          { id: 'D', text: 'Es gibt keine zeitliche Vorgabe' },
        ],
        correctAnswer: 'A',
        hint: 'Eine längere Wartezeit senkt die Erfolgschance eines Kontaktversuchs drastisch.',
      },
    ],
  },
  '2.4.3': {
    title: 'Wissenscheck',
    intro: 'Teste dein Wissen zu Lead Nurturing & segmentbezogenen Inhalten.',
    questions: [
      {
        question: 'Was ist das Ziel von Lead Nurturing?',
        options: [
          { id: 'A', text: 'Leads werden systematisch mit passenden Inhalten an die Kaufentscheidung herangeführt' },
          { id: 'B', text: 'Alle Leads erhalten sofort ein Verkaufsangebot' },
          { id: 'C', text: 'Leads werden nach dem Erstkontakt gelöscht' },
          { id: 'D', text: 'Nurturing ersetzt die Qualifizierung komplett' },
        ],
        correctAnswer: 'A',
        hint: 'Es geht darum, Vertrauen aufzubauen, bevor verkauft wird.',
      },
      {
        question: 'Welcher Inhaltstyp passt laut der Lektion zur Awareness-Phase der Buyer’s Journey?',
        options: [
          { id: 'A', text: 'Case Studies und Vertragsangebote' },
          { id: 'B', text: 'Edukative Inhalte wie Blogartikel, Infografiken und Whitepaper' },
          { id: 'C', text: 'Ausschließlich Rabattaktionen' },
          { id: 'D', text: 'Persönliche Vertragsverhandlungen' },
        ],
        correctAnswer: 'B',
        hint: 'In der Awareness-Phase sucht der Lead allgemeine Informationen zu seinem Problem.',
      },
      {
        question: 'Was passiert laut der Lektion, wenn Leads nicht genurturt werden?',
        options: [
          { id: 'A', text: 'Sie konvertieren garantiert trotzdem' },
          { id: 'B', text: 'Bis zu 80 % der Leads konvertieren nie, wenn keine weitere Betreuung erfolgt' },
          { id: 'C', text: 'Sie werden automatisch zu SQLs' },
          { id: 'D', text: 'Es gibt keinen messbaren Effekt' },
        ],
        correctAnswer: 'B',
        hint: 'Ohne Nurturing „versanden" viele Interessenten – ein großer Verlust an Potenzial.',
      },
    ],
  },
  '2.4.4': {
    title: 'Wissenscheck',
    intro: 'Teste dein Wissen zu Lead Scoring in HubSpot.',
    questions: [
      {
        question: 'Wonach bewertet Lead Scoring einen Lead?',
        options: [
          { id: 'A', text: 'Ausschließlich nach dem Zufallsprinzip' },
          { id: 'B', text: 'Objektiv nach Profil und Verhalten' },
          { id: 'C', text: 'Nur nach der Unternehmensgröße' },
          { id: 'D', text: 'Nur nach dem Bauchgefühl des Vertrieblers' },
        ],
        correctAnswer: 'B',
        hint: 'Demografische Merkmale und Verhalten/Engagement ergeben zusammen den Score.',
      },
      {
        question: 'Wie viel mehr ROI erzielen Unternehmen mit Lead Scoring laut der Lektion im Schnitt bei der Lead-Generierung?',
        options: [
          { id: 'A', text: '10 %' },
          { id: 'B', text: '35 %' },
          { id: 'C', text: '77 %' },
          { id: 'D', text: '150 %' },
        ],
        correctAnswer: 'C',
        hint: 'Die Zahl wird direkt als Beleg genannt, warum sich Lead Scoring lohnt.',
      },
      {
        question: 'Wie lässt sich Lead-Priorisierung in HubSpot Free/Starter näherungsweise umsetzen, obwohl kein automatisches Scoring verfügbar ist?',
        options: [
          { id: 'A', text: 'Gar nicht – Free/Starter bietet keine Möglichkeit zur Priorisierung' },
          { id: 'B', text: 'Über aktive Listen und gespeicherte Filter, z. B. „3+ Seitenbesuche & Branche X"' },
          { id: 'C', text: 'Durch ein verpflichtendes Upgrade auf Enterprise' },
          { id: 'D', text: 'Durch tägliches manuelles Neu-Sortieren aller Kontakte' },
        ],
        correctAnswer: 'B',
        hint: 'Das ist der genannte Workaround, bevor ein Upgrade auf HubSpot Pro sinnvoll wird.',
      },
    ],
  },
  '2.4.6': {
    title: 'Wissenscheck',
    intro: 'Teste dein Wissen zu Lead Routing in HubSpot.',
    questions: [
      {
        question: 'Was beschreibt Lead Routing?',
        options: [
          { id: 'A', text: 'Die Bewertung von Leads mit Punkten nach Verhalten und Profil' },
          { id: 'B', text: 'Die automatische Verteilung eingehender Leads nach festen Regeln an zuständige Personen' },
          { id: 'C', text: 'Die Einteilung von Leads in Gruppen nach Branche und Firmengröße' },
          { id: 'D', text: 'Das Versenden automatisierter Nurturing-Mails an kalte Leads' },
        ],
        correctAnswer: 'B',
        hint: 'Scoring misst Qualität, Segmentierung gruppiert – Routing teilt zu.',
      },
      {
        question: 'Wie viele Käufer entscheiden sich laut der Lektion für den Anbieter, der zuerst reagiert?',
        options: [
          { id: 'A', text: '25 %' },
          { id: 'B', text: '48 %' },
          { id: 'C', text: '60 %' },
          { id: 'D', text: '78 %' },
        ],
        correctAnswer: 'D',
        hint: 'Schnelligkeit schlägt in diesem Fall sogar den Preis.',
      },
      {
        question: 'Warum genügt die reine Zuweisung eines Leads nicht?',
        options: [
          { id: 'A', text: 'Weil HubSpot das Owner-Feld nicht automatisch setzen kann' },
          { id: 'B', text: 'Weil ohne Aufgabe mit Frist niemand merkt, dass ein Lead liegen geblieben ist' },
          { id: 'C', text: 'Weil Leads grundsätzlich doppelt zugewiesen werden müssen' },
          { id: 'D', text: 'Weil die Zuweisung nur bei Round Robin funktioniert' },
        ],
        correctAnswer: 'B',
        hint: 'Erst eine Eskalationsregel macht einen verstaubenden Lead sichtbar.',
      },
      {
        question: 'Welche Kennzahl ist im Lead Routing die wichtigste?',
        options: [
          { id: 'A', text: 'Die Zeit bis zum Erstkontakt' },
          { id: 'B', text: 'Die Anzahl der angelegten Workflows' },
          { id: 'C', text: 'Die Gesamtzahl der Leads im CRM' },
          { id: 'D', text: 'Die Anzahl der Teams in HubSpot' },
        ],
        correctAnswer: 'A',
        hint: 'Alles andere im Routing dient nur dazu, genau diese Zeit kurz zu halten.',
      },
    ],
  },
  '2.4.7': {
    title: 'Wissenscheck',
    intro: 'Teste dein Wissen zu Datenqualität und Datenpflege im CRM.',
    questions: [
      {
        question: 'Welche Felder solltest du laut der Lektion vorrangig sauber halten?',
        options: [
          { id: 'A', text: 'Alle Felder gleichermaßen, Lücken sind immer kritisch' },
          { id: 'B', text: 'Nur Freitextfelder, weil dort am meisten Kontext steht' },
          { id: 'C', text: 'Die Felder, auf denen Scoring, Routing oder Reporting aufbauen' },
          { id: 'D', text: 'Ausschließlich Kontaktdaten wie Name und Telefonnummer' },
        ],
        correctAnswer: 'C',
        hint: 'Perfekte Daten gibt es nicht – entscheidend ist, ob eine Automatik auf dem Feld aufbaut.',
      },
      {
        question: 'Fünf Kontakte tragen „Gastronomie", „gastro", „Systemgastro GmbH", „Gastro/Catering" und „gastronomie ". Was ist die richtige Lösung?',
        options: [
          { id: 'A', text: 'Das Feld regelmäßig manuell nachbereinigen' },
          { id: 'B', text: 'Den Feldtyp ändern: ein Dropdown lässt die Varianten gar nicht erst zu' },
          { id: 'C', text: 'Den Filter so lange erweitern, bis alle Varianten erfasst sind' },
          { id: 'D', text: 'Die betroffenen Kontakte löschen und neu anlegen' },
        ],
        correctAnswer: 'B',
        hint: 'Freitext gehört in Notizen, nicht in Felder, mit denen du arbeiten willst.',
      },
      {
        question: 'Wohin gehört die Angabe „Branche" im HubSpot-Datenmodell?',
        options: [
          { id: 'A', text: 'An den Kontakt, damit jede Person individuell gepflegt wird' },
          { id: 'B', text: 'An den Deal, weil sie die Verkaufschance beschreibt' },
          { id: 'C', text: 'An das Unternehmen, weil sie für die ganze Firma gilt' },
          { id: 'D', text: 'An das Ticket, weil sie erst im Service relevant wird' },
        ],
        correctAnswer: 'C',
        hint: 'Bei fünf Ansprechpartnern derselben Firma stünde sie am Kontakt fünfmal da.',
      },
      {
        question: 'Im Fallbeispiel erreichen nur 12 von 800 Kontakten den Schwellenwert von 60 Punkten. Woran liegt das?',
        options: [
          { id: 'A', text: 'Das Scoring-Modell war falsch aufgebaut' },
          { id: 'B', text: 'Die Leads waren tatsächlich zu schlecht' },
          { id: 'C', text: 'Die Felder, auf denen das Modell aufbaut, waren größtenteils leer' },
          { id: 'D', text: 'Der Schwellenwert war zu niedrig angesetzt' },
        ],
        correctAnswer: 'C',
        hint: 'Für die meisten Kontakte waren maximal 20 statt 60 Punkte erreichbar.',
      },
    ],
  },
  '2.4.8': {
    title: 'Wissenscheck',
    intro: 'Teste dein Wissen zur Reaktivierung von Leads.',
    questions: [
      {
        question: 'Was unterscheidet Reaktivierung von Lead Nurturing?',
        options: [
          { id: 'A', text: 'Nurturing begleitet neue, warme Interessenten – Reaktivierung holt abgekühlte oder abgesprungene Kontakte zurück' },
          { id: 'B', text: 'Reaktivierung richtet sich nur an Bestandskunden, Nurturing nur an Neukunden' },
          { id: 'C', text: 'Nurturing läuft manuell, Reaktivierung immer automatisiert' },
          { id: 'D', text: 'Es gibt keinen Unterschied, beide Begriffe meinen dasselbe' },
        ],
        correctAnswer: 'A',
        hint: 'Der Auslöser ist verschieden: frischer Lead versus neuer Anlass.',
      },
      {
        question: 'Welcher Verlustgrund eignet sich am besten für eine Reaktivierung?',
        options: [
          { id: 'A', text: 'Kein Bedarf oder kein Fit' },
          { id: 'B', text: 'Zu teuer oder Budget' },
          { id: 'C', text: 'Falsche Branche' },
          { id: 'D', text: 'Kein Interesse am Produktbereich' },
        ],
        correctAnswer: 'B',
        hint: 'Dieser Blocker ist oft nur zeitlich oder über ein neues Angebot lösbar.',
      },
      {
        question: 'Welche zwei CRM-Felder sind laut der Lektion die wichtigsten Reaktivierungs-Auslöser?',
        options: [
          { id: 'A', text: 'Lead-Quelle und Kampagnenname' },
          { id: 'B', text: 'Verlustgrund und aktuell genutztes Wettbewerber-System' },
          { id: 'C', text: 'Telefonnummer und E-Mail-Adresse' },
          { id: 'D', text: 'Lifecycle-Phase und Newsletter-Status' },
        ],
        correctAnswer: 'B',
        hint: 'Diese zwei Felder verwandeln einen verlorenen Deal in eine gezielte Chance.',
      },
      {
        question: 'Woran erkennst du, dass eine Reaktivierungs-Ansprache zu breit oder zu aufdringlich war?',
        options: [
          { id: 'A', text: 'Die Reaktivierungsquote steigt' },
          { id: 'B', text: 'Die Zahl der Abmeldungen steigt' },
          { id: 'C', text: 'Mehr verlorene Deals kommen in die Pipeline zurück' },
          { id: 'D', text: 'Der reaktivierte Umsatz sinkt leicht' },
        ],
        correctAnswer: 'B',
        hint: 'Wer wahllos alte Kontakte anschreibt, wirkt verzweifelt und landet schneller im Spam.',
      },
    ],
  },
  '2.4.9': {
    title: 'Wissenscheck',
    intro: 'Teste dein Wissen zur Steuerung des Lead Managements.',
    questions: [
      {
        question: 'Im Beispiel-Funnel werden aus 1.000 Besuchern 100 Leads, 40 MQL, 12 SQL und 1 Kunde. Welcher Übergang ist der Engpass?',
        options: [
          { id: 'A', text: 'Besucher → Lead' },
          { id: 'B', text: 'Lead → MQL' },
          { id: 'C', text: 'MQL → SQL' },
          { id: 'D', text: 'SQL → Kunde' },
        ],
        correctAnswer: 'D',
        hint: 'Bei 8 % gegenüber typischen 20 bis 30 % bricht die Kette ein.',
      },
      {
        question: 'Was bringt laut der Lektion mehr: 10 % mehr Besucher oder die Abschlussquote von 8 auf 20 % heben?',
        options: [
          { id: 'A', text: 'Mehr Besucher, weil oben im Funnel der größte Hebel liegt' },
          { id: 'B', text: 'Beides wirkt etwa gleich stark' },
          { id: 'C', text: 'Den Engpass zu reparieren – es schlägt mehr Traffic um das Vierzehnfache' },
          { id: 'D', text: 'Keine der beiden Maßnahmen verändert das Ergebnis messbar' },
        ],
        correctAnswer: 'C',
        hint: 'Aus 12 SQL werden dann 2,4 statt 1 Kunde.',
      },
      {
        question: 'Wozu dient das Rückwärtsrechnen vom Umsatzziel?',
        options: [
          { id: 'A', text: 'Um aus dem Ziel über Dealwert und eigene Quoten die nötige Leadzahl pro Monat abzuleiten' },
          { id: 'B', text: 'Um Branchen-Benchmarks für die Quoten zu ermitteln' },
          { id: 'C', text: 'Um den Customer Lifetime Value zu berechnen' },
          { id: 'D', text: 'Um die Kosten pro Lead zu senken' },
        ],
        correctAnswer: 'A',
        hint: 'Die Rechnung funktioniert nur mit deinen eigenen Quoten – erst messen, dann planen.',
      },
      {
        question: 'Bei Startup Beta liegt die MQL-zu-SQL-Conversion unter 5 %. Welche Ursache nennt die Lektion?',
        options: [
          { id: 'A', text: 'Das Marketing generiert zu wenige Leads' },
          { id: 'B', text: 'Zu lasche MQL-Kriterien und ein schwacher Nachfass-Prozess' },
          { id: 'C', text: 'Die Preise sind zu hoch' },
          { id: 'D', text: 'Das CRM ist technisch überlastet' },
        ],
        correctAnswer: 'B',
        hint: 'Wenn jeder Download als MQL zählt, bekommt Sales unqualifizierte Leads – und 70 % werden nie kontaktiert.',
      },
    ],
  },
  '2.4.11': {
    title: 'Wissenscheck',
    intro: 'Teste dein Wissen zur Nutzung von Vertriebsdaten.',
    questions: [
      {
        question: 'Was unterscheidet Rohdaten von einer KPI?',
        options: [
          { id: 'A', text: 'Rohdaten sind immer falsch, KPIs immer korrekt' },
          { id: 'B', text: 'Rohdaten sind unverarbeitete Zahlen, KPIs setzen sie ins Verhältnis und geben Kontext' },
          { id: 'C', text: 'KPIs stammen aus dem CRM, Rohdaten aus dem Web-Tracking' },
          { id: 'D', text: 'Rohdaten sind Prozentwerte, KPIs absolute Zahlen' },
        ],
        correctAnswer: 'B',
        hint: '150 Leads ist eine Zahl, eine Conversion-Rate von 10 % zeigt Erfolg.',
      },
      {
        question: 'Wie unterscheidest du Saisonalität von einer echten Veränderung?',
        options: [
          { id: 'A', text: 'Mit dem Vormonat vergleichen' },
          { id: 'B', text: 'Mit dem Vorjahreszeitraum vergleichen (like-for-like)' },
          { id: 'C', text: 'Den höchsten Monat als Referenz nehmen' },
          { id: 'D', text: 'Ausschließlich absolute Zahlen betrachten' },
        ],
        correctAnswer: 'B',
        hint: 'Sonst wirkt Saison wie ein Trend.',
      },
      {
        question: 'Mitarbeiter A schließt 9 von 10 Deals ab, Mitarbeiter B 20 von 100. Welcher Denkfehler droht?',
        options: [
          { id: 'A', text: 'Die Prozentzahl von A überzeugt, obwohl die Stichprobe sehr klein ist und B absolut mehr Abschlüsse hat' },
          { id: 'B', text: 'B ist objektiv der schwächere Verkäufer' },
          { id: 'C', text: 'Beide Quoten sind nicht vergleichbar, weil sie aus verschiedenen Systemen kommen' },
          { id: 'D', text: 'Prozentwerte sind grundsätzlich aussagekräftiger als absolute Zahlen' },
        ],
        correctAnswer: 'A',
        hint: 'Immer Kontext prüfen: Stichprobe, Zeitraum und Ursache.',
      },
      {
        question: 'Was unterscheidet Früh- von Spätindikatoren?',
        options: [
          { id: 'A', text: 'Frühindikatoren wie Pipeline-Zugänge und Termine erlauben rechtzeitiges Gegensteuern, Spätindikatoren wie Umsatz bestätigen nur' },
          { id: 'B', text: 'Frühindikatoren sind ungenau, Spätindikatoren präzise' },
          { id: 'C', text: 'Frühindikatoren gelten nur im Marketing, Spätindikatoren nur im Vertrieb' },
          { id: 'D', text: 'Spätindikatoren lassen sich leichter beeinflussen' },
        ],
        correctAnswer: 'A',
        hint: 'Wer nur auf Spätindikatoren schaut, steuert rückwärts.',
      },
    ],
  },
  '2.4.12': {
    title: 'Wissenscheck',
    intro: 'Teste dein Wissen zum Reporting im Vertrieb.',
    questions: [
      {
        question: 'Was unterscheidet Reporting von einer Analyse?',
        options: [
          { id: 'A', text: 'Reporting ist die einmalige Auswertung, Analyse der wiederkehrende Blick' },
          { id: 'B', text: 'Analyse ist die Stichprobe, Reporting der Dauerlauf mit denselben Kennzahlen' },
          { id: 'C', text: 'Reporting nutzt nur Rohdaten, Analyse nur KPIs' },
          { id: 'D', text: 'Analyse erfolgt im CRM, Reporting nur in Tabellen' },
        ],
        correctAnswer: 'B',
        hint: 'Aus einmaligen Erkenntnissen werden mit Reporting laufende Entscheidungen.',
      },
      {
        question: 'Warum reicht eine einzelne KPI nicht aus?',
        options: [
          { id: 'A', text: 'Weil KPIs im CRM nicht automatisch aktualisiert werden' },
          { id: 'B', text: 'Weil ein Report Kontext liefert, Kennzahlen verbindet und die Verteilung statt nur den Mittelwert zeigt' },
          { id: 'C', text: 'Weil eine KPI immer falsch berechnet ist' },
          { id: 'D', text: 'Weil KPIs nur für das Management relevant sind' },
        ],
        correctAnswer: 'B',
        hint: 'Eine KPI ist ein Datenpunkt, ein Report die Geschichte dahinter.',
      },
      {
        question: 'Welcher Report-Typ beantwortet die Frage „Wie viel Umsatz ist im Quartal zu erwarten?"',
        options: [
          { id: 'A', text: 'Funnel- und Conversion-Report' },
          { id: 'B', text: 'Aktivitäts-Report' },
          { id: 'C', text: 'Pipeline- und Forecast-Report' },
          { id: 'D', text: 'Zufriedenheits-Report' },
        ],
        correctAnswer: 'C',
        hint: 'Er bewertet offene Deals nach Wahrscheinlichkeit und Wert.',
      },
      {
        question: 'Was ist ein Vanity-Report?',
        options: [
          { id: 'A', text: 'Ein Report, der nur dem Management vorgelegt wird' },
          { id: 'B', text: 'Ein Report mit schönen Zahlen, aber ohne Konsequenz und Maßnahme' },
          { id: 'C', text: 'Ein Report, der mehr als zehn Kennzahlen enthält' },
          { id: 'D', text: 'Ein Report ohne Diagramme' },
        ],
        correctAnswer: 'B',
        hint: 'Ein Report ohne Maßnahme ist verschwendete Zeit.',
      },
    ],
  },
  '2.4.13': {
    title: 'Wissenscheck',
    intro: 'Teste dein Wissen zu Sales Dashboards.',
    questions: [
      {
        question: 'Wie viele KPIs sollte ein gutes Sales Dashboard laut der Lektion zeigen?',
        options: [
          { id: 'A', text: 'Genau 3' },
          { id: 'B', text: 'Die 5 bis 10 wichtigsten' },
          { id: 'C', text: 'Mindestens 20, um vollständig zu sein' },
          { id: 'D', text: 'So viele wie technisch möglich' },
        ],
        correctAnswer: 'B',
        hint: 'Fokussiert, übersichtlich, handlungsorientiert – statt in Zahlen zu ertrinken.',
      },
      {
        question: 'Welcher Diagrammtyp passt zu Trends über die Zeit?',
        options: [
          { id: 'A', text: 'Balken' },
          { id: 'B', text: 'Linien' },
          { id: 'C', text: 'Torten' },
          { id: 'D', text: 'Tabellen' },
        ],
        correctAnswer: 'B',
        hint: 'Balken für Vergleiche, Torten für Anteile.',
      },
      {
        question: 'Warum sind Ziele im Dashboard wichtig?',
        options: [
          { id: 'A', text: 'Ohne Ziel fehlt der Maßstab – erst Soll gegen Ist macht Zahlen aussagekräftig' },
          { id: 'B', text: 'Weil HubSpot ohne Ziele keine Reports erstellen kann' },
          { id: 'C', text: 'Weil Ziele die Anzahl der nötigen KPIs reduzieren' },
          { id: 'D', text: 'Weil Ziele die Datenqualität verbessern' },
        ],
        correctAnswer: 'A',
        hint: 'Abweichungen sind das Handlungssignal.',
      },
      {
        question: 'Welche KPI ist für SaaSCo als SaaS-Anbieter besonders entscheidend?',
        options: [
          { id: 'A', text: 'Website-Views' },
          { id: 'B', text: 'Anzahl der versendeten E-Mails' },
          { id: 'C', text: 'MRR, der monatlich wiederkehrende Umsatz' },
          { id: 'D', text: 'Anzahl der angelegten Kontakte' },
        ],
        correctAnswer: 'C',
        hint: 'Beispiel aus der Lektion: „10 Deals = 8.000 € MRR im April".',
      },
    ],
  },
  '2.4.14': {
    title: 'Wissenscheck',
    intro: 'Teste dein Wissen zu Pipeline Management und Umsatzprognose.',
    questions: [
      {
        question: 'Wie hoch muss die Pipeline-Coverage bei einer Win Rate von 25 % ungefähr sein?',
        options: [
          { id: 'A', text: 'Das Einfache des Ziels' },
          { id: 'B', text: 'Das Doppelte des Ziels' },
          { id: 'C', text: 'Das Vierfache des Ziels' },
          { id: 'D', text: 'Das Zehnfache des Ziels' },
        ],
        correctAnswer: 'C',
        hint: 'Die Faustregel lautet ungefähr eins geteilt durch die Win Rate.',
      },
      {
        question: 'Ein Deal über 10.000 € liegt in einer Phase mit 60 % Abschlusswahrscheinlichkeit. Mit welchem Wert geht er in den Forecast ein?',
        options: [
          { id: 'A', text: '10.000 €' },
          { id: 'B', text: '6.000 €' },
          { id: 'C', text: '4.000 €' },
          { id: 'D', text: '600 €' },
        ],
        correctAnswer: 'B',
        hint: 'Wert mal Wahrscheinlichkeit ergibt den gewichteten Beitrag.',
      },
      {
        question: 'Was passiert mit einem Deal ohne Abschlussdatum?',
        options: [
          { id: 'A', text: 'Er wird automatisch als gewonnen gezählt' },
          { id: 'B', text: 'Er fällt aus der Prognose heraus' },
          { id: 'C', text: 'Er erhält automatisch 50 % Wahrscheinlichkeit' },
          { id: 'D', text: 'Er wird aus der Pipeline gelöscht' },
        ],
        correctAnswer: 'B',
        hint: 'Deshalb gehören Betrag und Abschlussdatum zur Pipeline-Hygiene.',
      },
      {
        question: 'Woran scheitern die meisten Prognosen?',
        options: [
          { id: 'A', text: 'An der gewählten Forecasting-Methode' },
          { id: 'B', text: 'An unsauberen Daten' },
          { id: 'C', text: 'An fehlender Software' },
          { id: 'D', text: 'An zu großen Deals' },
        ],
        correctAnswer: 'B',
        hint: 'Genauigkeit entsteht durch Disziplin: gepflegte Daten, ehrliche Einschätzungen, regelmäßiger Abgleich.',
      },
    ],
  },
  '2.6.1': {
    title: 'Wissenscheck',
    intro: 'Teste dein Wissen zum Recap Reibungsloser Vertrieb und Sales Enablement.',
    questions: [
      {
        question: 'Was bedeutet Inbound Sales?',
        options: [
          { id: 'A', text: 'Das Unternehmen geht aktiv per Anruf und E-Mail auf potenzielle Kunden zu' },
          { id: 'B', text: 'Kunden kommen von selbst auf das Unternehmen zu, angezogen durch Content und Marketing' },
          { id: 'C', text: 'Leads werden von externen Dienstleistern eingekauft' },
          { id: 'D', text: 'Vertrieb findet ausschließlich auf Messen statt' },
        ],
        correctAnswer: 'B',
        hint: 'Outbound ist der aktive Weg nach außen, Inbound der Weg zu dir.',
      },
      {
        question: 'Aus welchen drei Bestandteilen besteht Sales Enablement?',
        options: [
          { id: 'A', text: 'Prozesse, Inhalte und Technologien' },
          { id: 'B', text: 'Preis, Produkt und Platzierung' },
          { id: 'C', text: 'Leads, Deals und Tickets' },
          { id: 'D', text: 'Marketing, Vertrieb und Service' },
        ],
        correctAnswer: 'A',
        hint: 'Sie ermöglichen es Vertriebsteams, effizienter und schneller zu verkaufen.',
      },
      {
        question: 'Wer ist für die Qualifizierung eines SQL zuständig, und nach welchen Kriterien?',
        options: [
          { id: 'A', text: 'Marketing, anhand von Downloads und Webinar-Teilnahmen' },
          { id: 'B', text: 'Sales, anhand von Budget, Entscheidungsbefugnis, Bedarf und Zeitrahmen (BANT)' },
          { id: 'C', text: 'Der Service, anhand offener Tickets' },
          { id: 'D', text: 'Die Geschäftsführung, anhand des Umsatzpotenzials' },
        ],
        correctAnswer: 'B',
        hint: 'Der MQL liegt beim Marketing, der SQL beim Vertrieb.',
      },
      {
        question: 'Was ist ein Hero Statement?',
        options: [
          { id: 'A', text: 'Ein Slogan für die Startseite der Website' },
          { id: 'B', text: 'Ein kurzer Satz, der Persona und Job to be Done zu einer Kernbotschaft verbindet' },
          { id: 'C', text: 'Die Zusammenfassung eines Verkaufsgesprächs im CRM' },
          { id: 'D', text: 'Das Umsatzziel eines Key Accounts' },
        ],
        correctAnswer: 'B',
        hint: 'Für (Persona), die (Job to be Done), bieten wir (Produkt), damit (Nutzen).',
      },
    ],
  },
  '2.6.2': {
    title: 'Wissenscheck',
    intro: 'Teste dein Wissen zum Recap Inbound Sales.',
    questions: [
      {
        question: 'Wie lauten die vier Phasen des Inbound Sales in der richtigen Reihenfolge?',
        options: [
          { id: 'A', text: 'Kontakt, Identifizieren, Beraten, Erkunden' },
          { id: 'B', text: 'Identifizieren, Kontakt, Erkunden, Beraten' },
          { id: 'C', text: 'Erkunden, Identifizieren, Kontakt, Beraten' },
          { id: 'D', text: 'Identifizieren, Erkunden, Beraten, Kontakt' },
        ],
        correctAnswer: 'B',
        hint: 'Erst finden, dann verbinden, dann verstehen, dann beraten.',
      },
      {
        question: 'Was ist ein Trigger Event?',
        options: [
          { id: 'A', text: 'Ein automatisierter Workflow-Schritt in HubSpot' },
          { id: 'B', text: 'Ein Ereignis beim Lead – etwa eine Stellenanzeige oder Pressemitteilung –, das einen guten Anlass zur Ansprache liefert' },
          { id: 'C', text: 'Der Moment, in dem ein Lead ein Formular ausfüllt' },
          { id: 'D', text: 'Ein Termin, den der Lead selbst gebucht hat' },
        ],
        correctAnswer: 'B',
        hint: 'Es zeigt an, dass du sofortigen Mehrwert bieten kannst.',
      },
      {
        question: 'Wie viele Kontaktversuche steigern laut der Lektion die Erfolgschancen, bevor die Effektivität sinkt?',
        options: [
          { id: 'A', text: 'Zwei' },
          { id: 'B', text: 'Fünf' },
          { id: 'C', text: 'Zehn' },
          { id: 'D', text: 'Fünfzehn' },
        ],
        correctAnswer: 'B',
        hint: 'Der siebte Kontakt bringt oft nicht mehr als der sechste.',
      },
      {
        question: 'Wofür steht das „P" in GPCTBA/C&I?',
        options: [
          { id: 'A', text: 'Price – der Preis, den der Kunde zahlen will' },
          { id: 'B', text: 'Plan – der Plan des Kunden, seine Herausforderung zu überwinden' },
          { id: 'C', text: 'Position – die Rolle des Ansprechpartners' },
          { id: 'D', text: 'Product – das gewünschte Produkt' },
        ],
        correctAnswer: 'B',
        hint: 'Die Frage dazu lautet: „Wie planst du, deine Herausforderung zu überwinden?"',
      },
    ],
  },
  '2.6.4': {
    title: 'Wissenscheck',
    intro: 'Teste dein Wissen zum Recap HubSpot Sales-Tools und Reporting.',
    questions: [
      {
        question: 'Was unterscheidet eine aktive von einer statischen Liste in HubSpot?',
        options: [
          { id: 'A', text: 'Die aktive Liste aktualisiert sich automatisch, die statische bleibt ein fester Schnappschuss' },
          { id: 'B', text: 'Die statische Liste aktualisiert sich automatisch, die aktive nicht' },
          { id: 'C', text: 'Aktive Listen lassen sich nicht für Workflows nutzen' },
          { id: 'D', text: 'Statische Listen sind auf 100 Kontakte begrenzt' },
        ],
        correctAnswer: 'A',
        hint: 'Die aktive Liste ist ein fortlaufender Filter, die statische ein Stand vom Erstellungszeitpunkt.',
      },
      {
        question: 'Welche HubSpot-Version bietet prädiktives, KI-basiertes Lead Scoring?',
        options: [
          { id: 'A', text: 'Free' },
          { id: 'B', text: 'Starter' },
          { id: 'C', text: 'Professional' },
          { id: 'D', text: 'Enterprise' },
        ],
        correctAnswer: 'D',
        hint: 'Manuelles Scoring über die Eigenschaft „HubSpot Score" gibt es bereits ab Professional.',
      },
      {
        question: 'Welches Bild beschreibt automatisiertes Lead Nurturing in der Lektion?',
        options: [
          { id: 'A', text: 'Eine Gießkanne, mit der jede Pflanze einzeln versorgt wird' },
          { id: 'B', text: 'Eine Sprinkleranlage, die alle Pflanzen regelmäßig versorgt' },
          { id: 'C', text: 'Ein Gewächshaus mit gleichbleibendem Klima' },
          { id: 'D', text: 'Ein Gärtner, der täglich neue Samen setzt' },
        ],
        correctAnswer: 'B',
        hint: 'Einmal einstellen, dauerhaft wirksam – die Gießkanne steht für die manuelle Variante.',
      },
      {
        question: 'Wie viele Reports lassen sich maximal auf einem HubSpot-Dashboard bündeln?',
        options: [
          { id: 'A', text: '5' },
          { id: 'B', text: '10' },
          { id: 'C', text: '25' },
          { id: 'D', text: 'Unbegrenzt' },
        ],
        correctAnswer: 'B',
        hint: 'Wichtiges nach oben: oben KPIs als Zahl, unten Diagramme für den Verlauf.',
      },
    ],
  },
  '2.7.1': {
    title: 'Wissenscheck',
    intro: 'Teste dein Wissen zu den Grundlagen des Key Account Managements.',
    questions: [
      {
        question: 'Was besagt das Pareto-Prinzip im Kontext von Key Accounts?',
        options: [
          { id: 'A', text: 'Etwa 20 % der Kunden generieren 80 % des Umsatzes' },
          { id: 'B', text: 'Etwa 80 % der Kunden generieren 20 % des Umsatzes' },
          { id: 'C', text: 'Jeder Kunde trägt gleich viel zum Umsatz bei' },
          { id: 'D', text: '20 % der Kunden verursachen 80 % der Kosten' },
        ],
        correctAnswer: 'A',
        hint: 'Wenige Kunden sind geschäftskritisch – genau sie nennen wir Key Accounts.',
      },
      {
        question: 'Woran erkennt man einen Key Account außer am Umsatz?',
        options: [
          { id: 'A', text: 'An der Zahl der offenen Tickets' },
          { id: 'B', text: 'Am Multiplikator-Effekt durch Referenzen und am strategischen Potenzial' },
          { id: 'C', text: 'An der Dauer der Vertragslaufzeit allein' },
          { id: 'D', text: 'An der Anzahl der Ansprechpartner im CRM' },
        ],
        correctAnswer: 'B',
        hint: 'Key Accounts sind geschäftskritische Partner mit Strahlkraft.',
      },
      {
        question: 'Wie unterscheidet sich KAM vom klassischen Vertrieb?',
        options: [
          { id: 'A', text: 'KAM fokussiert auf schnelle Abschlüsse, klassischer Vertrieb auf Beziehungen' },
          { id: 'B', text: 'KAM setzt auf langfristigen Beziehungsaufbau und eine Beraterrolle, klassischer Vertrieb auf Neukunden und schnelle Abschlüsse' },
          { id: 'C', text: 'KAM betreut nur Neukunden, klassischer Vertrieb nur Bestandskunden' },
          { id: 'D', text: 'Es gibt keinen relevanten Unterschied' },
        ],
        correctAnswer: 'B',
        hint: 'KAM ist kein schneller Verkauf, sondern strategische Beziehungspflege.',
      },
      {
        question: 'Welche vier Bausteine umfasst die KAM-Strategie aus der Lektion?',
        options: [
          { id: 'A', text: 'Ziele setzen, Premium-Service, Erfolge messen, Bedürfnisse antizipieren' },
          { id: 'B', text: 'Analysieren, Segmentieren, Scoren, Routen' },
          { id: 'C', text: 'Anziehen, Interagieren, Begeistern, Binden' },
          { id: 'D', text: 'Planen, Umsetzen, Prüfen, Abschließen' },
        ],
        correctAnswer: 'A',
        hint: 'Dazu kommen zwei Querschnittsthemen: Team-Effort koordinieren und Kontinuität sichern.',
      },
    ],
  },
  '2.7.2': {
    title: 'Wissenscheck',
    intro: 'Teste dein Wissen zur KAM-Strategie und Auswahl der Schlüsselkunden.',
    questions: [
      {
        question: 'Wie funktioniert eine Scorecard zur Key-Account-Auswahl?',
        options: [
          { id: 'A', text: 'Alle Kunden werden nach Umsatz sortiert, die Top 10 werden Key Accounts' },
          { id: 'B', text: 'Kriterien werden festgelegt und gewichtet, Kunden pro Kriterium bepunktet, Punkte mit Gewichtung multipliziert' },
          { id: 'C', text: 'Jeder Kunde bekommt eine Note von 1 bis 6 durch den zuständigen Vertriebler' },
          { id: 'D', text: 'HubSpot berechnet die Scorecard automatisch aus dem Lead Score' },
        ],
        correctAnswer: 'B',
        hint: 'Die Scorecard bringt Struktur, Vergleichbarkeit und fundierte Entscheidungen.',
      },
      {
        question: 'Welcher Fehler gehört zu den Don’ts bei der Key-Account-Auswahl?',
        options: [
          { id: 'A', text: 'Zu viele Key Accounts festlegen' },
          { id: 'B', text: 'Kriterien gewichten' },
          { id: 'C', text: 'Das Potenzial mitbewerten' },
          { id: 'D', text: 'Die Liste regelmäßig überprüfen' },
        ],
        correctAnswer: 'A',
        hint: 'Weniger ist mehr – sonst fehlt der Fokus für echte Betreuung.',
      },
      {
        question: 'Kunde A macht 500.000 € Umsatz bei geringem Wachstum und komplexen Prozessen, Kunde B 100.000 € mit starkem Wachstumspotenzial. Wen priorisieren die meisten – und warum?',
        options: [
          { id: 'A', text: 'Kunde A, weil der aktuelle Umsatz zählt' },
          { id: 'B', text: 'Kunde B, wegen des hohen Zukunftspotenzials – der ROI zusätzlicher Betreuung ist bei A geringer' },
          { id: 'C', text: 'Beide gleichermaßen, weil die Summe entscheidet' },
          { id: 'D', text: 'Keinen von beiden, weil keiner die Kriterien erfüllt' },
        ],
        correctAnswer: 'B',
        hint: 'Wachstum und Innovationsfreude schlagen hier den höheren Ist-Umsatz.',
      },
      {
        question: 'Wie wird die Rolle des Key Account Managers in der Lektion beschrieben?',
        options: [
          { id: 'A', text: 'Als „CEO seines Kunden", der Kundeninteressen vertritt und die Beziehung wie ein eigenes Projekt steuert' },
          { id: 'B', text: 'Als Innendienstmitarbeiter mit Fokus auf Angebotserstellung' },
          { id: 'C', text: 'Als Controller, der vor allem Umsatzzahlen prüft' },
          { id: 'D', text: 'Als Vertriebsleiter mit Weisungsbefugnis über alle Abteilungen' },
        ],
        correctAnswer: 'A',
        hint: 'Beziehungsmanager, Kundenversteher, Koordinator und Problemlöser in einem.',
      },
    ],
  },
  '2.7.3': {
    title: 'Wissenscheck',
    intro: 'Teste dein Wissen zur Key-Account-Planung und zu den Prozessen.',
    questions: [
      {
        question: 'Welcher Baustein steht am Anfang eines Account Plans?',
        options: [
          { id: 'A', text: 'Der Maßnahmenplan' },
          { id: 'B', text: 'Klar formulierte, gemeinsame Ziele – idealerweise SMART' },
          { id: 'C', text: 'Die Kommunikation und Steuerung' },
          { id: 'D', text: 'Das Review' },
        ],
        correctAnswer: 'B',
        hint: 'Ein klar formuliertes Ziel ist die Basis für alle weiteren Schritte.',
      },
      {
        question: 'Was gehört zur Kundenanalyse im Account Plan?',
        options: [
          { id: 'A', text: 'Nur der bisherige Umsatz des Kunden' },
          { id: 'B', text: 'Kundenprofil, Pain Points, abgeleitete Bedarfe und eine Stakeholder-Map' },
          { id: 'C', text: 'Ausschließlich die Wettbewerbspreise' },
          { id: 'D', text: 'Die interne Ressourcenplanung' },
        ],
        correctAnswer: 'B',
        hint: 'Je gründlicher die Analyse, desto passgenauer die Strategie.',
      },
      {
        question: 'Welcher Regelkreis liegt dem KAM-Zyklus zugrunde?',
        options: [
          { id: 'A', text: 'BANT' },
          { id: 'B', text: 'AIDA' },
          { id: 'C', text: 'PDCA – Plan, Do, Check, Act' },
          { id: 'D', text: 'SMART' },
        ],
        correctAnswer: 'C',
        hint: 'Nach dem Review beginnt der Zyklus mit neuen Zielen von vorn.',
      },
      {
        question: 'Was ist ein Executive Sponsor?',
        options: [
          { id: 'A', text: 'Ein externer Berater, der den Account Plan erstellt' },
          { id: 'B', text: 'Eine Führungskraft, die als strategischer Türöffner und Eskalationsinstanz dient' },
          { id: 'C', text: 'Der wichtigste Ansprechpartner auf Kundenseite' },
          { id: 'D', text: 'Ein Budgetposten für Kundenveranstaltungen' },
        ],
        correctAnswer: 'B',
        hint: 'Du führst als KAM, aber gewinnen kann nur das Team.',
      },
    ],
  },
  '2.7.4': {
    title: 'Wissenscheck',
    intro: 'Teste dein Wissen zu Herausforderungen und Best Practices im KAM.',
    questions: [
      {
        question: 'Warum ist die Abstimmung mit anderen Abteilungen für einen KAM schwierig?',
        options: [
          { id: 'A', text: 'Weil Abteilungen eigene Ziele haben und der KAM keine Weisungsbefugnis hat' },
          { id: 'B', text: 'Weil der KAM formal über allen Abteilungen steht' },
          { id: 'C', text: 'Weil Abteilungen keinen Zugriff auf das CRM haben' },
          { id: 'D', text: 'Weil Kundenkontakt grundsätzlich nur über den Vertrieb läuft' },
        ],
        correctAnswer: 'A',
        hint: 'Starke KAMs werden deshalb Brückenbauer: initiativ kommunizieren und Transparenz schaffen.',
      },
      {
        question: 'Wie gehst du mit einer Sonderforderung um, die nicht umsetzbar ist?',
        options: [
          { id: 'A', text: 'Zustimmen und später eine Verzögerung kommunizieren' },
          { id: 'B', text: 'Das „Warum" verstehen und höflich, aber klar ablehnen – mit Alternative und Begründung' },
          { id: 'C', text: 'Die Anfrage unbeantwortet lassen' },
          { id: 'D', text: 'Die Entscheidung komplett an die Geschäftsführung abgeben' },
        ],
        correctAnswer: 'B',
        hint: 'Kunden schätzen Ehrlichkeit mehr als leere Versprechen.',
      },
      {
        question: 'Was kennzeichnet den Zalando-Ansatz im Key Account Management?',
        options: [
          { id: 'A', text: 'Ein jährlicher PowerPoint-Review pro Account' },
          { id: 'B', text: 'Ein digitales Account-Profil mit KPIs, auf das KAM und Partner gemeinsam zugreifen' },
          { id: 'C', text: 'Executive Sponsoren aus dem oberen Management' },
          { id: 'D', text: 'Bereichsübergreifende Account-Teams aus Technik und Produktion' },
        ],
        correctAnswer: 'B',
        hint: 'Kundenentwicklung als kontinuierlicher Prozess mit geteilter, aktueller Datenbasis.',
      },
      {
        question: 'Wofür steht das DHL-Beispiel?',
        options: [
          { id: 'A', text: 'Für digitale Transparenz über ein gemeinsames Dashboard' },
          { id: 'B', text: 'Für Executive Sponsoren, die als Türöffner und Eskalationskontakt auf C-Level agieren' },
          { id: 'C', text: 'Für interdisziplinäre, internationale Account-Teams' },
          { id: 'D', text: 'Für ein streng standardisiertes Betreuungsmodell' },
        ],
        correctAnswer: 'B',
        hint: 'KAM plus Executive ergibt einen doppelten Wirkungshebel: operativ und strategisch.',
      },
    ],
  },
};

// BEGIN KURS-QUIZ
Object.assign(window.QUIZ_DATA, {"2.5.1":{"title":"Wissenscheck","intro":"Prüfe, wie du die Inhalte aus „Fundament: Bedürfnis, Rapport & Opening“ anwendest. Nutze bei Bedarf die Hinweise.","questions":[{"question":"Ein Interessent sagt: „Wir brauchen ein neues Bewerbermanagement-Tool.“ Was ist der beste nächste Schritt?","options":[{"id":"A","text":"Nachfragen, warum das gerade jetzt wichtig ist und was das aktuelle Vorgehen kostet."},{"id":"B","text":"Sofort die drei stärksten Features vorstellen."},{"id":"C","text":"Den Preis nennen, damit keine Zeit verloren geht."},{"id":"D","text":"Einen Demo-Termin vorschlagen, ohne weitere Fragen zu stellen."}],"correctAnswer":"A","hint":"Denk an das Hammer-Beispiel: Die genannte Anforderung ist nur die oberste Ebene."},{"question":"Welche Gesprächsphase gilt im Workshop als Herzstück?","options":[{"id":"A","text":"Das Opening"},{"id":"B","text":"Die Bedarfsanalyse"},{"id":"C","text":"Die Präsentation"},{"id":"D","text":"Die Next Steps"}],"correctAnswer":"B","hint":"Ohne sie sind alle nachfolgenden Phasen weniger wirkungsvoll."},{"question":"Was gehört nicht zwingend in ein starkes Opening?","options":[{"id":"A","text":"Rapport aufbauen"},{"id":"B","text":"Die Agenda nennen"},{"id":"C","text":"Den Wert des Gesprächs klarstellen"},{"id":"D","text":"Eine vollständige Produktdemo"}],"correctAnswer":"D","hint":"Das Opening soll kurz sein und zur Bedarfsanalyse überleiten."},{"question":"Warum zählt Körpersprache auch am Telefon?","options":[{"id":"A","text":"Weil der Kunde per Video mitschaut."},{"id":"B","text":"Weil Haltung und Lächeln die Stimme hörbar verändern."},{"id":"C","text":"Weil sie die Gesprächsdauer verkürzt."},{"id":"D","text":"Sie zählt am Telefon nicht."}],"correctAnswer":"B","hint":"Aufrechte Haltung führt zu einer selbstbewussteren Stimme."}]},"2.5.2":{"title":"Wissenscheck","intro":"Prüfe, wie du die Inhalte aus „Gesprächsphasen: Zuhören, Fragen & Give and Get“ anwendest. Nutze bei Bedarf die Hinweise.","questions":[{"question":"Welche Frage ist offen?","options":[{"id":"A","text":"„Nutzt ihr bereits ein CRM?“"},{"id":"B","text":"„Wie läuft euer Bewerbungsprozess heute ab?“"},{"id":"C","text":"„Ist das Budget freigegeben?“"},{"id":"D","text":"„Entscheidet ihr bis Ende Juni?“"}],"correctAnswer":"B","hint":"Offene Fragen beginnen meist mit einem W-Wort und lassen sich nicht mit Ja oder Nein beantworten."},{"question":"Was beschreibt fokussiertes Zuhören (Level 2)?","options":[{"id":"A","text":"Du planst schon deine nächste Antwort."},{"id":"B","text":"Du richtest die volle Aufmerksamkeit auf Worte und Emotionen des Gegenübers."},{"id":"C","text":"Du achtest nur auf Zahlen."},{"id":"D","text":"Du hörst zu, bis du pitchen kannst."}],"correctAnswer":"B","hint":"Level 1 ist bei dir selbst, Level 3 nimmt zusätzlich den Kontext wahr."},{"question":"Was ist ein Beispiel für Give and Get?","options":[{"id":"A","text":"Du schickst ungefragt eine Broschüre."},{"id":"B","text":"Du erstellst eine ROI-Analyse, der Kunde teilt dafür interne Zahlen."},{"id":"C","text":"Du gewährst sofort Rabatt."},{"id":"D","text":"Du wartest, bis der Kunde sich meldet."}],"correctAnswer":"B","hint":"Beide Seiten investieren etwas – das zeigt echtes Commitment."},{"question":"Wodurch zeichnet sich eine gute Präsentation nach der Bedarfsanalyse aus?","options":[{"id":"A","text":"Sie zeigt alle Funktionen vollständig."},{"id":"B","text":"Sie greift die genannten Pains auf und prüft regelmäßig, ob das Problem gelöst ist."},{"id":"C","text":"Sie dauert mindestens eine Stunde."},{"id":"D","text":"Sie vermeidet Rückfragen, um nicht zu unterbrechen."}],"correctAnswer":"B","hint":"Gesprächsgerecht, Wettbewerb kennen, verifizieren."}]},"2.5.3":{"title":"Wissenscheck","intro":"Prüfe, wie du die Inhalte aus „SPIN Selling: Situation & Problem“ anwendest. Nutze bei Bedarf die Hinweise.","questions":[{"question":"Welche Aussage ist ein expliziter Pain?","options":[{"id":"A","text":"„Die Abstimmung mit der Fachabteilung könnte besser laufen.“"},{"id":"B","text":"„Wir geben jährlich 80.000 € extra für Headhunter aus, weil unsere Pipeline nicht reicht.“"},{"id":"C","text":"„Wir sind mit unserem Tool nicht richtig zufrieden.“"},{"id":"D","text":"„Unser Prozess fühlt sich chaotisch an.“"}],"correctAnswer":"B","hint":"Explizit heißt: eine messbare Konsequenz mit Zahl, Euro oder Zeit."},{"question":"Wofür steht das I in SPIN?","options":[{"id":"A","text":"Information"},{"id":"B","text":"Implication"},{"id":"C","text":"Integration"},{"id":"D","text":"Investment"}],"correctAnswer":"B","hint":"Diese Fragen machen die Konsequenzen eines Problems sichtbar."},{"question":"Wie verhält sich SPIN zu BANT?","options":[{"id":"A","text":"SPIN ersetzt BANT vollständig."},{"id":"B","text":"BANT prüft den Fit, SPIN entwickelt im Gespräch den Bedarf – man braucht beides."},{"id":"C","text":"Beide sind identisch."},{"id":"D","text":"BANT wird nur im Outbound genutzt."}],"correctAnswer":"B","hint":"Qualifizierung ist statisch, SPIN ist Gesprächsführung."},{"question":"Was ist die Faustregel für Situationsfragen?","options":[{"id":"A","text":"Möglichst viele stellen, damit das Bild vollständig ist."},{"id":"B","text":"Nur stellen, was du nicht vorher recherchieren kannst."},{"id":"C","text":"Ganz darauf verzichten."},{"id":"D","text":"Erst am Ende des Gesprächs stellen."}],"correctAnswer":"B","hint":"Zu viele Situationsfragen langweilen und wirken wie ein Verhör."}]},"2.5.4":{"title":"Wissenscheck","intro":"Prüfe, wie du die Inhalte aus „SPIN Deep Dive: Implication & Need-Payoff“ anwendest. Nutze bei Bedarf die Hinweise.","questions":[{"question":"Ein Kunde sagt: „Unser Prozess dauert manchmal etwas lange.“ Welche Frage ist eine Implication-Frage?","options":[{"id":"A","text":"„Welches System nutzt ihr?“"},{"id":"B","text":"„Was bedeutet das für eure offenen Stellen und die Produktivität der Teams?“"},{"id":"C","text":"„Wie groß ist euer Team?“"},{"id":"D","text":"„Darf ich Ihnen unsere Lösung zeigen?“"}],"correctAnswer":"B","hint":"Implication-Fragen fragen nach Konsequenzen und Kosten."},{"question":"Warum sollen Kunden die Vorteile selbst formulieren?","options":[{"id":"A","text":"Weil es dem Verkäufer Zeit spart."},{"id":"B","text":"Weil Menschen sich selbst mehr glauben und Ownership entsteht."},{"id":"C","text":"Weil Verkäufer keine Vorteile nennen dürfen."},{"id":"D","text":"Weil es die Gesprächsdauer verdoppelt."}],"correctAnswer":"B","hint":"Das ist der Kern der Need-Payoff-Fragen."},{"question":"Was zeigt die Beobachter-Scorecard, wenn ein Gespräch null Implication-Fragen enthält?","options":[{"id":"A","text":"Das Gespräch war besonders effizient."},{"id":"B","text":"Der Pain bleibt implizit."},{"id":"C","text":"Der Kunde hat keine Probleme."},{"id":"D","text":"Das Opening war zu lang."}],"correctAnswer":"B","hint":"Ohne Konsequenzen und Zahlen bleibt es bei „läuft nicht optimal“."},{"question":"Wo setzt du SPIN im Verkaufsgespräch vor allem ein?","options":[{"id":"A","text":"Im Opening"},{"id":"B","text":"In der Bedarfsanalyse"},{"id":"C","text":"Nur in der Präsentation"},{"id":"D","text":"Erst nach dem Abschluss"}],"correctAnswer":"B","hint":"SPIN ist eine Fragetechnik, kein Gesprächsablauf."}]},"2.6.3":{"title":"Wissenscheck","intro":"Prüfe, wie du die Inhalte aus „Recap: Lead Management“ anwendest. Nutze bei Bedarf die Hinweise.","questions":[{"question":"Was unterscheidet Segmentierung von Qualifizierung?","options":[{"id":"A","text":"Nichts, beide Begriffe meinen dasselbe."},{"id":"B","text":"Qualifizierung bewertet einzelne Leads, Segmentierung plant die Ansprache pro Gruppe."},{"id":"C","text":"Segmentierung findet erst nach dem Abschluss statt."},{"id":"D","text":"Qualifizierung gilt nur für Bestandskunden."}],"correctAnswer":"B","hint":"Eine Frage betrifft den einzelnen Lead, die andere Gruppen mit gemeinsamen Merkmalen."},{"question":"Ein Lead passt perfekt zum ICP und hat gerade eine Demo angefragt. Wie stufst du ihn ein?","options":[{"id":"A","text":"Kalt"},{"id":"B","text":"Warm"},{"id":"C","text":"Heiß"},{"id":"D","text":"Gar nicht, erst nach dem Kauf"}],"correctAnswer":"C","hint":"Starker Fit plus klares Kaufsignal heißt: sofort an den Vertrieb."},{"question":"Welcher Inhalt passt am besten zur Decision-Phase?","options":[{"id":"A","text":"Ein allgemeiner Blogartikel"},{"id":"B","text":"Eine Infografik zum Problem"},{"id":"C","text":"Eine Case Study oder Demo"},{"id":"D","text":"Ein Branchennewsletter"}],"correctAnswer":"C","hint":"In dieser Phase sucht der Lead letzte Argumente und Beweise."},{"question":"Wofür steht das C in MEDDIC?","options":[{"id":"A","text":"Customer"},{"id":"B","text":"Champion"},{"id":"C","text":"Contract"},{"id":"D","text":"Close"}],"correctAnswer":"B","hint":"Gemeint ist die Person, die intern für dein Produkt eintritt."}]},"2.7.6":{"title":"Wissenscheck","intro":"Prüfe, wie du die Inhalte aus „Kommunikation & Konfliktmanagement im KAM“ anwendest. Nutze bei Bedarf die Hinweise.","questions":[{"question":"Wofür steht das Q in SCQA?","options":[{"id":"A","text":"Für die zentrale Frage, die aus dem Problem folgt."},{"id":"B","text":"Für die Umsatzquote."},{"id":"C","text":"Für die Qualitätsbewertung des Verkäufers."},{"id":"D","text":"Für das Quartalsbudget."}],"correctAnswer":"A","hint":"Situation und Hindernis sollen eine konkrete Entscheidungsfrage vorbereiten."},{"question":"Ein Kunde fordert eine nicht zugesagte Funktion bis morgen. Wie gehst du vor?","options":[{"id":"A","text":"Sofort zusagen, um die Beziehung zu halten."},{"id":"B","text":"Bedarf und Dringlichkeit klären, intern prüfen und eine realistische Alternative vereinbaren."},{"id":"C","text":"Den Kunden ohne Erklärung ablehnen."},{"id":"D","text":"Nur auf den Vertrag verweisen und das Gespräch beenden."}],"correctAnswer":"B","hint":"Erwartungsmanagement verbindet Verständnis mit belastbaren Zusagen."},{"question":"Wozu dient eine Stakeholder-Matrix?","options":[{"id":"A","text":"Sie ersetzt den Account-Plan."},{"id":"B","text":"Sie zählt ausschließlich Umsätze."},{"id":"C","text":"Sie zeigt Rollen, Einfluss und Beziehungen im Kundenunternehmen."},{"id":"D","text":"Sie dokumentiert nur die Kontaktdaten des Einkäufers."}],"correctAnswer":"C","hint":"Nicht jeder Ansprechpartner entscheidet selbst."},{"question":"Was spricht bei einem eskalierenden Konflikt für eine Vermittlung?","options":[{"id":"A","text":"Die Monatsrechnung ist bereits bezahlt."},{"id":"B","text":"Der Kunde hat mehr als einen Ansprechpartner."},{"id":"C","text":"Ein Meeting dauert länger als geplant."},{"id":"D","text":"Die Beteiligten finden allein keinen tragfähigen Gesprächsrahmen mehr."}],"correctAnswer":"D","hint":"Achte auf die Fähigkeit, noch gemeinsam an einer Lösung zu arbeiten."}]},"2.7.7":{"title":"Wissenscheck","intro":"Prüfe, wie du die Inhalte aus „Einsatz von KPIs im KAM“ anwendest. Nutze bei Bedarf die Hinweise.","questions":[{"question":"80 von 100 Lizenzen sind aktiv. Wie hoch ist die Aktivierungsquote?","options":[{"id":"A","text":"20 %."},{"id":"B","text":"80 %."},{"id":"C","text":"125 %."},{"id":"D","text":"8 %."}],"correctAnswer":"B","hint":"Teile aktive durch vorhandene Lizenzen."},{"question":"Was ist das Ziel eines QBR?","options":[{"id":"A","text":"Nur die Rechnung kontrollieren."},{"id":"B","text":"Möglichst viele Diagramme vorlesen."},{"id":"C","text":"Gemeinsam Fortschritt bewerten und nächste Maßnahmen für den Kundenerfolg vereinbaren."},{"id":"D","text":"Jeden Monat den gleichen Rabatt anbieten."}],"correctAnswer":"C","hint":"Ein Business Review verbindet Rückblick und Ausblick."},{"question":"Der Umsatz wächst, die Nutzung fällt stark. Was folgt daraus?","options":[{"id":"A","text":"Der Account ist sicher gesund."},{"id":"B","text":"Nur der Umsatz ist relevant."},{"id":"C","text":"Alle ungenutzten Lizenzen ohne Rückfrage löschen."},{"id":"D","text":"Die Signale gemeinsam prüfen und die Ursache der sinkenden Nutzung klären."}],"correctAnswer":"D","hint":"Wachstum und Risiko können gleichzeitig auftreten."},{"question":"Was macht einen Health Score nachvollziehbar?","options":[{"id":"A","text":"Definierte Signale, Gewichte und Schwellen mit vereinbarten Maßnahmen."},{"id":"B","text":"Eine beliebige Ampelfarbe."},{"id":"C","text":"Nur der letzte Umsatzwert."},{"id":"D","text":"Ein Score ohne Zeitraum oder Datenquelle."}],"correctAnswer":"A","hint":"Eine Verdichtung ist nur hilfreich, wenn ihre Grundlage bekannt ist."}]},"2.7.8":{"title":"Wissenscheck","intro":"Prüfe, wie du die Inhalte aus „Einführung in Customer Success“ anwendest. Nutze bei Bedarf die Hinweise.","questions":[{"question":"Was kennzeichnet Customer Success?","options":[{"id":"A","text":"Nur Beschwerden abarbeiten."},{"id":"B","text":"Nach dem Kauf den Kontakt beenden."},{"id":"C","text":"Proaktive Begleitung zu den vereinbarten Kundenzielen."},{"id":"D","text":"Jeden Kontakt ausschließlich für Upselling nutzen."}],"correctAnswer":"C","hint":"Denke an den Unterschied zwischen Problemlösung und vorbeugender Begleitung."},{"question":"Was ergänzt eine Empathie-Map zur Journey?","options":[{"id":"A","text":"Nur die Reihenfolge der Deal-Stufen."},{"id":"B","text":"Nur die Kosten der Werbekampagne."},{"id":"C","text":"Eine Liste aller Produktfunktionen."},{"id":"D","text":"Gedanken, Gefühle, Umfeld und Verhalten einer Person."}],"correctAnswer":"D","hint":"Die Perspektive der Person steht im Mittelpunkt."},{"question":"Was sollte Sales an Customer Success übergeben?","options":[{"id":"A","text":"Kundenziele, relevante Zusagen, Ansprechpartner und nächste Schritte."},{"id":"B","text":"Nur den Rechnungsbetrag."},{"id":"C","text":"Nur den Link zur Website."},{"id":"D","text":"Keine Informationen, damit alles neu erfragt wird."}],"correctAnswer":"A","hint":"Die Begleitung sollte an das Verkaufsgespräch anschließen."},{"question":"Was bedeutet Delight im Flywheel?","options":[{"id":"A","text":"Die Auswahl möglichst vieler Werbekanäle."},{"id":"B","text":"Kunden nach dem Kauf zu guten Ergebnissen führen und positive Erfahrungen ermöglichen."},{"id":"C","text":"Die Unterschrift unter dem Angebot."},{"id":"D","text":"Nur die Erstansprache neuer Kontakte."}],"correctAnswer":"B","hint":"Die Kundenbeziehung läuft nach dem Abschluss weiter."}]},"2.7.9":{"title":"Wissenscheck","intro":"Prüfe, wie du die Inhalte aus „Strukturierter Customer Service mit dem Help Desk“ anwendest. Nutze bei Bedarf die Hinweise.","questions":[{"question":"Was passiert bei der Triage?","options":[{"id":"A","text":"Der Vertrag wird automatisch gekündigt."},{"id":"B","text":"Der Kunde bewertet den Artikel."},{"id":"C","text":"Jedes Ticket wird sofort geschlossen."},{"id":"D","text":"Ein Fall wird eingeordnet, priorisiert und passend zugewiesen."}],"correctAnswer":"D","hint":"Triage liegt zwischen Aufnahme und Bearbeitung."},{"question":"Was unterscheidet Antwortzeit von Lösungszeit?","options":[{"id":"A","text":"Die Antwortzeit endet mit der ersten Reaktion, die Lösungszeit mit der Lösung des Falls."},{"id":"B","text":"Beide Begriffe bedeuten immer dasselbe."},{"id":"C","text":"Antwortzeit wird nur bei Telefonaten gemessen."},{"id":"D","text":"Lösungszeit beginnt erst nach der Rechnung."}],"correctAnswer":"A","hint":"Eine Eingangsbestätigung behebt den Fehler noch nicht."},{"question":"Warum dokumentierst du die bisher versuchten Schritte?","options":[{"id":"A","text":"Damit der Kunde keine Rückfragen stellen kann."},{"id":"B","text":"Damit andere übernehmen können und der Kunde nicht alles wiederholen muss."},{"id":"C","text":"Um das Ticket länger zu machen."},{"id":"D","text":"Weil dadurch jede Priorisierung entfällt."}],"correctAnswer":"B","hint":"Dokumentation soll Zusammenarbeit ermöglichen."},{"question":"Was gehört zum Abschluss eines Supportfalls?","options":[{"id":"A","text":"Nur den Status ändern."},{"id":"B","text":"Alle Notizen löschen."},{"id":"C","text":"Lösung bestätigen, dokumentieren und mögliche Verbesserungen prüfen."},{"id":"D","text":"Den Kunden über die Lösung im Unklaren lassen."}],"correctAnswer":"C","hint":"Der letzte Prozessschritt enthält auch Lernen aus dem Fall."}]},"2.7.11":{"title":"Wissenscheck","intro":"Prüfe, wie du die Inhalte aus „Omnichannel-Kommunikation im Customer Support“ anwendest. Nutze bei Bedarf die Hinweise.","questions":[{"question":"Was macht mehrere Kanäle zu Omnichannel?","options":[{"id":"A","text":"Verbundener Kontext und konsistente Bearbeitung über die Kanäle hinweg."},{"id":"B","text":"Die möglichst große Zahl von Telefonnummern."},{"id":"C","text":"Ein eigenes Team ohne Austausch je Kanal."},{"id":"D","text":"Derselbe Begrüßungstext in getrennten Postfächern."}],"correctAnswer":"A","hint":"Entscheidend ist, was beim Wechsel erhalten bleibt."},{"question":"Max muss sein Problem bei jedem Kanalwechsel neu erklären. Was fehlt?","options":[{"id":"A","text":"Ein weiterer Werbekanal."},{"id":"B","text":"Eine gemeinsame verfügbare Historie des Falls."},{"id":"C","text":"Eine neue Preisliste."},{"id":"D","text":"Ein längerer Begrüßungstext."}],"correctAnswer":"B","hint":"Die Ursache ist ein Bruch im Kontext."},{"question":"Wann sollte ein Bot an einen Menschen übergeben?","options":[{"id":"A","text":"Nie, sonst sinkt die Automatisierungsquote."},{"id":"B","text":"Erst nach einer Kündigung."},{"id":"C","text":"Wenn er den Fall nicht sinnvoll lösen kann oder persönliche Klärung nötig ist."},{"id":"D","text":"Nur wenn der Kunde einen neuen Account erstellt."}],"correctAnswer":"C","hint":"Automatisierung soll Hilfe erleichtern."},{"question":"Wie wählst du neue Servicekanäle?","options":[{"id":"A","text":"Nur nach der Zahl verfügbarer Plattformen."},{"id":"B","text":"Alle gleichzeitig, unabhängig vom Team."},{"id":"C","text":"Ausschließlich nach der Lieblings-App der Geschäftsführung."},{"id":"D","text":"Nach Kundenbedarf und der Fähigkeit des Teams, sie zuverlässig zu betreuen."}],"correctAnswer":"D","hint":"Reichweite ohne Bearbeitungskapazität erzeugt zusätzliche Brüche."}]},"2.7.12":{"title":"Wissenscheck","intro":"Prüfe, wie du die Inhalte aus „Ticketing und Fall-Management mit HubSpot“ anwendest. Nutze bei Bedarf die Hinweise.","questions":[{"question":"Ein Ticket steht auf „Wartet auf Kunde“. Was sollte dokumentiert sein?","options":[{"id":"A","text":"Nur der Name der Pipeline."},{"id":"B","text":"Welche Information fehlt und wann erneut nachgefasst wird."},{"id":"C","text":"Dass das Ticket endgültig erledigt ist."},{"id":"D","text":"Ein neuer Rechnungsbetrag."}],"correctAnswer":"B","hint":"Ein Wartestatus braucht einen nachvollziehbaren nächsten Schritt."},{"question":"Welche Angaben machen eine Übergabe tragfähig?","options":[{"id":"A","text":"Nur ein beliebiger Titel."},{"id":"B","text":"Nur die Anzahl bisheriger Tickets."},{"id":"C","text":"Anliegen, bisherige Schritte, Priorität, Owner und nächster Termin."},{"id":"D","text":"Nur ein Screenshot ohne Beschreibung."}],"correctAnswer":"C","hint":"Andere sollen den Fall übernehmen können."},{"question":"Was ist ein sinnvoller Automatisierungsfall?","options":[{"id":"A","text":"Unklare Fälle ohne Prüfung schließen."},{"id":"B","text":"Jede Anfrage unabhängig von der Auswirkung als kritisch markieren."},{"id":"C","text":"Kundenantworten löschen, um das Postfach zu leeren."},{"id":"D","text":"Tickets nach definierten Kategorien zuweisen und Fristwarnungen auslösen."}],"correctAnswer":"D","hint":"Automatisierung setzt bekannte Regeln um."},{"question":"Was zeigt ein Kundenportal im Support-Kontext?","options":[{"id":"A","text":"Den nachvollziehbaren Stand eigener Supportfälle."},{"id":"B","text":"Automatisch alle Tickets anderer Kunden."},{"id":"C","text":"Nur den öffentlichen Produktkatalog."},{"id":"D","text":"Ausschließlich den internen Personalplan."}],"correctAnswer":"A","hint":"Transparenz bezieht sich auf die Fälle des jeweiligen Kunden."}]},"2.7.13":{"title":"Wissenscheck","intro":"Prüfe, wie du die Inhalte aus „Wissensdatenbank & Self-Service“ anwendest. Nutze bei Bedarf die Hinweise.","questions":[{"question":"Welches Thema eignet sich für den ersten Wissensartikel?","options":[{"id":"A","text":"Ein nur intern gebräuchliches Organigramm."},{"id":"B","text":"Ein Produktversprechen ohne Anleitung."},{"id":"C","text":"Eine häufige, wiederkehrende Kundenfrage."},{"id":"D","text":"Eine zufällige Meldung ohne Bezug zu Tickets."}],"correctAnswer":"C","hint":"Beginne mit einem belegten Hilfebedarf."},{"question":"Was macht einen Artikel praktisch nutzbar?","options":[{"id":"A","text":"Möglichst viele Fachbegriffe."},{"id":"B","text":"Ein allgemeiner Werbetext."},{"id":"C","text":"Ein Titel ohne Bezug zum Problem."},{"id":"D","text":"Klare Voraussetzungen, einzelne Schritte und eine überprüfbare Lösung."}],"correctAnswer":"D","hint":"Kunden müssen erkennen können, ob der Weg funktioniert hat."},{"question":"Wie bleibt eine Wissensdatenbank verlässlich?","options":[{"id":"A","text":"Durch feste Zuständigkeiten und Aktualisierung bei Änderungen."},{"id":"B","text":"Durch einmaliges Veröffentlichen ohne Prüfung."},{"id":"C","text":"Durch automatisches Entfernen aller Rückmeldungen."},{"id":"D","text":"Durch möglichst viele doppelte Artikel."}],"correctAnswer":"A","hint":"Hilfeinhalte haben einen Lebenszyklus."},{"question":"Viele Aufrufe, negative Bewertungen und weiter viele Tickets: Was ist sinnvoll?","options":[{"id":"A","text":"Den Erfolg allein an Aufrufen festmachen."},{"id":"B","text":"Suchabsicht und Verständlichkeit des Artikels prüfen und überarbeiten."},{"id":"C","text":"Den Supportkontakt verstecken."},{"id":"D","text":"Die Bewertungen ignorieren."}],"correctAnswer":"B","hint":"Nutzung und tatsächlich gelöste Anliegen sind unterschiedliche Größen."}]},"2.7.14":{"title":"Wissenscheck","intro":"Prüfe, wie du die Inhalte aus „Kundenfeedback, Erfolgsmessung & Kundenbindung“ anwendest. Nutze bei Bedarf die Hinweise.","questions":[{"question":"Welche Messgröße passt zum wahrgenommenen Aufwand einer Problemlösung?","options":[{"id":"A","text":"NPS."},{"id":"B","text":"Monatsumsatz."},{"id":"C","text":"Anzahl der Verkaufsangebote."},{"id":"D","text":"CES."}],"correctAnswer":"D","hint":"Die Frage lautet: Wie einfach war es?"},{"question":"60 % Promotoren und 15 % Detraktoren ergeben welchen NPS?","options":[{"id":"A","text":"+45."},{"id":"B","text":"+75."},{"id":"C","text":"45 %."},{"id":"D","text":"+60."}],"correctAnswer":"A","hint":"Ziehe die beiden Anteile ab; der Score wird als Zahl angegeben."},{"question":"Wie werden Passive beim NPS behandelt?","options":[{"id":"A","text":"Sie werden aus dem Nenner gestrichen."},{"id":"B","text":"Sie zählen zur Gesamtzahl der Antworten, aber nicht als Promotoren oder Detraktoren."},{"id":"C","text":"Sie werden zu den Promotoren addiert."},{"id":"D","text":"Sie zählen automatisch als Detraktoren."}],"correctAnswer":"B","hint":"Die Gruppenanteile beziehen sich auf alle gültigen Antworten."},{"question":"Was unterscheidet NRR von GRR?","options":[{"id":"A","text":"GRR enthält alle Neukundenumsätze."},{"id":"B","text":"NRR ist immer kleiner als GRR."},{"id":"C","text":"NRR berücksichtigt zusätzlich die Expansion innerhalb der Ausgangskundengruppe."},{"id":"D","text":"Beide messen ausschließlich die Zahl der Umfrageantworten."}],"correctAnswer":"C","hint":"Prüfe, was mit zusätzlichen Erlösen bestehender Kunden passiert."}]},"2.7.15":{"title":"Wissenscheck","intro":"Prüfe, wie du die Inhalte aus „HubSpot Service Hub Prüfungsvorbereitung“ anwendest. Nutze bei Bedarf die Hinweise.","questions":[{"question":"Welche Reihenfolge beschreibt einen vollständigen Supportprozess?","options":[{"id":"A","text":"Aufnehmen, einordnen, bearbeiten, bestätigen und verbessern."},{"id":"B","text":"Schließen, verkaufen, löschen, nachfragen."},{"id":"C","text":"Nur erfassen und zählen."},{"id":"D","text":"Umfrage senden und danach den Fall vergessen."}],"correctAnswer":"A","hint":"Ein Prozess endet nicht bei der Aufnahme."},{"question":"Was zeigt, ob Hilfe als unkompliziert erlebt wurde?","options":[{"id":"A","text":"Nur die Zahl der offenen Angebote."},{"id":"B","text":"Eine passende CES-Befragung nach dem Vorgang."},{"id":"C","text":"Nur die Zahl der Mitarbeitenden."},{"id":"D","text":"Nur die Gesamtzahl der Webseitenbesucher."}],"correctAnswer":"B","hint":"Gesucht ist der Aufwand aus Kundensicht."},{"question":"Welche Automatisierung braucht eine klare fachliche Regel?","options":[{"id":"A","text":"Nur das Ändern einer Hintergrundfarbe."},{"id":"B","text":"Das manuelle Lesen einer Rückfrage."},{"id":"C","text":"Die prioritätsabhängige Zuweisung und Eskalation von Tickets."},{"id":"D","text":"Das Ansehen einer Folie."}],"correctAnswer":"C","hint":"Die Regel muss vor ihrer automatischen Ausführung klar sein."},{"question":"Was bedeutet Closed-Loop-Feedback?","options":[{"id":"A","text":"Nur Umfragen versenden."},{"id":"B","text":"Negative Antworten löschen."},{"id":"C","text":"Ergebnisse ausschließlich intern archivieren."},{"id":"D","text":"Feedback auswerten, handeln und die Rückmeldung an den Kunden schließen."}],"correctAnswer":"D","hint":"Der Kunde soll erfahren, was aus seiner Rückmeldung wurde."}]},"2.8.1":{"title":"Wissenscheck","intro":"Prüfe dein Verständnis der Unterrichtsthemen und ihre Anwendung. Nutze bei Bedarf die Hinweise.","questions":[{"question":"Welches Ziel unterscheidet einen Kunden-Pitch von einem Investoren-Pitch?","options":[{"id":"A","text":"Der Kunden-Pitch soll vor allem Kapitalgeber vom Geschäftsmodell überzeugen."},{"id":"B","text":"Der Kunden-Pitch soll eine Kaufentscheidung oder einen nächsten Verkaufsschritt vorbereiten."},{"id":"C","text":"Der Kunden-Pitch soll die vollständige Produktdokumentation vermitteln."},{"id":"D","text":"Der Kunden-Pitch soll die Bewertung des Unternehmens für eine Finanzierungsrunde begründen."}],"correctAnswer":"B","hint":"Unterscheide die Adressaten und die Entscheidung, die du auslösen willst."},{"question":"Was musst du vor der Auswahl deiner Verkaufsargumente über das Publikum wissen?","options":[{"id":"A","text":"Vor allem, welche Präsentationsvorlage es bevorzugt."},{"id":"B","text":"Welche deiner Funktionen sich am aufwendigsten entwickeln ließen."},{"id":"C","text":"Seine Probleme, Ziele und Rolle im Entscheidungsprozess."},{"id":"D","text":"Welche Unternehmensgeschichte du am ausführlichsten erzählen kannst."}],"correctAnswer":"C","hint":"Die Relevanz eines Arguments ergibt sich aus der Situation des Gegenübers."},{"question":"Welche Aussage übersetzt eine Produkteigenschaft in Kundennutzen?","options":[{"id":"A","text":"Das Produkt verfügt über ein automatisches Berichtsmodul."},{"id":"B","text":"Das Berichtsmodul unterstützt mehrere Exportformate."},{"id":"C","text":"Die Berichte enthalten Tabellen, Diagramme und Filter."},{"id":"D","text":"Automatische Berichte verkürzen deine monatliche Auswertung, sodass du mehr Zeit für Kundengespräche hast."}],"correctAnswer":"D","hint":"Nutzen beschreibt, was sich für den Kunden durch eine Funktion verbessert."},{"question":"Was macht einen Call-to-Action in einer Verkaufspräsentation wirksam?","options":[{"id":"A","text":"Er fordert einen konkreten, zum Gespräch passenden nächsten Schritt."},{"id":"B","text":"Er wiederholt möglichst viele Produkteigenschaften."},{"id":"C","text":"Er lässt offen, wer nach dem Gespräch aktiv werden soll."},{"id":"D","text":"Er ersetzt die Nutzenargumentation durch Zeitdruck."}],"correctAnswer":"A","hint":"Am Ende soll klar sein, welche Handlung als Nächstes ansteht."}]},"2.8.2":{"title":"Wissenscheck","intro":"Prüfe dein Verständnis der Unterrichtsthemen und ihre Anwendung. Nutze bei Bedarf die Hinweise.","questions":[{"question":"Welche Reihenfolge entspricht dem SCR-Framework?","options":[{"id":"A","text":"Lösung zeigen, alle Funktionen erklären, Ausgangslage nachreichen."},{"id":"B","text":"Unternehmen vorstellen, Preise nennen, Referenzen auflisten."},{"id":"C","text":"Ausgangslage beschreiben, Hindernis zuspitzen, passende Lösung zeigen."},{"id":"D","text":"Problem wiederholen, Angebot vorlesen, weitere Probleme ergänzen."}],"correctAnswer":"C","hint":"SCR steht für Situation, Complication und Resolution."},{"question":"Welche Aufgabe hat die Complication innerhalb einer Verkaufsgeschichte?","options":[{"id":"A","text":"Sie beschreibt den Funktionsumfang der angebotenen Lösung."},{"id":"B","text":"Sie nennt den Termin für den nächsten Kontakt."},{"id":"C","text":"Sie liefert möglichst viele Hintergrundinformationen zur Unternehmensgründung."},{"id":"D","text":"Sie zeigt, was den Kunden am Erreichen seines Ziels hindert und warum Veränderung nötig ist."}],"correctAnswer":"D","hint":"Der Konflikt begründet den Bedarf an einer Lösung."},{"question":"Eine Präsentation beginnt mit langer Unternehmensgeschichte und zahlreichen Funktionen. Was fehlt für eine kundenzentrierte Story?","options":[{"id":"A","text":"Ein nachvollziehbarer Bezug zum Ziel und Problem des Kunden."},{"id":"B","text":"Eine noch ausführlichere Beschreibung der internen Abteilungen."},{"id":"C","text":"Eine frühere Aufzählung aller verfügbaren Tarife."},{"id":"D","text":"Eine zusätzliche Erklärung des verwendeten Präsentationstools."}],"correctAnswer":"A","hint":"Frage dich, wessen Situation die Geschichte erklärt."},{"question":"Woran erkennst du eine schlüssige Resolution?","options":[{"id":"A","text":"Sie führt möglichst viele neue Themen ein."},{"id":"B","text":"Die Lösung beantwortet genau das zuvor gezeigte Kundenproblem."},{"id":"C","text":"Sie vermeidet den Bezug zur Complication, um positiv zu wirken."},{"id":"D","text":"Sie stellt vor allem dar, wie neu die Technik ist."}],"correctAnswer":"B","hint":"Die Geschichte braucht einen erkennbaren Zusammenhang zwischen Hindernis und Lösung."}]},"2.8.3":{"title":"Wissenscheck","intro":"Prüfe dein Verständnis der Unterrichtsthemen und ihre Anwendung. Nutze bei Bedarf die Hinweise.","questions":[{"question":"Welche Überschrift ist ein Action Title?","options":[{"id":"A","text":"Ergebnisse der Prozessanalyse."},{"id":"B","text":"Unser Freigabeprozess."},{"id":"C","text":"Überblick über die Bearbeitungszeit."},{"id":"D","text":"Die Bearbeitungszeit sinkt durch einen gemeinsamen Freigabeprozess."}],"correctAnswer":"D","hint":"Ein Action Title formuliert eine Aussage statt nur ein Thema."},{"question":"Was legst du in einem Storyboard fest, bevor du Folien gestaltest?","options":[{"id":"A","text":"Die Kernbotschaft und die passende Visualisierung je Folie."},{"id":"B","text":"Die endgültigen Animationen, bevor die Inhalte feststehen."},{"id":"C","text":"Die Zahl aller verfügbaren Vorlagen."},{"id":"D","text":"Den vollständigen Sprechtext als Fließtext auf jeder Folie."}],"correctAnswer":"A","hint":"Plane zuerst, was das Publikum pro Folie verstehen soll."},{"question":"Warum hilft Weißraum auf einer Präsentationsfolie?","options":[{"id":"A","text":"Er ermöglicht, mehr Text in die übrigen Bereiche zu drängen."},{"id":"B","text":"Er trennt Inhalte und macht ihre visuelle Hierarchie erkennbar."},{"id":"C","text":"Er ersetzt eine klare Kernaussage der Folie."},{"id":"D","text":"Er macht Kontraste und lesbare Schriftgrößen überflüssig."}],"correctAnswer":"B","hint":"Freie Fläche lenkt Aufmerksamkeit und schafft Orientierung."},{"question":"Eine Folie enthält mehrere gleich wichtige Aussagen und kleine Textblöcke. Welche Überarbeitung entspricht dem Gestaltungsprinzip aus dem Unterricht?","options":[{"id":"A","text":"Die Schrift weiter verkleinern, damit alle Inhalte in einer Zeile stehen."},{"id":"B","text":"Alle Textblöcke unterschiedlich einfärben, ohne den Inhalt zu reduzieren."},{"id":"C","text":"Eine Kernaussage auswählen und weitere Botschaften auf eigene Folien verteilen."},{"id":"D","text":"Zusätzliche Animationen einsetzen und die Informationsmenge beibehalten."}],"correctAnswer":"C","hint":"Eine Folie soll eine Botschaft tragen, die schnell erfasst werden kann."}]},"2.8.4":{"title":"Wissenscheck","intro":"Prüfe dein Verständnis der Unterrichtsthemen und ihre Anwendung. Nutze bei Bedarf die Hinweise.","questions":[{"question":"Wie setzt du Stimme und Pausen bei einer wichtigen Aussage ein?","options":[{"id":"A","text":"Die Kernaussage betonen und danach eine kurze Pause zum Einordnen lassen."},{"id":"B","text":"Die Kernaussage schneller sprechen als den Rest, um Zeit zu sparen."},{"id":"C","text":"Jeden Satz gleich stark betonen, damit alle Inhalte gleich wirken."},{"id":"D","text":"Pausen vermeiden, damit die Zuhörer nicht abschweifen."}],"correctAnswer":"A","hint":"Wichtige Inhalte brauchen hörbare Gewichtung und Verarbeitungszeit."},{"question":"Wodurch entsteht beim Online-Pitch der Eindruck direkten Blickkontakts?","options":[{"id":"A","text":"Durch dauernden Blick auf die eigene Miniaturansicht."},{"id":"B","text":"Durch regelmäßigen Blick in die Webcam bei passender Kameraposition."},{"id":"C","text":"Durch ausschließliches Lesen der Folien auf dem zweiten Bildschirm."},{"id":"D","text":"Durch Blick auf die Tastatur, während du frei sprichst."}],"correctAnswer":"B","hint":"Die Kameralinse entspricht aus Sicht des Publikums deiner Blickrichtung."},{"question":"Wie nutzt du die Aufnahme einer Generalprobe für eine Verbesserung?","options":[{"id":"A","text":"Die Aufnahme nur danach bewerten, ob dir deine Stimme gefällt."},{"id":"B","text":"Das gesamte Deck neu gestalten, ohne den Vortrag zu analysieren."},{"id":"C","text":"Konkrete Stellen zu Tempo, Füllwörtern und Blick auswerten und gezielt erneut üben."},{"id":"D","text":"Den Sprechtext vollständig auswendig lernen, ohne weitere Probe."}],"correctAnswer":"C","hint":"Beobachtungen sollen zu überprüfbaren Veränderungen des Auftritts führen."},{"question":"Welche Vorbereitung verringert technische Unterbrechungen beim Remote-Pitch?","options":[{"id":"A","text":"Nur die Präsentation öffnen und auf einen Test der Freigabe verzichten."},{"id":"B","text":"Notizen und private Fenster gemeinsam mit dem gesamten Bildschirm teilen."},{"id":"C","text":"Die technischen Einstellungen erst während der Einleitung ausprobieren."},{"id":"D","text":"Ton, Kamera und Bildschirmfreigabe vorab testen und Benachrichtigungen ausschalten."}],"correctAnswer":"D","hint":"Prüfe vor dem Start, was die Zuhörer tatsächlich sehen und hören."}]},"2.8.5":{"title":"Wissenscheck","intro":"Prüfe dein Verständnis der Unterrichtsthemen und ihre Anwendung. Nutze bei Bedarf die Hinweise.","questions":[{"question":"Wie gehst du mit einer Rückmeldung zu einem unklaren Einstieg um?","options":[{"id":"A","text":"Den gesamten Vortrag ohne weitere Klärung verwerfen."},{"id":"B","text":"Nach der konkreten Stelle fragen und eine veränderte Einleitung im nächsten Vortrag erproben."},{"id":"C","text":"Die Rückmeldung ignorieren, wenn die Folien vollständig sind."},{"id":"D","text":"Die Einleitung nur verlängern, ohne den Kundenbezug zu prüfen."}],"correctAnswer":"B","hint":"Feedback wird nützlich, wenn du Beobachtung und nächste Veränderung verbinden kannst."},{"question":"Welche Rückmeldung ist konkret und umsetzbar?","options":[{"id":"A","text":"Dein Vortrag war insgesamt nicht überzeugend."},{"id":"B","text":"Du wirkst einfach nicht wie ein Verkäufer."},{"id":"C","text":"Nach der zentralen Zahl würde eine kurze Pause helfen, ihre Bedeutung einzuordnen."},{"id":"D","text":"Bei deinem Auftritt fehlt noch etwas."}],"correctAnswer":"C","hint":"Nenne eine beobachtbare Stelle und einen Veränderungsvorschlag."},{"question":"Woran beurteilst du den roten Faden einer Verkaufspräsentation?","options":[{"id":"A","text":"Ob jede Folie dieselbe Menge Text enthält."},{"id":"B","text":"Ob sämtliche Produktfunktionen vorkommen."},{"id":"C","text":"Ob der Firmenname auf jeder Folie genannt wird."},{"id":"D","text":"Ob Kundenproblem, Lösung, Nutzen und Handlungsaufforderung logisch aufeinander aufbauen."}],"correctAnswer":"D","hint":"Struktur ist der inhaltliche Zusammenhang, nicht die Gleichförmigkeit der Folien."},{"question":"Warum trennst du im Feedback Beobachtung und persönliches Urteil?","options":[{"id":"A","text":"Damit sich die Rückmeldung auf veränderbares Verhalten statt auf die Person richtet."},{"id":"B","text":"Damit du jede Kritik möglichst allgemein halten kannst."},{"id":"C","text":"Damit du keine Beispiele aus dem Vortrag nennen musst."},{"id":"D","text":"Damit die präsentierende Person den Vorschlag ungeprüft übernehmen muss."}],"correctAnswer":"A","hint":"Ein hilfreicher Vorschlag lässt erkennen, was jemand beim nächsten Mal anders machen kann."}]},"2.8.6":{"title":"Wissenscheck","intro":"Prüfe dein Verständnis der Unterrichtsthemen und ihre Anwendung. Nutze bei Bedarf die Hinweise.","questions":[{"question":"Warum sollte das Kundenproblem in einer Verkaufspräsentation vor der Lösung verständlich werden?","options":[{"id":"A","text":"Damit du die Produktvorstellung ganz vermeiden kannst."},{"id":"B","text":"Damit der Preis ohne Bezug zum Nutzen im Mittelpunkt steht."},{"id":"C","text":"Damit das Publikum erkennt, wofür es die Lösung braucht und welchen Nutzen sie hat."},{"id":"D","text":"Damit du möglichst viele Probleme nennen kannst, auch wenn dein Angebot sie nicht löst."}],"correctAnswer":"C","hint":"Die Lösung wird durch die Ausgangslage und das Hindernis relevant."},{"question":"Was unterscheidet ein Nutzenargument von einer reinen Feature-Aufzählung?","options":[{"id":"A","text":"Es enthält möglichst viele technische Details."},{"id":"B","text":"Es beschreibt jede verfügbare Funktion gleich ausführlich."},{"id":"C","text":"Es nennt vor allem die Entwicklungsarbeit des Anbieters."},{"id":"D","text":"Es erklärt, welchen konkreten Vorteil die Funktion für die Situation des Kunden schafft."}],"correctAnswer":"D","hint":"Frage bei einer Produkteigenschaft: Was hat der Kunde dadurch gewonnen?"},{"question":"Welche Wirkung soll ein Action Title auf einer Folie haben?","options":[{"id":"A","text":"Die zentrale Aussage auf einen Blick verständlich machen."},{"id":"B","text":"Den gesprochenen Vortrag vollständig wiedergeben."},{"id":"C","text":"Nur das allgemeine Thema nennen, ohne eine Aussage zu treffen."},{"id":"D","text":"Möglichst viele Begriffe für verschiedene Zielgruppen sammeln."}],"correctAnswer":"A","hint":"Die Überschrift soll den Gedanken der Folie tragen."},{"question":"Warum übst du einen Pitch vorab laut und mit Zeitmessung?","options":[{"id":"A","text":"Um nur die Länge des geschriebenen Textes zu zählen."},{"id":"B","text":"Um Verständlichkeit, Übergänge und Dauer im tatsächlichen Vortrag zu prüfen."},{"id":"C","text":"Um danach jede Rückfrage im Vortrag zu vermeiden."},{"id":"D","text":"Um eine inhaltliche Prüfung durch reine Sprechgeschwindigkeit zu ersetzen."}],"correctAnswer":"B","hint":"Geschriebener Text und gesprochener Vortrag wirken unterschiedlich."}]},"2.9.1":{"title":"Wissenscheck","intro":"Prüfe dein Verständnis der Unterrichtsthemen und ihre Anwendung. Nutze bei Bedarf die Hinweise.","questions":[{"question":"Wie unterscheiden sich ICP und Buyer Persona?","options":[{"id":"A","text":"Das ICP beschreibt die Person, die Persona ausschließlich die Branche."},{"id":"B","text":"Beide beschreiben nur die technischen Anforderungen an das Produkt."},{"id":"C","text":"Die Persona beschreibt das Preismodell, das ICP den Vertriebskanal."},{"id":"D","text":"Das ICP beschreibt das passende Unternehmen, die Persona die relevante Person darin."}],"correctAnswer":"D","hint":"Trenne Merkmale des Unternehmens von Rolle, Alltag und Bedürfnissen eines Menschen."},{"question":"Woran prüfst du, ob eine Geschäftsidee für einen B2B-Pitch tragfähig ist?","options":[{"id":"A","text":"An einem spürbaren Kundenproblem und einem relevanten Unterschied zu heutigen Alternativen."},{"id":"B","text":"Vor allem daran, ob der Produktname ungewöhnlich klingt."},{"id":"C","text":"Daran, ob möglichst viele Zielgruppen gleichzeitig angesprochen werden."},{"id":"D","text":"Daran, ob das Produkt mehr Funktionen als alle Wettbewerber aufzählt."}],"correctAnswer":"A","hint":"Bedarf und nachvollziehbare Abgrenzung bilden die Grundlage."},{"question":"Welche Formulierung entspricht einem kundenzentrierten Hero Statement?","options":[{"id":"A","text":"Sie zählt alle Abteilungen und deren Leistungen auf."},{"id":"B","text":"Sie benennt, wem das Angebot bei welchem Problem zu welchem Ergebnis hilft."},{"id":"C","text":"Sie beschreibt ausschließlich die eingesetzte Technik."},{"id":"D","text":"Sie verspricht allgemein Innovation ohne Bezug zum Kundenproblem."}],"correctAnswer":"B","hint":"Zielgruppe, Problem und Nutzen gehören zusammen."},{"question":"Was macht einen USP aus Kundensicht überzeugend?","options":[{"id":"A","text":"Eine Eigenschaft, die zwar neu ist, für den Kunden aber keine Rolle spielt."},{"id":"B","text":"Ein allgemeines Qualitätsversprechen, das alle Wettbewerber ebenfalls geben."},{"id":"C","text":"Ein belegbarer Unterschied, der ein wichtiges Bedürfnis besser adressiert als die betrachteten Alternativen."},{"id":"D","text":"Die Behauptung, einzigartig zu sein, ohne einen Vergleich zu erklären."}],"correctAnswer":"C","hint":"Ein Unterschied ist erst relevant, wenn er für die Entscheidung des Kunden zählt."}]},"2.9.2":{"title":"Wissenscheck","intro":"Prüfe dein Verständnis der Unterrichtsthemen und ihre Anwendung. Nutze bei Bedarf die Hinweise.","questions":[{"question":"Welcher Inhalt unterstützt vor allem die Awareness-Phase?","options":[{"id":"A","text":"Ein Beitrag, durch den die Persona ein relevantes eigenes Problem erkennt."},{"id":"B","text":"Ein Preisvergleich für eine bereits ausgewählte Lösung."},{"id":"C","text":"Eine konkrete Angebotsverhandlung."},{"id":"D","text":"Eine Anleitung zur Nutzung nach dem Vertragsabschluss."}],"correctAnswer":"A","hint":"In Awareness geht es zunächst um Problembewusstsein."},{"question":"Wozu dient ein Content-Prototyp?","options":[{"id":"A","text":"Er ersetzt die Entscheidung, für welche Persona der Inhalt gedacht ist."},{"id":"B","text":"Er macht mit Headline, Kernaussage und Bildidee einen geplanten Inhalt prüfbar."},{"id":"C","text":"Er belegt bereits, wie viele Abschlüsse die Kampagne erzielen wird."},{"id":"D","text":"Er muss sämtliche technischen Funktionen des Produkts erklären."}],"correctAnswer":"B","hint":"Ein Prototyp dient dem Prüfen einer Idee, bevor sie vollständig produziert wird."},{"question":"Wie prüfst du, ob eine Content-Idee zur Persona passt?","options":[{"id":"A","text":"Nur die Vorlieben des Marketingteams vergleichen."},{"id":"B","text":"Ausschließlich prüfen, ob sich das Format schnell produzieren lässt."},{"id":"C","text":"Problembezug, Sprache, Kanal und Entscheidungsphase mit ihren Bedürfnissen abgleichen."},{"id":"D","text":"Den Inhalt für alle Zielgruppen unverändert veröffentlichen."}],"correctAnswer":"C","hint":"Relevanz entsteht aus der Perspektive des Empfängers."},{"question":"Was bedeutet Sales Enablement im Zusammenhang mit Content?","options":[{"id":"A","text":"Marketing veröffentlicht möglichst viel, unabhängig von den Vertriebsgesprächen."},{"id":"B","text":"Vertrieb ersetzt jeden persönlichen Kontakt durch allgemeine Beiträge."},{"id":"C","text":"Jeder Kanal erhält dieselbe Botschaft, unabhängig von der Entscheidungsphase."},{"id":"D","text":"Marketing und Vertrieb erhalten passende, abgestimmte Inhalte für die jeweiligen Kundenschritte."}],"correctAnswer":"D","hint":"Inhalte sollen den Vertriebsprozess und die Entscheidung des Kunden unterstützen."}]},"2.9.3":{"title":"Wissenscheck","intro":"Prüfe dein Verständnis der Unterrichtsthemen und ihre Anwendung. Nutze bei Bedarf die Hinweise.","questions":[{"question":"Welche Angaben machen eine Outreach-Sequenz ausführbar?","options":[{"id":"A","text":"Nur eine Liste aller verfügbaren Kontaktkanäle."},{"id":"B","text":"Reihenfolge der Kanäle, Kontaktabstände, Nachrichtentexte und Regeln zum Beenden."},{"id":"C","text":"Nur die Zahl gewünschter Neukunden am Quartalsende."},{"id":"D","text":"Nur eine gemeinsame Produktbeschreibung für jede Nachricht."}],"correctAnswer":"B","hint":"Eine Sequenz beschreibt konkrete Schritte statt nur eine Absicht."},{"question":"Ein Kontakt antwortet auf die erste Nachricht. Wie sollte die geplante Folge reagieren?","options":[{"id":"A","text":"Alle weiteren Nachrichten zum ursprünglichen Zeitpunkt versenden."},{"id":"B","text":"Die Antwort erst nach dem letzten Sequenzschritt auswerten."},{"id":"C","text":"Die Folge stoppen und den tatsächlichen Gesprächsstand für die nächsten Schritte berücksichtigen."},{"id":"D","text":"Unabhängig vom Inhalt sofort mehr Kontaktversuche einplanen."}],"correctAnswer":"C","hint":"Automatisierte Kontaktpläne müssen auf eine tatsächliche Reaktion Rücksicht nehmen."},{"question":"Was verbessert ein Follow-up ohne bisherige Antwort?","options":[{"id":"A","text":"Die unveränderte erste Nachricht mit höherem Druck wiederholen."},{"id":"B","text":"Eine längere allgemeine Unternehmensbeschreibung ergänzen."},{"id":"C","text":"Ausschließlich nachfragen, ob die letzte Nachricht gelesen wurde."},{"id":"D","text":"Ein neuer relevanter Gedanke mit Bezug zum Empfänger und einer einfachen Handlungsfrage."}],"correctAnswer":"D","hint":"Der erneute Kontakt braucht einen nachvollziehbaren Anlass."},{"question":"Warum kombinierst du bei der Lead-Priorisierung Unternehmenspassung und Interesse?","options":[{"id":"A","text":"Ein passendes Unternehmen ist ohne erkennbaren Bedarf nicht automatisch kontaktbereit."},{"id":"B","text":"Ein Klick beweist unabhängig vom Unternehmen immer Kaufbereitschaft."},{"id":"C","text":"Unternehmensgröße allein zeigt, wann eine Person kaufen wird."},{"id":"D","text":"Alle Kontakte sollten unabhängig von Fit und Verhalten dieselbe Priorität haben."}],"correctAnswer":"A","hint":"Unterscheide Eignung für das Angebot und das Signal für den nächsten Schritt."}]},"2.9.4":{"title":"Wissenscheck","intro":"Prüfe dein Verständnis der Unterrichtsthemen und ihre Anwendung. Nutze bei Bedarf die Hinweise.","questions":[{"question":"Was unterscheidet den Lead-Funnel von der Beschreibung interner Vertriebsaktivitäten?","options":[{"id":"A","text":"Der Funnel listet ausschließlich die Aufgaben einzelner Mitarbeitender auf."},{"id":"B","text":"Der Funnel beschreibt nur die Veröffentlichungszeiten von Content."},{"id":"C","text":"Der Funnel zeigt die Zustände, die ein Kontakt bis zur Kaufentscheidung durchläuft."},{"id":"D","text":"Der Funnel ersetzt die Kriterien für Qualifizierung und Übergabe."}],"correctAnswer":"C","hint":"Trenne den Zustand eines Leads von dem, was das Team gerade tut."},{"question":"Von 120 MQL werden im betrachteten Zeitraum 30 zu SQL. Wie hoch ist die MQL-zu-SQL-Conversion?","options":[{"id":"A","text":"4 %."},{"id":"B","text":"75 %."},{"id":"C","text":"40 %."},{"id":"D","text":"25 %."}],"correctAnswer":"D","hint":"Die Folgestufe wird durch die Ausgangsstufe geteilt und mit 100 multipliziert."},{"question":"Welche Aussage unterscheidet MQL und SQL fachlich am besten?","options":[{"id":"A","text":"Ein MQL erfüllt Marketingkriterien; beim SQL ist zusätzlich die Vertriebsreife nach vereinbarten Kriterien geprüft."},{"id":"B","text":"Jeder identifizierte Kontakt ist sofort ein SQL."},{"id":"C","text":"Ein MQL hat bereits gekauft, ein SQL noch nicht."},{"id":"D","text":"MQL und SQL unterscheiden sich ausschließlich durch den genutzten Kontaktkanal."}],"correctAnswer":"A","hint":"Qualifizierung braucht gemeinsame überprüfbare Kriterien statt nur eine neue Bezeichnung."},{"question":"Welche Angaben braucht eine aussagekräftige KPI-Zielhypothese?","options":[{"id":"A","text":"Nur eine möglichst hohe Prozentzahl."},{"id":"B","text":"Kennzahldefinition, begründeten Zielwert, Zeitraum und eine geplante Messquelle."},{"id":"C","text":"Einen Zielwert ohne festgelegten Nenner."},{"id":"D","text":"Nur die Zahl erzeugter Kontakte ohne Bezug zum nächsten Schritt."}],"correctAnswer":"B","hint":"Eine Kennzahl soll später vergleichbar gemessen und für Entscheidungen genutzt werden."}]},"2.9.5":{"title":"Wissenscheck","intro":"Prüfe dein Verständnis der Unterrichtsthemen und ihre Anwendung. Nutze bei Bedarf die Hinweise.","questions":[{"question":"Woran erkennst du eine zusammenhängende digitale Vertriebsstrategie?","options":[{"id":"A","text":"Jeder Bereich verwendet eigene Zielkunden, solange die Folien gleich aussehen."},{"id":"B","text":"Die Strategie enthält möglichst viele Tools, auch ohne klaren Einsatzgrund."},{"id":"C","text":"Die Zahl der geplanten Maßnahmen ersetzt die Begründung ihrer Wirkung."},{"id":"D","text":"Persona, Content, Ansprache und Funnel-Kennzahlen unterstützen dieselbe Kundenentscheidung."}],"correctAnswer":"D","hint":"Die Bausteine müssen inhaltlich aufeinander aufbauen."},{"question":"Wie bereitet sich ein Team auf einen gemeinsamen Pitch mit ausgewogenen Redeanteilen vor?","options":[{"id":"A","text":"Den gesamten Vortrag mit Zeitmessung und geübten Übergaben gemeinsam proben."},{"id":"B","text":"Nur die Anzahl der Folien gleich verteilen."},{"id":"C","text":"Jede Person übt getrennt, ohne die Übergänge abzustimmen."},{"id":"D","text":"Den längsten Abschnitt spontan der schnellsten Person zuweisen."}],"correctAnswer":"A","hint":"Ausgewogene Redezeit entsteht im gesprochenen Zusammenspiel, nicht durch Folienzählung."},{"question":"Ein Funnel zeigt viele neue Kontakte, aber wenige qualifizierte Gespräche. Welche Prüfung ist fachlich sinnvoll?","options":[{"id":"A","text":"Nur mehr Kontakte einkaufen, ohne den Übergang zu untersuchen."},{"id":"B","text":"Den schwachen Übergang lokalisieren und Zielgruppenpassung, Ansprache sowie Qualifizierung prüfen."},{"id":"C","text":"Die Gesamtzahl der Kontakte als ausreichenden Erfolg darstellen."},{"id":"D","text":"Die Gesprächsstufe aus dem Funnel entfernen, damit die Quote steigt."}],"correctAnswer":"B","hint":"Mengenwerte brauchen den Zusammenhang mit den folgenden Schritten."},{"question":"Wie wählst du die wichtigste Kennzahl für eine Vertriebsstrategie?","options":[{"id":"A","text":"Danach, welche Zahl auf einer Folie am größten wirkt."},{"id":"B","text":"Immer nach der Reichweite, unabhängig vom Geschäftsziel."},{"id":"C","text":"Danach, welche Zielerreichung sie zeigt und welche Entscheidung das Team daraus ableiten kann."},{"id":"D","text":"Nach der am einfachsten verfügbaren Zahl, auch ohne Bezug zur Strategie."}],"correctAnswer":"C","hint":"Eine Kennzahl ist hilfreich, wenn sie eine geschäftliche Frage beantwortet."}]},"3.2.1":{"title":"Wissenscheck","intro":"Vier Fragen zu den vier Abschnitten dieser Lektion.","questions":[{"question":"Welche Reihenfolge entspricht der Pitch-Struktur, die im IHK-Kriterium „Struktur“ genannt wird?","options":[{"id":"A","text":"Lösung → Preis → Team → Abschluss"},{"id":"B","text":"Hook → Problem → Lösung → Nutzen → Umsetzung → KPIs → Abschluss"},{"id":"C","text":"Agenda → Unternehmenshistorie → Produktdetails → Fragen"},{"id":"D","text":"KPIs → Lösung → Problem → Hook"}],"correctAnswer":"B","hint":"Der Pitch beginnt mit Aufmerksamkeit und dem Problem, die Zahlen kommen spät."},{"question":"Wozu dient eine Produktvision im Tagesgeschäft?","options":[{"id":"A","text":"Sie legt den Verkaufspreis für das nächste Quartal fest."},{"id":"B","text":"Sie ersetzt die Beschreibung der Produktfunktionen."},{"id":"C","text":"Sie ist ein Kompass: Neue Funktionen und Investitionen werden daran gemessen, ob sie dem Zielbild näherbringen."},{"id":"D","text":"Sie wird jedes Jahr neu formuliert, damit sie aktuell bleibt."}],"correctAnswer":"C","hint":"Denk an das Bild des Nordsterns."},{"question":"Was steht im Golden Circle im Kern?","options":[{"id":"A","text":"Das Warum: der Zweck und die Überzeugung hinter dem Unternehmen"},{"id":"B","text":"Das Was: das konkrete Produkt"},{"id":"C","text":"Das Wie: die Prozesse und Qualitätsstandards"},{"id":"D","text":"Der Preis: das stärkste Kaufargument"}],"correctAnswer":"A","hint":"Sineks Leitsatz lautet „Start with …“."},{"question":"Welches Wertversprechen erfüllt die Kriterien Spezifität und Problemfokus am besten?","options":[{"id":"A","text":"Die weltbeste Lösung für Ihren Vertrieb."},{"id":"B","text":"Unsere Software spart Zeit und Geld."},{"id":"C","text":"Innovative End-to-End-Plattform mit Synergieeffekten."},{"id":"D","text":"Für Vertriebsleiter, deren Messeanfragen liegen bleiben: Jeder Kontakt erhält automatisch einen Verantwortlichen und eine Frist."}],"correctAnswer":"D","hint":"Achte auf Zielkunde, konkretes Problem und messbaren Mehrwert."}]},"3.2.2":{"title":"Wissenscheck","intro":"Vier Fragen zu den vier Abschnitten dieser Lektion.","questions":[{"question":"Was ist der Hauptunterschied zwischen ICP und Buyer Persona?","options":[{"id":"A","text":"Das ICP gilt nur im B2C, die Persona nur im B2B."},{"id":"B","text":"Das ICP beschreibt das ideale Unternehmen, die Persona die konkrete Person darin."},{"id":"C","text":"Die Persona legt den Preis fest, das ICP die Kanäle."},{"id":"D","text":"Es gibt keinen Unterschied, beide Begriffe sind austauschbar."}],"correctAnswer":"B","hint":"Denk an das Bild von Teich und Fischen."},{"question":"Welches Merkmal ist im B2B ein firmografisches Kriterium für das ICP?","options":[{"id":"A","text":"Die Hobbys der Geschäftsführerin"},{"id":"B","text":"Die Lebensphase des Einkäufers"},{"id":"C","text":"Der vorhandene Tool-Stack des Unternehmens"},{"id":"D","text":"Die Lieblingsmarke im Privatleben"}],"correctAnswer":"C","hint":"Firmografie beschreibt die Organisation, nicht die Privatperson."},{"question":"Wozu dient ein negatives ICP?","options":[{"id":"A","text":"Es legt fest, welche Kunden du bewusst nicht ansprichst, um Ressourcen und Profitabilität zu schützen."},{"id":"B","text":"Es listet Kunden auf, die bereits gekündigt haben."},{"id":"C","text":"Es beschreibt die Einwände, die im Verkaufsgespräch zu erwarten sind."},{"id":"D","text":"Es ersetzt das positive ICP, sobald genügend Kunden vorhanden sind."}],"correctAnswer":"A","hint":"Es geht um den Mut zum Nein."},{"question":"Welche Datenquelle hilft am meisten, ein ICP auf Fakten statt Vermutungen zu stützen, wenn bereits Kunden vorhanden sind?","options":[{"id":"A","text":"Eine spontane Umfrage im eigenen Team"},{"id":"B","text":"Die Auswertung der erfolgreichsten Bestandskunden und CRM-Daten zu Laufzeit und Conversion"},{"id":"C","text":"Die Kundenliste des größten Wettbewerbers"},{"id":"D","text":"Die Branchen mit den meisten Unternehmen in Deutschland"}],"correctAnswer":"B","hint":"Daten statt Raten: Was haben deine besten Kunden gemeinsam?"}]},"3.2.3":{"title":"Wissenscheck","intro":"Vier Fragen zu den vier Abschnitten dieser Lektion.","questions":[{"question":"Zu welcher Art von B2B-Pain gehören „fehlende Schnittstellen“?","options":[{"id":"A","text":"Finanzieller Pain"},{"id":"B","text":"Strategischer Pain"},{"id":"C","text":"Operativer Pain"},{"id":"D","text":"Technischer Pain"}],"correctAnswer":"D","hint":"Es geht um Software und Systeme."},{"question":"Welche Frage hilft am besten, die Dringlichkeit eines Problems zu verstehen?","options":[{"id":"A","text":"„Wussten Sie, dass unser Tool 40 Funktionen hat?“"},{"id":"B","text":"„Was passiert, wenn dieses Problem ungelöst bleibt?“"},{"id":"C","text":"„Darf ich Ihnen gleich ein Angebot schicken?“"},{"id":"D","text":"„Nutzen Sie schon eine Software?“, ohne weiter nachzufragen"}],"correctAnswer":"B","hint":"Fragen statt sagen: Konsequenzen erfragen."},{"question":"Welche Aussage ist ein echter Benefit?","options":[{"id":"A","text":"„Unsere Software hat eine API-Schnittstelle.“"},{"id":"B","text":"„Die App lädt in unter 1,2 Sekunden.“"},{"id":"C","text":"„Sie sparen zwei Stunden pro Woche bei der Buchhaltung und können sich auf den Verkauf konzentrieren.“"},{"id":"D","text":"„Wir nutzen 256-Bit-Verschlüsselung.“"}],"correctAnswer":"C","hint":"Ein Benefit beantwortet „Was bringt mir das?“."},{"question":"Warum gehören emotionale Benefits in einen B2B-Pitch?","options":[{"id":"A","text":"Weil B2B-Entscheider auch Menschen sind, für die zum Beispiel Sicherheit und weniger Stress zählen"},{"id":"B","text":"Weil rationale Argumente im B2B keine Rolle spielen"},{"id":"C","text":"Weil sie Zahlen im Pitch vollständig ersetzen"},{"id":"D","text":"Weil die IHK-Prüfung nur Emotionen bewertet"}],"correctAnswer":"A","hint":"Rational und emotional ergänzen sich."}]},"3.2.4":{"title":"Wissenscheck","intro":"Vier Fragen zu den vier Abschnitten dieser Lektion.","questions":[{"question":"Wer gilt bei der Wettbewerbsanalyse als relevanter Wettbewerber?","options":[{"id":"A","text":"Immer der größte Marktführer der Branche"},{"id":"B","text":"Ein Anbieter, der eine ähnliche Zielgruppe hat und ein vergleichbares Problem löst"},{"id":"C","text":"Jedes Unternehmen, das Software verkauft"},{"id":"D","text":"Nur Anbieter aus derselben Stadt"}],"correctAnswer":"B","hint":"Entscheidend ist die Sicht des Kunden."},{"question":"Was solltest du bei einem Wettbewerbsvergleich vor allem gegenüberstellen?","options":[{"id":"A","text":"Die Anzahl der Mitarbeitenden der Anbieter"},{"id":"B","text":"Die Farben der Websites"},{"id":"C","text":"Den Kundennutzen, etwa Zielgruppe, Nutzenversprechen, Kostenlogik und Fokus"},{"id":"D","text":"Ausschließlich die Länge der Feature-Listen"}],"correctAnswer":"C","hint":"Vergleiche Nutzen, nicht nur Features."},{"question":"Was bedeutet der Satz „Positionierung bedeutet auch, Nein zu sagen“?","options":[{"id":"A","text":"Du legst bewusst fest, welche Kunden und Probleme du nicht bedienst, um für deine Zielkunden die erste Wahl zu sein."},{"id":"B","text":"Du lehnst jede Anfrage im ersten Gespräch ab."},{"id":"C","text":"Du verzichtest im Pitch auf einen Call-to-Action."},{"id":"D","text":"Du nennst im Pitch keine Wettbewerber."}],"correctAnswer":"A","hint":"Denk an das negative ICP."},{"question":"Welcher Satz entspricht am ehesten der USP-Vorlage?","options":[{"id":"A","text":"Wir sind innovativ, flexibel und kundenorientiert."},{"id":"B","text":"Unser Produkt hat über 200 Funktionen und eine moderne Oberfläche."},{"id":"C","text":"Wir sind seit 2026 am Markt und wachsen stark."},{"id":"D","text":"Für Vertriebsleitungen im Mittelstand, deren Messekontakte liegen bleiben, ist unser CRM in einem Import startklar, ohne IT-Projekt."}],"correctAnswer":"D","hint":"Zielkunde, Problem und eine klare Besonderheit."}]},"3.2.5":{"title":"Wissenscheck","intro":"Vier Fragen zu den vier Abschnitten dieser Lektion.","questions":[{"question":"Welche Inhalte gehören laut Aufgabenstellung auf den Produkt-One-Pager?","options":[{"id":"A","text":"Unternehmenshistorie, Organigramm und Bilanz"},{"id":"B","text":"Zielkunde mit Pain Points, Produktlösung mit Features und Benefits sowie der USP"},{"id":"C","text":"Die vollständige Feature-Liste und alle Preisstufen"},{"id":"D","text":"Ausschließlich Logo, Slogan und Kontaktdaten"}],"correctAnswer":"B","hint":"Er bündelt die Ergebnisse der ersten Woche."},{"question":"Welche Leitfrage hilft, den wichtigsten Pain Point auszuwählen?","options":[{"id":"A","text":"Welcher Pain ist kaufentscheidend?"},{"id":"B","text":"Welcher Pain klingt am technischsten?"},{"id":"C","text":"Welcher Pain betrifft die meisten Branchen?"},{"id":"D","text":"Welcher Pain lässt sich am kürzesten formulieren?"}],"correctAnswer":"A","hint":"Es geht um den Pain, der zum Kauf führt."},{"question":"Was sagt der Hinweis „Kein Marketingtext und kein Blabla“?","options":[{"id":"A","text":"Der One-Pager soll ohne Zahlen auskommen."},{"id":"B","text":"Der One-Pager darf keine Benefits nennen."},{"id":"C","text":"Auf den One-Pager gehört nur, was du später im Pitch auch sagen kannst."},{"id":"D","text":"Der One-Pager wird nur intern verwendet."}],"correctAnswer":"C","hint":"Der One-Pager ist die Pitch-Basis."},{"question":"Woran erkennst du, dass dein One-Pager pitch-tauglich ist?","options":[{"id":"A","text":"Er enthält möglichst viele Fachbegriffe."},{"id":"B","text":"Er ist mindestens zwei Seiten lang."},{"id":"C","text":"Jeder Abschnitt hat eine andere Schriftart."},{"id":"D","text":"Du kannst ihn frei erklären und er ergibt eine logische, relevante Geschichte."}],"correctAnswer":"D","hint":"Denk an den Bonus-Check."}]},"3.2.6":{"title":"Wissenscheck","intro":"Vier Fragen zu den vier Abschnitten dieser Lektion.","questions":[{"question":"Was unterscheidet Inbound von Outbound?","options":[{"id":"A","text":"Inbound ist nur telefonisch, Outbound nur per E-Mail."},{"id":"B","text":"Bei Inbound findet der Kunde dich (Pull), bei Outbound sprichst du ihn aktiv an (Push)."},{"id":"C","text":"Inbound ist für B2C, Outbound für B2B."},{"id":"D","text":"Inbound ist kostenlos, Outbound immer bezahlt."}],"correctAnswer":"B","hint":"Denk an Pull und Push."},{"question":"Welche Ansprache ist im Outreach eher zulässig und wirksam?","options":[{"id":"A","text":"Eine personalisierte LinkedIn-Nachricht mit Bezug zum Profil des Entscheiders, ohne direktes Verkaufsangebot"},{"id":"B","text":"Eine Massen-E-Mail mit Produktbeschreibung und Angebot an 500 Geschäftsführer"},{"id":"C","text":"Eine WhatsApp-Nachricht ohne Einwilligung an eine gekaufte Nummernliste"},{"id":"D","text":"Dieselbe Copy-Paste-Nachricht an alle Kontakte eines Netzwerks"}],"correctAnswer":"A","hint":"Erst Relevanz, dann Angebot, und die Einwilligungsregeln je Kanal beachten."},{"question":"Ein Anbieter braucht innerhalb von vier Wochen erste Anfragen. Womit startet er sinnvollerweise?","options":[{"id":"A","text":"Mit SEO, weil organische Treffer sofort erscheinen"},{"id":"B","text":"Mit einem Printkatalog"},{"id":"C","text":"Mit SEA, weil bezahlte Anzeigen sofort sichtbar sind"},{"id":"D","text":"Mit keiner Maßnahme, bis die Website perfekt ist"}],"correctAnswer":"C","hint":"SEO wirkt langfristig, SEA sofort."},{"question":"Wie nutzt du das limbische Belohnungssystem in einer Botschaft?","options":[{"id":"A","text":"Du zählst möglichst viele technische Funktionen auf."},{"id":"B","text":"Du nennst ausschließlich Preise und Rabatte."},{"id":"C","text":"Du verwendest interne Fachbegriffe, um kompetent zu wirken."},{"id":"D","text":"Du beschreibst ein konkretes Ergebnis, das Belohnung verspricht oder Verlust vermeidet, etwa „Feierabend ohne Zettelsuche“."}],"correctAnswer":"D","hint":"Emotion entscheidet, Logik rechtfertigt."}]},"3.2.7":{"title":"Wissenscheck","intro":"Vier Fragen zu den vier Abschnitten dieser Lektion.","questions":[{"question":"Was kennzeichnet die Customer Journey 4.0 im B2B?","options":[{"id":"A","text":"Sie verläuft immer linear vom Erstkontakt bis zum Abschluss."},{"id":"B","text":"Sie ist nicht linear: Kunden recherchieren selbst und wechseln zwischen Kanälen und Gesprächen."},{"id":"C","text":"Sie beginnt immer mit einem Anruf des Vertriebs."},{"id":"D","text":"Sie findet ausschließlich offline statt."}],"correctAnswer":"B","hint":"Der Vertrieb begleitet statt zu führen."},{"question":"Wie viele Hauptkanäle werden für den Start eines Go-to-Market-Plans empfohlen?","options":[{"id":"A","text":"Zwei bis drei, mit klarer Aufgabe je Kanal"},{"id":"B","text":"Möglichst alle verfügbaren Kanäle gleichzeitig"},{"id":"C","text":"Genau ein Kanal für alle Phasen"},{"id":"D","text":"Mindestens sieben, um Reichweite zu sichern"}],"correctAnswer":"A","hint":"Weniger Kanäle, mehr Wirkung."},{"question":"Welche Ansprache passt eher zu einer wenig digital affinen Persona, etwa einem Werkstattinhaber mit wenig Zeit?","options":[{"id":"A","text":"Kurze LinkedIn-Direktnachrichten mit Emojis"},{"id":"B","text":"Ein automatisierter Chatbot ohne Ansprechpartner"},{"id":"C","text":"Eine gut strukturierte E-Mail mit Kontext oder ein Anruf"},{"id":"D","text":"Ein TikTok-Video als einziger Kontaktpunkt"}],"correctAnswer":"C","hint":"Weniger affine Personas brauchen Struktur und Kontext."},{"question":"Welches Ziel hat der erste Outreach-Kontakt?","options":[{"id":"A","text":"Sofort einen Vertrag abschließen"},{"id":"B","text":"Alle Produktfunktionen vollständig vorstellen"},{"id":"C","text":"Den Preis verhandeln"},{"id":"D","text":"Die Tür für den nächsten Schritt öffnen, mit Bezug zur Situation des Kunden"}],"correctAnswer":"D","hint":"Der erste Kontakt verkauft nicht."}]},"3.2.8":{"title":"Wissenscheck","intro":"Vier Fragen zu den vier Abschnitten dieser Lektion.","questions":[{"question":"Welche Aussage beschreibt einen funktionierenden Vertriebsprozess am besten?","options":[{"id":"A","text":"Möglichst viele Kontakte anschreiben und auf Resonanz hoffen"},{"id":"B","text":"Jeden Kontakt individuell improvisieren"},{"id":"C","text":"Klare Schritte mit definiertem Ziel und nächstem Schritt"},{"id":"D","text":"Nur nachfassen, wenn sich Kunden von selbst melden"}],"correctAnswer":"C","hint":"Prozess statt Zufall."},{"question":"Ein Vertriebler schreibt pro Woche 50 Kontakte an und erhält eine Antwort. Welche Conversion Rate ergibt sich, und was prüfst du zuerst?","options":[{"id":"A","text":"2 %. Du prüfst Nachricht, Zielgruppe und Kanal."},{"id":"B","text":"20 %. Du erhöhst einfach die Zahl der Nachrichten."},{"id":"C","text":"50 %. Der Prozess läuft gut."},{"id":"D","text":"2 %. Du stellst den Vertrieb ein."}],"correctAnswer":"A","hint":"Rechne 1 ÷ 50 und denk an die drei typischen Fehlerquellen."},{"question":"Was misst der CLV?","options":[{"id":"A","text":"Die Kosten, um einen Neukunden zu gewinnen"},{"id":"B","text":"Den Wert, den ein Kunde über die gesamte Kundenbeziehung bringt"},{"id":"C","text":"Die Zahl der LinkedIn-Kontakte pro Woche"},{"id":"D","text":"Die Dauer eines Verkaufsgesprächs"}],"correctAnswer":"B","hint":"CLV steht für Customer Lifetime Value."},{"question":"Ein Kunde sagt: „Melden Sie sich in ein paar Monaten wieder.“ Welche Reaktion ist am besten?","options":[{"id":"A","text":"„Kein Problem, melden Sie sich einfach, wenn es passt.“"},{"id":"B","text":"„Dann schicke ich Ihnen jede Woche unser Angebot.“"},{"id":"C","text":"„Schade, dann passt es wohl nicht.“"},{"id":"D","text":"„Verstehe. Wann wäre ein realistischer Zeitpunkt? Soll ich mich Ende September melden und wir schauen konkret auf Ihre Situation?“"}],"correctAnswer":"D","hint":"Konkretisieren statt offenlassen."}]},"3.2.9":{"title":"Wissenscheck","intro":"Vier Fragen zu den vier Abschnitten dieser Lektion.","questions":[{"question":"Warum scheitern viele Pitches?","options":[{"id":"A","text":"Sie beginnen mit dem Kundenproblem."},{"id":"B","text":"Sie haben zu wenige Folien."},{"id":"C","text":"Sie enden mit einem Call-to-Action."},{"id":"D","text":"Sie steigen mit Produktdetails ein und haben keinen roten Faden und keinen Bezug zum Kundenproblem."}],"correctAnswer":"D","hint":"Denk an die Complication auf den Folien."},{"question":"Welche Bausteine ergänzt die IHK-Pitch-Struktur gegenüber der klassischen Struktur Hook – Problem – Lösung – Nutzen – Abschluss?","options":[{"id":"A","text":"Umsetzung und KPIs"},{"id":"B","text":"Unternehmensgeschichte und Team"},{"id":"C","text":"Preisliste und AGB"},{"id":"D","text":"Lebenslauf und Zeugnisse"}],"correctAnswer":"A","hint":"Die Prüfung fragt nach Vertriebsstrategie und Erfolgsmessung."},{"question":"Wer ist im Storytelling-Modell der Held?","options":[{"id":"A","text":"Das Produkt"},{"id":"B","text":"Der Kunde"},{"id":"C","text":"Der Vertriebsmitarbeiter"},{"id":"D","text":"Der Wettbewerber"}],"correctAnswer":"B","hint":"Das Produkt ist das Werkzeug."},{"question":"Welche Slide funktioniert im Pitch besser?","options":[{"id":"A","text":"Eine Folie mit viel Text und allen Features"},{"id":"B","text":"Eine Folie mit drei Kernbotschaften und fünf Diagrammen"},{"id":"C","text":"Eine Folie mit klarer Aussage, einem Bild und einem Nutzen"},{"id":"D","text":"Eine Folie ohne Überschrift, damit der Sprecher erklären kann"}],"correctAnswer":"C","hint":"Eine Kernbotschaft pro Slide."}]},"3.2.10":{"title":"Wissenscheck","intro":"Vier Fragen zu den vier Abschnitten dieser Lektion.","questions":[{"question":"Welche Regel gilt bei der Strukturprüfung des Pitch-Drafts?","options":[{"id":"A","text":"Es reicht, die wichtigsten drei Elemente zu zeigen."},{"id":"B","text":"Jedes Element muss klar erkennbar sein, nichts wird nur angedeutet."},{"id":"C","text":"KPIs werden erst in der Fragerunde genannt."},{"id":"D","text":"Der Call-to-Action ist optional."}],"correctAnswer":"B","hint":"Vollständigkeit ist das Ziel des Drafts."},{"question":"Dein Pitch dauert nur sechs Minuten. Welcher Ansatz ist sinnvoll?","options":[{"id":"A","text":"Mehr Kontext zum Kundenproblem oder eine kurze Kundenstory ergänzen"},{"id":"B","text":"Langsamer sprechen, bis zehn Minuten erreicht sind"},{"id":"C","text":"Alle Features vollständig aufzählen"},{"id":"D","text":"Die Unternehmenshistorie ausführlich erzählen"}],"correctAnswer":"A","hint":"Inhaltlich erweitern, was trägt."},{"question":"Worauf achtest du beim Üben allein besonders?","options":[{"id":"A","text":"Möglichst schnell zu sprechen, um Zeit zu sparen"},{"id":"B","text":"Den Text wortwörtlich auswendig zu lernen"},{"id":"C","text":"Nur die Folien zu überarbeiten, ohne laut zu sprechen"},{"id":"D","text":"Ruhiges Tempo, klare Übergänge und verständliche Sprache"}],"correctAnswer":"D","hint":"Ziel ist Sicherheit, nicht Perfektion."},{"question":"Welches Feedback entspricht den Vorgaben?","options":[{"id":"A","text":"„War gut.“"},{"id":"B","text":"„Gefällt mir nicht.“"},{"id":"C","text":"„Der Einstieg mit der Messe-Szene war stark. Beim Funnel fehlte mir der Übergang zum SQL. Vorschlag: eine Folie mit den drei Phasen.“"},{"id":"D","text":"„Mach einfach alles neu.“"}],"correctAnswer":"C","hint":"Konkret, sachlich und mit Verbesserungsvorschlag."}]},"3.2.11":{"title":"Wissenscheck","intro":"Vier Fragen zu den vier Abschnitten dieser Lektion.","questions":[{"question":"Warum wirken gute Inhalte im Pitch manchmal nicht?","options":[{"id":"A","text":"Weil Entscheider Inhalte grundsätzlich nicht prüfen"},{"id":"B","text":"Weil Unsicherheit, Ablesen und fehlende Präsenz die Kompetenz überdecken"},{"id":"C","text":"Weil zu wenige Folien gezeigt werden"},{"id":"D","text":"Weil der Pitch nicht auf Englisch gehalten wird"}],"correctAnswer":"B","hint":"Wirkung schlägt Inhalt."},{"question":"Was bewirken kurze Pausen beim Sprechen?","options":[{"id":"A","text":"Sie geben Aussagen Gewicht und Raum."},{"id":"B","text":"Sie wirken unsicher und sollten vermieden werden."},{"id":"C","text":"Sie verlängern den Pitch ohne Nutzen."},{"id":"D","text":"Sie ersetzen die Betonung."}],"correctAnswer":"A","hint":"Denk an die Mini-Übung mit dem CRM-Satz."},{"question":"Worauf achtet die IT oder der Einkauf bei einem B2B-Pitch vor allem?","options":[{"id":"A","text":"Auf die Lieblingsfarbe im Design"},{"id":"B","text":"Auf Geschwindigkeit und Wirkung im Markt"},{"id":"C","text":"Auf Sicherheit, Integration und Kosten"},{"id":"D","text":"Auf Entlastung im Arbeitsalltag der Fachabteilung"}],"correctAnswer":"C","hint":"Jede Rolle hört mit einem anderen Fokus zu."},{"question":"Wie nutzt du Slides beim freien Vortragen richtig?","options":[{"id":"A","text":"Als vollständiges Skript, das du vorliest"},{"id":"B","text":"Mit möglichst viel Text, damit nichts vergessen wird"},{"id":"C","text":"Gar nicht, weil Slides vom Sprecher ablenken"},{"id":"D","text":"Als Anker mit einer Kernaussage, ergänzt durch Stichworte in den Sprechernotizen"}],"correctAnswer":"D","hint":"Die Slide erinnert dich, sie erklärt nicht alles."}]},"3.2.12":{"title":"Wissenscheck","intro":"Vier Fragen zu den vier Abschnitten dieser Lektion.","questions":[{"question":"Was gehört auf die erste Slide eines Pitches?","options":[{"id":"A","text":"Eine ausführliche Vorstellung des eigenen Unternehmens"},{"id":"B","text":"Ein konkretes Kundenproblem oder eine überraschende Beobachtung"},{"id":"C","text":"Die vollständige Produktlösung mit allen Funktionen"},{"id":"D","text":"Die Preisliste"}],"correctAnswer":"B","hint":"Der Einstieg öffnet einen Problemraum."},{"question":"Was macht eine Problem-Slide besonders wirkungsvoll?","options":[{"id":"A","text":"Sie zeigt Auswirkungen auf Zeit, Kosten oder Risiko und was passiert, wenn das Problem ungelöst bleibt."},{"id":"B","text":"Sie listet möglichst viele Symptome auf."},{"id":"C","text":"Sie erklärt bereits die technische Lösung."},{"id":"D","text":"Sie verzichtet auf Kontext, damit sie allgemein gilt."}],"correctAnswer":"A","hint":"Mehr als Symptome."},{"question":"Welche Aussage ist ein echter USP?","options":[{"id":"A","text":"„Unser Produkt ist besonders einfach, modern und flexibel.“"},{"id":"B","text":"„Wir sind innovativ und kundenorientiert.“"},{"id":"C","text":"„In weniger als 60 Minuten einsatzbereit, während andere Systeme Wochen brauchen.“"},{"id":"D","text":"„Unser Produkt hat eine Volltextsuche.“"}],"correctAnswer":"C","hint":"Ein USP braucht den Vergleich zum Markt."},{"question":"Wie schließt du einen Pitch am besten ab?","options":[{"id":"A","text":"Mit „Vielen Dank für Ihre Aufmerksamkeit“"},{"id":"B","text":"Mit einer Wiederholung aller Features"},{"id":"C","text":"Mit einer offenen Frage ohne Ziel"},{"id":"D","text":"Mit einem klaren Call-to-Action, der den nächsten Schritt benennt"}],"correctAnswer":"D","hint":"Was soll nach dem Pitch passieren?"}]},"3.2.13":{"title":"Wissenscheck","intro":"Vier Fragen zu den vier Abschnitten dieser Lektion.","questions":[{"question":"Wie läuft das Feedback am Pitch-Tag ab?","options":[{"id":"A","text":"Nur der Dozent bewertet mit einer Note."},{"id":"B","text":"Zuerst gibt die Gruppe Feedback, danach ergänzt der Dozent."},{"id":"C","text":"Es gibt kein Feedback, nur eine Zeitmessung."},{"id":"D","text":"Jede Person bewertet sich ausschließlich selbst."}],"correctAnswer":"B","hint":"Feedback in zwei Schritten."},{"question":"Worauf bezieht sich gutes Feedback als Zuhörer?","options":[{"id":"A","text":"Auf feste Kriterien wie Klarheit, Struktur, Zeit, Storytelling, Problem–Lösung–Nutzen sowie Umsetzung und KPIs"},{"id":"B","text":"Auf persönliche Vorlieben bei Farben und Schriften"},{"id":"C","text":"Auf die Persönlichkeit des Vortragenden"},{"id":"D","text":"Ausschließlich auf Rechtschreibfehler in den Folien"}],"correctAnswer":"A","hint":"Kriterien statt Vorlieben."},{"question":"Was ist nach der Pitch-Probe der sinnvollste nächste Schritt?","options":[{"id":"A","text":"Den Pitch unverändert lassen, weil die Probe vorbei ist"},{"id":"B","text":"Alle Folien neu gestalten, unabhängig vom Feedback"},{"id":"C","text":"Feedback konkret ordnen, das Deck gezielt klarer machen und den Pitch erneut frei mit Blick auf Zeit und Übergänge sprechen"},{"id":"D","text":"Den Pitch auf fünf Minuten kürzen"}],"correctAnswer":"C","hint":"Ziel ist ein klarerer, runderer und sicherer Pitch."},{"question":"Wie beantwortest du eine Fachfrage im IHK-Fachgespräch am besten?","options":[{"id":"A","text":"Möglichst ausführlich mit allen Details aus dem Skript"},{"id":"B","text":"Defensiv, um keine Angriffsfläche zu bieten"},{"id":"C","text":"Mit einem Verweis auf die Folien"},{"id":"D","text":"Strukturiert mit Definition, Beispiel und Bezug zu deinem Produkt"}],"correctAnswer":"D","hint":"Sicheres Verständnis zählt, nicht Detailwissen."}]},"4.1.1":{"title":"Wissenscheck","intro":"Vier Fragen zu den vier Abschnitten dieser Lektion.","questions":[{"question":"Welche Information sollte beim ersten Überfliegen auffallen?","options":[{"id":"A","text":"Eine vollständige Liste aller Hobbys."},{"id":"B","text":"Der früheste Schulabschluss."},{"id":"C","text":"Die Beweggründe hinter jedem Arbeitgeberwechsel."},{"id":"D","text":"Die aktuelle Tätigkeit und die für die Stelle relevante Erfahrung."}],"correctAnswer":"D","hint":"Stell dir vor, jemand gleicht deinen CV mit der Anzeige ab."},{"question":"Wie ordnest du drei Stationen innerhalb der Berufserfahrung?","options":[{"id":"A","text":"Mit der neuesten Station beginnend."},{"id":"B","text":"In der Reihenfolge der Firmennamen."},{"id":"C","text":"Nach der Länge der Betriebszugehörigkeit."},{"id":"D","text":"Mit der ersten Ausbildung beginnend."}],"correctAnswer":"A","hint":"Die zeitliche Reihenfolge soll den heutigen Stand schnell zeigen."},{"question":"Was gehört in eine verständliche Kontaktzeile?","options":[{"id":"A","text":"Die Kontaktdaten deiner bisherigen Führungskräfte."},{"id":"B","text":"Der Link zu einer internen Projektablage."},{"id":"C","text":"Dein Name und Kontaktdaten, unter denen du erreichbar bist."},{"id":"D","text":"Deine persönliche Gehaltsuntergrenze."}],"correctAnswer":"C","hint":"Die Angaben sollen eine Einladung ermöglichen."},{"question":"Wie prüfst du, ob dein Layout schnell erfassbar ist?","options":[{"id":"A","text":"Du blendest alle Überschriften zur Prüfung aus."},{"id":"B","text":"Jemand überfliegt den Export und nennt Rolle und relevante Stärken."},{"id":"C","text":"Du zählst die Zeichen in allen Absätzen."},{"id":"D","text":"Du sortierst die Bulletpoints nach Länge."}],"correctAnswer":"B","hint":"Ein kurzer Fremdblick prüft die Leseprioritäten."}]},"4.1.2":{"title":"Wissenscheck","intro":"Vier Fragen zu den vier Abschnitten dieser Lektion.","questions":[{"question":"Was lässt sich aus dem Titel „Sales Manager“ allein ableiten?","options":[{"id":"A","text":"Die Rolle enthält immer Personalverantwortung."},{"id":"B","text":"Der Kunde kommt ausschließlich über Inbound."},{"id":"C","text":"Die Rolle umfasst in jedem Unternehmen den ganzen Verkaufszyklus."},{"id":"D","text":"Der Titel gibt eine grobe Richtung. Aufgaben und Kunden musst du zusätzlich prüfen."}],"correctAnswer":"D","hint":"Der gleiche Jobtitel kann in verschiedenen Geschäftsmodellen vorkommen."},{"question":"Welche Achse beschreibt die Größe der Zielkunden?","options":[{"id":"A","text":"Startup und Corporate."},{"id":"B","text":"Outbound und Inbound."},{"id":"C","text":"SMB und Enterprise."},{"id":"D","text":"Transaktional und strategisch."}],"correctAnswer":"C","hint":"Überlege, welche Achse sich direkt auf kleine oder große Kundenunternehmen bezieht."},{"question":"Welche Aufgabe passt besonders gut zu einer Farmer-Rolle?","options":[{"id":"A","text":"Inaktive Zielaccounts zum ersten Mal anrufen."},{"id":"B","text":"Ein Outbound-Gebiet mit neuen Leads aufbauen."},{"id":"C","text":"Erstkontakte für neue Zielsegmente gewinnen."},{"id":"D","text":"Bestehende Kundenbeziehungen entwickeln."}],"correctAnswer":"D","hint":"Denk an die Phase nach dem ersten Abschluss."},{"question":"Wie prüfst du deine Rollen-Hypothese?","options":[{"id":"A","text":"Du entscheidest allein nach dem bekanntesten Firmennamen."},{"id":"B","text":"Du legst zuerst einen endgültigen Titel für deine ganze Laufbahn fest."},{"id":"C","text":"Du wählst nach der größten Zahl an verfügbaren Stellen."},{"id":"D","text":"Du vergleichst Lernziel und Stärken mit den tatsächlichen Aufgaben in Anzeigen und Gesprächen."}],"correctAnswer":"D","hint":"Eine Hypothese soll sich an konkreten Beobachtungen messen lassen."}]},"4.1.3":{"title":"Wissenscheck","intro":"Vier Fragen zu den vier Abschnitten dieser Lektion.","questions":[{"question":"Wie gehst du mit einer belegbaren Vollzeit-Weiterbildung zwischen zwei Stellen um?","options":[{"id":"A","text":"Du verlängerst die frühere Anstellung bis zum Beginn der nächsten."},{"id":"B","text":"Du ersetzt sie durch einen erfundenen Arbeitgeber."},{"id":"C","text":"Du führst sie mit Zeitraum, Titel und passenden Lerninhalten auf."},{"id":"D","text":"Du führst sie ohne Zeitbezug bei den Hobbys auf."}],"correctAnswer":"C","hint":"Die Angabe soll erklären, was du in diesem Zeitraum tatsächlich gemacht hast."},{"question":"Was macht die Erklärung eines Branchenwechsels nachvollziehbar?","options":[{"id":"A","text":"Eine kurze Beschreibung der Entscheidung und ihres Bezugs zur heutigen Zielrolle."},{"id":"B","text":"Eine ausführliche Aufzählung privater Ereignisse."},{"id":"C","text":"Ein neues Datum für die vorherige Station."},{"id":"D","text":"Eine Liste sämtlicher ehemaliger Teammitglieder."}],"correctAnswer":"A","hint":"Die Erklärung soll einen verständlichen Übergang zur Gegenwart schaffen."},{"question":"„HubSpot-Kenntnisse von Vorteil“. Wie ordnest du das ein?","options":[{"id":"A","text":"Als zwingendes Muss-Kriterium."},{"id":"B","text":"Als Angaben zur Vergütung."},{"id":"C","text":"Als Nachweis für Teamführung."},{"id":"D","text":"Als Kann-Kriterium."}],"correctAnswer":"D","hint":"„Von Vorteil“ signalisiert einen Wunsch."},{"question":"Du hast nur im Kurs mit Salesforce gearbeitet. Wie formulierst du das passend?","options":[{"id":"A","text":"Salesforce-Grundkenntnisse aus der Weiterbildung, ergänzt um eine konkrete Übung."},{"id":"B","text":"Mehrjährige Salesforce-Praxis bei einem früheren Arbeitgeber."},{"id":"C","text":"Salesforce-Administration in Produktionsumgebungen."},{"id":"D","text":"Führung eines Salesforce-Teams."}],"correctAnswer":"A","hint":"Nenne den Rahmen, in dem du das System tatsächlich verwendet hast."}]},"4.1.4":{"title":"Wissenscheck","intro":"Vier Fragen zu den vier Abschnitten dieser Lektion.","questions":[{"question":"Welche Aufgabe liegt typischerweise beim Account Executive?","options":[{"id":"A","text":"Eine qualifizierte Chance durch Verhandlung bis zur Entscheidung führen."},{"id":"B","text":"Ausschließlich Listen für die Erstansprache erstellen."},{"id":"C","text":"Die Einführung des Produkts nach dem Kauf verantworten."},{"id":"D","text":"Die Datenqualität des ganzen CRM administrieren."}],"correctAnswer":"A","hint":"Achte auf die Verantwortung für den Abschluss."},{"question":"Welches Ziel passt besonders zu Customer Success?","options":[{"id":"A","text":"Ausschließlich Erstkontakte recherchieren."},{"id":"B","text":"Die Nutzung fördern und den Kundenerfolg nach dem Kauf begleiten."},{"id":"C","text":"Das Provisionsschema für Vertriebler definieren."},{"id":"D","text":"Neue Vertriebspartner als Vertriebskanal gewinnen."}],"correctAnswer":"B","hint":"Der Kunde arbeitet bereits mit dem Produkt."},{"question":"Was hilft dir bei der Entscheidung zwischen zwei Einstiegsstellen?","options":[{"id":"A","text":"Die Zahl der Silben im Jobtitel vergleichen."},{"id":"B","text":"Sich ausschließlich an der Größe des Firmenlogos orientieren."},{"id":"C","text":"Die erwartete Verantwortung, das Coaching und das gewünschte Lernfeld vergleichen."},{"id":"D","text":"Nur auf die Teambezeichnung achten."}],"correctAnswer":"C","hint":"Bewerte, welche Tätigkeiten du in der Rolle regelmäßig übst."},{"question":"Was gehört in einen Rollenpräferenz-Canvas?","options":[{"id":"A","text":"Nur Gehaltsziel und Urlaubswunsch."},{"id":"B","text":"Zahl der Folien in der Unternehmenspräsentation."},{"id":"C","text":"Tempo, Verantwortung, Abschlussart, Kundengröße und Kanal."},{"id":"D","text":"Private Referenzen und vollständige Schulnoten."}],"correctAnswer":"C","hint":"Beschreibe, wie du im Alltag verkaufen möchtest."}]},"4.1.5":{"title":"Wissenscheck","intro":"Vier Fragen zu den vier Abschnitten dieser Lektion.","questions":[{"question":"Welcher CV-Punkt beschreibt die Tätigkeit am besten?","options":[{"id":"A","text":"Bedarf im Kundengespräch erfragt, Angebote verglichen und eine Empfehlung begründet."},{"id":"B","text":"Kundenberatung im Laden."},{"id":"C","text":"Zuständigkeit für verschiedene Dinge."},{"id":"D","text":"Hohe Beratungskompetenz und exzellente Skills."}],"correctAnswer":"A","hint":"Suche eine Formulierung, die konkrete Handlungen zeigt."},{"question":"Welche Erfahrung lässt sich gut auf Kundenbetreuung übertragen?","options":[{"id":"A","text":"Die Länge eines Arbeitswegs kennen."},{"id":"B","text":"Eine Reklamation klären, eine Lösung abstimmen und beim Kunden nachfassen."},{"id":"C","text":"Die Berufsbezeichnung eines Kollegen nennen."},{"id":"D","text":"Die Öffnungszeiten des früheren Arbeitgebers notieren."}],"correctAnswer":"B","hint":"Achte auf Verhalten in einer Kundensituation."},{"question":"Was gehört neben der Anforderung in die Transfer-Checkliste?","options":[{"id":"A","text":"Die gewünschten Leistungen des neuen Arbeitgebers."},{"id":"B","text":"Eine Lücke, die du mit einem neuen Jobtitel füllst."},{"id":"C","text":"Die Liste der anderen Bewerber."},{"id":"D","text":"Eine tatsächliche Situation, die belegte Fähigkeit und ein passender CV-Satz."}],"correctAnswer":"D","hint":"Leite das Formulieren aus der Erfahrung ab."},{"question":"Welche Station verdient im CV die meisten Details?","options":[{"id":"A","text":"Die Station mit den stärksten Belegen für die Aufgaben der Zielstelle."},{"id":"B","text":"Immer die älteste Station."},{"id":"C","text":"Die Station mit dem längsten Namen."},{"id":"D","text":"Immer die Station, in der das Gehalt am höchsten war."}],"correctAnswer":"A","hint":"Der verfügbare Platz soll der Passung dienen."}]},"4.1.6":{"title":"Wissenscheck","intro":"Vier Fragen zu den vier Abschnitten dieser Lektion.","questions":[{"question":"Was vergleichst du, um den Alltag zweier Sales-Rollen einzuschätzen?","options":[{"id":"A","text":"Angebot, Kundentyp und Verantwortung im Verkaufsprozess."},{"id":"B","text":"Nur die Anzahl der Beschäftigten des Arbeitgebers."},{"id":"C","text":"Nur das Wort „Sales“ im Jobtitel."},{"id":"D","text":"Nur die Entfernung zum Büro."}],"correctAnswer":"A","hint":"Betrachte, was du an wen verkaufst und welche Phase du betreust."},{"question":"Wie nutzt du eine frühere Partnerpräsentation sinnvoll?","options":[{"id":"A","text":"Als verbindliche Liste heute verfügbarer Stellen."},{"id":"B","text":"Als Orientierung über Rollen, deren aktuelle Verfügbarkeit du separat prüfst."},{"id":"C","text":"Als Zusage eines Gesprächs für jedes Profil."},{"id":"D","text":"Als aktuellen Beleg für ein konkretes Gehalt."}],"correctAnswer":"B","hint":"Kursunterlagen bilden den damaligen Stand ab."},{"question":"Wie unterscheidet sich die fertige Bewerbungsversion vom Basis-CV?","options":[{"id":"A","text":"Sie enthält grundsätzlich weniger wahre Stationen."},{"id":"B","text":"Sie priorisiert die wichtigsten Belege für eine konkrete Stelle."},{"id":"C","text":"Sie übernimmt jede Anforderung wörtlich als eigene Fähigkeit."},{"id":"D","text":"Sie verzichtet immer auf Datumsangaben."}],"correctAnswer":"B","hint":"Die Grundlage bleibt dieselbe, die Gewichtung ändert sich."},{"question":"Was prüfst du unmittelbar vor dem Versand?","options":[{"id":"A","text":"Nur die Seitenzahl des Basis-CV."},{"id":"B","text":"Die Zahl der Kontakte im Partnernetzwerk."},{"id":"C","text":"Ob alle Versionen im gleichen Ordner liegen."},{"id":"D","text":"Empfänger, Betreff und die tatsächlich angehängte CV-Version."}],"correctAnswer":"D","hint":"Gehe die Angaben durch, die beim Empfänger ankommen."}]},"4.1.7":{"title":"Wissenscheck","intro":"Vier Fragen zu den vier Abschnitten dieser Lektion.","questions":[{"question":"Welche Angabe macht eine Wirkung besonders gut nachvollziehbar?","options":[{"id":"A","text":"Ein möglichst hoher Prozentwert ohne Kontext."},{"id":"B","text":"Ein belegtes Ergebnis mit Bezugsgröße und Zeitraum."},{"id":"C","text":"Die Summe der Erfolge aller früheren Kollegen."},{"id":"D","text":"Eine lange Liste von Tätigkeitsverben."}],"correctAnswer":"B","hint":"Der Leser soll verstehen, worauf sich der Wert bezieht."},{"question":"Du hast keine verlässliche Zahl zur Zeitersparnis. Was ist sinnvoll?","options":[{"id":"A","text":"Setze einen branchenüblichen Mittelwert als eigenes Ergebnis ein."},{"id":"B","text":"Rechne mit einem plausiblen Fantasiewert."},{"id":"C","text":"Streiche jede Beschreibung der Verbesserung."},{"id":"D","text":"Beschreibe konkret, was du am Ablauf verbessert und beobachtet hast."}],"correctAnswer":"D","hint":"Auch ein belegbarer qualitativer Beitrag ist aussagekräftig."},{"question":"Was verbessert die maschinelle Lesbarkeit eines Text-PDFs?","options":[{"id":"A","text":"Gerasterte Bildschirmfotos jeder Seite."},{"id":"B","text":"Grafische Symbole für alle Kontaktdaten."},{"id":"C","text":"Balkendiagramme statt ausgeschriebener Kenntnisse."},{"id":"D","text":"Standardüberschriften, konsistente Daten und eine nachvollziehbare Textreihenfolge."}],"correctAnswer":"D","hint":"Prüfe, ob Text und Abschnitte beim Kopieren verständlich bleiben."},{"question":"Wann übernimmst du einen Begriff aus der Anzeige?","options":[{"id":"A","text":"Wenn er eine tatsächliche Erfahrung oder Kenntnis präzise bezeichnet."},{"id":"B","text":"Immer, auch ohne Bezug zur eigenen Erfahrung."},{"id":"C","text":"Nur, wenn er dreimal in der Anzeige steht."},{"id":"D","text":"Nur in einer separaten Wortliste am Ende."}],"correctAnswer":"A","hint":"Verknüpfe den Begriff mit einem Beleg."}]},"4.2.1":{"title":"Wissenscheck","intro":"Vier Fragen zu den vier Abschnitten dieser Lektion.","questions":[{"question":"Was soll ein Interview zusätzlich zur fachlichen Eignung klären?","options":[{"id":"A","text":"Ob der Lebenslauf optisch länger als ein anderer ist."},{"id":"B","text":"Wie beide Seiten Aufgaben, Arbeitsweise und Zusammenarbeit einschätzen."},{"id":"C","text":"Ob die Gesprächsfragen auswendig gelernt wurden."},{"id":"D","text":"Ob alle Stationen minutengenau erzählt werden können."}],"correctAnswer":"B","hint":"Auch du triffst eine Entscheidung über die Rolle."},{"question":"Wie belegst du beim Quereinstieg deine Eignung für Kundenbetreuung?","options":[{"id":"A","text":"Du listest Zertifikate ohne Bezug zur Aufgabe auf."},{"id":"B","text":"Du verschiebst die Antwort auf die Gehaltsrunde."},{"id":"C","text":"Du schilderst einen vergleichbaren Fall und erklärst deinen Beitrag."},{"id":"D","text":"Du wiederholst den Titel der ausgeschriebenen Stelle."}],"correctAnswer":"C","hint":"Zeige ein bereits erprobtes Verhalten."},{"question":"Was ist ein starker Beleg für Anpassungsfähigkeit?","options":[{"id":"A","text":"Die lange Dauer deiner bisherigen Beschäftigung allein."},{"id":"B","text":"Ein konkreter Fall, in dem du eine neue Arbeitsweise gelernt und eingesetzt hast."},{"id":"C","text":"Eine allgemeine Aussage über die Geschwindigkeit von Veränderungen."},{"id":"D","text":"Die Anzahl der Programme in deinem alten Unternehmen."}],"correctAnswer":"B","hint":"Suche nach einem nachvollziehbaren Lernschritt."},{"question":"Deine Erfahrung mit einem CRM beschränkt sich auf einen Kurs. Wie antwortest du?","options":[{"id":"A","text":"Du beschreibst deine Übungen und erklärst, wie du dich in den betrieblichen Ablauf einarbeitest."},{"id":"B","text":"Du nennst einen ähnlichen Programmnamen, ohne auf die Frage einzugehen."},{"id":"C","text":"Du bezeichnest den Kurs als mehrjährige Berufspraxis."},{"id":"D","text":"Du antwortest nur mit einer Rückfrage zum Gehalt."}],"correctAnswer":"A","hint":"Der Gesprächspartner soll deinen Lernstand einschätzen können."}]},"4.2.2":{"title":"Wissenscheck","intro":"Vier Fragen zu den vier Abschnitten dieser Lektion.","questions":[{"question":"Was können Interviewer an einer Sales-Arbeitsprobe beobachten?","options":[{"id":"A","text":"Ausschließlich, wie viele Kundennamen du kennst."},{"id":"B","text":"Ob du bereits jede Produktfunktion gelernt hast."},{"id":"C","text":"Welche private Verkaufserfahrung im Team am längsten zurückliegt."},{"id":"D","text":"Wie du Fragen stellst, Informationen einordnest und einen nächsten Schritt formulierst."}],"correctAnswer":"D","hint":"Die Probe bildet einen Ausschnitt aus dem Arbeitsalltag ab."},{"question":"Welche Reihenfolge gibt einer kurzen Selbstpräsentation einen roten Faden?","options":[{"id":"A","text":"Hobbys, Arbeitgeberliste, Schulnoten."},{"id":"B","text":"Profil, relevanter Beleg, Nutzen für die Zielrolle."},{"id":"C","text":"Gehalt, Vertragsform, Eintrittsdatum."},{"id":"D","text":"Produktdemo, Einwand, Preisnachlass."}],"correctAnswer":"B","hint":"Die Vorstellung soll deine Passung belegen."},{"question":"Wie reagierst du im Rollenspiel auf „Wir verlieren zu viele Anfragen“?","options":[{"id":"A","text":"Du stellst sofort das teuerste Paket vor."},{"id":"B","text":"Du fragst, wo die Anfragen verloren gehen und welche Auswirkungen das hat."},{"id":"C","text":"Du versprichst vor der Analyse eine neue Abschlussquote."},{"id":"D","text":"Du fragst als Erstes nach der Lieferadresse."}],"correctAnswer":"B","hint":"Kläre das Problem, bevor du eine Lösung vorschlägst."},{"question":"Dir fehlen Zahlen für eine Fallstudie. Was tust du?","options":[{"id":"A","text":"Du ergänzt plausible Zahlen und behandelst sie als gegeben."},{"id":"B","text":"Du lässt die Bewertungskriterien weg und gibst eine Empfehlung."},{"id":"C","text":"Du nennst die Lücke, kennzeichnest Annahmen und sagst, welche Daten du prüfen würdest."},{"id":"D","text":"Du wiederholst nur den Aufgabentext."}],"correctAnswer":"C","hint":"Interviewer wollen deinen Entscheidungsweg nachvollziehen."}]},"4.2.3":{"title":"Wissenscheck","intro":"Vier Fragen zu den vier Abschnitten dieser Lektion.","questions":[{"question":"Was markierst du zuerst in der Stellenausschreibung?","options":[{"id":"A","text":"Die wichtigsten Aufgaben, für die du eine passende Erfahrung belegen kannst."},{"id":"B","text":"Die am häufigsten verwendeten Adjektive."},{"id":"C","text":"Nur den Markennamen."},{"id":"D","text":"Alle Punkte aus dem Abschnitt zu Zusatzleistungen."}],"correctAnswer":"A","hint":"Suche nach dem, was du im Job tun würdest."},{"question":"Wie wirkt „Ich bin gut organisiert“ überzeugender?","options":[{"id":"A","text":"Du wiederholst die Eigenschaft mit zwei Synonymen."},{"id":"B","text":"Du erläuterst, wie du mehrere offene Vorgänge priorisiert und nachgehalten hast."},{"id":"C","text":"Du nennst das Organisationsvermögen des gesamten Teams."},{"id":"D","text":"Du streichst die Verbindung zu beruflicher Erfahrung."}],"correctAnswer":"B","hint":"Ein Zuhörer soll sich eine Handlung vorstellen können."},{"question":"Welcher Abschluss eines Beispiels zeigt Nutzen für Inside Sales?","options":[{"id":"A","text":"„Deshalb habe ich diesen Kurs ausgewählt.“"},{"id":"B","text":"„Meinen ersten Job habe ich nach der Schule begonnen.“"},{"id":"C","text":"„So kann ich offene Angebote im Blick behalten und Rückfragen rechtzeitig klären.“"},{"id":"D","text":"„Bei meinem alten Arbeitgeber waren viele Leute beschäftigt.“"}],"correctAnswer":"C","hint":"Verbinde die Handlung mit der Tätigkeit der Zielrolle."},{"question":"Wie prüfst du deine Selbstpräsentation?","options":[{"id":"A","text":"Du liest sie ausschließlich still vom Bildschirm ab."},{"id":"B","text":"Du sortierst alle Beispiele nach Arbeitgebername."},{"id":"C","text":"Du fügst zu jeder CV-Station eine weitere Geschichte an."},{"id":"D","text":"Du sprichst sie frei vor und lässt den Kernnutzen in eigenen Worten wiedergeben."}],"correctAnswer":"D","hint":"Entscheidend ist, was beim Zuhörer hängen bleibt."}]},"4.2.4":{"title":"Wissenscheck","intro":"Vier Fragen zu den vier Abschnitten dieser Lektion.","questions":[{"question":"Wo ist eine Live-Simulation eines Kundengesprächs am ehesten zu erwarten?","options":[{"id":"A","text":"Beim Abgleich der Kontaktdaten im ersten Screening."},{"id":"B","text":"In der automatischen Eingangsbestätigung."},{"id":"C","text":"In einer Arbeitsprobe oder einem Rollenspiel."},{"id":"D","text":"Bei der Unterschrift unter den Vertrag."}],"correctAnswer":"C","hint":"Die Runde soll praktisches Verhalten sichtbar machen."},{"question":"Was gehört in die 60-Sekunden-Kurzvorstellung?","options":[{"id":"A","text":"Ein berufliches Profil, ein belegbarer Beitrag und der Bezug zur Rolle."},{"id":"B","text":"Alle früheren Stationen mit vollständiger Tätigkeitsliste."},{"id":"C","text":"Ein ausführlicher Bericht über die Unternehmensgeschichte."},{"id":"D","text":"Ausschließlich Eintrittstermin und Gehaltsforderung."}],"correctAnswer":"A","hint":"Der Zuhörer soll schnell verstehen, warum deine Erfahrung passt."},{"question":"„Verkaufe mir diesen Stift!“ Was ist ein sinnvoller Einstieg?","options":[{"id":"A","text":"Du fragst, wofür die Person einen Stift braucht und was ihr bei der Nutzung wichtig ist."},{"id":"B","text":"Du nennst einen Preis und verlangst sofort eine Entscheidung."},{"id":"C","text":"Du beschreibst zuerst alle Farben des Stiftes."},{"id":"D","text":"Du legst ohne Nachfrage einen Großkundenrabatt fest."}],"correctAnswer":"A","hint":"Auch in einer kurzen Simulation lässt sich Bedarf klären."},{"question":"Welche Frage liefert dir Information über die tatsächliche Rolle?","options":[{"id":"A","text":"„Welche Farbe hat das Unternehmenslogo?“"},{"id":"B","text":"„Woran erkennt ihr nach den ersten drei Monaten, dass ich gut eingearbeitet bin?“"},{"id":"C","text":"„Wie viele Seiten hat eure Website?“"},{"id":"D","text":"„Welchen Schreibtisch benutzt mein Vorgänger?“"}],"correctAnswer":"B","hint":"Suche eine Frage nach beobachtbaren Erwartungen."}]},"4.2.5":{"title":"Wissenscheck","intro":"Vier Fragen zu den vier Abschnitten dieser Lektion.","questions":[{"question":"Wie beantwortest du „Erzähl von einem schwierigen Kundenfall“?","options":[{"id":"A","text":"Du erklärst allgemein, wie andere Kollegen oft vorgehen."},{"id":"B","text":"Du wählst eine tatsächlich erlebte Situation mit deinem Beitrag und ihrer Wirkung."},{"id":"C","text":"Du listest nur die Eigenschaften auf, die dir wichtig sind."},{"id":"D","text":"Du wechselst zur Beschreibung des Produkts."}],"correctAnswer":"B","hint":"Die Frage zielt auf früheres Verhalten."},{"question":"Was gehört unter „Task“?","options":[{"id":"A","text":"Die allgemeine Unternehmensbeschreibung."},{"id":"B","text":"Die vollständige Reihenfolge deiner Schritte."},{"id":"C","text":"Das Ziel oder Problem, für das du in der Situation verantwortlich warst."},{"id":"D","text":"Das gemessene Ergebnis nach der Umsetzung."}],"correctAnswer":"C","hint":"Die Aufgabe liegt zeitlich zwischen Ausgangslage und Handlung."},{"question":"Welcher Satz beschreibt „Action“?","options":[{"id":"A","text":"„Der Kunde wartete seit zwei Tagen.“"},{"id":"B","text":"„Meine Aufgabe war, eine Antwort bis Feierabend zu sichern.“"},{"id":"C","text":"„Der Kunde bestätigte die neue Lösung am folgenden Morgen.“"},{"id":"D","text":"„Ich habe die Anfrage priorisiert, den Status geklärt und eine Rückmeldung vereinbart.“"}],"correctAnswer":"D","hint":"Hier geht es um das, was du tatsächlich getan hast."},{"question":"Wie kannst du eine unklare persönliche Frage eingrenzen?","options":[{"id":"A","text":"Du fragst höflich, welchen Bezug die Frage zur Position hat."},{"id":"B","text":"Du beginnst sofort mit der ältesten beruflichen Station."},{"id":"C","text":"Du rätst, auf welche Kennzahl die Frage zielt."},{"id":"D","text":"Du beantwortest vorsorglich alle denkbaren Varianten."}],"correctAnswer":"A","hint":"Eine Rückfrage hilft dir, den beruflichen Zusammenhang zu verstehen."}]},"4.2.6":{"title":"Wissenscheck","intro":"Vier Fragen zu den vier Abschnitten dieser Lektion.","questions":[{"question":"Ein Angebot nennt 45.000 € Fixum und 15.000 € Variable bei 100 %. Was ist das OTE?","options":[{"id":"A","text":"45.000 € pro Jahr einschließlich aller Boni."},{"id":"B","text":"15.000 € pro Monat."},{"id":"C","text":"60.000 € pro Jahr bei 100 % Zielerreichung."},{"id":"D","text":"60.000 € garantiertes Fixgehalt."}],"correctAnswer":"C","hint":"Addiere das Jahresfixum und die Variable bei Zielerreichung."},{"question":"Was musst du für eine Schätzung unterhalb von 100 % Zielerreichung wissen?","options":[{"id":"A","text":"Welches CRM die Personalabteilung verwendet."},{"id":"B","text":"Wie viele Kundentermine bei einem anderen Arbeitgeber üblich sind."},{"id":"C","text":"Ob die Auszahlung linear ist und welche Schwellen oder Staffelungen gelten."},{"id":"D","text":"Ob die Stelle im Titel das Wort „Sales“ enthält."}],"correctAnswer":"C","hint":"Variable Vergütung kann von einer Auszahlungsregel abhängen."},{"question":"Welche Gehaltsdaten eignen sich besonders gut für den Vergleich?","options":[{"id":"A","text":"Ein einzelner Spitzenwert aus einer anderen Rolle."},{"id":"B","text":"Dein früheres Gehalt als einzige Referenz."},{"id":"C","text":"Datierte Angaben zu ähnlichen Aufgaben, Region und Erfahrung mit klarer Basis."},{"id":"D","text":"Eine Mischung aus Monatsfixum und Jahres-OTE ohne Umrechnung."}],"correctAnswer":"C","hint":"Vergleiche dieselbe Art von Vergütung unter ähnlichen Bedingungen."},{"question":"Wofür legst du eine Untergrenze fest?","options":[{"id":"A","text":"Damit du genau diesen Betrag zuerst forderst."},{"id":"B","text":"Damit du jede variable Vergütung aus dem Gespräch streichen kannst."},{"id":"C","text":"Damit du selbst entscheiden kannst, ab welchem Gesamtpaket ein Angebot tragfähig ist."},{"id":"D","text":"Damit du bei jeder Verhandlung denselben Betrag zustimmst."}],"correctAnswer":"C","hint":"Wunschziel und persönliche Entscheidungsgrenze erfüllen verschiedene Funktionen."}]},"4.2.7":{"title":"Wissenscheck","intro":"Vier Fragen zu den vier Abschnitten dieser Lektion.","questions":[{"question":"Welche Aufgabe übernimmt der Beobachter?","options":[{"id":"A","text":"Er notiert konkrete Aussagen und Verhaltensweisen für das Feedback."},{"id":"B","text":"Er beantwortet schwierige Fragen für den Bewerber."},{"id":"C","text":"Er verändert während der Antwort die Stellenanforderungen."},{"id":"D","text":"Er entscheidet über einen realen Arbeitsvertrag."}],"correctAnswer":"A","hint":"Die Beobachtung soll nach der Runde belegbar sein."},{"question":"Wann passt eine Arbeitsprobe in die Simulation?","options":[{"id":"A","text":"Erst nach mehreren Wochen und ohne Bezug zur Zielrolle."},{"id":"B","text":"Nur, wenn kein Interviewer teilnehmen kann."},{"id":"C","text":"Ausschließlich, um Wissen über die Buchhaltung abzufragen."},{"id":"D","text":"Nach Einstieg und Vertiefung, wenn ihr zusätzlich Verhalten in einer Sales-Situation üben wollt."}],"correctAnswer":"D","hint":"Die Probe ergänzt Antworten über Erfahrung durch beobachtbares Verhalten."},{"question":"Woran machst du „Marktfit“ in dieser Übung fest?","options":[{"id":"A","text":"An der Menge der aufgelisteten Arbeitgeber."},{"id":"B","text":"Daran, wie gut Motivation und gezeigte Erfahrung zu den Aufgaben der Zielrolle passen."},{"id":"C","text":"An der Zahl der Bonusfragen im Rollenspiel."},{"id":"D","text":"An der Lautstärke der Stimme allein."}],"correctAnswer":"B","hint":"Der Begriff beschreibt Passung zur konkreten Rolle."},{"question":"Was machst du nach konkretem Feedback am besten?","options":[{"id":"A","text":"Du wechselst alle Rollen und Bewertungskriterien gleichzeitig."},{"id":"B","text":"Du testest einen klaren Verbesserungsschritt in einer zweiten Runde."},{"id":"C","text":"Du notierst nur die Gesamtwertung und lässt die Beispiele weg."},{"id":"D","text":"Du ersetzt die Simulation durch das Ablesen der richtigen Antworten."}],"correctAnswer":"B","hint":"Im nächsten Versuch soll eine Veränderung beobachtbar sein."}]},"4.3.1":{"title":"Wissenscheck","intro":"Vier Fragen zu den vier Abschnitten dieser Lektion.","questions":[{"question":"Was sollte ein Leser beim Überfliegen der Bewerbung erkennen?","options":[{"id":"A","text":"Was in jeder früheren Stelle dein Eintrittsgehalt war."},{"id":"B","text":"Welche Schrift dein letztes Zeugnis verwendet."},{"id":"C","text":"Die genaue Reihenfolge aller Kurstermine."},{"id":"D","text":"Welche Zielposition du anstrebst und welche Erfahrungen dazu passen."}],"correctAnswer":"D","hint":"Suche den Bezug zwischen deiner Bewerbung und dem Aufgabenprofil."},{"question":"Wie machst du einen Quereinstieg nachvollziehbar?","options":[{"id":"A","text":"Du löschst alle Stationen außerhalb der Zielbranche."},{"id":"B","text":"Du passt frühere Berufsbezeichnungen an die Anzeige an."},{"id":"C","text":"Du legst nur eine Liste besuchter Vorlesungen bei."},{"id":"D","text":"Du zeigst an einem belegten Beispiel, wie eine frühere Fähigkeit bei einer Zielaufgabe hilft."}],"correctAnswer":"D","hint":"Die alte Tätigkeit gibt den Beleg für eine neue Aufgabe."},{"question":"Welche Frage hilft dir, Wirkung sichtbar zu machen?","options":[{"id":"A","text":"„Welches Adjektiv klingt am eindrucksvollsten?“"},{"id":"B","text":"„Kann ich dieselbe Zahl bei mehreren Arbeitgebern verwenden?“"},{"id":"C","text":"„Was hat sich durch meinen Beitrag verändert und woran kann ich das zeigen?“"},{"id":"D","text":"„Welche Schriftart lässt die Zahl größer wirken?“"}],"correctAnswer":"C","hint":"Beobachtbare Veränderungen stützen die Aussage."},{"question":"Welche Datei prüfst du für die Freigabe?","options":[{"id":"A","text":"Den tatsächlichen Export für die konkrete Bewerbung."},{"id":"B","text":"Ausschließlich den ursprünglichen Rohentwurf."},{"id":"C","text":"Das Beispiel-PDF aus dem Kurs."},{"id":"D","text":"Nur ein Bildschirmfoto der ersten Seite."}],"correctAnswer":"A","hint":"Spätere Umbrüche und der Anhang können sich vom Entwurf unterscheiden."}]}});
// END KURS-QUIZ
