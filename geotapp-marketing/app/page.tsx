import Image from "next/image";

export default function Home() {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden py-12">
      {/* Hero Section */}
      <section id="home" className="relative z-10 flex w-full min-h-screen flex-col items-center justify-center overflow-hidden px-4 text-center md:px-8 geotapp-gradient-bg text-white">
        <h1 className="text-5xl font-extrabold leading-tight text-white md:text-7xl lg:text-8xl">
          Trasforma la Gestione del Tuo Team con GeoTapp: Precisione, Efficienza, Successo.
        </h1>
        <p className="mt-6 max-w-4xl text-xl text-geotapp-light-gray md:text-2xl">
          Scopri come migliaia di aziende ottimizzano la produttività con tracciamento GPS avanzato, gestione attività intelligente e reportistica in tempo reale. La rivoluzione SaaS che eleva il tuo business.
        </p>
        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <a
            href="#" // Placeholder for actual link
            className="geotapp-button-primary rounded-full px-8 py-3 text-lg font-semibold text-white shadow-lg"
          >
            Avvia la Tua Prova Gratuita Ora
          </a>
          <a
            href="#" // Placeholder for actual link
            className="geotapp-button-secondary rounded-full border-2 border-white px-8 py-3 text-lg font-semibold text-white"
          >
            Prenota una Demo Personalizzata
          </a>
        </div>
        <div className="relative mt-16 w-full max-w-5xl">
          <div className="flex justify-center space-x-4">
            <Image
              src="/window.svg" // Placeholder image, replace with actual app screenshot
              alt="GeoTapp Dashboard Web - Interfaccia intuitiva per la gestione del team"
              width={600}
              height={350}
              className="rounded-lg shadow-2xl"
            />
            <Image
              src="/globe.svg" // Placeholder for mobile app visualization
              alt="GeoTapp App Mobile - Tracciamento in tempo reale su dispositivi mobili"
              width={300}
              height={600}
              className="rounded-lg shadow-2xl hidden md:block"
            />
          </div>
        </div>
      </section>

      {/* How it Works Section */}
      <section id="how-it-works" className="w-full max-w-6xl px-4 py-20 md:px-8 bg-gradient-to-r from-geotapp-light-gray to-white">
        <h2 className="text-center text-3xl font-bold text-geotapp-dark-blue md:text-5xl">
          Da Zero a Eroe: Il Viaggio con GeoTapp in 4 Semplici Passi.
        </h2>
        <p className="mx-auto mt-4 max-w-3xl text-center text-lg text-geotapp-dark-gray md:text-xl">
          Trasforma la gestione del tuo team in un'esperienza senza sforzo. Ecco come migliaia di aziende hanno rivoluzionato le loro operazioni.
        </p>

        <div className="mt-16 grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Step 1 */}
          <div className="flex flex-col items-center text-center bg-white p-6 rounded-lg shadow-lg transition-all duration-300 hover:shadow-xl hover:scale-105">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-geotapp-vibrant-green text-4xl font-bold text-white shadow-lg mb-4">
              1
            </div>
            <Image
              src="/file.svg" // Placeholder for onboarding screenshot
              alt="Schermata registrazione team - Interfaccia intuitiva per aggiungere membri"
              width={150}
              height={300}
              className="rounded-lg shadow-md mb-4"
            />
            <h3 className="text-xl font-semibold text-geotapp-dark-blue">Setup Rapido del Team</h3>
            <p className="mt-3 text-geotapp-dark-gray">
              Invita i collaboratori via email, assegna ruoli (manager, operatore, amministratore) e configura permessi granulari in meno di 5 minuti.
            </p>
          </div>

          {/* Step 2 */}
          <div className="flex flex-col items-center text-center bg-white p-6 rounded-lg shadow-lg transition-all duration-300 hover:shadow-xl hover:scale-105">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-geotapp-vibrant-green text-4xl font-bold text-white shadow-lg mb-4">
              2
            </div>
            <Image
              src="/globe.svg" // Placeholder for tracking screenshot
              alt="Schermata tracciamento GPS - Mappa interattiva con posizioni in tempo reale"
              width={150}
              height={300}
              className="rounded-lg shadow-md mb-4"
            />
            <h3 className="text-xl font-semibold text-geotapp-dark-blue">Tracciamento Live</h3>
            <p className="mt-3 text-geotapp-dark-gray">
              I dipendenti accedono all'app mobile, GeoTapp traccia posizione e attività automaticamente. Visualizza tutto sulla dashboard con mappe Google integrate.
            </p>
          </div>

          {/* Step 3 */}
          <div className="flex flex-col items-center text-center bg-white p-6 rounded-lg shadow-lg transition-all duration-300 hover:shadow-xl hover:scale-105">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-geotapp-vibrant-green text-4xl font-bold text-white shadow-lg mb-4">
              3
            </div>
            <Image
              src="/window.svg" // Placeholder for task management screenshot
              alt="Schermata gestione task - Assegnazione e monitoraggio attività"
              width={150}
              height={300}
              className="rounded-lg shadow-md mb-4"
            />
            <h3 className="text-xl font-semibold text-geotapp-dark-blue">Gestione Operativa</h3>
            <p className="mt-3 text-geotapp-dark-gray">
              Assegna task geolocalizzati, monitora progressi, ricevi notifiche automatiche. Il team lavora in sincronia con aggiornamenti in tempo reale.
            </p>
          </div>

          {/* Step 4 */}
          <div className="flex flex-col items-center text-center bg-white p-6 rounded-lg shadow-lg geotapp-card-hover">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-geotapp-vibrant-green text-4xl font-bold text-white shadow-lg mb-4">
              4
            </div>
            <Image
              src="/vercel.svg" // Placeholder for analytics screenshot
              alt="Dashboard analytics - Grafici e report di produttività"
              width={150}
              height={300}
              className="rounded-lg shadow-md mb-4"
            />
            <h3 className="text-xl font-semibold text-geotapp-dark-blue">Insight e Crescita</h3>
            <p className="mt-3 text-geotapp-dark-gray">
              Analizza dati con report avanzati, identifica colli di bottiglia, ottimizza processi. Prendi decisioni basate sui dati per scalare il business.
            </p>
          </div>
        </div>

        <div className="mt-16 text-center">
          <p className="text-lg text-geotapp-dark-gray mb-6">
            Pronto a vedere GeoTapp in azione? La nostra demo interattiva ti mostrerà ogni passaggio.
          </p>
          <a
            href="#" // Placeholder for demo link
            className="inline-block rounded-full bg-geotapp-dark-blue px-8 py-3 text-lg font-semibold text-white shadow-lg transition-all duration-300 hover:scale-105 hover:bg-geotapp-dark-blue/90"
          >
            Guarda la Demo Video
          </a>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="w-full max-w-6xl px-4 py-20 md:px-8">
        <h2 className="text-center text-3xl font-bold text-geotapp-dark-blue md:text-5xl">
          Potenza e Innovazione: Le Funzionalità che Fanno la Differenza.
        </h2>
        <p className="mx-auto mt-4 max-w-3xl text-center text-lg text-geotapp-dark-gray md:text-xl">
          Ogni funzionalità di GeoTapp è progettata per offrire un vantaggio competitivo reale, trasformando la gestione del team in un'esperienza fluida e produttiva.
        </p>

        <div className="mt-16 grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-3">
          {/* Feature 1 */}
          <div className="rounded-lg bg-white p-6 shadow-lg geotapp-card-hover">
            <div className="flex items-center mb-4">
              <svg className="w-12 h-12 text-geotapp-vibrant-green mr-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
              <h3 className="text-xl font-semibold text-geotapp-dark-blue">Tracciamento GPS Avanzato</h3>
            </div>
            <p className="text-geotapp-dark-gray">
              Monitora la posizione del team in tempo reale con precisione sub-meter. Ottimizza rotte, gestisci emergenze e assicura sicurezza, tutto da una dashboard centralizzata con mappe interattive.
            </p>
          </div>

          {/* Feature 2 */}
          <div className="rounded-lg bg-white p-6 shadow-lg geotapp-card-hover">
            <div className="flex items-center mb-4">
              <svg className="w-12 h-12 text-geotapp-vibrant-green mr-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"></path></svg>
              <h3 className="text-xl font-semibold text-geotapp-dark-blue">Gestione Task Intelligente</h3>
            </div>
            <p className="text-geotapp-dark-gray">
              Assegna compiti con priorità, scadenze e geofencing. Ricevi notifiche automatiche, monitora progressi e collabora in tempo reale per progetti completati sempre nei tempi.
            </p>
          </div>

          {/* Feature 3 */}
          <div className="rounded-lg bg-white p-6 shadow-lg geotapp-card-hover">
            <div className="flex items-center mb-4">
              <svg className="w-12 h-12 text-geotapp-vibrant-green mr-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path></svg>
              <h3 className="text-xl font-semibold text-geotapp-dark-blue">Analytics e Reportistica</h3>
            </div>
            <p className="text-geotapp-dark-gray">
              Genera report personalizzati su produttività, tempi di lavoro e performance. Visualizza trend con grafici interattivi e prendi decisioni data-driven per ottimizzare operazioni.
            </p>
          </div>

          {/* Feature 4 */}
          <div className="rounded-lg bg-white p-6 shadow-lg geotapp-card-hover">
            <div className="flex items-center mb-4">
              <svg className="w-12 h-12 text-geotapp-vibrant-green mr-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"></path></svg>
              <h3 className="text-xl font-semibold text-geotapp-dark-blue">Integrazioni Seamless</h3>
            </div>
            <p className="text-geotapp-dark-gray">
              Connettiti facilmente con CRM, ERP, sistemi di fatturazione e oltre 100 app aziendali. API RESTful per automazioni personalizzate e workflow senza interruzioni.
            </p>
          </div>

          {/* Feature 5 */}
          <div className="rounded-lg bg-white p-6 shadow-lg geotapp-card-hover">
            <div className="flex items-center mb-4">
              <svg className="w-12 h-12 text-geotapp-vibrant-green mr-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"></path></svg>
              <h3 className="text-xl font-semibold text-geotapp-dark-blue">Chat e Notifiche in Tempo Reale</h3>
            </div>
            <p className="text-geotapp-dark-gray">
              Messaggistica istantanea integrata con notifiche push. Mantieni il team connesso, coordina attività urgenti e migliora la comunicazione con aggiornamenti automatici.
            </p>
          </div>

          {/* Feature 6 */}
          <div className="rounded-lg bg-white p-6 shadow-lg geotapp-card-hover">
            <div className="flex items-center mb-4">
              <svg className="w-12 h-12 text-geotapp-vibrant-green mr-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path></svg>
              <h3 className="text-xl font-semibold text-geotapp-dark-blue">Sicurezza e Privacy Enterprise</h3>
            </div>
            <p className="text-geotapp-dark-gray">
              Crittografia end-to-end, compliance GDPR e controlli di accesso granulari. Proteggi i dati sensibili con audit logs e autenticazione a due fattori obbligatoria.
            </p>
          </div>
        </div>
      </section>

      {/* Why Choose GeoTapp Section */}
      <section id="why-geotapp" className="w-full max-w-6xl px-4 py-20 md:px-8 bg-gradient-to-br from-geotapp-light-gray to-white">
        <h2 className="text-center text-3xl font-bold text-geotapp-dark-blue md:text-5xl">
          Il Vantaggio GeoTapp: Perché le Aziende Leader Ci Sceglierebbero?
        </h2>
        <p className="mx-auto mt-4 max-w-3xl text-center text-lg text-geotapp-dark-gray md:text-xl">
          Non siamo solo un altro strumento di gestione. Siamo il partner tecnologico che trasforma la tua azienda in un modello di efficienza e innovazione.
        </p>

        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2">
          {/* Competitive Advantage 1 */}
          <div className="bg-white p-8 rounded-lg shadow-lg transition-all duration-300 hover:shadow-xl hover:scale-105">
            <div className="flex items-start mb-6">
              <div className="flex-shrink-0">
                <svg className="w-16 h-16 text-geotapp-vibrant-green" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
              </div>
              <div className="ml-6">
                <h3 className="text-2xl font-bold text-geotapp-dark-blue mb-3">Tecnologia di Punta, Risultati Misurabili</h3>
                <p className="text-geotapp-dark-gray mb-4">
                  Mentre i concorrenti offrono soluzioni basiche, GeoTapp combina AI predittiva, machine learning per ottimizzazione percorsi e analytics avanzate. Risultato: fino al 40% di riduzione nei costi operativi e 25% aumento produttività.
                </p>
                <div className="flex items-center text-geotapp-vibrant-green font-semibold">
                  <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path></svg>
                  ROI garantito entro 3 mesi
                </div>
              </div>
            </div>
          </div>

          {/* Competitive Advantage 2 */}
          <div className="bg-white p-8 rounded-lg shadow-lg transition-all duration-300 hover:shadow-xl hover:scale-105">
            <div className="flex items-start mb-6">
              <div className="flex-shrink-0">
                <svg className="w-16 h-16 text-geotapp-vibrant-green" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path></svg>
              </div>
              <div className="ml-6">
                <h3 className="text-2xl font-bold text-geotapp-dark-blue mb-3">Supporto Enterprise 24/7 con Success Manager Dedicati</h3>
                <p className="text-geotapp-dark-gray mb-4">
                  Non lasciarti solo con un ticket system. Ogni cliente enterprise ha un Success Manager personale che monitora l'adozione, ottimizza configurazioni e garantisce massimi risultati. Tempo di risposta: meno di 15 minuti.
                </p>
                <div className="flex items-center text-geotapp-vibrant-green font-semibold">
                  <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path></svg>
                  99.9% uptime SLA
                </div>
              </div>
            </div>
          </div>

          {/* Competitive Advantage 3 */}
          <div className="bg-white p-8 rounded-lg shadow-lg transition-all duration-300 hover:shadow-xl hover:scale-105">
            <div className="flex items-start mb-6">
              <div className="flex-shrink-0">
                <svg className="w-16 h-16 text-geotapp-vibrant-green" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path></svg>
              </div>
              <div className="ml-6">
                <h3 className="text-2xl font-bold text-geotapp-dark-blue mb-3">Privacy-First con Compliance Globale</h3>
                <p className="text-geotapp-dark-gray mb-4">
                  Mentre altri vendono dati, noi proteggiamo i tuoi. Certificazioni SOC 2 Type II, GDPR, CCPA fully compliant. Dati crittografati end-to-end, zero accesso third-party senza consenso esplicito.
                </p>
                <div className="flex items-center text-geotapp-vibrant-green font-semibold">
                  <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path></svg>
                  Zero data breaches in 5+ anni
                </div>
              </div>
            </div>
          </div>

          {/* Competitive Advantage 4 */}
          <div className="bg-white p-8 rounded-lg shadow-lg transition-all duration-300 hover:shadow-xl hover:scale-105">
            <div className="flex items-start mb-6">
              <div className="flex-shrink-0">
                <svg className="w-16 h-16 text-geotapp-vibrant-green" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"></path></svg>
              </div>
              <div className="ml-6">
                <h3 className="text-2xl font-bold text-geotapp-dark-blue mb-3">Scalabilità Infinita senza Limiti Artificiali</h3>
                <p className="text-geotapp-dark-gray mb-4">
                  Da 1 a 100.000 utenti senza cambiare piattaforma. Architettura cloud-native con auto-scaling, zero downtime durante aggiornamenti. Paga solo per ciò che usi, con pricing trasparente.
                </p>
                <div className="flex items-center text-geotapp-vibrant-green font-semibold">
                  <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path></svg>
                  Migrazione gratuita da qualsiasi concorrente
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 text-center bg-geotapp-dark-blue text-white p-8 rounded-lg">
          <h3 className="text-2xl font-bold mb-4">Pronto a Unirti alle Aziende che Hanno Scelto l'Eccellenza?</h3>
          <p className="text-lg mb-6 opacity-90">
            Non accontentarti di meno. Scegli la soluzione che sta ridefinendo gli standard del settore.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#" // Placeholder for comparison link
              className="inline-block rounded-full bg-geotapp-vibrant-green px-8 py-3 text-lg font-semibold text-white shadow-lg transition-all duration-300 hover:scale-105 hover:bg-geotapp-vibrant-green/90"
            >
              Confronta con i Concorrenti
            </a>
            <a
              href="#" // Placeholder for case studies link
              className="inline-block rounded-full border-2 border-white px-8 py-3 text-lg font-semibold text-white transition-all duration-300 hover:bg-white hover:text-geotapp-dark-blue"
            >
              Leggi i Case Study
            </a>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="w-full max-w-6xl px-4 py-20 md:px-8 bg-gradient-to-br from-white to-geotapp-light-gray">
        <h2 className="text-center text-3xl font-bold text-geotapp-dark-blue md:text-5xl">
          Pricing Trasparente: Paga Solo per Ciò che Usi
        </h2>
        <p className="mx-auto mt-4 max-w-3xl text-center text-lg text-geotapp-dark-gray md:text-xl">
          Nessun costo nascosto, contratti lunghi o limiti artificiali. Scegli il piano che cresce con te e paga solo per gli utenti attivi.
        </p>

        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-3">
          {/* Basic Plan */}
          <div className="flex flex-col rounded-lg bg-white p-8 shadow-lg transition-all duration-300 hover:shadow-xl hover:scale-105">
            <div className="text-center mb-6">
              <h3 className="text-2xl font-bold text-geotapp-dark-blue">Starter</h3>
              <p className="text-geotapp-dark-gray mt-2">Perfetto per piccoli team</p>
            </div>
            <div className="text-center mb-6">
              <p className="text-5xl font-extrabold text-geotapp-vibrant-green">€19<span className="text-lg font-medium text-geotapp-dark-gray">/utente/mese</span></p>
              <p className="text-sm text-geotapp-dark-gray mt-1">Fatturato mensile</p>
            </div>
            <ul className="flex-grow space-y-3 text-geotapp-dark-gray mb-8">
              <li className="flex items-center"><svg className="w-5 h-5 text-geotapp-vibrant-green mr-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path></svg>Tracciamento GPS in tempo reale</li>
              <li className="flex items-center"><svg className="w-5 h-5 text-geotapp-vibrant-green mr-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path></svg>Gestione task base</li>
              <li className="flex items-center"><svg className="w-5 h-5 text-geotapp-vibrant-green mr-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path></svg>Report mensili</li>
              <li className="flex items-center"><svg className="w-5 h-5 text-geotapp-vibrant-green mr-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path></svg>Supporto chat/email</li>
              <li className="flex items-center"><svg className="w-5 h-5 text-geotapp-vibrant-green mr-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path></svg>App mobile iOS/Android</li>
            </ul>
            <a
              href="#" // Placeholder for Stripe integration
              className="block w-full rounded-full bg-geotapp-dark-blue px-6 py-3 text-center text-lg font-semibold text-white transition-all duration-300 hover:bg-geotapp-dark-blue/90 hover:scale-105"
            >
              Prova 14 Giorni Gratis
            </a>
            <p className="text-xs text-center text-geotapp-dark-gray mt-3">Nessuna carta di credito richiesta</p>
          </div>

          {/* Pro Plan */}
          <div className="flex flex-col rounded-lg bg-white p-8 shadow-lg transition-all duration-300 hover:shadow-xl hover:scale-105 border-2 border-geotapp-vibrant-green relative">
            <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
              <span className="bg-geotapp-vibrant-green text-white px-4 py-1 rounded-full text-sm font-semibold">Più Popolare</span>
            </div>
            <div className="text-center mb-6">
              <h3 className="text-2xl font-bold text-geotapp-dark-blue">Professional</h3>
              <p className="text-geotapp-dark-gray mt-2">Per team in crescita</p>
            </div>
            <div className="text-center mb-6">
              <p className="text-5xl font-extrabold text-geotapp-vibrant-green">€39<span className="text-lg font-medium text-geotapp-dark-gray">/utente/mese</span></p>
              <p className="text-sm text-geotapp-dark-gray mt-1">Fatturato mensile</p>
            </div>
            <ul className="flex-grow space-y-3 text-geotapp-dark-gray mb-8">
              <li className="flex items-center"><svg className="w-5 h-5 text-geotapp-vibrant-green mr-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path></svg>Tutto del piano Starter</li>
              <li className="flex items-center"><svg className="w-5 h-5 text-geotapp-vibrant-green mr-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path></svg>Geofencing avanzato</li>
              <li className="flex items-center"><svg className="w-5 h-5 text-geotapp-vibrant-green mr-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path></svg>Report in tempo reale</li>
              <li className="flex items-center"><svg className="w-5 h-5 text-geotapp-vibrant-green mr-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path></svg>Integrazioni API</li>
              <li className="flex items-center"><svg className="w-5 h-5 text-geotapp-vibrant-green mr-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path></svg>Supporto prioritario</li>
              <li className="flex items-center"><svg className="w-5 h-5 text-geotapp-vibrant-green mr-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path></svg>Training incluso</li>
            </ul>
            <a
              href="#" // Placeholder for Stripe integration
              className="block w-full rounded-full bg-geotapp-vibrant-green px-6 py-3 text-center text-lg font-semibold text-white transition-all duration-300 hover:bg-geotapp-vibrant-green/90 hover:scale-105"
            >
              Inizia Ora - 30% Sconto
            </a>
            <p className="text-xs text-center text-geotapp-dark-gray mt-3">Primi 3 mesi</p>
          </div>

          {/* Enterprise Plan */}
          <div className="flex flex-col rounded-lg bg-white p-8 shadow-lg geotapp-card-hover">
            <div className="text-center mb-6">
              <h3 className="text-2xl font-bold text-geotapp-dark-blue">Enterprise</h3>
              <p className="text-geotapp-dark-gray mt-2">Per grandi organizzazioni</p>
            </div>
            <div className="text-center mb-6">
              <p className="text-3xl font-extrabold text-geotapp-vibrant-green">Personalizzato</p>
              <p className="text-sm text-geotapp-dark-gray mt-1">Contattaci per un preventivo</p>
            </div>
            <ul className="flex-grow space-y-3 text-geotapp-dark-gray mb-8">
              <li className="flex items-center"><svg className="w-5 h-5 text-geotapp-vibrant-green mr-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path></svg>Tutto del piano Professional</li>
              <li className="flex items-center"><svg className="w-5 h-5 text-geotapp-vibrant-green mr-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path></svg>Success Manager dedicato</li>
              <li className="flex items-center"><svg className="w-5 h-5 text-geotapp-vibrant-green mr-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path></svg>SLA garantito 99.9%</li>
              <li className="flex items-center"><svg className="w-5 h-5 text-geotapp-vibrant-green mr-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path></svg>Implementazione guidata</li>
              <li className="flex items-center"><svg className="w-5 h-5 text-geotapp-vibrant-green mr-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path></svg>Funzionalità su misura</li>
              <li className="flex items-center"><svg className="w-5 h-5 text-geotapp-vibrant-green mr-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path></svg>Supporto 24/7</li>
            </ul>
            <a
              href="#" // Placeholder for contact form
              className="block w-full rounded-full bg-geotapp-dark-blue px-6 py-3 text-center text-lg font-semibold text-white transition-all duration-300 hover:bg-geotapp-dark-blue/90 hover:scale-105"
            >
              Richiedi Preventivo
            </a>
            <p className="text-xs text-center text-geotapp-dark-gray mt-3">Risposta entro 24 ore</p>
          </div>
        </div>

        <div className="mt-16 text-center">
          <div className="bg-geotapp-dark-blue text-white p-8 rounded-lg">
            <h3 className="text-2xl font-bold mb-4">Domande sul Pricing?</h3>
            <p className="text-lg mb-6 opacity-90">
              Calcoliamo il ROI potenziale della tua azienda gratuitamente. Nessun impegno, solo numeri concreti.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="#" // Placeholder for calculator
                className="inline-block rounded-full bg-geotapp-vibrant-green px-8 py-3 text-lg font-semibold text-white shadow-lg transition-all duration-300 hover:scale-105 hover:bg-geotapp-vibrant-green/90"
              >
                Calcola il Tuo ROI
              </a>
              <a
                href="#faq" // Link to FAQ section
                className="inline-block rounded-full border-2 border-white px-8 py-3 text-lg font-semibold text-white transition-all duration-300 hover:bg-white hover:text-geotapp-dark-blue"
              >
                Scopri di Più
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="w-full max-w-6xl px-4 py-20 md:px-8 bg-gradient-to-r from-geotapp-light-gray to-white">
        <h2 className="text-center text-3xl font-bold text-geotapp-dark-blue md:text-5xl">
          Storie di Successo: Come GeoTapp Ha Trasformato Aziende Reali
        </h2>
        <p className="mx-auto mt-4 max-w-3xl text-center text-lg text-geotapp-dark-gray md:text-xl">
          Non fidarti solo delle nostre parole. Scopri come leader aziendali hanno ottenuto risultati straordinari con GeoTapp.
        </p>

        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-3">
          {/* Testimonial 1 */}
          <div className="bg-white p-8 rounded-lg shadow-lg transition-all duration-300 hover:shadow-xl hover:scale-105">
            <div className="flex items-center mb-4">
              <div className="w-12 h-12 bg-geotapp-vibrant-green rounded-full flex items-center justify-center text-white font-bold text-lg mr-4">
                MR
              </div>
              <div>
                <p className="font-semibold text-geotapp-dark-blue">Mario Rossi</p>
                <p className="text-sm text-geotapp-dark-gray">CEO, TechSolutions Italia</p>
              </div>
            </div>
            <div className="mb-4">
              <div className="flex text-geotapp-vibrant-green mb-2">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 fill-current" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                  </svg>
                ))}
              </div>
            </div>
            <p className="text-lg italic text-geotapp-dark-gray mb-4">
              "Da quando abbiamo implementato GeoTapp, la nostra produttività è aumentata del 35%. Il team sul campo è sempre connesso e i report automatici ci hanno fatto risparmiare 20 ore settimanali di lavoro amministrativo."
            </p>
            <div className="border-t pt-4">
              <p className="text-sm text-geotapp-dark-gray">
                <strong>Risultati:</strong> +35% produttività, -50% tempo gestione, ROI in 2 mesi
              </p>
            </div>
          </div>

          {/* Testimonial 2 */}
          <div className="bg-white p-8 rounded-lg shadow-lg transition-all duration-300 hover:shadow-xl hover:scale-105">
            <div className="flex items-center mb-4">
              <div className="w-12 h-12 bg-geotapp-vibrant-green rounded-full flex items-center justify-center text-white font-bold text-lg mr-4">
                LB
              </div>
              <div>
                <p className="font-semibold text-geotapp-dark-blue">Laura Bianchi</p>
                <p className="text-sm text-geotapp-dark-gray">Operations Director, LogiTrans</p>
              </div>
            </div>
            <div className="mb-4">
              <div className="flex text-geotapp-vibrant-green mb-2">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 fill-current" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                  </svg>
                ))}
              </div>
            </div>
            <p className="text-lg italic text-geotapp-dark-gray mb-4">
              "GeoTapp ha trasformato le nostre operazioni logistiche. Ora tracciamo 200+ veicoli in tempo reale, ottimizziamo percorsi automaticamente e i nostri clienti ricevono aggiornamenti live. I costi di carburante sono diminuiti del 15%."
            </p>
            <div className="border-t pt-4">
              <p className="text-sm text-geotapp-dark-gray">
                <strong>Risultati:</strong> -15% costi carburante, 99.5% on-time delivery, +40% soddisfazione clienti
              </p>
            </div>
          </div>

          {/* Testimonial 3 */}
          <div className="bg-white p-8 rounded-lg shadow-lg transition-all duration-300 hover:shadow-xl hover:scale-105">
            <div className="flex items-center mb-4">
              <div className="w-12 h-12 bg-geotapp-vibrant-green rounded-full flex items-center justify-center text-white font-bold text-lg mr-4">
                GV
              </div>
              <div>
                <p className="font-semibold text-geotapp-dark-blue">Giovanni Verdi</p>
                <p className="text-sm text-geotapp-dark-gray">CTO, BuildSmart Construction</p>
              </div>
            </div>
            <div className="mb-4">
              <div className="flex text-geotapp-vibrant-green mb-2">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 fill-current" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                  </svg>
                ))}
              </div>
            </div>
            <p className="text-lg italic text-geotapp-dark-gray mb-4">
              "In edilizia, la sicurezza è tutto. GeoTapp ci permette di monitorare 150+ lavoratori su cantieri multipli, garantire compliance alle normative e intervenire immediatamente in caso di emergenze. Zero incidenti da quando lo usiamo."
            </p>
            <div className="border-t pt-4">
              <p className="text-sm text-geotapp-dark-gray">
                <strong>Risultati:</strong> 0 incidenti, 100% compliance sicurezza, -25% tempi progetto
              </p>
            </div>
          </div>
        </div>

        <div className="mt-16 text-center">
          <div className="bg-geotapp-dark-blue text-white p-8 rounded-lg">
            <h3 className="text-2xl font-bold mb-4">Unisciti a 500+ Aziende che Hanno Scelto GeoTapp</h3>
            <p className="text-lg mb-6 opacity-90">
              Da startup innovative a corporation globali, tutti condividono la stessa storia di successo.
            </p>
            <a
              href="#" // Placeholder for all testimonials link
              className="inline-block rounded-full bg-geotapp-vibrant-green px-8 py-3 text-lg font-semibold text-white shadow-lg transition-all duration-300 hover:scale-105 hover:bg-geotapp-vibrant-green/90"
            >
              Leggi Tutte le Testimonianze
            </a>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="w-full max-w-6xl px-4 py-20 md:px-8 bg-gradient-to-r from-geotapp-light-gray to-white">
        <h2 className="text-center text-3xl font-bold text-geotapp-dark-blue md:text-5xl">
          Tutto Quello che Devi Sapere su GeoTapp
        </h2>
        <p className="mx-auto mt-4 max-w-3xl text-center text-lg text-geotapp-dark-gray md:text-xl">
          Risposte chiare e dirette alle domande più frequenti. Se non trovi quello che cerchi, contattaci pure.
        </p>

        <div className="mt-16 space-y-6">
          {/* FAQ Item 1 */}
          <div className="rounded-lg bg-white p-6 shadow-lg geotapp-card-hover">
            <h3 className="text-xl font-semibold text-geotapp-dark-blue cursor-pointer flex items-center justify-between">
              Cos'è GeoTapp e a chi è rivolto?
              <svg className="w-6 h-6 text-geotapp-vibrant-green transform transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
              </svg>
            </h3>
            <p className="mt-3 text-geotapp-dark-gray">
              GeoTapp è la piattaforma SaaS definitiva per la gestione intelligente di team sul campo. Ideale per aziende di servizi (manutenzione, consegna, assistenza), costruzioni, logistica e qualsiasi business con personale mobile. Trasforma la gestione tradizionale in un'esperienza digitale efficiente.
            </p>
          </div>

          {/* FAQ Item 2 */}
          <div className="rounded-lg bg-white p-6 shadow-lg transition-all duration-300 hover:shadow-xl">
            <h3 className="text-xl font-semibold text-geotapp-dark-blue cursor-pointer flex items-center justify-between">
              Quanto costa GeoTapp?
              <svg className="w-6 h-6 text-geotapp-vibrant-green transform transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
              </svg>
            </h3>
            <p className="mt-3 text-geotapp-dark-gray">
              Il pricing è trasparente e basato sul numero di utenti attivi: €19/utente/mese per il piano Starter, €39/utente/mese per Professional. Nessun costo nascosto, contratti lunghi obbligatori o limiti artificiali. Prova gratuita di 14 giorni senza carta di credito.
            </p>
          </div>

          {/* FAQ Item 3 */}
          <div className="rounded-lg bg-white p-6 shadow-lg transition-all duration-300 hover:shadow-xl">
            <h3 className="text-xl font-semibold text-geotapp-dark-blue cursor-pointer flex items-center justify-between">
              È sicuro tracciare la posizione dei dipendenti?
              <svg className="w-6 h-6 text-geotapp-vibrant-green transform transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
              </svg>
            </h3>
            <p className="mt-3 text-geotapp-dark-gray">
              Assolutamente sì. Utilizziamo crittografia end-to-end, compliance GDPR completa e controllo totale dei dati da parte dell'utente. I dipendenti possono disattivare il tracciamento quando vogliono, e tutti i dati sono anonimizzati nei report aggregati.
            </p>
          </div>

          {/* FAQ Item 4 */}
          <div className="rounded-lg bg-white p-6 shadow-lg transition-all duration-300 hover:shadow-xl">
            <h3 className="text-xl font-semibold text-geotapp-dark-blue cursor-pointer flex items-center justify-between">
              Quanto tempo ci vuole per implementare GeoTapp?
              <svg className="w-6 h-6 text-geotapp-vibrant-green transform transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
              </svg>
            </h3>
            <p className="mt-3 text-geotapp-dark-gray">
              La maggior parte delle aziende è operativa in meno di 2 ore. Il processo è semplice: registrazione account, invito team, download app mobile, configurazione iniziale. Per piani Enterprise, offriamo implementazione guidata con il nostro team di esperti.
            </p>
          </div>

          {/* FAQ Item 5 */}
          <div className="rounded-lg bg-white p-6 shadow-lg transition-all duration-300 hover:shadow-xl">
            <h3 className="text-xl font-semibold text-geotapp-dark-blue cursor-pointer flex items-center justify-between">
              GeoTapp funziona offline?
              <svg className="w-6 h-6 text-geotapp-vibrant-green transform transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
              </svg>
            </h3>
            <p className="mt-3 text-geotapp-dark-gray">
              Sì! L'app mobile funziona perfettamente offline. I task vengono salvati localmente e sincronizzati automaticamente quando torna la connessione. Il tracciamento GPS riprende non appena il segnale è disponibile.
            </p>
          </div>

          {/* FAQ Item 6 */}
          <div className="rounded-lg bg-white p-6 shadow-lg transition-all duration-300 hover:shadow-xl">
            <h3 className="text-xl font-semibold text-geotapp-dark-blue cursor-pointer flex items-center justify-between">
              Posso integrare GeoTapp con i miei sistemi esistenti?
              <svg className="w-6 h-6 text-geotapp-vibrant-green transform transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
              </svg>
            </h3>
            <p className="mt-3 text-geotapp-dark-gray">
              Certamente. GeoTapp offre API RESTful complete per integrazioni seamless con CRM, ERP, sistemi di fatturazione e oltre 100 piattaforme aziendali popolari. Zapier integration per workflow no-code.
            </p>
          </div>

          {/* FAQ Item 7 */}
          <div className="rounded-lg bg-white p-6 shadow-lg transition-all duration-300 hover:shadow-xl">
            <h3 className="text-xl font-semibold text-geotapp-dark-blue cursor-pointer flex items-center justify-between">
              Cosa succede se ho bisogno di supporto?
              <svg className="w-6 h-6 text-geotapp-vibrant-green transform transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
              </svg>
            </h3>
            <p className="mt-3 text-geotapp-dark-gray">
              Supporto multi-canale: chat live 24/7, email prioritaria, telefono per Enterprise. Base di conoscenza completa, video tutorial e community forum. Per clienti Enterprise, Success Manager dedicato con SLA garantito.
            </p>
          </div>

          {/* FAQ Item 8 */}
          <div className="rounded-lg bg-white p-6 shadow-lg transition-all duration-300 hover:shadow-xl">
            <h3 className="text-xl font-semibold text-geotapp-dark-blue cursor-pointer flex items-center justify-between">
              Posso cancellare in qualsiasi momento?
              <svg className="w-6 h-6 text-geotapp-vibrant-green transform transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
              </svg>
            </h3>
            <p className="mt-3 text-geotapp-dark-gray">
              Sì, senza penali o costi nascosti. Puoi cancellare o modificare il tuo piano in qualsiasi momento dalla dashboard. I dati rimangono accessibili per 30 giorni dopo la cancellazione per eventuali export.
            </p>
          </div>
        </div>

        <div className="mt-16 text-center">
          <p className="text-lg text-geotapp-dark-gray mb-6">
            Non hai trovato la risposta che cercavi?
          </p>
          <a
            href="#" // Placeholder for contact/support link
            className="inline-block rounded-full bg-geotapp-dark-blue px-8 py-3 text-lg font-semibold text-white shadow-lg transition-all duration-300 hover:scale-105 hover:bg-geotapp-dark-blue/90"
          >
            Contatta il Supporto
          </a>
        </div>
      </section>

      {/* Final Call to Action Section */}
      <section id="contact" className="w-full bg-geotapp-vibrant-green py-20 text-white text-center">
        <div className="mx-auto max-w-4xl px-4 md:px-8">
          <h2 className="text-4xl font-bold leading-tight md:text-5xl">
            Pronto a Trasformare la Gestione del Tuo Team?
          </h2>
          <p className="mt-6 text-lg md:text-xl">
            Inizia oggi stesso la tua prova gratuita di GeoTapp e scopri come possiamo rivoluzionare la produttività e l'efficienza della tua azienda.
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row justify-center">
            <a
              href="#" // Placeholder for actual link
              className="rounded-full bg-white px-8 py-3 text-lg font-semibold text-geotapp-vibrant-green shadow-lg transition-all duration-300 hover:scale-105 hover:bg-gray-100"
            >
              Inizia la Prova Gratuita
            </a>
            <a
              href="#" // Placeholder for actual link
              className="rounded-full border-2 border-white px-8 py-3 text-lg font-semibold text-white transition-all duration-300 hover:bg-white hover:text-geotapp-vibrant-green"
            >
              Contattaci
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="w-full bg-gradient-to-r from-geotapp-blue-900 to-geotapp-blue-800 py-16 text-white">
        <div className="mx-auto max-w-6xl px-4 md:px-8">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-4">
            {/* Column 1: GeoTapp Info */}
            <div className="md:col-span-2">
              <h3 className="text-2xl font-bold text-geotapp-green-400 mb-4">GeoTapp</h3>
              <p className="text-geotapp-blue-100 mb-6 max-w-md leading-relaxed">
                La piattaforma SaaS che rivoluziona la gestione dei team sul campo. Oltre 500 aziende in Italia e Europa hanno già scelto GeoTapp per ottimizzare le loro operazioni e aumentare la produttività.
              </p>
              <div className="flex space-x-6 mb-6">
                <a href="#" className="text-geotapp-blue-200 hover:text-geotapp-green-400 transition-colors duration-300" aria-label="Seguici su Facebook">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                </a>
                <a href="#" className="text-geotapp-blue-200 hover:text-geotapp-green-400 transition-colors duration-300" aria-label="Seguici su Twitter">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/></svg>
                </a>
                <a href="#" className="text-geotapp-blue-200 hover:text-geotapp-green-400 transition-colors duration-300" aria-label="Seguici su LinkedIn">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                </a>
                <a href="#" className="text-geotapp-blue-200 hover:text-geotapp-green-400 transition-colors duration-300" aria-label="Seguici su Instagram">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12.017 0C8.396 0 7.609.034 6.298.154 4.985.275 4.043.597 3.263.988c-.8.39-1.48.99-2.147 1.657C.45 3.312.05 3.992 0 4.792c-.102 1.31-.135 2.098-.135 5.719s.034 4.409.135 5.719c.05.8.45 1.48.988 2.147.667.667 1.347 1.267 2.147 1.657.8.39 1.742.713 2.987.834C7.609 20.966 8.396 21 12.017 21s4.409-.034 5.719-.135c1.245-.121 2.187-.444 2.987-.834.8-.39 1.48-.99 2.147-1.657.667-.667 1.267-1.347 1.657-2.147.121-1.31.154-2.098.154-5.719s-.034-4.409-.154-5.719c-.05-.8-.45-1.48-.988-2.147-.667-.667-1.347-1.267-2.147-1.657-.8-.39-1.742-.713-2.987-.834C16.426.034 15.639 0 12.017 0zm0 1.838c3.532 0 3.953.013 5.349.077 1.29.059 1.99.267 2.455.443.6.228 1.027.5 1.478.95.45.45.722.878.95 1.478.176.465.384 1.165.443 2.455.064 1.396.077 1.817.077 5.349s-.013 3.953-.077 5.349c-.059 1.29-.267 1.99-.443 2.455-.228.6-.5 1.027-.95 1.478-.45.45-.878.722-1.478.95-.465.176-1.165.384-2.455.443-1.396.064-1.817.077-5.349.077s-3.953-.013-5.349-.077c-1.29-.059-1.99-.267-2.455-.443-.6-.228-1.027-.5-1.478-.95-.45-.45-.722-.878-.95-1.478-.176-.465-.384-1.165-.443-2.455-.064-1.396-.077-1.817-.077-5.349s.013-3.953.077-5.349c.059-1.29.267-1.99.443-2.455.228-.6.5-1.027.95-1.478.45-.45.878-.722 1.478-.95.465-.176 1.165-.384 2.455-.443 1.396-.064 1.817-.077 5.349-.077zm0 13.342a7.839 7.839 0 01-7.839-7.839 7.839 7.839 0 1115.678 0 7.839 7.839 0 01-7.839 7.839zm0-12.882a5.043 5.043 0 100 10.086 5.043 5.043 0 000-10.086zm8.068-1.837a1.864 1.864 0 11-3.728 0 1.864 1.864 0 013.728 0z"/></svg>
                </a>
              </div>
              <div className="text-geotapp-blue-200 text-sm">
                <p className="mb-2"><strong>Ufficio:</strong> Via Roma 123, Milano, Italia</p>
                <p className="mb-2"><strong>Email:</strong> <a href="mailto:info@geotapp.com" className="hover:text-geotapp-green-400 transition-colors">info@geotapp.com</a></p>
                <p><strong>Tel:</strong> <a href="tel:+39021234567" className="hover:text-geotapp-green-400 transition-colors">+39 02 123 4567</a></p>
              </div>
            </div>

            {/* Column 2: Products */}
            <div>
              <h3 className="text-lg font-semibold text-geotapp-green-400 mb-6">Prodotti</h3>
              <ul className="space-y-3">
                <li><a href="#features" className="text-geotapp-blue-200 hover:text-geotapp-green-400 transition-colors duration-300">Funzionalità</a></li>
                <li><a href="#pricing" className="text-geotapp-blue-200 hover:text-geotapp-green-400 transition-colors duration-300">Pricing</a></li>
                <li><a href="#" className="text-geotapp-blue-200 hover:text-geotapp-green-400 transition-colors duration-300">Integrazioni</a></li>
                <li><a href="#" className="text-geotapp-blue-200 hover:text-geotapp-green-400 transition-colors duration-300">API Documentation</a></li>
                <li><a href="#" className="text-geotapp-blue-200 hover:text-geotapp-green-400 transition-colors duration-300">Sicurezza</a></li>
              </ul>
            </div>

            {/* Column 3: Company */}
            <div>
              <h3 className="text-lg font-semibold text-geotapp-green-400 mb-6">Azienda</h3>
              <ul className="space-y-3">
                <li><a href="#" className="text-geotapp-blue-200 hover:text-geotapp-green-400 transition-colors duration-300">Chi Siamo</a></li>
                <li><a href="#" className="text-geotapp-blue-200 hover:text-geotapp-green-400 transition-colors duration-300">Team</a></li>
                <li><a href="#" className="text-geotapp-blue-200 hover:text-geotapp-green-400 transition-colors duration-300">Carriere</a></li>
                <li><a href="#" className="text-geotapp-blue-200 hover:text-geotapp-green-400 transition-colors duration-300">News</a></li>
                <li><a href="#contact" className="text-geotapp-blue-200 hover:text-geotapp-green-400 transition-colors duration-300">Contatti</a></li>
              </ul>
            </div>

            {/* Column 4: Resources */}
            <div>
              <h3 className="text-lg font-semibold text-geotapp-green-400 mb-6">Risorse</h3>
              <ul className="space-y-3">
                <li><a href="#" className="text-geotapp-blue-200 hover:text-geotapp-green-400 transition-colors duration-300">Centro Assistenza</a></li>
                <li><a href="#faq" className="text-geotapp-blue-200 hover:text-geotapp-green-400 transition-colors duration-300">FAQ</a></li>
                <li><a href="#" className="text-geotapp-blue-200 hover:text-geotapp-green-400 transition-colors duration-300">Blog</a></li>
                <li><a href="#" className="text-geotapp-blue-200 hover:text-geotapp-green-400 transition-colors duration-300">Case Study</a></li>
                <li><a href="#" className="text-geotapp-blue-200 hover:text-geotapp-green-400 transition-colors duration-300">Video Tutorial</a></li>
              </ul>
            </div>
          </div>

          <div className="mt-12 border-t border-geotapp-blue-700 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <p className="text-geotapp-blue-300 text-sm mb-4 md:mb-0">
                &copy; 2025 GeoTapp S.r.l. Tutti i diritti riservati. P.IVA 12345678901
              </p>
              <div className="flex flex-wrap gap-6 text-sm">
                <a href="#" className="text-geotapp-blue-300 hover:text-geotapp-green-400 transition-colors duration-300">Privacy Policy</a>
                <a href="#" className="text-geotapp-blue-300 hover:text-geotapp-green-400 transition-colors duration-300">Termini di Servizio</a>
                <a href="#" className="text-geotapp-blue-300 hover:text-geotapp-green-400 transition-colors duration-300">Cookie Policy</a>
                <a href="#" className="text-geotapp-blue-300 hover:text-geotapp-green-400 transition-colors duration-300">GDPR</a>
              </div>
            </div>
            <div className="mt-6 text-center text-geotapp-blue-400 text-xs">
              <p>Sviluppato con ❤️ in Italia • Certificato ISO 27001 • SOC 2 Type II Compliant</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
