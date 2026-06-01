const storageKeys = {
  user: "domera:user",
  booking: "domera:booking",
  language: "domera:language",
};
const bookingEmailEndpoint = "https://formsubmit.co/ajax/domera.cleaning@gmail.com";

const translations = {
  EN: {
    locale: "en-NL",
    htmlLang: "en",
    text: {
      "Home": "Home",
      "Services": "Services",
      "Pricing": "Pricing",
      "Book": "Book",
      "Contact": "Contact",
      "How it works": "How it works",
      "Book cleaning": "Book cleaning",
      "English": "English",
      "Dutch": "Dutch",
      "German": "German",
      "French": "French",
      "Spanish": "Spanish",
      "Ukrainian": "Ukrainian",
      "Russian": "Russian",
      "Premium home cleaning in Amsterdam": "Premium home cleaning in Amsterdam",
      "A cleaner home. A clearer mind.": "A cleaner home. A clearer mind.",
      "Reliable • English-speaking • Premium service": "Reliable • English-speaking • Premium service",
      "First visit includes a complimentary welcome offer.": "First visit includes a complimentary welcome offer.",
      "Your first visit includes a complimentary welcome offer.": "Your first visit includes a complimentary welcome offer.",
      "Get a quote": "Get a quote",
      "Trusted care": "Trusted care",
      "Why clients choose DOMERA": "Why clients choose DOMERA",
      "English-speaking cleaners": "English-speaking cleaners",
      "Clear communication before, during, and after each visit.": "Clear communication before, during, and after each visit.",
      "Carefully selected professionals": "Carefully selected professionals",
      "Reliable cleaners chosen for discretion, quality, and care.": "Reliable cleaners chosen for discretion, quality, and care.",
      "Eco-conscious products": "Eco-conscious products",
      "Thoughtful product choices for a calmer home environment.": "Thoughtful product choices for a calmer home environment.",
      "Flexible scheduling": "Flexible scheduling",
      "Preferred days and broad time slots that fit real life.": "Preferred days and broad time slots that fit real life.",
      "Secure online booking": "Secure online booking",
      "A simple booking flow with saved details for returning clients.": "A simple booking flow with saved details for returning clients.",
      "Consistent cleaning standards": "Consistent cleaning standards",
      "Every service follows the same calm, detailed DOMERA standard.": "Every service follows the same calm, detailed DOMERA standard.",
      "DOMERA Cleaning keeps Amsterdam homes calm, polished, and guest-ready with dependable service, clear communication, and careful attention to detail.": "DOMERA Cleaning keeps Amsterdam homes calm, polished, and guest-ready with dependable service, clear communication, and careful attention to detail.",
      "Our cleaning services": "Our cleaning services",
      "Premium care for every home": "Premium care for every home",
      "Choose a recurring subscription or a detailed one-off cleaning tailored to your space.": "Choose a recurring subscription or a detailed one-off cleaning tailored to your space.",
      "Subscription": "Subscription",
      "Regular Cleaning": "Regular Cleaning",
      "from €30/hour": "from €30/hour",
      "Weekly or bi-weekly home cleaning with a fixed schedule and the same cleaner when possible.": "Weekly or bi-weekly home cleaning with a fixed schedule and the same cleaner when possible.",
      "Fixed recurring schedule": "Fixed recurring schedule",
      "Ideal for maintaining a clean home": "Ideal for maintaining a clean home",
      "Simple English communication": "Simple English communication",
      "Short-stay": "Short-stay",
      "Airbnb Cleaning": "Airbnb Cleaning",
      "from €70 per visit": "from €70 per visit",
      "Fast turnover cleaning for short-term rental properties and guest-ready check-ins.": "Fast turnover cleaning for short-term rental properties and guest-ready check-ins.",
      "Same-day service when available": "Same-day service when available",
      "Optional linen change": "Optional linen change",
      "Restocking essentials": "Restocking essentials",
      "Detailed": "Detailed",
      "Deep Cleaning": "Deep Cleaning",
      "from €180": "from €180",
      "Intensive full-home cleaning for kitchens, bathrooms, and hard-to-reach areas.": "Intensive full-home cleaning for kitchens, bathrooms, and hard-to-reach areas.",
      "Kitchen deep clean": "Kitchen deep clean",
      "Bathroom sanitation": "Bathroom sanitation",
      "Ideal for first-time cleaning": "Ideal for first-time cleaning",
      "Moving": "Moving",
      "Move-in / Move-out": "Move-in / Move-out",
      "from €200": "from €200",
      "Full empty-apartment cleaning before moving in or after moving out.": "Full empty-apartment cleaning before moving in or after moving out.",
      "Inside cabinets, oven, fridge": "Inside cabinets, oven, fridge",
      "Inspection-ready focus": "Inspection-ready focus",
      "Helpful before key handover": "Helpful before key handover",
      "Extra services": "Extra services",
      "Add the details you need": "Add the details you need",
      "Window cleaning": "Window cleaning",
      "+€25": "+€25",
      "Ironing": "Ironing",
      "+€15": "+€15",
      "Laundry": "Laundry",
      "Inside fridge": "Inside fridge",
      "+€10": "+€10",
      "Inside oven": "Inside oven",
      "Inside cabinets": "Inside cabinets",
      "Subscription-based cleaning service": "Subscription-based cleaning service",
      "Simple monthly plans": "Simple monthly plans",
      "Lite Plan": "Lite Plan",
      "2 cleanings/month": "2 cleanings/month",
      "2.5 cleaning hours per visit": "2.5 cleaning hours per visit",
      "Bi-weekly frequency": "Bi-weekly frequency",
      "Standard booking support": "Standard booking support",
      "Choose Lite": "Choose Lite",
      "Most popular": "Most popular",
      "Pro Plan": "Pro Plan",
      "4 cleanings/month": "4 cleanings/month",
      "3 cleaning hours per visit": "3 cleaning hours per visit",
      "Weekly frequency": "Weekly frequency",
      "Priority booking": "Priority booking",
      "Choose Pro": "Choose Pro",
      "Booking takes a few minutes": "Booking takes a few minutes",
      "Choose service": "Choose service",
      "Select the cleaning type that matches your home.": "Select the cleaning type that matches your home.",
      "Apartment details": "Apartment details",
      "Enter size and rooms for a live time estimate.": "Enter size and rooms for a live time estimate.",
      "Date and time": "Date and time",
      "Pick a preferred date and broad time slot.": "Pick a preferred date and broad time slot.",
      "Confirm": "Confirm",
      "Login or continue as guest and send your request.": "Login or continue as guest and send your request.",
      "Build your booking": "Build your booking",
      "Service, apartment size, extras, date and contact details in one simple flow.": "Service, apartment size, extras, date and contact details in one simple flow.",
      "Step 1: Choose service": "Step 1: Choose service",
      "Regular": "Regular",
      "From €30/hour": "From €30/hour",
      "Airbnb": "Airbnb",
      "From €70 per visit": "From €70 per visit",
      "Deep": "Deep",
      "From €180": "From €180",
      "Move-in/out": "Move-in/out",
      "From €200": "From €200",
      "Step 2: Apartment details": "Step 2: Apartment details",
      "Apartment size (m²)": "Apartment size (m²)",
      "Rooms": "Rooms",
      "optional": "optional",
      "Estimated cleaning time: 3 hours": "Estimated cleaning time: 3 hours",
      "Estimated cleaning time:": "Estimated cleaning time:",
      "Final time may vary depending on apartment condition": "Final time may vary depending on apartment condition",
      "Step 3: Add extra services": "Step 3: Add extra services",
      "+€25, about 0.5h": "+€25, about 0.5h",
      "+€15, about 0.5h": "+€15, about 0.5h",
      "+€10, about 0.25h": "+€10, about 0.25h",
      "Step 4: Select date & time": "Step 4: Select date & time",
      "We will do our best to match your preferred time slot.": "We will do our best to match your preferred time slot.",
      "Morning": "Morning",
      "Midday": "Midday",
      "Afternoon": "Afternoon",
      "Morning (08:00 – 12:00)": "Morning (08:00 – 12:00)",
      "Midday (12:00 – 15:00)": "Midday (12:00 – 15:00)",
      "Afternoon (15:00 – 18:00)": "Afternoon (15:00 – 18:00)",
      "I’m flexible with time": "I’m flexible with time",
      "Prioritizes availability and may improve booking speed.": "Prioritizes availability and may improve booking speed.",
      "Step 5: Contact details": "Step 5: Contact details",
      "Name": "Name",
      "Email": "Email",
      "Phone": "Phone",
      "Address": "Address",
      "Notes": "Notes",
      "How should we contact you?": "How should we contact you?",
      "Choose the easiest way for us to confirm your booking and arrival time.": "Choose the easiest way for us to confirm your booking and arrival time.",
      "Email address": "Email address",
      "WhatsApp": "WhatsApp",
      "WhatsApp number": "WhatsApp number",
      "Phone call": "Phone call",
      "Phone number": "Phone number",
      "Preferred contact:": "Preferred contact:",
      "Preferred contact method:": "Preferred contact method:",
      "Preferred contact details:": "Preferred contact details:",
      "Simple & secure payment": "Simple & secure payment",
      "Once your booking is confirmed, you’ll receive a secure payment link by email or WhatsApp.": "Once your booking is confirmed, you’ll receive a secure payment link by email or WhatsApp.",
      "Designed to be quick, simple and stress-free.": "Designed to be quick, simple and stress-free.",
      "Accepted payment methods": "Accepted payment methods",
      "Apple Pay": "Apple Pay",
      "Visa": "Visa",
      "Mastercard": "Mastercard",
      "Payment methods: iDEAL, Apple Pay, Credit & Debit Cards": "Payment methods: iDEAL, Apple Pay, Credit & Debit Cards",
      "your@email.com": "your@email.com",
      "+31 6 12345678": "+31 6 12345678",
      "Anything we should know? Access instructions, pets, priorities...": "Anything we should know? Access instructions, pets, priorities...",
      "Save your details for faster future bookings": "Save your details for faster future bookings",
      "Optional convenience for returning DOMERA clients. You can continue as a guest.": "Optional convenience for returning DOMERA clients. You can continue as a guest.",
      "Login / Register": "Login / Register",
      "Continue with email": "Continue with email",
      "Continue as guest": "Continue as guest",
      "Back": "Back",
      "Continue booking": "Continue booking",
      "Request booking": "Request booking",
      "Sending request...": "Sending request...",
      "Your request has been received. We’ll contact you shortly.": "Your request has been received. We’ll contact you shortly.",
      "We could not send your booking request automatically. Please try again or message us on WhatsApp.": "We could not send your booking request automatically. Please try again or message us on WhatsApp.",
      "Booking estimate": "Booking estimate",
      "Service:": "Service:",
      "Apartment:": "Apartment:",
      "Estimated hours:": "Estimated hours:",
      "Cleaning minimum:": "Cleaning minimum:",
      "Cleaning:": "Cleaning:",
      "Extras:": "Extras:",
      "Date:": "Date:",
      "Preferred time:": "Preferred time:",
      "Total:": "Total:",
      "Status:": "Status:",
      "Not selected": "Not selected",
      "No extras": "No extras",
      "No notes": "No notes",
      "flexible": "flexible",
      "Guest checkout available": "Guest checkout available",
      "Continuing as guest": "Continuing as guest",
      "Logged in as": "Logged in as",
      "Booking requested for": "Booking requested for",
      "Guest booking requested": "Guest booking requested",
      "Login available before confirmation": "Login available before confirmation",
      "Modern Amsterdam living": "Modern Amsterdam living",
      "Designed for modern Amsterdam living": "Designed for modern Amsterdam living",
      "For expats": "For expats",
      "Reliable English-speaking cleaning with effortless communication.": "Reliable English-speaking cleaning with effortless communication.",
      "For Airbnb hosts": "For Airbnb hosts",
      "Consistent turnovers and guest-ready presentation.": "Consistent turnovers and guest-ready presentation.",
      "For busy professionals": "For busy professionals",
      "A calmer home without sacrificing your time.": "A calmer home without sacrificing your time.",
      "Welcome offer": "Welcome offer",
      "Book your cleaning today": "Book your cleaning today",
      "Tell us about your home or rental, and we will confirm the best plan and available times.": "Tell us about your home or rental, and we will confirm the best plan and available times.",
      "Start booking": "Start booking",
      "Contact us": "Contact us",
      "Instagram: domera.nl": "Instagram: domera.nl",
      "WhatsApp: +31 6 15466593": "WhatsApp: +31 6 15466593",
      "Easy WhatsApp booking": "Easy WhatsApp booking",
      "Trusted by Amsterdam homes": "Trusted by Amsterdam homes",
      "Fast communication, careful cleaning, premium service.": "Fast communication, careful cleaning, premium service.",
      "Book now": "Book now",
      "Questions? Message us.": "Questions? Message us.",
      "Close": "Close",
      "Account": "Account",
      "Login or register": "Login or register",
      "Login": "Login",
      "Register": "Register",
      "Password": "Password",
      "Continue with email": "Continue with email",
      "Continue with Google": "Continue with Google",
      "Use email or Google to continue.": "Use email or Google to continue.",
      "Signed in as": "Signed in as",
      "Google account connected for this frontend flow.": "Google account connected for this frontend flow.",
      "Premium cleaning for expats and Airbnb hosts in Amsterdam.": "Premium cleaning for expats and Airbnb hosts in Amsterdam.",
      "Available": "Available",
      "Limited availability": "Limited availability",
      "hour": "hour",
      "hours": "hours",
      "Your name": "Your name",
      "name@example.com": "name@example.com",
      "Street, house number, postcode": "Street, house number, postcode",
      "Minimum 8 characters": "Minimum 8 characters",
      "Select language": "Select language",
      "Available cleaning dates": "Available cleaning dates",
      "Questions? Message us on WhatsApp": "Questions? Message us on WhatsApp",
      "Close login": "Close login",
    },
  },
  NL: {
    locale: "nl-NL",
    htmlLang: "nl",
    text: {
      "Home": "Home",
      "Services": "Diensten",
      "Pricing": "Prijzen",
      "Book": "Boeken",
      "Contact": "Contact",
      "How it works": "Zo werkt het",
      "Book cleaning": "Schoonmaak boeken",
      "English": "Engels",
      "Dutch": "Nederlands",
      "German": "Duits",
      "French": "Frans",
      "Spanish": "Spaans",
      "Ukrainian": "Oekraïens",
      "Russian": "Russisch",
      "Premium home cleaning in Amsterdam": "Premium woningschoonmaak in Amsterdam",
      "A cleaner home. A clearer mind.": "Een schoner huis. Meer rust in je hoofd.",
      "Reliable • English-speaking • Premium service": "Betrouwbaar • Engelstalig • Premium service",
      "Get a quote": "Vraag offerte aan",
      "Trusted care": "Vertrouwde zorg",
      "Why clients choose DOMERA": "Waarom klanten voor DOMERA kiezen",
      "English-speaking cleaners": "Engelstalige schoonmakers",
      "Clear communication before, during, and after each visit.": "Heldere communicatie voor, tijdens en na elk bezoek.",
      "Carefully selected professionals": "Zorgvuldig geselecteerde professionals",
      "Reliable cleaners chosen for discretion, quality, and care.": "Betrouwbare schoonmakers gekozen op discretie, kwaliteit en zorg.",
      "Eco-conscious products": "Milieubewuste producten",
      "Thoughtful product choices for a calmer home environment.": "Zorgvuldige productkeuzes voor een rustigere woonomgeving.",
      "Flexible scheduling": "Flexibele planning",
      "Preferred days and broad time slots that fit real life.": "Voorkeursdagen en ruime tijdvakken die passen bij het dagelijks leven.",
      "Secure online booking": "Veilig online boeken",
      "A simple booking flow with saved details for returning clients.": "Een eenvoudige boeking met opgeslagen gegevens voor terugkerende klanten.",
      "Consistent cleaning standards": "Constante schoonmaakstandaard",
      "Every service follows the same calm, detailed DOMERA standard.": "Elke service volgt dezelfde rustige, nauwkeurige DOMERA-standaard.",
      "DOMERA Cleaning keeps Amsterdam homes calm, polished, and guest-ready with dependable service, clear communication, and careful attention to detail.": "DOMERA Cleaning houdt Amsterdamse woningen rustig, verzorgd en gastklaar met betrouwbare service, heldere communicatie en aandacht voor detail.",
      "Our cleaning services": "Onze schoonmaakdiensten",
      "Premium care for every home": "Premium zorg voor iedere woning",
      "Choose a recurring subscription or a detailed one-off cleaning tailored to your space.": "Kies een terugkerend abonnement of een grondige eenmalige schoonmaak op maat.",
      "Subscription": "Abonnement",
      "Regular Cleaning": "Reguliere schoonmaak",
      "from €30/hour": "vanaf €30/uur",
      "Weekly or bi-weekly home cleaning with a fixed schedule and the same cleaner when possible.": "Wekelijkse of tweewekelijkse schoonmaak met een vaste planning en waar mogelijk dezelfde cleaner.",
      "Fixed recurring schedule": "Vaste terugkerende planning",
      "Ideal for maintaining a clean home": "Ideaal om je huis schoon te houden",
      "Simple English communication": "Eenvoudige communicatie in het Engels",
      "Short-stay": "Short-stay",
      "Airbnb Cleaning": "Airbnb schoonmaak",
      "from €70 per visit": "vanaf €70 per bezoek",
      "Fast turnover cleaning for short-term rental properties and guest-ready check-ins.": "Snelle turnovers voor short-stay woningen en gastklare check-ins.",
      "Same-day service when available": "Service op dezelfde dag indien beschikbaar",
      "Optional linen change": "Optionele linnengoedwissel",
      "Restocking essentials": "Aanvullen van essentials",
      "Detailed": "Grondig",
      "Deep Cleaning": "Diepe schoonmaak",
      "from €180": "vanaf €180",
      "Intensive full-home cleaning for kitchens, bathrooms, and hard-to-reach areas.": "Intensieve schoonmaak van de hele woning, inclusief keuken, badkamer en moeilijk bereikbare plekken.",
      "Kitchen deep clean": "Grondige keukenreiniging",
      "Bathroom sanitation": "Badkamer sanitair reinigen",
      "Ideal for first-time cleaning": "Ideaal voor een eerste schoonmaak",
      "Moving": "Verhuizen",
      "Move-in / Move-out": "Verhuis schoonmaak",
      "from €200": "vanaf €200",
      "Full empty-apartment cleaning before moving in or after moving out.": "Volledige schoonmaak van een lege woning voor of na de verhuizing.",
      "Inside cabinets, oven, fridge": "Binnenkant kasten, oven en koelkast",
      "Inspection-ready focus": "Focus op inspectieklare oplevering",
      "Helpful before key handover": "Handig voor sleuteloverdracht",
      "Extra services": "Extra diensten",
      "Add the details you need": "Voeg toe wat je nodig hebt",
      "Window cleaning": "Ramen wassen",
      "Ironing": "Strijken",
      "Laundry": "Wassen",
      "Inside fridge": "Binnenkant koelkast",
      "Inside oven": "Binnenkant oven",
      "Inside cabinets": "Binnenkant kasten",
      "Subscription-based cleaning service": "Schoonmaakservice op abonnementsbasis",
      "Simple monthly plans": "Eenvoudige maandplannen",
      "Lite Plan": "Lite Plan",
      "2 cleanings/month": "2 schoonmaken/maand",
      "2.5 cleaning hours per visit": "2,5 schoonmaakuren per bezoek",
      "Bi-weekly frequency": "Tweewekelijkse frequentie",
      "Standard booking support": "Standaard boekingssupport",
      "Choose Lite": "Kies Lite",
      "Most popular": "Meest gekozen",
      "Pro Plan": "Pro Plan",
      "4 cleanings/month": "4 schoonmaken/maand",
      "3 cleaning hours per visit": "3 schoonmaakuren per bezoek",
      "Weekly frequency": "Wekelijkse frequentie",
      "Priority booking": "Prioriteit bij boeken",
      "Choose Pro": "Kies Pro",
      "Booking takes a few minutes": "Boeken duurt maar een paar minuten",
      "Choose service": "Kies dienst",
      "Select the cleaning type that matches your home.": "Selecteer de schoonmaak die past bij je woning.",
      "Apartment details": "Woninggegevens",
      "Enter size and rooms for a live time estimate.": "Vul grootte en kamers in voor een directe tijdsinschatting.",
      "Date and time": "Datum en tijd",
      "Pick a preferred date and broad time slot.": "Kies een voorkeursdatum en ruim tijdvak.",
      "Confirm": "Bevestigen",
      "Login or continue as guest and send your request.": "Log in of ga verder als gast en verstuur je aanvraag.",
      "Build your booking": "Stel je boeking samen",
      "Service, apartment size, extras, date and contact details in one simple flow.": "Dienst, woninggrootte, extra’s, datum en contactgegevens in één eenvoudige flow.",
      "Step 1: Choose service": "Stap 1: Kies dienst",
      "Regular": "Regulier",
      "From €30/hour": "Vanaf €30/uur",
      "Airbnb": "Airbnb",
      "From €70 per visit": "Vanaf €70 per bezoek",
      "Deep": "Diep",
      "From €180": "Vanaf €180",
      "Move-in/out": "Verhuizen",
      "From €200": "Vanaf €200",
      "Step 2: Apartment details": "Stap 2: Woninggegevens",
      "Apartment size (m²)": "Woninggrootte (m²)",
      "Rooms": "Kamers",
      "optional": "optioneel",
      "Estimated cleaning time: 3 hours": "Geschatte schoonmaaktijd: 3 uur",
      "Estimated cleaning time:": "Geschatte schoonmaaktijd:",
      "Final time may vary depending on apartment condition": "De uiteindelijke tijd kan variëren afhankelijk van de staat van de woning",
      "Step 3: Add extra services": "Stap 3: Voeg extra diensten toe",
      "+€25, about 0.5h": "+€25, ongeveer 0,5u",
      "+€15, about 0.5h": "+€15, ongeveer 0,5u",
      "+€10, about 0.25h": "+€10, ongeveer 0,25u",
      "Step 4: Select date & time": "Stap 4: Kies datum en tijd",
      "We will do our best to match your preferred time slot.": "We doen ons best om je voorkeursmoment te reserveren.",
      "Morning": "Ochtend",
      "Midday": "Middag",
      "Afternoon": "Namiddag",
      "Morning (08:00 – 12:00)": "Ochtend (08:00 – 12:00)",
      "Midday (12:00 – 15:00)": "Middag (12:00 – 15:00)",
      "Afternoon (15:00 – 18:00)": "Namiddag (15:00 – 18:00)",
      "I’m flexible with time": "Ik ben flexibel met tijd",
      "Prioritizes availability and may improve booking speed.": "Geeft voorrang aan beschikbaarheid en kan sneller boeken mogelijk maken.",
      "Step 5: Contact details": "Stap 5: Contactgegevens",
      "Name": "Naam",
      "Email": "E-mail",
      "Phone": "Telefoon",
      "Address": "Adres",
      "Login / Register": "Inloggen / registreren",
      "Continue as guest": "Ga verder als gast",
      "Back": "Terug",
      "Continue booking": "Boeking voortzetten",
      "Request booking": "Boeking aanvragen",
      "Booking estimate": "Boekingsindicatie",
      "Service:": "Dienst:",
      "Apartment:": "Woning:",
      "Estimated hours:": "Geschatte uren:",
      "Cleaning minimum:": "Minimum schoonmaak:",
      "Cleaning:": "Schoonmaak:",
      "Extras:": "Extra’s:",
      "Date:": "Datum:",
      "Preferred time:": "Voorkeurstijd:",
      "Total:": "Totaal:",
      "Status:": "Status:",
      "Not selected": "Niet geselecteerd",
      "flexible": "flexibel",
      "Guest checkout available": "Boeken als gast is mogelijk",
      "Continuing as guest": "Je gaat verder als gast",
      "Logged in as": "Ingelogd als",
      "Booking requested for": "Boeking aangevraagd voor",
      "Guest booking requested": "Gastboeking aangevraagd",
      "Login available before confirmation": "Inloggen kan voor bevestiging",
      "Modern Amsterdam living": "Modern wonen in Amsterdam",
      "Designed for modern Amsterdam living": "Ontworpen voor modern wonen in Amsterdam",
      "For expats": "Voor expats",
      "Reliable English-speaking cleaning with effortless communication.": "Betrouwbare Engelstalige schoonmaak met moeiteloze communicatie.",
      "For Airbnb hosts": "Voor Airbnb-hosts",
      "Consistent turnovers and guest-ready presentation.": "Constante turnovers en een gastklare presentatie.",
      "For busy professionals": "Voor drukke professionals",
      "A calmer home without sacrificing your time.": "Een rustiger huis zonder je tijd op te offeren.",
      "Welcome offer": "Welkomstaanbod",
      "Book your cleaning today": "Boek vandaag je schoonmaak",
      "Tell us about your home or rental, and we will confirm the best plan and available times.": "Vertel ons over je woning of verhuur, dan bevestigen wij het beste plan en beschikbare tijden.",
      "Start booking": "Start boeking",
      "Contact us": "Contacteer ons",
      "Instagram: domera.nl": "Instagram: domera.nl",
      "Book now": "Boek nu",
      "Questions? Message us.": "Vragen? Stuur ons een bericht.",
      "Close": "Sluiten",
      "Account": "Account",
      "Login or register": "Inloggen of registreren",
      "Login": "Inloggen",
      "Register": "Registreren",
      "Password": "Wachtwoord",
      "Continue with email": "Verder met e-mail",
      "Continue with Google": "Verder met Google",
      "Use email or Google to continue.": "Gebruik e-mail of Google om verder te gaan.",
      "Signed in as": "Ingelogd als",
      "Google account connected for this frontend flow.": "Google-account gekoppeld voor deze frontend-flow.",
      "Premium cleaning for expats and Airbnb hosts in Amsterdam.": "Premium schoonmaak voor expats en Airbnb-hosts in Amsterdam.",
      "Available": "Beschikbaar",
      "Limited availability": "Beperkt beschikbaar",
      "hour": "uur",
      "hours": "uur",
      "Your name": "Je naam",
      "Street, house number, postcode": "Straat, huisnummer, postcode",
      "Minimum 8 characters": "Minimaal 8 tekens",
      "Select language": "Kies taal",
      "Available cleaning dates": "Beschikbare schoonmaakdatums",
      "Questions? Message us on WhatsApp": "Vragen? Stuur ons een WhatsApp-bericht",
      "Close login": "Login sluiten",
    },
  },
  DE: {
    locale: "de-DE",
    htmlLang: "de",
    text: {
      "Home": "Home",
      "Services": "Services",
      "Pricing": "Preise",
      "Book": "Buchen",
      "Contact": "Kontakt",
      "How it works": "So funktioniert es",
      "Book cleaning": "Reinigung buchen",
      "English": "Englisch",
      "Dutch": "Niederländisch",
      "German": "Deutsch",
      "French": "Französisch",
      "Spanish": "Spanisch",
      "Ukrainian": "Ukrainisch",
      "Russian": "Russisch",
      "Premium home cleaning in Amsterdam": "Premium-Hausreinigung in Amsterdam",
      "A cleaner home. A clearer mind.": "Ein saubereres Zuhause. Ein klarerer Kopf.",
      "Reliable • English-speaking • Premium service": "Zuverlässig • Englischsprachig • Premium-Service",
      "Get a quote": "Angebot erhalten",
      "Trusted care": "Vertrauensvolle Betreuung",
      "Why clients choose DOMERA": "Warum Kunden DOMERA wählen",
      "English-speaking cleaners": "Englischsprachige Reinigungskräfte",
      "Clear communication before, during, and after each visit.": "Klare Kommunikation vor, während und nach jedem Besuch.",
      "Carefully selected professionals": "Sorgfältig ausgewählte Profis",
      "Reliable cleaners chosen for discretion, quality, and care.": "Zuverlässige Reinigungskräfte, ausgewählt für Diskretion, Qualität und Sorgfalt.",
      "Eco-conscious products": "Umweltbewusste Produkte",
      "Thoughtful product choices for a calmer home environment.": "Durchdachte Produktauswahl für ein ruhigeres Wohngefühl.",
      "Flexible scheduling": "Flexible Terminplanung",
      "Preferred days and broad time slots that fit real life.": "Wunschtage und großzügige Zeitfenster, die in den Alltag passen.",
      "Secure online booking": "Sichere Online-Buchung",
      "A simple booking flow with saved details for returning clients.": "Ein einfacher Buchungsablauf mit gespeicherten Daten für Stammkunden.",
      "Consistent cleaning standards": "Konstante Reinigungsstandards",
      "Every service follows the same calm, detailed DOMERA standard.": "Jeder Service folgt demselben ruhigen, detailgenauen DOMERA-Standard.",
      "DOMERA Cleaning keeps Amsterdam homes calm, polished, and guest-ready with dependable service, clear communication, and careful attention to detail.": "DOMERA Cleaning hält Amsterdamer Wohnungen ruhig, gepflegt und gastbereit mit zuverlässigem Service, klarer Kommunikation und Liebe zum Detail.",
      "Our cleaning services": "Unsere Reinigungsservices",
      "Premium care for every home": "Premium-Pflege für jedes Zuhause",
      "Choose a recurring subscription or a detailed one-off cleaning tailored to your space.": "Wählen Sie ein regelmäßiges Abo oder eine gründliche einmalige Reinigung, abgestimmt auf Ihre Wohnung.",
      "Subscription": "Abo",
      "Regular Cleaning": "Regelmäßige Reinigung",
      "from €30/hour": "ab €30/Stunde",
      "Weekly or bi-weekly home cleaning with a fixed schedule and the same cleaner when possible.": "Wöchentliche oder zweiwöchentliche Reinigung mit festem Termin und möglichst derselben Reinigungskraft.",
      "Fixed recurring schedule": "Fester wiederkehrender Termin",
      "Ideal for maintaining a clean home": "Ideal, um ein sauberes Zuhause zu erhalten",
      "Simple English communication": "Einfache Kommunikation auf Englisch",
      "Short-stay": "Kurzzeitvermietung",
      "Airbnb Cleaning": "Airbnb-Reinigung",
      "from €70 per visit": "ab €70 pro Besuch",
      "Fast turnover cleaning for short-term rental properties and guest-ready check-ins.": "Schnelle Turnover-Reinigung für Kurzzeitvermietungen und gastbereite Check-ins.",
      "Same-day service when available": "Service am selben Tag nach Verfügbarkeit",
      "Optional linen change": "Optionaler Wäschewechsel",
      "Restocking essentials": "Auffüllen wichtiger Basics",
      "Detailed": "Gründlich",
      "Deep Cleaning": "Grundreinigung",
      "from €180": "ab €180",
      "Intensive full-home cleaning for kitchens, bathrooms, and hard-to-reach areas.": "Intensive Komplettreinigung für Küche, Bad und schwer erreichbare Bereiche.",
      "Kitchen deep clean": "Gründliche Küchenreinigung",
      "Bathroom sanitation": "Sanitäre Badreinigung",
      "Ideal for first-time cleaning": "Ideal für die erste Reinigung",
      "Moving": "Umzug",
      "Move-in / Move-out": "Einzugs- / Auszugsreinigung",
      "from €200": "ab €200",
      "Full empty-apartment cleaning before moving in or after moving out.": "Vollständige Reinigung leerer Wohnungen vor dem Einzug oder nach dem Auszug.",
      "Inside cabinets, oven, fridge": "Innenreinigung von Schränken, Ofen und Kühlschrank",
      "Inspection-ready focus": "Fokus auf abnahmebereiten Zustand",
      "Helpful before key handover": "Hilfreich vor der Schlüsselübergabe",
      "Extra services": "Zusatzleistungen",
      "Add the details you need": "Fügen Sie hinzu, was Sie brauchen",
      "Window cleaning": "Fensterreinigung",
      "Ironing": "Bügeln",
      "Laundry": "Wäsche",
      "Inside fridge": "Kühlschrank innen",
      "Inside oven": "Ofen innen",
      "Inside cabinets": "Schränke innen",
      "Subscription-based cleaning service": "Reinigungsservice im Abo",
      "Simple monthly plans": "Einfache Monatspläne",
      "Lite Plan": "Lite Plan",
      "2 cleanings/month": "2 Reinigungen/Monat",
      "2.5 cleaning hours per visit": "2,5 Reinigungsstunden pro Besuch",
      "Bi-weekly frequency": "Zweiwöchentliche Frequenz",
      "Standard booking support": "Standard-Buchungssupport",
      "Choose Lite": "Lite wählen",
      "Most popular": "Am beliebtesten",
      "Pro Plan": "Pro Plan",
      "4 cleanings/month": "4 Reinigungen/Monat",
      "3 cleaning hours per visit": "3 Reinigungsstunden pro Besuch",
      "Weekly frequency": "Wöchentliche Frequenz",
      "Priority booking": "Priorisierte Buchung",
      "Choose Pro": "Pro wählen",
      "Booking takes a few minutes": "Die Buchung dauert nur wenige Minuten",
      "Choose service": "Service wählen",
      "Select the cleaning type that matches your home.": "Wählen Sie die Reinigung, die zu Ihrem Zuhause passt.",
      "Apartment details": "Wohnungsdetails",
      "Enter size and rooms for a live time estimate.": "Geben Sie Größe und Zimmer ein für eine direkte Zeitschätzung.",
      "Date and time": "Datum und Zeit",
      "Pick a preferred date and broad time slot.": "Wählen Sie ein Wunschdatum und ein breites Zeitfenster.",
      "Confirm": "Bestätigen",
      "Login or continue as guest and send your request.": "Einloggen oder als Gast fortfahren und Anfrage senden.",
      "Build your booking": "Buchung zusammenstellen",
      "Service, apartment size, extras, date and contact details in one simple flow.": "Service, Wohnungsgröße, Extras, Datum und Kontaktdaten in einem einfachen Ablauf.",
      "Step 1: Choose service": "Schritt 1: Service wählen",
      "Regular": "Regelmäßig",
      "From €30/hour": "Ab €30/Stunde",
      "Airbnb": "Airbnb",
      "From €70 per visit": "Ab €70 pro Besuch",
      "Deep": "Grundreinigung",
      "From €180": "Ab €180",
      "Move-in/out": "Ein-/Auszug",
      "From €200": "Ab €200",
      "Step 2: Apartment details": "Schritt 2: Wohnungsdetails",
      "Apartment size (m²)": "Wohnungsgröße (m²)",
      "Rooms": "Zimmer",
      "optional": "optional",
      "Estimated cleaning time: 3 hours": "Geschätzte Reinigungszeit: 3 Stunden",
      "Estimated cleaning time:": "Geschätzte Reinigungszeit:",
      "Final time may vary depending on apartment condition": "Die endgültige Zeit kann je nach Zustand der Wohnung variieren",
      "Step 3: Add extra services": "Schritt 3: Zusatzleistungen hinzufügen",
      "+€25, about 0.5h": "+€25, ca. 0,5 Std.",
      "+€15, about 0.5h": "+€15, ca. 0,5 Std.",
      "+€10, about 0.25h": "+€10, ca. 0,25 Std.",
      "Step 4: Select date & time": "Schritt 4: Datum und Zeit wählen",
      "We will do our best to match your preferred time slot.": "Wir bemühen uns, Ihr bevorzugtes Zeitfenster zu ermöglichen.",
      "Morning": "Vormittag",
      "Midday": "Mittag",
      "Afternoon": "Nachmittag",
      "Morning (08:00 – 12:00)": "Vormittag (08:00 – 12:00)",
      "Midday (12:00 – 15:00)": "Mittag (12:00 – 15:00)",
      "Afternoon (15:00 – 18:00)": "Nachmittag (15:00 – 18:00)",
      "I’m flexible with time": "Ich bin zeitlich flexibel",
      "Prioritizes availability and may improve booking speed.": "Priorisiert Verfügbarkeit und kann die Buchung beschleunigen.",
      "Step 5: Contact details": "Schritt 5: Kontaktdaten",
      "Name": "Name",
      "Email": "E-Mail",
      "Phone": "Telefon",
      "Address": "Adresse",
      "Login / Register": "Einloggen / Registrieren",
      "Continue as guest": "Als Gast fortfahren",
      "Back": "Zurück",
      "Continue booking": "Buchung fortsetzen",
      "Request booking": "Buchung anfragen",
      "Booking estimate": "Buchungsübersicht",
      "Service:": "Service:",
      "Apartment:": "Wohnung:",
      "Estimated hours:": "Geschätzte Stunden:",
      "Cleaning minimum:": "Mindestpreis Reinigung:",
      "Cleaning:": "Reinigung:",
      "Extras:": "Extras:",
      "Date:": "Datum:",
      "Preferred time:": "Wunschzeit:",
      "Total:": "Gesamt:",
      "Status:": "Status:",
      "Not selected": "Nicht ausgewählt",
      "flexible": "flexibel",
      "Guest checkout available": "Buchung als Gast möglich",
      "Continuing as guest": "Fortfahren als Gast",
      "Logged in as": "Eingeloggt als",
      "Booking requested for": "Buchung angefragt für",
      "Guest booking requested": "Gastbuchung angefragt",
      "Login available before confirmation": "Login vor Bestätigung möglich",
      "Modern Amsterdam living": "Modernes Leben in Amsterdam",
      "Designed for modern Amsterdam living": "Entworfen für modernes Leben in Amsterdam",
      "For expats": "Für Expats",
      "Reliable English-speaking cleaning with effortless communication.": "Zuverlässige englischsprachige Reinigung mit müheloser Kommunikation.",
      "For Airbnb hosts": "Für Airbnb-Hosts",
      "Consistent turnovers and guest-ready presentation.": "Konstante Turnovers und gastbereite Präsentation.",
      "For busy professionals": "Für vielbeschäftigte Berufstätige",
      "A calmer home without sacrificing your time.": "Ein ruhigeres Zuhause, ohne Ihre Zeit zu opfern.",
      "Welcome offer": "Willkommensangebot",
      "Book your cleaning today": "Buchen Sie Ihre Reinigung heute",
      "Tell us about your home or rental, and we will confirm the best plan and available times.": "Erzählen Sie uns von Ihrer Wohnung oder Vermietung, und wir bestätigen den besten Plan und verfügbare Zeiten.",
      "Start booking": "Buchung starten",
      "Contact us": "Kontaktieren Sie uns",
      "Book now": "Jetzt buchen",
      "Questions? Message us.": "Fragen? Schreiben Sie uns.",
      "Close": "Schließen",
      "Account": "Konto",
      "Login or register": "Einloggen oder registrieren",
      "Login": "Einloggen",
      "Register": "Registrieren",
      "Password": "Passwort",
      "Continue with email": "Mit E-Mail fortfahren",
      "Continue with Google": "Mit Google fortfahren",
      "Use email or Google to continue.": "Nutzen Sie E-Mail oder Google, um fortzufahren.",
      "Signed in as": "Eingeloggt als",
      "Google account connected for this frontend flow.": "Google-Konto für diesen Frontend-Ablauf verbunden.",
      "Premium cleaning for expats and Airbnb hosts in Amsterdam.": "Premium-Reinigung für Expats und Airbnb-Hosts in Amsterdam.",
      "Available": "Verfügbar",
      "Limited availability": "Begrenzte Verfügbarkeit",
      "hour": "Stunde",
      "hours": "Stunden",
      "Your name": "Ihr Name",
      "Street, house number, postcode": "Straße, Hausnummer, Postleitzahl",
      "Minimum 8 characters": "Mindestens 8 Zeichen",
      "Select language": "Sprache auswählen",
      "Available cleaning dates": "Verfügbare Reinigungstermine",
      "Questions? Message us on WhatsApp": "Fragen? Schreiben Sie uns auf WhatsApp",
      "Close login": "Login schließen",
    },
  },
};

const extraTranslations = {
  FR: {
    locale: "fr-FR",
    htmlLang: "fr",
    text: {
      "Home": "Accueil", "Services": "Services", "Pricing": "Tarifs", "Book": "Réserver", "Contact": "Contact", "How it works": "Fonctionnement", "Book cleaning": "Réserver un nettoyage",
      "English": "Anglais", "Dutch": "Néerlandais", "German": "Allemand", "French": "Français", "Spanish": "Espagnol", "Ukrainian": "Ukrainien", "Russian": "Russe",
      "Premium home cleaning in Amsterdam": "Nettoyage premium à domicile à Amsterdam", "A cleaner home. A clearer mind.": "Une maison plus propre. Un esprit plus clair.", "Reliable • English-speaking • Premium service": "Fiable • Anglophone • Service premium", "Get a quote": "Demander un devis",
      "Trusted care": "Soin de confiance", "Why clients choose DOMERA": "Pourquoi les clients choisissent DOMERA", "English-speaking cleaners": "Agents anglophones", "Clear communication before, during, and after each visit.": "Communication claire avant, pendant et après chaque visite.", "Carefully selected professionals": "Professionnels soigneusement sélectionnés", "Reliable cleaners chosen for discretion, quality, and care.": "Agents fiables choisis pour leur discrétion, leur qualité et leur soin.", "Eco-conscious products": "Produits écoresponsables", "Thoughtful product choices for a calmer home environment.": "Des produits choisis avec soin pour un intérieur plus apaisé.", "Flexible scheduling": "Planning flexible", "Preferred days and broad time slots that fit real life.": "Jours préférés et larges créneaux adaptés à votre quotidien.", "Secure online booking": "Réservation en ligne sécurisée", "A simple booking flow with saved details for returning clients.": "Un parcours simple avec coordonnées enregistrées pour les clients réguliers.", "Consistent cleaning standards": "Standards de nettoyage constants", "Every service follows the same calm, detailed DOMERA standard.": "Chaque service suit le même standard DOMERA, calme et précis.",
      "DOMERA Cleaning keeps Amsterdam homes calm, polished, and guest-ready with dependable service, clear communication, and careful attention to detail.": "DOMERA Cleaning garde les maisons d’Amsterdam calmes, soignées et prêtes à accueillir, avec un service fiable, une communication claire et une attention précise aux détails.",
      "Our cleaning services": "Nos services de nettoyage", "Premium care for every home": "Un soin premium pour chaque maison", "Choose a recurring subscription or a detailed one-off cleaning tailored to your space.": "Choisissez un abonnement régulier ou un nettoyage ponctuel détaillé, adapté à votre espace.",
      "Subscription": "Abonnement", "Regular Cleaning": "Nettoyage régulier", "from €30/hour": "à partir de 30 €/heure", "Weekly or bi-weekly home cleaning with a fixed schedule and the same cleaner when possible.": "Nettoyage hebdomadaire ou bimensuel avec planning fixe et, si possible, le même agent.", "Fixed recurring schedule": "Planning fixe et récurrent", "Ideal for maintaining a clean home": "Idéal pour garder une maison propre", "Simple English communication": "Communication simple en anglais",
      "Short-stay": "Court séjour", "Airbnb Cleaning": "Nettoyage Airbnb", "from €70 per visit": "à partir de 70 € par visite", "Fast turnover cleaning for short-term rental properties and guest-ready check-ins.": "Nettoyage rapide pour locations courte durée et arrivées prêtes pour les invités.", "Same-day service when available": "Service le jour même selon disponibilité", "Optional linen change": "Changement de linge en option", "Restocking essentials": "Réassort des essentiels",
      "Detailed": "Détaillé", "Deep Cleaning": "Nettoyage en profondeur", "from €180": "à partir de 180 €", "Intensive full-home cleaning for kitchens, bathrooms, and hard-to-reach areas.": "Nettoyage intensif de toute la maison, cuisine, salle de bain et zones difficiles d’accès incluses.", "Kitchen deep clean": "Nettoyage approfondi de la cuisine", "Bathroom sanitation": "Assainissement de la salle de bain", "Ideal for first-time cleaning": "Idéal pour un premier nettoyage",
      "Moving": "Déménagement", "Move-in / Move-out": "Nettoyage emménagement / départ", "from €200": "à partir de 200 €", "Full empty-apartment cleaning before moving in or after moving out.": "Nettoyage complet d’un appartement vide avant emménagement ou après départ.", "Inside cabinets, oven, fridge": "Intérieur des placards, four et réfrigérateur", "Inspection-ready focus": "Préparation pour inspection", "Helpful before key handover": "Utile avant la remise des clés",
      "Extra services": "Services supplémentaires", "Add the details you need": "Ajoutez les détails dont vous avez besoin", "Window cleaning": "Nettoyage des vitres", "Ironing": "Repassage", "Laundry": "Lessive", "Inside fridge": "Intérieur du réfrigérateur", "Inside oven": "Intérieur du four", "Inside cabinets": "Intérieur des placards",
      "Subscription-based cleaning service": "Service de nettoyage par abonnement", "Simple monthly plans": "Formules mensuelles simples", "Lite Plan": "Formule Lite", "2 cleanings/month": "2 nettoyages/mois", "2.5 cleaning hours per visit": "2,5 heures de nettoyage par visite", "Bi-weekly frequency": "Fréquence bimensuelle", "Standard booking support": "Support de réservation standard", "Choose Lite": "Choisir Lite", "Most popular": "Le plus populaire", "Pro Plan": "Formule Pro", "4 cleanings/month": "4 nettoyages/mois", "3 cleaning hours per visit": "3 heures de nettoyage par visite", "Weekly frequency": "Fréquence hebdomadaire", "Priority booking": "Réservation prioritaire", "Choose Pro": "Choisir Pro",
      "Booking takes a few minutes": "La réservation prend quelques minutes", "Choose service": "Choisir le service", "Select the cleaning type that matches your home.": "Sélectionnez le type de nettoyage adapté à votre maison.", "Apartment details": "Détails du logement", "Enter size and rooms for a live time estimate.": "Indiquez la surface et les pièces pour une estimation instantanée.", "Date and time": "Date et heure", "Pick a preferred date and broad time slot.": "Choisissez une date et un créneau large.", "Confirm": "Confirmer", "Login or continue as guest and send your request.": "Connectez-vous ou continuez en invité pour envoyer votre demande.",
      "Build your booking": "Composez votre réservation", "Service, apartment size, extras, date and contact details in one simple flow.": "Service, surface, options, date et coordonnées dans un parcours simple.", "Step 1: Choose service": "Étape 1 : Choisir le service", "Regular": "Régulier", "From €30/hour": "Dès 30 €/heure", "Airbnb": "Airbnb", "From €70 per visit": "Dès 70 € par visite", "Deep": "En profondeur", "From €180": "Dès 180 €", "Move-in/out": "Emménagement/départ", "From €200": "Dès 200 €", "Step 2: Apartment details": "Étape 2 : Détails du logement", "Apartment size (m²)": "Surface du logement (m²)", "Rooms": "Pièces", "optional": "facultatif", "Estimated cleaning time: 3 hours": "Durée estimée du nettoyage : 3 heures", "Estimated cleaning time:": "Durée estimée du nettoyage :", "Final time may vary depending on apartment condition": "La durée finale peut varier selon l’état du logement", "Step 3: Add extra services": "Étape 3 : Ajouter des services", "+€25, about 0.5h": "+25 €, environ 0,5 h", "+€15, about 0.5h": "+15 €, environ 0,5 h", "+€10, about 0.25h": "+10 €, environ 0,25 h", "Step 4: Select date & time": "Étape 4 : Choisir date et heure", "We will do our best to match your preferred time slot.": "Nous ferons de notre mieux pour respecter votre créneau préféré.", "Morning": "Matin", "Midday": "Midi", "Afternoon": "Après-midi", "Morning (08:00 – 12:00)": "Matin (08:00 – 12:00)", "Midday (12:00 – 15:00)": "Midi (12:00 – 15:00)", "Afternoon (15:00 – 18:00)": "Après-midi (15:00 – 18:00)", "I’m flexible with time": "Je suis flexible sur l’heure", "Prioritizes availability and may improve booking speed.": "Priorise la disponibilité et peut accélérer la réservation.", "Step 5: Contact details": "Étape 5 : Coordonnées", "Name": "Nom", "Email": "E-mail", "Phone": "Téléphone", "Address": "Adresse", "Login / Register": "Connexion / inscription", "Continue as guest": "Continuer en invité", "Back": "Retour", "Continue booking": "Continuer", "Request booking": "Demander la réservation",
      "Booking estimate": "Estimation de réservation", "Service:": "Service :", "Apartment:": "Logement :", "Estimated hours:": "Heures estimées :", "Cleaning minimum:": "Minimum nettoyage :", "Cleaning:": "Nettoyage :", "Extras:": "Options :", "Date:": "Date :", "Preferred time:": "Créneau préféré :", "Total:": "Total :", "Status:": "Statut :", "Not selected": "Non sélectionné", "flexible": "flexible", "Guest checkout available": "Réservation en invité disponible", "Continuing as guest": "Vous continuez en invité", "Logged in as": "Connecté en tant que", "Booking requested for": "Réservation demandée pour", "Guest booking requested": "Réservation invitée demandée", "Login available before confirmation": "Connexion possible avant confirmation",
      "Modern Amsterdam living": "Vie moderne à Amsterdam", "Designed for modern Amsterdam living": "Conçu pour la vie moderne à Amsterdam", "For expats": "Pour les expatriés", "Reliable English-speaking cleaning with effortless communication.": "Nettoyage fiable en anglais avec communication fluide.", "For Airbnb hosts": "Pour les hôtes Airbnb", "Consistent turnovers and guest-ready presentation.": "Turnovers constants et présentation prête pour les invités.", "For busy professionals": "Pour les professionnels occupés", "A calmer home without sacrificing your time.": "Une maison plus calme sans sacrifier votre temps.",
      "Welcome offer": "Offre de bienvenue", "Book your cleaning today": "Réservez votre nettoyage aujourd’hui", "Tell us about your home or rental, and we will confirm the best plan and available times.": "Parlez-nous de votre maison ou location, et nous confirmerons la meilleure formule et les disponibilités.", "Start booking": "Commencer", "Contact us": "Contactez-nous", "Book now": "Réserver", "Questions? Message us.": "Des questions ? Écrivez-nous.", "Close": "Fermer", "Account": "Compte", "Login or register": "Connexion ou inscription", "Login": "Connexion", "Register": "Inscription", "Password": "Mot de passe", "Continue with email": "Continuer avec e-mail", "Continue with Google": "Continuer avec Google", "Use email or Google to continue.": "Utilisez e-mail ou Google pour continuer.", "Signed in as": "Connecté en tant que", "Google account connected for this frontend flow.": "Compte Google connecté pour ce parcours.", "Premium cleaning for expats and Airbnb hosts in Amsterdam.": "Nettoyage premium pour expatriés et hôtes Airbnb à Amsterdam.", "Available": "Disponible", "Limited availability": "Disponibilité limitée", "hour": "heure", "hours": "heures", "Your name": "Votre nom", "Street, house number, postcode": "Rue, numéro, code postal", "Minimum 8 characters": "Minimum 8 caractères", "Select language": "Choisir la langue", "Available cleaning dates": "Dates de nettoyage disponibles", "Questions? Message us on WhatsApp": "Des questions ? Écrivez-nous sur WhatsApp", "Close login": "Fermer la connexion"
    },
  },
};

translations.FR = extraTranslations.FR;

translations.ES = {
  locale: "es-ES",
  htmlLang: "es",
  text: {
    "Home": "Inicio", "Services": "Servicios", "Pricing": "Precios", "Book": "Reservar", "Contact": "Contacto", "How it works": "Cómo funciona", "Book cleaning": "Reservar limpieza",
    "English": "Inglés", "Dutch": "Neerlandés", "German": "Alemán", "French": "Francés", "Spanish": "Español", "Ukrainian": "Ucraniano", "Russian": "Ruso",
    "Premium home cleaning in Amsterdam": "Limpieza premium del hogar en Ámsterdam", "A cleaner home. A clearer mind.": "Un hogar más limpio. Una mente más clara.", "Reliable • English-speaking • Premium service": "Fiable • En inglés • Servicio premium", "Get a quote": "Pedir presupuesto",
    "Trusted care": "Cuidado de confianza", "Why clients choose DOMERA": "Por qué los clientes eligen DOMERA", "English-speaking cleaners": "Limpiadores que hablan inglés", "Clear communication before, during, and after each visit.": "Comunicación clara antes, durante y después de cada visita.", "Carefully selected professionals": "Profesionales cuidadosamente seleccionados", "Reliable cleaners chosen for discretion, quality, and care.": "Limpiadores fiables elegidos por discreción, calidad y cuidado.", "Eco-conscious products": "Productos eco-conscientes", "Thoughtful product choices for a calmer home environment.": "Productos elegidos con cuidado para un hogar más sereno.", "Flexible scheduling": "Horarios flexibles", "Preferred days and broad time slots that fit real life.": "Días preferidos y franjas amplias que encajan con la vida real.", "Secure online booking": "Reserva online segura", "A simple booking flow with saved details for returning clients.": "Un proceso sencillo con datos guardados para clientes habituales.", "Consistent cleaning standards": "Estándares de limpieza constantes", "Every service follows the same calm, detailed DOMERA standard.": "Cada servicio sigue el mismo estándar DOMERA: sereno, preciso y detallado.",
    "DOMERA Cleaning keeps Amsterdam homes calm, polished, and guest-ready with dependable service, clear communication, and careful attention to detail.": "DOMERA Cleaning mantiene los hogares de Ámsterdam tranquilos, impecables y listos para recibir huéspedes, con servicio fiable, comunicación clara y atención al detalle.",
    "Our cleaning services": "Nuestros servicios de limpieza", "Premium care for every home": "Cuidado premium para cada hogar", "Choose a recurring subscription or a detailed one-off cleaning tailored to your space.": "Elige una suscripción recurrente o una limpieza puntual y detallada adaptada a tu espacio.",
    "Subscription": "Suscripción", "Regular Cleaning": "Limpieza regular", "from €30/hour": "desde 30 €/hora", "Weekly or bi-weekly home cleaning with a fixed schedule and the same cleaner when possible.": "Limpieza semanal o quincenal con horario fijo y el mismo cleaner cuando sea posible.", "Fixed recurring schedule": "Horario recurrente fijo", "Ideal for maintaining a clean home": "Ideal para mantener la casa limpia", "Simple English communication": "Comunicación sencilla en inglés",
    "Short-stay": "Estancias cortas", "Airbnb Cleaning": "Limpieza Airbnb", "from €70 per visit": "desde 70 € por visita", "Fast turnover cleaning for short-term rental properties and guest-ready check-ins.": "Limpieza rápida para alquileres de corta estancia y check-ins listos para huéspedes.", "Same-day service when available": "Servicio el mismo día según disponibilidad", "Optional linen change": "Cambio de ropa de cama opcional", "Restocking essentials": "Reposición de esenciales",
    "Detailed": "Detallada", "Deep Cleaning": "Limpieza profunda", "from €180": "desde 180 €", "Intensive full-home cleaning for kitchens, bathrooms, and hard-to-reach areas.": "Limpieza intensiva de toda la vivienda, incluyendo cocina, baño y zonas difíciles.", "Kitchen deep clean": "Limpieza profunda de cocina", "Bathroom sanitation": "Desinfección del baño", "Ideal for first-time cleaning": "Ideal para una primera limpieza",
    "Moving": "Mudanza", "Move-in / Move-out": "Limpieza entrada / salida", "from €200": "desde 200 €", "Full empty-apartment cleaning before moving in or after moving out.": "Limpieza completa de un apartamento vacío antes de entrar o después de salir.", "Inside cabinets, oven, fridge": "Interior de armarios, horno y nevera", "Inspection-ready focus": "Enfoque listo para inspección", "Helpful before key handover": "Útil antes de entregar las llaves",
    "Extra services": "Servicios extra", "Add the details you need": "Añade los detalles que necesitas", "Window cleaning": "Limpieza de ventanas", "Ironing": "Planchado", "Laundry": "Lavandería", "Inside fridge": "Interior de nevera", "Inside oven": "Interior de horno", "Inside cabinets": "Interior de armarios",
    "Subscription-based cleaning service": "Servicio de limpieza por suscripción", "Simple monthly plans": "Planes mensuales sencillos", "Lite Plan": "Plan Lite", "2 cleanings/month": "2 limpiezas/mes", "2.5 cleaning hours per visit": "2,5 horas de limpieza por visita", "Bi-weekly frequency": "Frecuencia quincenal", "Standard booking support": "Soporte estándar de reserva", "Choose Lite": "Elegir Lite", "Most popular": "Más popular", "Pro Plan": "Plan Pro", "4 cleanings/month": "4 limpiezas/mes", "3 cleaning hours per visit": "3 horas de limpieza por visita", "Weekly frequency": "Frecuencia semanal", "Priority booking": "Reserva prioritaria", "Choose Pro": "Elegir Pro",
    "Booking takes a few minutes": "Reservar lleva solo unos minutos", "Choose service": "Elegir servicio", "Select the cleaning type that matches your home.": "Selecciona el tipo de limpieza que encaja con tu hogar.", "Apartment details": "Detalles del apartamento", "Enter size and rooms for a live time estimate.": "Introduce tamaño y habitaciones para una estimación inmediata.", "Date and time": "Fecha y hora", "Pick a preferred date and broad time slot.": "Elige una fecha y una franja horaria amplia.", "Confirm": "Confirmar", "Login or continue as guest and send your request.": "Inicia sesión o continúa como invitado y envía tu solicitud.",
    "Build your booking": "Configura tu reserva", "Service, apartment size, extras, date and contact details in one simple flow.": "Servicio, tamaño, extras, fecha y datos de contacto en un proceso sencillo.", "Step 1: Choose service": "Paso 1: Elegir servicio", "Regular": "Regular", "From €30/hour": "Desde 30 €/hora", "Airbnb": "Airbnb", "From €70 per visit": "Desde 70 € por visita", "Deep": "Profunda", "From €180": "Desde 180 €", "Move-in/out": "Entrada/salida", "From €200": "Desde 200 €", "Step 2: Apartment details": "Paso 2: Detalles del apartamento", "Apartment size (m²)": "Tamaño del apartamento (m²)", "Rooms": "Habitaciones", "optional": "opcional", "Estimated cleaning time: 3 hours": "Tiempo estimado de limpieza: 3 horas", "Estimated cleaning time:": "Tiempo estimado de limpieza:", "Final time may vary depending on apartment condition": "El tiempo final puede variar según el estado del apartamento", "Step 3: Add extra services": "Paso 3: Añadir servicios extra", "+€25, about 0.5h": "+25 €, aprox. 0,5 h", "+€15, about 0.5h": "+15 €, aprox. 0,5 h", "+€10, about 0.25h": "+10 €, aprox. 0,25 h", "Step 4: Select date & time": "Paso 4: Seleccionar fecha y hora", "We will do our best to match your preferred time slot.": "Haremos todo lo posible por respetar tu franja preferida.", "Morning": "Mañana", "Midday": "Mediodía", "Afternoon": "Tarde", "Morning (08:00 – 12:00)": "Mañana (08:00 – 12:00)", "Midday (12:00 – 15:00)": "Mediodía (12:00 – 15:00)", "Afternoon (15:00 – 18:00)": "Tarde (15:00 – 18:00)", "I’m flexible with time": "Tengo flexibilidad horaria", "Prioritizes availability and may improve booking speed.": "Prioriza la disponibilidad y puede agilizar la reserva.", "Step 5: Contact details": "Paso 5: Datos de contacto", "Name": "Nombre", "Email": "Email", "Phone": "Teléfono", "Address": "Dirección", "Login / Register": "Iniciar sesión / registrarse", "Continue as guest": "Continuar como invitado", "Back": "Atrás", "Continue booking": "Continuar reserva", "Request booking": "Solicitar reserva",
    "Booking estimate": "Estimación de reserva", "Service:": "Servicio:", "Apartment:": "Apartamento:", "Estimated hours:": "Horas estimadas:", "Cleaning minimum:": "Mínimo de limpieza:", "Cleaning:": "Limpieza:", "Extras:": "Extras:", "Date:": "Fecha:", "Preferred time:": "Hora preferida:", "Total:": "Total:", "Status:": "Estado:", "Not selected": "No seleccionado", "flexible": "flexible", "Guest checkout available": "Reserva como invitado disponible", "Continuing as guest": "Continuando como invitado", "Logged in as": "Sesión iniciada como", "Booking requested for": "Reserva solicitada para", "Guest booking requested": "Reserva como invitado solicitada", "Login available before confirmation": "Puedes iniciar sesión antes de confirmar",
    "Modern Amsterdam living": "Vida moderna en Ámsterdam", "Designed for modern Amsterdam living": "Diseñado para la vida moderna en Ámsterdam", "For expats": "Para expats", "Reliable English-speaking cleaning with effortless communication.": "Limpieza fiable en inglés con comunicación sencilla.", "For Airbnb hosts": "Para anfitriones de Airbnb", "Consistent turnovers and guest-ready presentation.": "Turnovers constantes y presentación lista para huéspedes.", "For busy professionals": "Para profesionales ocupados", "A calmer home without sacrificing your time.": "Un hogar más tranquilo sin sacrificar tu tiempo.",
    "Welcome offer": "Oferta de bienvenida", "Book your cleaning today": "Reserva tu limpieza hoy", "Tell us about your home or rental, and we will confirm the best plan and available times.": "Cuéntanos sobre tu hogar o alquiler y confirmaremos el mejor plan y horarios disponibles.", "Start booking": "Empezar reserva", "Contact us": "Contáctanos", "Instagram: domera.nl": "Instagram: domera.nl", "Book now": "Reservar ahora", "Questions? Message us.": "¿Preguntas? Escríbenos.", "Close": "Cerrar", "Account": "Cuenta", "Login or register": "Iniciar sesión o registrarse", "Login": "Iniciar sesión", "Register": "Registrarse", "Password": "Contraseña", "Continue with email": "Continuar con email", "Continue with Google": "Continuar con Google", "Use email or Google to continue.": "Usa email o Google para continuar.", "Signed in as": "Sesión iniciada como", "Google account connected for this frontend flow.": "Cuenta de Google conectada para este flujo.", "Premium cleaning for expats and Airbnb hosts in Amsterdam.": "Limpieza premium para expats y anfitriones de Airbnb en Ámsterdam.", "Available": "Disponible", "Limited availability": "Disponibilidad limitada", "hour": "hora", "hours": "horas", "Your name": "Tu nombre", "Street, house number, postcode": "Calle, número, código postal", "Minimum 8 characters": "Mínimo 8 caracteres", "Select language": "Seleccionar idioma", "Available cleaning dates": "Fechas de limpieza disponibles", "Questions? Message us on WhatsApp": "¿Preguntas? Escríbenos por WhatsApp", "Close login": "Cerrar login"
  },
};

translations.UA = {
  locale: "uk-UA",
  htmlLang: "uk",
  text: {
    "Home": "Головна", "Services": "Послуги", "Pricing": "Ціни", "Book": "Бронювання", "Contact": "Контакти", "How it works": "Як це працює", "Book cleaning": "Забронювати прибирання",
    "English": "Англійська", "Dutch": "Нідерландська", "German": "Німецька", "French": "Французька", "Spanish": "Іспанська", "Ukrainian": "Українська", "Russian": "Російська",
    "Premium home cleaning in Amsterdam": "Преміальне прибирання дому в Амстердамі", "A cleaner home. A clearer mind.": "Чистіший дім. Спокійніші думки.", "Reliable • English-speaking • Premium service": "Надійно • Англійською • Преміальний сервіс", "Get a quote": "Отримати розрахунок",
    "Trusted care": "Догляд, якому довіряють", "Why clients choose DOMERA": "Чому клієнти обирають DOMERA", "English-speaking cleaners": "Клінери, що говорять англійською", "Clear communication before, during, and after each visit.": "Чітка комунікація до, під час і після кожного візиту.", "Carefully selected professionals": "Ретельно відібрані професіонали", "Reliable cleaners chosen for discretion, quality, and care.": "Надійні клінери, обрані за дискретність, якість і турботу.", "Eco-conscious products": "Екологічно свідомі засоби", "Thoughtful product choices for a calmer home environment.": "Продуманий вибір засобів для більш спокійної атмосфери вдома.", "Flexible scheduling": "Гнучкий графік", "Preferred days and broad time slots that fit real life.": "Зручні дні та широкі часові слоти, що підходять до реального життя.", "Secure online booking": "Безпечне онлайн-бронювання", "A simple booking flow with saved details for returning clients.": "Простий процес бронювання зі збереженими даними для постійних клієнтів.", "Consistent cleaning standards": "Стабільні стандарти прибирання", "Every service follows the same calm, detailed DOMERA standard.": "Кожна послуга відповідає спокійному й уважному стандарту DOMERA.",
    "DOMERA Cleaning keeps Amsterdam homes calm, polished, and guest-ready with dependable service, clear communication, and careful attention to detail.": "DOMERA Cleaning підтримує амстердамські домівки спокійними, доглянутими та готовими до гостей завдяки надійному сервісу, чіткій комунікації й увазі до деталей.",
    "Our cleaning services": "Наші послуги прибирання", "Premium care for every home": "Преміальний догляд для кожного дому", "Choose a recurring subscription or a detailed one-off cleaning tailored to your space.": "Оберіть регулярну підписку або детальне разове прибирання, адаптоване до вашого простору.",
    "Subscription": "Підписка", "Regular Cleaning": "Регулярне прибирання", "from €30/hour": "від €30/год", "Weekly or bi-weekly home cleaning with a fixed schedule and the same cleaner when possible.": "Щотижневе або двотижневе прибирання з фіксованим графіком і тим самим клінером, коли це можливо.", "Fixed recurring schedule": "Фіксований регулярний графік", "Ideal for maintaining a clean home": "Ідеально для підтримання чистоти вдома", "Simple English communication": "Проста комунікація англійською",
    "Short-stay": "Короткострокова оренда", "Airbnb Cleaning": "Прибирання Airbnb", "from €70 per visit": "від €70 за візит", "Fast turnover cleaning for short-term rental properties and guest-ready check-ins.": "Швидке прибирання для короткострокової оренди та готовності до заселення гостей.", "Same-day service when available": "Послуга в той самий день за наявності", "Optional linen change": "Заміна білизни за бажанням", "Restocking essentials": "Поповнення необхідних речей",
    "Detailed": "Детально", "Deep Cleaning": "Глибоке прибирання", "from €180": "від €180", "Intensive full-home cleaning for kitchens, bathrooms, and hard-to-reach areas.": "Інтенсивне прибирання всього дому, включно з кухнею, ванною та важкодоступними місцями.", "Kitchen deep clean": "Глибоке очищення кухні", "Bathroom sanitation": "Санітарне прибирання ванної", "Ideal for first-time cleaning": "Ідеально для першого прибирання",
    "Moving": "Переїзд", "Move-in / Move-out": "Прибирання перед/після переїзду", "from €200": "від €200", "Full empty-apartment cleaning before moving in or after moving out.": "Повне прибирання порожньої квартири перед заселенням або після виїзду.", "Inside cabinets, oven, fridge": "Всередині шаф, духовки та холодильника", "Inspection-ready focus": "Фокус на готовності до інспекції", "Helpful before key handover": "Корисно перед передачею ключів",
    "Extra services": "Додаткові послуги", "Add the details you need": "Додайте потрібні деталі", "Window cleaning": "Миття вікон", "Ironing": "Прасування", "Laundry": "Прання", "Inside fridge": "Всередині холодильника", "Inside oven": "Всередині духовки", "Inside cabinets": "Всередині шаф",
    "Subscription-based cleaning service": "Сервіс прибирання за підпискою", "Simple monthly plans": "Прості місячні плани", "Lite Plan": "План Lite", "2 cleanings/month": "2 прибирання/місяць", "2.5 cleaning hours per visit": "2,5 години прибирання за візит", "Bi-weekly frequency": "Раз на два тижні", "Standard booking support": "Стандартна підтримка бронювання", "Choose Lite": "Обрати Lite", "Most popular": "Найпопулярніше", "Pro Plan": "План Pro", "4 cleanings/month": "4 прибирання/місяць", "3 cleaning hours per visit": "3 години прибирання за візит", "Weekly frequency": "Щотижня", "Priority booking": "Пріоритетне бронювання", "Choose Pro": "Обрати Pro",
    "Booking takes a few minutes": "Бронювання займає кілька хвилин", "Choose service": "Оберіть послугу", "Select the cleaning type that matches your home.": "Оберіть тип прибирання, що підходить вашому дому.", "Apartment details": "Деталі квартири", "Enter size and rooms for a live time estimate.": "Вкажіть площу й кімнати для миттєвої оцінки часу.", "Date and time": "Дата і час", "Pick a preferred date and broad time slot.": "Оберіть бажану дату та широкий часовий слот.", "Confirm": "Підтвердити", "Login or continue as guest and send your request.": "Увійдіть або продовжте як гість і надішліть заявку.",
    "Build your booking": "Створіть бронювання", "Service, apartment size, extras, date and contact details in one simple flow.": "Послуга, площа, додаткові опції, дата й контакти в одному простому процесі.", "Step 1: Choose service": "Крок 1: Оберіть послугу", "Regular": "Регулярне", "From €30/hour": "Від €30/год", "Airbnb": "Airbnb", "From €70 per visit": "Від €70 за візит", "Deep": "Глибоке", "From €180": "Від €180", "Move-in/out": "Переїзд", "From €200": "Від €200", "Step 2: Apartment details": "Крок 2: Деталі квартири", "Apartment size (m²)": "Площа квартири (м²)", "Rooms": "Кімнати", "optional": "необов’язково", "Estimated cleaning time: 3 hours": "Орієнтовний час прибирання: 3 години", "Estimated cleaning time:": "Орієнтовний час прибирання:", "Final time may vary depending on apartment condition": "Фінальний час може залежати від стану квартири", "Step 3: Add extra services": "Крок 3: Додайте послуги", "+€25, about 0.5h": "+€25, близько 0,5 год", "+€15, about 0.5h": "+€15, близько 0,5 год", "+€10, about 0.25h": "+€10, близько 0,25 год", "Step 4: Select date & time": "Крок 4: Оберіть дату і час", "We will do our best to match your preferred time slot.": "Ми зробимо все можливе, щоб підібрати ваш бажаний слот.", "Morning": "Ранок", "Midday": "День", "Afternoon": "Після обіду", "Morning (08:00 – 12:00)": "Ранок (08:00 – 12:00)", "Midday (12:00 – 15:00)": "День (12:00 – 15:00)", "Afternoon (15:00 – 18:00)": "Після обіду (15:00 – 18:00)", "I’m flexible with time": "Я гнучкий/гнучка щодо часу", "Prioritizes availability and may improve booking speed.": "Пріоритезує доступність і може пришвидшити бронювання.", "Step 5: Contact details": "Крок 5: Контактні дані", "Name": "Ім’я", "Email": "Email", "Phone": "Телефон", "Address": "Адреса", "Login / Register": "Увійти / зареєструватися", "Continue as guest": "Продовжити як гість", "Back": "Назад", "Continue booking": "Продовжити бронювання", "Request booking": "Надіслати заявку",
    "Booking estimate": "Оцінка бронювання", "Service:": "Послуга:", "Apartment:": "Квартира:", "Estimated hours:": "Орієнтовні години:", "Cleaning minimum:": "Мінімум за прибирання:", "Cleaning:": "Прибирання:", "Extras:": "Додатково:", "Date:": "Дата:", "Preferred time:": "Бажаний час:", "Total:": "Разом:", "Status:": "Статус:", "Not selected": "Не обрано", "flexible": "гнучко", "Guest checkout available": "Можна продовжити як гість", "Continuing as guest": "Продовження як гість", "Logged in as": "Вхід виконано як", "Booking requested for": "Заявку надіслано для", "Guest booking requested": "Гостьову заявку надіслано", "Login available before confirmation": "Вхід доступний перед підтвердженням",
    "Modern Amsterdam living": "Сучасне життя в Амстердамі", "Designed for modern Amsterdam living": "Створено для сучасного життя в Амстердамі", "For expats": "Для експатів", "Reliable English-speaking cleaning with effortless communication.": "Надійне прибирання англійською з легкою комунікацією.", "For Airbnb hosts": "Для Airbnb-хостів", "Consistent turnovers and guest-ready presentation.": "Стабільні turnover-прибирання та готовність до гостей.", "For busy professionals": "Для зайнятих професіоналів", "A calmer home without sacrificing your time.": "Спокійніший дім без втрати вашого часу.",
    "Welcome offer": "Вітальна пропозиція", "Book your cleaning today": "Забронюйте прибирання сьогодні", "Tell us about your home or rental, and we will confirm the best plan and available times.": "Розкажіть нам про ваш дім або оренду, і ми підтвердимо найкращий план та доступний час.", "Start booking": "Почати бронювання", "Contact us": "Зв’язатися з нами", "Instagram: domera.nl": "Instagram: domera.nl", "Book now": "Забронювати", "Questions? Message us.": "Питання? Напишіть нам.", "Close": "Закрити", "Account": "Акаунт", "Login or register": "Увійти або зареєструватися", "Login": "Увійти", "Register": "Реєстрація", "Password": "Пароль", "Continue with email": "Продовжити з email", "Continue with Google": "Продовжити з Google", "Use email or Google to continue.": "Використайте email або Google, щоб продовжити.", "Signed in as": "Ви увійшли як", "Google account connected for this frontend flow.": "Google-акаунт підключено для цього frontend flow.", "Premium cleaning for expats and Airbnb hosts in Amsterdam.": "Преміальне прибирання для експатів та Airbnb-хостів в Амстердамі.", "Available": "Доступно", "Limited availability": "Обмежена доступність", "hour": "година", "hours": "години", "Your name": "Ваше ім’я", "Street, house number, postcode": "Вулиця, номер будинку, індекс", "Minimum 8 characters": "Мінімум 8 символів", "Select language": "Оберіть мову", "Available cleaning dates": "Доступні дати прибирання", "Questions? Message us on WhatsApp": "Питання? Напишіть нам у WhatsApp", "Close login": "Закрити вхід"
  },
};

translations.RU = {
  locale: "ru-RU",
  htmlLang: "ru",
  text: {
    "Home": "Главная", "Services": "Услуги", "Pricing": "Цены", "Book": "Бронь", "Contact": "Контакты", "How it works": "Как это работает", "Book cleaning": "Забронировать уборку",
    "English": "Английский", "Dutch": "Нидерландский", "German": "Немецкий", "French": "Французский", "Spanish": "Испанский", "Ukrainian": "Украинский", "Russian": "Русский",
    "Premium home cleaning in Amsterdam": "Премиальная уборка дома в Амстердаме", "A cleaner home. A clearer mind.": "Чище дом. Яснее мысли.", "Reliable • English-speaking • Premium service": "Надёжно • На английском • Премиальный сервис", "Get a quote": "Получить расчёт",
    "Trusted care": "Забота, которой доверяют", "Why clients choose DOMERA": "Почему клиенты выбирают DOMERA", "English-speaking cleaners": "Клинеры, говорящие по-английски", "Clear communication before, during, and after each visit.": "Понятная коммуникация до, во время и после каждого визита.", "Carefully selected professionals": "Тщательно отобранные профессионалы", "Reliable cleaners chosen for discretion, quality, and care.": "Надёжные клинеры, выбранные за деликатность, качество и внимательность.", "Eco-conscious products": "Экологичные средства", "Thoughtful product choices for a calmer home environment.": "Продуманный выбор средств для более спокойной атмосферы дома.", "Flexible scheduling": "Гибкое расписание", "Preferred days and broad time slots that fit real life.": "Удобные дни и широкие временные окна, подходящие под реальную жизнь.", "Secure online booking": "Безопасное онлайн-бронирование", "A simple booking flow with saved details for returning clients.": "Простой процесс бронирования с сохранением данных для постоянных клиентов.", "Consistent cleaning standards": "Стабильные стандарты уборки", "Every service follows the same calm, detailed DOMERA standard.": "Каждая услуга следует спокойному и детальному стандарту DOMERA.",
    "DOMERA Cleaning keeps Amsterdam homes calm, polished, and guest-ready with dependable service, clear communication, and careful attention to detail.": "DOMERA Cleaning поддерживает дома Амстердама спокойными, ухоженными и готовыми к гостям благодаря надёжному сервису, понятной коммуникации и вниманию к деталям.",
    "Our cleaning services": "Наши услуги уборки", "Premium care for every home": "Премиальный уход для каждого дома", "Choose a recurring subscription or a detailed one-off cleaning tailored to your space.": "Выберите регулярную подписку или детальную разовую уборку под ваше пространство.",
    "Subscription": "Подписка", "Regular Cleaning": "Регулярная уборка", "from €30/hour": "от €30/час", "Weekly or bi-weekly home cleaning with a fixed schedule and the same cleaner when possible.": "Еженедельная или раз в две недели уборка с фиксированным графиком и тем же клинером, когда возможно.", "Fixed recurring schedule": "Фиксированный регулярный график", "Ideal for maintaining a clean home": "Идеально для поддержания чистоты дома", "Simple English communication": "Простая коммуникация на английском",
    "Short-stay": "Краткосрочная аренда", "Airbnb Cleaning": "Уборка Airbnb", "from €70 per visit": "от €70 за визит", "Fast turnover cleaning for short-term rental properties and guest-ready check-ins.": "Быстрая уборка для краткосрочной аренды и готовность к заселению гостей.", "Same-day service when available": "Сервис в тот же день при наличии", "Optional linen change": "Опциональная смена белья", "Restocking essentials": "Пополнение необходимых вещей",
    "Detailed": "Детально", "Deep Cleaning": "Глубокая уборка", "from €180": "от €180", "Intensive full-home cleaning for kitchens, bathrooms, and hard-to-reach areas.": "Интенсивная уборка всего дома, включая кухню, ванную и труднодоступные места.", "Kitchen deep clean": "Глубокая уборка кухни", "Bathroom sanitation": "Санитарная уборка ванной", "Ideal for first-time cleaning": "Идеально для первой уборки",
    "Moving": "Переезд", "Move-in / Move-out": "Уборка до/после переезда", "from €200": "от €200", "Full empty-apartment cleaning before moving in or after moving out.": "Полная уборка пустой квартиры перед заездом или после выезда.", "Inside cabinets, oven, fridge": "Внутри шкафов, духовки и холодильника", "Inspection-ready focus": "Фокус на готовности к проверке", "Helpful before key handover": "Полезно перед передачей ключей",
    "Extra services": "Дополнительные услуги", "Add the details you need": "Добавьте нужные детали", "Window cleaning": "Мытьё окон", "Ironing": "Глажка", "Laundry": "Стирка", "Inside fridge": "Внутри холодильника", "Inside oven": "Внутри духовки", "Inside cabinets": "Внутри шкафов",
    "Subscription-based cleaning service": "Сервис уборки по подписке", "Simple monthly plans": "Простые месячные планы", "Lite Plan": "План Lite", "2 cleanings/month": "2 уборки/месяц", "2.5 cleaning hours per visit": "2,5 часа уборки за визит", "Bi-weekly frequency": "Раз в две недели", "Standard booking support": "Стандартная поддержка бронирования", "Choose Lite": "Выбрать Lite", "Most popular": "Самый популярный", "Pro Plan": "План Pro", "4 cleanings/month": "4 уборки/месяц", "3 cleaning hours per visit": "3 часа уборки за визит", "Weekly frequency": "Еженедельно", "Priority booking": "Приоритетное бронирование", "Choose Pro": "Выбрать Pro",
    "Booking takes a few minutes": "Бронирование занимает несколько минут", "Choose service": "Выберите услугу", "Select the cleaning type that matches your home.": "Выберите тип уборки, который подходит вашему дому.", "Apartment details": "Детали квартиры", "Enter size and rooms for a live time estimate.": "Укажите площадь и комнаты для мгновенной оценки времени.", "Date and time": "Дата и время", "Pick a preferred date and broad time slot.": "Выберите желаемую дату и широкий временной слот.", "Confirm": "Подтверждение", "Login or continue as guest and send your request.": "Войдите или продолжите как гость и отправьте заявку.",
    "Build your booking": "Соберите бронирование", "Service, apartment size, extras, date and contact details in one simple flow.": "Услуга, площадь, дополнительные опции, дата и контакты в одном простом процессе.", "Step 1: Choose service": "Шаг 1: Выберите услугу", "Regular": "Регулярная", "From €30/hour": "От €30/час", "Airbnb": "Airbnb", "From €70 per visit": "От €70 за визит", "Deep": "Глубокая", "From €180": "От €180", "Move-in/out": "Переезд", "From €200": "От €200", "Step 2: Apartment details": "Шаг 2: Детали квартиры", "Apartment size (m²)": "Площадь квартиры (м²)", "Rooms": "Комнаты", "optional": "необязательно", "Estimated cleaning time: 3 hours": "Оценочное время уборки: 3 часа", "Estimated cleaning time:": "Оценочное время уборки:", "Final time may vary depending on apartment condition": "Итоговое время может зависеть от состояния квартиры", "Step 3: Add extra services": "Шаг 3: Добавьте услуги", "+€25, about 0.5h": "+€25, около 0,5 ч", "+€15, about 0.5h": "+€15, около 0,5 ч", "+€10, about 0.25h": "+€10, около 0,25 ч", "Step 4: Select date & time": "Шаг 4: Выберите дату и время", "We will do our best to match your preferred time slot.": "Мы постараемся подобрать ваш предпочтительный временной слот.", "Morning": "Утро", "Midday": "День", "Afternoon": "После обеда", "Morning (08:00 – 12:00)": "Утро (08:00 – 12:00)", "Midday (12:00 – 15:00)": "День (12:00 – 15:00)", "Afternoon (15:00 – 18:00)": "После обеда (15:00 – 18:00)", "I’m flexible with time": "Я гибок/гибка по времени", "Prioritizes availability and may improve booking speed.": "Повышает шанс доступности и может ускорить бронирование.", "Step 5: Contact details": "Шаг 5: Контактные данные", "Name": "Имя", "Email": "Email", "Phone": "Телефон", "Address": "Адрес", "Login / Register": "Войти / зарегистрироваться", "Continue as guest": "Продолжить как гость", "Back": "Назад", "Continue booking": "Продолжить", "Request booking": "Отправить заявку",
    "Booking estimate": "Расчёт бронирования", "Service:": "Услуга:", "Apartment:": "Квартира:", "Estimated hours:": "Оценочные часы:", "Cleaning minimum:": "Минимум за уборку:", "Cleaning:": "Уборка:", "Extras:": "Дополнительно:", "Date:": "Дата:", "Preferred time:": "Желаемое время:", "Total:": "Итого:", "Status:": "Статус:", "Not selected": "Не выбрано", "flexible": "гибко", "Guest checkout available": "Можно продолжить как гость", "Continuing as guest": "Продолжение как гость", "Logged in as": "Вход выполнен как", "Booking requested for": "Заявка отправлена для", "Guest booking requested": "Гостевая заявка отправлена", "Login available before confirmation": "Вход доступен до подтверждения",
    "Modern Amsterdam living": "Современная жизнь в Амстердаме", "Designed for modern Amsterdam living": "Создано для современной жизни в Амстердаме", "For expats": "Для экспатов", "Reliable English-speaking cleaning with effortless communication.": "Надёжная уборка на английском с простой коммуникацией.", "For Airbnb hosts": "Для Airbnb-хостов", "Consistent turnovers and guest-ready presentation.": "Стабильные turnover-уборки и готовность к гостям.", "For busy professionals": "Для занятых профессионалов", "A calmer home without sacrificing your time.": "Более спокойный дом без потери вашего времени.",
    "Welcome offer": "Приветственное предложение", "Book your cleaning today": "Забронируйте уборку сегодня", "Tell us about your home or rental, and we will confirm the best plan and available times.": "Расскажите о вашем доме или аренде, и мы подтвердим лучший план и доступное время.", "Start booking": "Начать бронирование", "Contact us": "Связаться с нами", "Instagram: domera.nl": "Instagram: domera.nl", "Book now": "Забронировать", "Questions? Message us.": "Есть вопросы? Напишите нам.", "Close": "Закрыть", "Account": "Аккаунт", "Login or register": "Войти или зарегистрироваться", "Login": "Войти", "Register": "Регистрация", "Password": "Пароль", "Continue with email": "Продолжить с email", "Continue with Google": "Продолжить с Google", "Use email or Google to continue.": "Используйте email или Google, чтобы продолжить.", "Signed in as": "Вы вошли как", "Google account connected for this frontend flow.": "Google-аккаунт подключён для этого frontend flow.", "Premium cleaning for expats and Airbnb hosts in Amsterdam.": "Премиальная уборка для экспатов и Airbnb-хостов в Амстердаме.", "Available": "Доступно", "Limited availability": "Ограниченная доступность", "hour": "час", "hours": "часа", "Your name": "Ваше имя", "Street, house number, postcode": "Улица, номер дома, индекс", "Minimum 8 characters": "Минимум 8 символов", "Select language": "Выбрать язык", "Available cleaning dates": "Доступные даты уборки", "Questions? Message us on WhatsApp": "Есть вопросы? Напишите нам в WhatsApp", "Close login": "Закрыть вход"
  },
};

translations.UK = translations.UA;

const additionalCopy = {
  NL: {
    "Easy WhatsApp booking": "Eenvoudig boeken via WhatsApp",
    "Trusted by Amsterdam homes": "Vertrouwd door Amsterdamse huishoudens",
    "Fast communication, careful cleaning, premium service.": "Snelle communicatie, zorgvuldige schoonmaak, premium service.",
    "Notes": "Notities",
    "Anything we should know? Access instructions, pets, priorities...": "Is er iets dat we moeten weten? Toegang, huisdieren, prioriteiten...",
    "Save your details for faster future bookings": "Bewaar je gegevens voor snellere toekomstige boekingen",
    "Optional convenience for returning DOMERA clients. You can continue as a guest.": "Optioneel gemak voor terugkerende DOMERA-klanten. Je kunt gewoon als gast doorgaan.",
    "First visit includes a complimentary welcome offer.": "Het eerste bezoek bevat een attent welkomstaanbod.",
    "Your first visit includes a complimentary welcome offer.": "Je eerste bezoek bevat een attent welkomstaanbod.",
    "Continue with email": "Ga verder met e-mail",
    "How should we contact you?": "Hoe kunnen we je bereiken?",
    "Choose the easiest way for us to confirm your booking and arrival time.": "Kies de makkelijkste manier om je boeking en aankomsttijd te bevestigen.",
    "Email address": "E-mailadres",
    "WhatsApp number": "WhatsApp-nummer",
    "Phone call": "Telefonisch",
    "Phone number": "Telefoonnummer",
    "Preferred contact:": "Voorkeurscontact:",
    "Preferred contact method:": "Voorkeursmethode:",
    "Preferred contact details:": "Contactgegevens:",
    "Simple & secure payment": "Eenvoudig en veilig betalen",
    "Once your booking is confirmed, you’ll receive a secure payment link by email or WhatsApp.": "Zodra je boeking is bevestigd, ontvang je een veilige betaallink per e-mail of WhatsApp.",
    "Designed to be quick, simple and stress-free.": "Ontworpen om snel, eenvoudig en zorgeloos te zijn.",
    "Accepted payment methods": "Geaccepteerde betaalmethoden",
    "Payment methods: iDEAL, Apple Pay, Credit & Debit Cards": "Betaalmethoden: iDEAL, Apple Pay, creditcards en debitcards",
    "Sending request...": "Aanvraag wordt verzonden...",
    "Your request has been received. We’ll contact you shortly.": "Je aanvraag is ontvangen. We nemen snel contact met je op.",
    "We could not send your booking request automatically. Please try again or message us on WhatsApp.": "We konden je boekingsaanvraag niet automatisch verzenden. Probeer opnieuw of stuur ons een WhatsApp-bericht.",
    "No extras": "Geen extra’s",
    "No notes": "Geen notities",
  },
  DE: {
    "Easy WhatsApp booking": "Einfache Buchung per WhatsApp",
    "Trusted by Amsterdam homes": "Vertraut von Amsterdamer Haushalten",
    "Fast communication, careful cleaning, premium service.": "Schnelle Kommunikation, sorgfältige Reinigung, Premium-Service.",
    "Notes": "Notizen",
    "Anything we should know? Access instructions, pets, priorities...": "Gibt es etwas, das wir wissen sollten? Zugang, Haustiere, Prioritäten...",
    "Save your details for faster future bookings": "Details für schnellere künftige Buchungen speichern",
    "Optional convenience for returning DOMERA clients. You can continue as a guest.": "Optionaler Komfort für wiederkehrende DOMERA-Kunden. Sie können als Gast fortfahren.",
    "First visit includes a complimentary welcome offer.": "Der erste Besuch enthält ein dezentes Willkommensangebot.",
    "Your first visit includes a complimentary welcome offer.": "Ihr erster Besuch enthält ein dezentes Willkommensangebot.",
    "Continue with email": "Mit E-Mail fortfahren",
    "How should we contact you?": "Wie sollen wir Sie kontaktieren?",
    "Choose the easiest way for us to confirm your booking and arrival time.": "Wählen Sie den einfachsten Weg, damit wir Ihre Buchung und Ankunftszeit bestätigen können.",
    "Email address": "E-Mail-Adresse",
    "WhatsApp number": "WhatsApp-Nummer",
    "Phone call": "Telefonanruf",
    "Phone number": "Telefonnummer",
    "Preferred contact:": "Bevorzugter Kontakt:",
    "Preferred contact method:": "Bevorzugte Kontaktmethode:",
    "Preferred contact details:": "Kontaktdaten:",
    "Simple & secure payment": "Einfache und sichere Zahlung",
    "Once your booking is confirmed, you’ll receive a secure payment link by email or WhatsApp.": "Sobald Ihre Buchung bestätigt ist, erhalten Sie einen sicheren Zahlungslink per E-Mail oder WhatsApp.",
    "Designed to be quick, simple and stress-free.": "Entwickelt, um schnell, einfach und stressfrei zu sein.",
    "Accepted payment methods": "Akzeptierte Zahlungsmethoden",
    "Payment methods: iDEAL, Apple Pay, Credit & Debit Cards": "Zahlungsmethoden: iDEAL, Apple Pay, Kredit- und Debitkarten",
    "Sending request...": "Anfrage wird gesendet...",
    "Your request has been received. We’ll contact you shortly.": "Ihre Anfrage ist eingegangen. Wir melden uns in Kürze.",
    "We could not send your booking request automatically. Please try again or message us on WhatsApp.": "Wir konnten Ihre Buchungsanfrage nicht automatisch senden. Bitte versuchen Sie es erneut oder schreiben Sie uns auf WhatsApp.",
    "No extras": "Keine Extras",
    "No notes": "Keine Notizen",
  },
  FR: {
    "Easy WhatsApp booking": "Réservation facile via WhatsApp",
    "Trusted by Amsterdam homes": "La confiance des foyers d’Amsterdam",
    "Fast communication, careful cleaning, premium service.": "Communication rapide, nettoyage soigneux, service premium.",
    "Notes": "Notes",
    "Anything we should know? Access instructions, pets, priorities...": "Quelque chose à savoir ? Accès, animaux, priorités...",
    "Save your details for faster future bookings": "Enregistrez vos coordonnées pour vos prochaines réservations",
    "Optional convenience for returning DOMERA clients. You can continue as a guest.": "Une option pratique pour les clients DOMERA réguliers. Vous pouvez continuer en invité.",
    "First visit includes a complimentary welcome offer.": "La première visite inclut une attention de bienvenue.",
    "Your first visit includes a complimentary welcome offer.": "Votre première visite inclut une attention de bienvenue.",
    "Continue with email": "Continuer avec e-mail",
    "How should we contact you?": "Comment devons-nous vous contacter ?",
    "Choose the easiest way for us to confirm your booking and arrival time.": "Choisissez le moyen le plus simple pour confirmer votre réservation et l’heure d’arrivée.",
    "Email address": "Adresse e-mail",
    "WhatsApp number": "Numéro WhatsApp",
    "Phone call": "Appel téléphonique",
    "Phone number": "Numéro de téléphone",
    "Preferred contact:": "Contact préféré :",
    "Preferred contact method:": "Méthode de contact préférée :",
    "Preferred contact details:": "Coordonnées préférées :",
    "Simple & secure payment": "Paiement simple et sécurisé",
    "Once your booking is confirmed, you’ll receive a secure payment link by email or WhatsApp.": "Une fois votre réservation confirmée, vous recevrez un lien de paiement sécurisé par e-mail ou WhatsApp.",
    "Designed to be quick, simple and stress-free.": "Conçu pour être rapide, simple et sans stress.",
    "Accepted payment methods": "Moyens de paiement acceptés",
    "Payment methods: iDEAL, Apple Pay, Credit & Debit Cards": "Moyens de paiement : iDEAL, Apple Pay, cartes de crédit et débit",
    "Sending request...": "Envoi de la demande...",
    "Your request has been received. We’ll contact you shortly.": "Votre demande a été reçue. Nous vous contacterons bientôt.",
    "We could not send your booking request automatically. Please try again or message us on WhatsApp.": "Nous n’avons pas pu envoyer votre demande automatiquement. Réessayez ou écrivez-nous sur WhatsApp.",
    "No extras": "Aucune option",
    "No notes": "Aucune note",
  },
  ES: {
    "Easy WhatsApp booking": "Reserva fácil por WhatsApp",
    "Trusted by Amsterdam homes": "De confianza en hogares de Ámsterdam",
    "Fast communication, careful cleaning, premium service.": "Comunicación rápida, limpieza cuidadosa, servicio premium.",
    "Notes": "Notas",
    "Anything we should know? Access instructions, pets, priorities...": "¿Algo que debamos saber? Acceso, mascotas, prioridades...",
    "Save your details for faster future bookings": "Guarda tus datos para futuras reservas más rápidas",
    "Optional convenience for returning DOMERA clients. You can continue as a guest.": "Una comodidad opcional para clientes habituales de DOMERA. Puedes continuar como invitado.",
    "First visit includes a complimentary welcome offer.": "La primera visita incluye una cortesía de bienvenida.",
    "Your first visit includes a complimentary welcome offer.": "Tu primera visita incluye una cortesía de bienvenida.",
    "Continue with email": "Continuar con email",
    "How should we contact you?": "¿Cómo debemos contactarte?",
    "Choose the easiest way for us to confirm your booking and arrival time.": "Elige la forma más fácil para confirmar tu reserva y hora de llegada.",
    "Email address": "Dirección de email",
    "WhatsApp number": "Número de WhatsApp",
    "Phone call": "Llamada telefónica",
    "Phone number": "Número de teléfono",
    "Preferred contact:": "Contacto preferido:",
    "Preferred contact method:": "Método de contacto preferido:",
    "Preferred contact details:": "Datos de contacto:",
    "Simple & secure payment": "Pago simple y seguro",
    "Once your booking is confirmed, you’ll receive a secure payment link by email or WhatsApp.": "Cuando tu reserva esté confirmada, recibirás un enlace de pago seguro por email o WhatsApp.",
    "Designed to be quick, simple and stress-free.": "Diseñado para ser rápido, simple y sin estrés.",
    "Accepted payment methods": "Métodos de pago aceptados",
    "Payment methods: iDEAL, Apple Pay, Credit & Debit Cards": "Métodos de pago: iDEAL, Apple Pay, tarjetas de crédito y débito",
    "Sending request...": "Enviando solicitud...",
    "Your request has been received. We’ll contact you shortly.": "Hemos recibido tu solicitud. Te contactaremos pronto.",
    "We could not send your booking request automatically. Please try again or message us on WhatsApp.": "No pudimos enviar tu solicitud automáticamente. Inténtalo de nuevo o escríbenos por WhatsApp.",
    "No extras": "Sin extras",
    "No notes": "Sin notas",
  },
  UK: {
    "Easy WhatsApp booking": "Легке бронювання через WhatsApp",
    "Trusted by Amsterdam homes": "Нам довіряють домівки Амстердама",
    "Fast communication, careful cleaning, premium service.": "Швидка комунікація, уважне прибирання, преміальний сервіс.",
    "Notes": "Примітки",
    "Anything we should know? Access instructions, pets, priorities...": "Щось важливе? Доступ, тварини, пріоритети...",
    "Save your details for faster future bookings": "Збережіть дані для швидших майбутніх бронювань",
    "Optional convenience for returning DOMERA clients. You can continue as a guest.": "Необов’язкова зручність для постійних клієнтів DOMERA. Ви можете продовжити як гість.",
    "First visit includes a complimentary welcome offer.": "Перший візит включає делікатну вітальну пропозицію.",
    "Your first visit includes a complimentary welcome offer.": "Ваш перший візит включає делікатну вітальну пропозицію.",
    "Continue with email": "Продовжити з email",
    "How should we contact you?": "Як нам з вами зв’язатися?",
    "Choose the easiest way for us to confirm your booking and arrival time.": "Оберіть найзручніший спосіб підтвердити бронювання та час прибуття.",
    "Email address": "Email-адреса",
    "WhatsApp number": "Номер WhatsApp",
    "Phone call": "Телефонний дзвінок",
    "Phone number": "Номер телефону",
    "Preferred contact:": "Бажаний контакт:",
    "Preferred contact method:": "Бажаний спосіб зв’язку:",
    "Preferred contact details:": "Контактні дані:",
    "Simple & secure payment": "Проста й безпечна оплата",
    "Once your booking is confirmed, you’ll receive a secure payment link by email or WhatsApp.": "Після підтвердження бронювання ви отримаєте безпечне посилання для оплати email або WhatsApp.",
    "Designed to be quick, simple and stress-free.": "Створено, щоб усе було швидко, просто й без стресу.",
    "Accepted payment methods": "Доступні способи оплати",
    "Payment methods: iDEAL, Apple Pay, Credit & Debit Cards": "Способи оплати: iDEAL, Apple Pay, кредитні та дебетові картки",
    "Sending request...": "Надсилаємо заявку...",
    "Your request has been received. We’ll contact you shortly.": "Вашу заявку отримано. Ми скоро зв’яжемося з вами.",
    "We could not send your booking request automatically. Please try again or message us on WhatsApp.": "Не вдалося автоматично надіслати заявку. Спробуйте ще раз або напишіть нам у WhatsApp.",
    "No extras": "Без додаткових послуг",
    "No notes": "Без приміток",
  },
  RU: {
    "Easy WhatsApp booking": "Удобное бронирование через WhatsApp",
    "Trusted by Amsterdam homes": "Нам доверяют дома Амстердама",
    "Fast communication, careful cleaning, premium service.": "Быстрая коммуникация, аккуратная уборка, премиальный сервис.",
    "Notes": "Примечания",
    "Anything we should know? Access instructions, pets, priorities...": "Есть что-то важное? Доступ, животные, приоритеты...",
    "Save your details for faster future bookings": "Сохраните данные для будущих быстрых бронирований",
    "Optional convenience for returning DOMERA clients. You can continue as a guest.": "Опциональное удобство для постоянных клиентов DOMERA. Можно продолжить как гость.",
    "First visit includes a complimentary welcome offer.": "Первый визит включает деликатное приветственное предложение.",
    "Your first visit includes a complimentary welcome offer.": "Ваш первый визит включает деликатное приветственное предложение.",
    "Continue with email": "Продолжить с email",
    "How should we contact you?": "Как с вами связаться?",
    "Choose the easiest way for us to confirm your booking and arrival time.": "Выберите самый удобный способ подтвердить бронирование и время приезда.",
    "Email address": "Email-адрес",
    "WhatsApp number": "Номер WhatsApp",
    "Phone call": "Телефонный звонок",
    "Phone number": "Номер телефона",
    "Preferred contact:": "Предпочтительный контакт:",
    "Preferred contact method:": "Предпочтительный способ связи:",
    "Preferred contact details:": "Контактные данные:",
    "Simple & secure payment": "Простая и безопасная оплата",
    "Once your booking is confirmed, you’ll receive a secure payment link by email or WhatsApp.": "После подтверждения бронирования вы получите безопасную ссылку для оплаты по email или WhatsApp.",
    "Designed to be quick, simple and stress-free.": "Создано, чтобы всё было быстро, просто и без стресса.",
    "Accepted payment methods": "Доступные способы оплаты",
    "Payment methods: iDEAL, Apple Pay, Credit & Debit Cards": "Способы оплаты: iDEAL, Apple Pay, кредитные и дебетовые карты",
    "Sending request...": "Отправляем заявку...",
    "Your request has been received. We’ll contact you shortly.": "Ваша заявка получена. Мы скоро свяжемся с вами.",
    "We could not send your booking request automatically. Please try again or message us on WhatsApp.": "Не удалось автоматически отправить заявку. Попробуйте ещё раз или напишите нам в WhatsApp.",
    "No extras": "Без дополнительных услуг",
    "No notes": "Без примечаний",
  },
};

Object.entries(additionalCopy).forEach(([language, copy]) => Object.assign(translations[language].text, copy));

["NL", "DE", "FR", "ES", "UK", "RU"].forEach((language) => {
  ["+€25", "+€15", "+€10", "Instagram: domera.nl", "WhatsApp", "WhatsApp: +31 6 15466593", "name@example.com", "your@email.com", "+31 6 12345678", "iDEAL", "Apple Pay", "Visa", "Mastercard"].forEach((key) => {
    translations[language].text[key] ||= translations.EN.text[key];
  });
});

const supportedLanguages = ["EN", "NL", "DE", "FR", "ES", "UK", "RU"];
const documentCopy = {
  EN: {
    title: "DOMERA Cleaning | Amsterdam Cleaning Services",
    description: "DOMERA Cleaning offers premium cleaning services for expats and Airbnb hosts in Amsterdam.",
  },
  NL: {
    title: "DOMERA Cleaning | Schoonmaakservice in Amsterdam",
    description: "DOMERA Cleaning biedt premium schoonmaakdiensten voor expats en Airbnb-hosts in Amsterdam.",
  },
  DE: {
    title: "DOMERA Cleaning | Reinigungsservice in Amsterdam",
    description: "DOMERA Cleaning bietet Premium-Reinigungsservices für Expats und Airbnb-Hosts in Amsterdam.",
  },
  FR: {
    title: "DOMERA Cleaning | Services de nettoyage à Amsterdam",
    description: "DOMERA Cleaning propose des services de nettoyage premium pour expatriés et hôtes Airbnb à Amsterdam.",
  },
  ES: {
    title: "DOMERA Cleaning | Servicios de limpieza en Ámsterdam",
    description: "DOMERA Cleaning ofrece servicios de limpieza premium para expats y anfitriones de Airbnb en Ámsterdam.",
  },
  UK: {
    title: "DOMERA Cleaning | Прибирання в Амстердамі",
    description: "DOMERA Cleaning пропонує преміальні послуги прибирання для експатів та Airbnb-хостів в Амстердамі.",
  },
  RU: {
    title: "DOMERA Cleaning | Уборка в Амстердаме",
    description: "DOMERA Cleaning предлагает премиальные услуги уборки для экспатов и Airbnb-хостов в Амстердаме.",
  },
};
const savedLanguage = localStorage.getItem(storageKeys.language) === "UA" ? "UK" : localStorage.getItem(storageKeys.language);
let activeLanguage = supportedLanguages.includes(savedLanguage)
  ? savedLanguage
  : "EN";
let translatedTextNodes = null;

function t(key) {
  return translations[activeLanguage]?.text?.[key] || translations.EN.text[key] || key;
}

function getLocale() {
  return translations[activeLanguage]?.locale || translations.EN.locale;
}

function translateStaticText() {
  if (!translatedTextNodes) {
    translatedTextNodes = [];
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        const parent = node.parentElement;
        const value = node.nodeValue.replace(/\s+/g, " ").trim();
        if (!value || !parent) return NodeFilter.FILTER_REJECT;
        if (["SCRIPT", "STYLE", "NOSCRIPT", "SVG"].includes(parent.closest("script, style, noscript, svg")?.tagName)) {
          return NodeFilter.FILTER_REJECT;
        }
        return translations.EN.text[value] ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
      },
    });

    while (walker.nextNode()) {
      const node = walker.currentNode;
      translatedTextNodes.push({
        node,
        key: node.nodeValue.replace(/\s+/g, " ").trim(),
        before: node.nodeValue.match(/^\s*/)[0],
        after: node.nodeValue.match(/\s*$/)[0],
      });
    }
  }

  translatedTextNodes.forEach(({ node, key, before, after }) => {
    node.nodeValue = `${before}${t(key)}${after}`;
  });
}

function translateAttributes() {
  ["placeholder", "aria-label", "title"].forEach((attribute) => {
    document.querySelectorAll(`[${attribute}]`).forEach((element) => {
      const cacheName = `i18n${attribute.replace(/(^|-)([a-z])/g, (_, __, char) => char.toUpperCase())}`;
      element.dataset[cacheName] ||= element.getAttribute(attribute);
      const key = element.dataset[cacheName];
      if (translations.EN.text[key]) element.setAttribute(attribute, t(key));
    });
  });
}

function setLanguageDropdown(open) {
  if (!languageDropdown || !languageTrigger) return;
  languageDropdown.classList.toggle("is-open", open);
  languageTrigger.setAttribute("aria-expanded", String(open));
}

function applyLanguage(language) {
  activeLanguage = supportedLanguages.includes(language) ? language : "EN";
  state.language = activeLanguage;
  localStorage.setItem(storageKeys.language, activeLanguage);
  document.documentElement.lang = translations[activeLanguage]?.htmlLang || "en";
  document.title = documentCopy[activeLanguage]?.title || documentCopy.EN.title;
  document.querySelector('meta[name="description"]')?.setAttribute(
    "content",
    documentCopy[activeLanguage]?.description || documentCopy.EN.description
  );
  currentLanguage.textContent = activeLanguage;
  languageOptions.forEach((option) => option.classList.toggle("is-active", option.dataset.lang === activeLanguage));
  translateStaticText();
  translateAttributes();
  document.querySelectorAll("[data-account-label]").forEach((button) => {
    button.textContent = state.user ? t("Account") : t("Login");
  });
  const authStatus = document.querySelector("[data-auth-status]");
  if (authStatus) {
    authStatus.textContent = state.user ? `${t("Signed in as")} ${state.user.email}` : t("Use email or Google to continue.");
  }
  renderCalendar();
  setStep(state.step);
  updateSummary();
}

const hourlyRate = 30;
const services = {
  "Regular Cleaning": { minimum: 0, extraHours: 0 },
  "Airbnb Cleaning": { minimum: 70, extraHours: 0, airbnb: true },
  "Deep Cleaning": { minimum: 180, extraHours: 1.5 },
  "Move-in / Move-out Cleaning": { minimum: 200, extraHours: 1 },
};
const extras = {
  "Window cleaning": { price: 25, hours: 0.5 },
  Ironing: { price: 15, hours: 0.5 },
  Laundry: { price: 15, hours: 0.5 },
  "Inside fridge": { price: 10, hours: 0.25 },
  "Inside oven": { price: 15, hours: 0.5 },
  "Inside cabinets": { price: 15, hours: 0.5 },
};
const backend = {
  async loginWithEmail(email) {
    return { email, provider: "email", name: email.split("@")[0] || "Client" };
  },
  async registerWithEmail(email) {
    return { email, provider: "email", name: email.split("@")[0] || "Client" };
  },
  async loginWithGoogle() {
    return { email: "google.client@example.com", provider: "google", name: "Google Client" };
  },
  async saveBooking(booking) {
    localStorage.setItem(storageKeys.booking, JSON.stringify(booking));
    return booking;
  },
};

const state = {
  step: 1,
  authMode: "login",
  language: activeLanguage,
  user: readJson(storageKeys.user),
  booking: {
    service: "Regular Cleaning",
    size: 55,
    rooms: "",
    extras: [],
    name: "",
    address: "",
    email: "",
    phone: "",
    notes: "",
    preferredContact: "",
    preferredContactValue: "",
    date: "",
    timeSlot: "Morning (08:00 – 12:00)",
    flexibleTime: false,
    guest: false,
  },
};

const bookingForm = document.querySelector("#bookingForm");
const authDialog = document.querySelector("#authDialog");
const authForm = document.querySelector("#authForm");
const progressItems = [...document.querySelectorAll(".booking-progress span")];
const bookingSteps = [...document.querySelectorAll(".booking-step")];
const preferredContactInputs = [...document.querySelectorAll('input[name="preferredContact"]')];
const preferredContactFields = [...document.querySelectorAll("[data-contact-field]")];

function readJson(key) {
  try { return JSON.parse(localStorage.getItem(key)); } catch { return null; }
}
function formatEuro(amount) {
  return new Intl.NumberFormat(getLocale(), { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(amount);
}
function formatHours(hours) {
  return `${Number.isInteger(hours) ? hours : hours.toFixed(1)} ${hours === 1 ? t("hour") : t("hours")}`;
}
function formatHoursCompact(hours) {
  return Number.isInteger(hours) ? `${hours}h` : `${hours.toFixed(1)}h`;
}
function toLocalDateValue(date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}
function parseLocalDate(value) {
  if (!value) return null;
  const [year, month, day] = value.split("-").map(Number);
  return new Date(year, month - 1, day);
}
function formatDisplayDate(value) {
  const date = parseLocalDate(value);
  if (!date) return t("Not selected");
  return new Intl.DateTimeFormat(getLocale(), { month: "long", day: "numeric", year: "numeric" }).format(date);
}
function baseHoursForSize(size, service) {
  const cleanSize = Number(size) || 55;
  if (services[service]?.airbnb) return cleanSize < 70 ? 2.5 : 3;
  if (cleanSize < 40) return 2.5;
  if (cleanSize <= 70) return 3;
  if (cleanSize <= 100) return cleanSize <= 85 ? 3.5 : 4;
  return 4.5;
}
function calculateEstimate() {
  const service = services[state.booking.service] || services["Regular Cleaning"];
  const baseHours = baseHoursForSize(state.booking.size, state.booking.service) + service.extraHours;
  const roomCount = Number(state.booking.rooms);
  const roomAdjustment = roomCount > 4 ? (roomCount - 4) * 0.25 : 0;
  const extrasHours = state.booking.extras.reduce((sum, item) => sum + (extras[item]?.hours || 0), 0);
  const estimatedHours = Math.ceil((baseHours + roomAdjustment + extrasHours) * 4) / 4;
  const hourlyPrice = estimatedHours * hourlyRate;
  const cleaningPrice = Math.max(hourlyPrice, service.minimum);
  const extrasTotal = state.booking.extras.reduce((sum, item) => sum + (extras[item]?.price || 0), 0);
  return { estimatedHours, hourlyPrice, cleaningPrice, extrasTotal, total: cleaningPrice + extrasTotal };
}
function getPreferredContactDefault() {
  return window.matchMedia("(max-width: 760px)").matches ? "WhatsApp" : "Email";
}
function getPreferredContactMethod() {
  return bookingForm.querySelector('input[name="preferredContact"]:checked')?.value || getPreferredContactDefault();
}
function getPreferredContactInput(method = getPreferredContactMethod()) {
  return preferredContactFields.find((field) => field.dataset.contactField === method)?.querySelector("input") || null;
}
function getPreferredContactValue() {
  return getPreferredContactInput()?.value.trim() || "";
}
function syncPreferredContactFields() {
  const method = getPreferredContactMethod();
  preferredContactFields.forEach((field) => {
    const input = field.querySelector("input");
    const isActive = field.dataset.contactField === method;
    field.classList.toggle("is-active", isActive);
    input.disabled = !isActive;
    input.required = isActive;
    if (!isActive) return;
    if (method === "Email" && !input.value) input.value = bookingForm.querySelector('input[name="contactEmail"]')?.value || "";
    if ((method === "WhatsApp" || method === "Phone call") && !input.value) input.value = bookingForm.querySelector('input[name="phone"]')?.value || "";
  });
  state.booking.preferredContact = method;
  state.booking.preferredContactValue = getPreferredContactValue();
}
function initPreferredContact() {
  const defaultMethod = getPreferredContactDefault();
  const input = preferredContactInputs.find((item) => item.value === defaultMethod) || preferredContactInputs[0];
  if (input) input.checked = true;
  syncPreferredContactFields();
}
function setStep(nextStep) {
  state.step = Math.min(5, Math.max(1, nextStep));
  bookingSteps.forEach((step) => step.classList.toggle("is-active", Number(step.dataset.step) === state.step));
  progressItems.forEach((item, index) => item.classList.toggle("is-active", index + 1 <= state.step));
  document.querySelector("[data-prev-step]").disabled = state.step === 1;
  document.querySelector("[data-next-step]").textContent = state.step === 5 ? t("Request booking") : t("Continue booking");
}
function collectBooking() {
  const data = new FormData(bookingForm);
  state.booking.service = data.get("service") || "Regular Cleaning";
  state.booking.size = Number(data.get("size")) || 55;
  state.booking.rooms = data.get("rooms") || "";
  state.booking.extras = data.getAll("extras");
  state.booking.name = data.get("name") || "";
  state.booking.address = data.get("address") || "";
  state.booking.email = data.get("contactEmail") || "";
  state.booking.phone = data.get("phone") || "";
  state.booking.notes = data.get("notes") || "";
  syncPreferredContactFields();
  state.booking.preferredContact = data.get("preferredContact") || getPreferredContactDefault();
  state.booking.preferredContactValue = getPreferredContactValue();
  state.booking.date = data.get("date") || state.booking.date;
  state.booking.timeSlot = data.get("timeSlot") || state.booking.timeSlot;
  state.booking.flexibleTime = data.get("flexibleTime") === "on";
}
function updateExtraButtons() {
  document.querySelectorAll("[data-extra]").forEach((button) => {
    button.classList.toggle("is-selected", state.booking.extras.includes(button.dataset.extra));
  });
}
function updateSummary() {
  collectBooking();
  const estimate = calculateEstimate();
  const extrasLabel = state.booking.extras.length
    ? `${formatEuro(estimate.extrasTotal)} (${state.booking.extras.map((item) => t(item)).join(", ")})`
    : formatEuro(0);
  const user = state.user
    ? `${t("Logged in as")} ${state.user.email}`
    : state.booking.guest ? t("Continuing as guest") : t("Guest checkout available");
  document.querySelector("[data-estimate-message]").innerHTML =
    `<span>${t("Estimated cleaning time:")} ${formatHours(estimate.estimatedHours)}</span><small>${t("Final time may vary depending on apartment condition")}</small>`;
  document.querySelector("[data-summary-service]").textContent = `${t("Service:")} ${t(state.booking.service)}`;
  document.querySelector("[data-summary-size]").textContent = `${t("Apartment:")} ${state.booking.size} m²`;
  document.querySelector("[data-summary-hours]").textContent = `${t("Estimated hours:")} ${formatHours(estimate.estimatedHours)}`;
  document.querySelector("[data-summary-base]").textContent =
    estimate.cleaningPrice > estimate.hourlyPrice
      ? `${t("Cleaning minimum:")} ${formatEuro(estimate.cleaningPrice)} (${formatHoursCompact(estimate.estimatedHours)} × ${formatEuro(hourlyRate)} = ${formatEuro(estimate.hourlyPrice)})`
      : `${t("Cleaning:")} ${formatHoursCompact(estimate.estimatedHours)} × ${formatEuro(hourlyRate)} = ${formatEuro(estimate.cleaningPrice)}`;
  document.querySelector("[data-summary-extras]").textContent = `${t("Extras:")} ${extrasLabel}`;
  document.querySelector("[data-summary-date]").textContent = `${t("Date:")} ${formatDisplayDate(state.booking.date)}`;
  document.querySelector("[data-summary-time]").textContent =
    `${t("Preferred time:")} ${state.booking.flexibleTime ? `${t(state.booking.timeSlot)} (${t("flexible")})` : t(state.booking.timeSlot)}`;
  document.querySelector("[data-summary-contact]").textContent =
    `${t("Preferred contact:")} ${t(state.booking.preferredContact || getPreferredContactDefault())}`;
  document.querySelector("[data-summary-total]").textContent = `${t("Total:")} ${formatEuro(estimate.total)}`;
  document.querySelector("[data-summary-user]").textContent = `${t("Status:")} ${user}`;
  updateExtraButtons();
}

function setBookingStatus(message, type = "") {
  const status = document.querySelector("[data-booking-status]");
  if (!status) return;
  status.textContent = message;
  status.className = `booking-status${message ? " is-visible" : ""}${type ? ` is-${type}` : ""}`;
}

function buildBookingEmail(estimate) {
  const extrasLabel = state.booking.extras.length ? state.booking.extras.join(", ") : t("No extras");
  const notes = state.booking.notes.trim() || t("No notes");
  return [
    "New booking request from DOMERA Cleaning website",
    "",
    "Customer details:",
    `Name: ${state.booking.name}`,
    `Phone: ${state.booking.phone}`,
    `Email: ${state.booking.email}`,
    `Address: ${state.booking.address}`,
    `Preferred contact method: ${state.booking.preferredContact}`,
    `Preferred contact details: ${state.booking.preferredContactValue}`,
    "",
    "Booking details:",
    `Cleaning type: ${state.booking.service}`,
    `Apartment size: ${state.booking.size} m²`,
    `Rooms: ${state.booking.rooms || "Not provided"}`,
    `Extras: ${extrasLabel}`,
    `Date: ${formatDisplayDate(state.booking.date)}`,
    `Time: ${state.booking.flexibleTime ? `${state.booking.timeSlot} (flexible)` : state.booking.timeSlot}`,
    `Estimated hours: ${formatHours(estimate.estimatedHours)}`,
    `Cleaning price: ${formatEuro(estimate.cleaningPrice)}`,
    `Extras total: ${formatEuro(estimate.extrasTotal)}`,
    `Total price: ${formatEuro(estimate.total)}`,
    `Notes: ${notes}`,
  ].join("\n");
}

function buildBookingEmailHtml(estimate) {
  const extrasLabel = state.booking.extras.length ? state.booking.extras.join(", ") : "No extras";
  const notes = state.booking.notes.trim() || "No notes";
  return `
    <div style="margin:0;padding:28px;background:#f5f3ef;color:#0b1b2b;font-family:Montserrat,Arial,sans-serif;">
      <div style="max-width:680px;margin:0 auto;background:#ffffff;border:1px solid #ece9e3;border-radius:18px;padding:28px;">
        <p style="margin:0 0 8px;color:#6b7280;font-size:11px;font-weight:700;letter-spacing:0.14em;text-transform:uppercase;">DOMERA Cleaning</p>
        <h1 style="margin:0 0 24px;color:#0b1b2b;font-family:Georgia,serif;font-size:32px;line-height:1.1;">New DOMERA Booking Request</h1>
        <div style="display:grid;gap:14px;">
          <div style="border:1px solid #ece9e3;border-radius:14px;padding:18px;background:#fbfaf7;">
            <h2 style="margin:0 0 12px;font-size:15px;">Customer details</h2>
            <p style="margin:0 0 6px;"><strong>Name:</strong> ${state.booking.name}</p>
            <p style="margin:0 0 6px;"><strong>Phone:</strong> ${state.booking.phone}</p>
            <p style="margin:0 0 6px;"><strong>Email:</strong> ${state.booking.email}</p>
            <p style="margin:0 0 6px;"><strong>Address:</strong> ${state.booking.address}</p>
            <p style="margin:0;"><strong>Preferred contact:</strong> ${state.booking.preferredContact} — ${state.booking.preferredContactValue}</p>
          </div>
          <div style="border:1px solid #ece9e3;border-radius:14px;padding:18px;background:#ffffff;">
            <h2 style="margin:0 0 12px;font-size:15px;">Booking details</h2>
            <p style="margin:0 0 6px;"><strong>Cleaning type:</strong> ${state.booking.service}</p>
            <p style="margin:0 0 6px;"><strong>Apartment:</strong> ${state.booking.size} m², ${state.booking.rooms || "rooms not provided"}</p>
            <p style="margin:0 0 6px;"><strong>Extras:</strong> ${extrasLabel}</p>
            <p style="margin:0 0 6px;"><strong>Date:</strong> ${formatDisplayDate(state.booking.date)}</p>
            <p style="margin:0 0 6px;"><strong>Time:</strong> ${state.booking.flexibleTime ? `${state.booking.timeSlot} (flexible)` : state.booking.timeSlot}</p>
            <p style="margin:0 0 6px;"><strong>Estimated hours:</strong> ${formatHours(estimate.estimatedHours)}</p>
            <p style="margin:0;color:#c8a97e;"><strong>Total price:</strong> ${formatEuro(estimate.total)}</p>
          </div>
          <div style="border:1px solid #ece9e3;border-radius:14px;padding:18px;background:#fbfaf7;">
            <h2 style="margin:0 0 12px;font-size:15px;">Notes</h2>
            <p style="margin:0;color:#333d4f;">${notes}</p>
          </div>
        </div>
      </div>
    </div>
  `;
}

async function sendBookingRequest() {
  collectBooking();
  const estimate = calculateEstimate();
  const message = buildBookingEmail(estimate);
  const htmlMessage = buildBookingEmailHtml(estimate);
  const payload = new FormData();
  payload.append("_subject", "New DOMERA Booking Request");
  payload.append("_template", "box");
  payload.append("_captcha", "false");
  payload.append("name", state.booking.name);
  payload.append("email", state.booking.email);
  payload.append("phone", state.booking.phone);
  payload.append("address", state.booking.address);
  payload.append("preferred_contact_method", state.booking.preferredContact);
  payload.append("preferred_contact_details", state.booking.preferredContactValue);
  payload.append("cleaning_type", state.booking.service);
  payload.append("apartment_size", `${state.booking.size} m²`);
  payload.append("rooms", state.booking.rooms || "Not provided");
  payload.append("extras", state.booking.extras.length ? state.booking.extras.join(", ") : "No extras");
  payload.append("date", formatDisplayDate(state.booking.date));
  payload.append("time", state.booking.flexibleTime ? `${state.booking.timeSlot} (flexible)` : state.booking.timeSlot);
  payload.append("total_price", formatEuro(estimate.total));
  payload.append("notes", state.booking.notes.trim() || "No notes");
  payload.append("message", message);
  payload.append("html_booking_summary", htmlMessage);

  const response = await fetch(bookingEmailEndpoint, {
    method: "POST",
    headers: { Accept: "application/json" },
    body: payload,
  });
  if (!response.ok) throw new Error("Booking email request failed");
  return backend.saveBooking({ ...state.booking, estimate, emailBody: message, emailHtml: htmlMessage });
}

function syncService(service) {
  const input = bookingForm.querySelector(`input[name="service"][value="${service}"]`);
  if (!input) return;
  input.checked = true;
  state.booking.service = service;
  setStep(1);
  document.querySelector("#booking").scrollIntoView({ behavior: "smooth" });
  updateSummary();
}
function toggleExtra(extra) {
  const input = [...bookingForm.querySelectorAll('input[name="extras"]')].find((item) => item.value === extra);
  if (!input) return;
  input.checked = !input.checked;
  updateSummary();
}
function validateCurrentStep() {
  collectBooking();
  if (state.step === 2) {
    const sizeInput = bookingForm.querySelector('input[name="size"]');
    if (!sizeInput.checkValidity()) { sizeInput.reportValidity(); return false; }
  }
  if (state.step === 4 && !state.booking.date) return false;
  if (state.step === 5) {
    const requiredInputs = ['input[name="name"]', 'input[name="contactEmail"]', 'input[name="phone"]', 'input[name="address"]'].map((selector) => bookingForm.querySelector(selector));
    const invalid = requiredInputs.find((input) => !input.checkValidity());
    if (invalid) { invalid.reportValidity(); return false; }
    const preferredInput = getPreferredContactInput();
    if (preferredInput && !preferredInput.checkValidity()) { preferredInput.reportValidity(); return false; }
  }
  return true;
}
function renderCalendar() {
  const calendar = document.querySelector("[data-calendar]");
  const selectedInput = document.querySelector("[data-selected-date]");
  if (!calendar || !selectedInput) return;
  calendar.innerHTML = "";
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const days = Array.from({ length: 21 }, (_, index) => {
    const date = new Date(today);
    date.setDate(today.getDate() + index);
    return date;
  });
  state.booking.date ||= toLocalDateValue(days[1] || days[0]);
  selectedInput.value = state.booking.date;
  days.forEach((date, index) => {
    const value = toLocalDateValue(date);
    const button = document.createElement("button");
    button.className = "calendar-day";
    button.type = "button";
    button.dataset.date = value;
    button.classList.toggle("is-selected", value === state.booking.date);
    button.innerHTML = `<span>${new Intl.DateTimeFormat(getLocale(), { weekday: "short" }).format(date)}</span><strong>${date.getDate()}</strong><em>${new Intl.DateTimeFormat(getLocale(), { month: "short" }).format(date)}</em><small>${[2, 6, 11, 16].includes(index) ? t("Limited availability") : t("Available")}</small>`;
    button.addEventListener("click", () => {
      state.booking.date = value;
      selectedInput.value = value;
      document.querySelectorAll(".calendar-day").forEach((day) => day.classList.toggle("is-selected", day.dataset.date === value));
      updateSummary();
    });
    calendar.append(button);
  });
}

document.querySelector("[data-menu-toggle]").addEventListener("click", () => {
  const menu = document.querySelector("[data-mobile-menu]");
  const isOpen = menu.classList.toggle("is-open");
  document.body.classList.toggle("menu-open", isOpen);
  document.querySelector("[data-menu-toggle]").setAttribute("aria-expanded", String(isOpen));
});
document.querySelectorAll("[data-mobile-menu] a").forEach((link) => {
  link.addEventListener("click", () => {
    document.querySelector("[data-mobile-menu]").classList.remove("is-open");
    document.body.classList.remove("menu-open");
    document.querySelector("[data-menu-toggle]").setAttribute("aria-expanded", "false");
  });
});
document.querySelectorAll("[data-select-service]").forEach((card) => card.addEventListener("click", () => syncService(card.dataset.selectService)));
document.querySelectorAll("[data-extra]").forEach((button) => button.addEventListener("click", () => toggleExtra(button.dataset.extra)));
preferredContactInputs.forEach((input) => input.addEventListener("change", () => {
  syncPreferredContactFields();
  setBookingStatus("");
  updateSummary();
}));
bookingForm.addEventListener("input", () => { setBookingStatus(""); updateSummary(); });
bookingForm.addEventListener("change", () => { setBookingStatus(""); updateSummary(); });
document.querySelector("[data-prev-step]").addEventListener("click", () => setStep(state.step - 1));
document.querySelector("[data-next-step]").addEventListener("click", async () => {
  if (!validateCurrentStep()) return;
  if (state.step < 5) { setStep(state.step + 1); updateSummary(); return; }
  const button = document.querySelector("[data-next-step]");
  button.disabled = true;
  button.textContent = t("Sending request...");
  setBookingStatus(t("Sending request..."));
  try {
    await sendBookingRequest();
    state.booking.guest = true;
    updateSummary();
    setBookingStatus(t("Your request has been received. We’ll contact you shortly."), "success");
    document.querySelector("[data-summary-user]").textContent = state.user
      ? `${t("Status:")} ${t("Booking requested for")} ${state.user.email}`
      : `${t("Status:")} ${t("Guest booking requested")}`;
  } catch (error) {
    console.error(error);
    setBookingStatus(t("We could not send your booking request automatically. Please try again or message us on WhatsApp."), "error");
  } finally {
    button.disabled = false;
    setStep(state.step);
  }
});
document.querySelector("[data-guest]").addEventListener("click", () => { state.booking.guest = true; updateSummary(); });
document.querySelectorAll("[data-open-auth]").forEach((button) => button.addEventListener("click", () => authDialog.showModal()));
document.querySelector("[data-close-auth]").addEventListener("click", () => authDialog.close());
document.querySelectorAll("[data-auth-mode]").forEach((button) => {
  button.addEventListener("click", () => {
    state.authMode = button.dataset.authMode;
    document.querySelectorAll("[data-auth-mode]").forEach((tab) => tab.classList.toggle("is-active", tab === button));
  });
});
authForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const email = new FormData(authForm).get("email");
  state.user = state.authMode === "register" ? await backend.registerWithEmail(email) : await backend.loginWithEmail(email);
  localStorage.setItem(storageKeys.user, JSON.stringify(state.user));
  document.querySelector("[data-auth-status]").textContent = `${t("Signed in as")} ${state.user.email}`;
  document.querySelectorAll("[data-account-label]").forEach((button) => { button.textContent = t("Account"); });
  updateSummary();
  setTimeout(() => authDialog.close(), 450);
});
document.querySelectorAll("[data-google-login]").forEach((button) => button.addEventListener("click", async () => {
  state.user = await backend.loginWithGoogle();
  localStorage.setItem(storageKeys.user, JSON.stringify(state.user));
  const authStatus = document.querySelector("[data-auth-status]");
  if (authStatus) authStatus.textContent = t("Google account connected for this frontend flow.");
  document.querySelectorAll("[data-account-label]").forEach((item) => { item.textContent = t("Account"); });
  updateSummary();
  if (authDialog.open) setTimeout(() => authDialog.close(), 450);
}));

const languageDropdown = document.querySelector("[data-language-dropdown]");
const languageTrigger = document.querySelector("[data-language-trigger]");
const currentLanguage = document.querySelector("[data-current-language]");
const languageOptions = [...document.querySelectorAll("[data-language-option]")];

languageTrigger?.addEventListener("click", (event) => {
  event.stopPropagation();
  setLanguageDropdown(!languageDropdown.classList.contains("is-open"));
});

languageOptions.forEach((button) => {
  button.addEventListener("click", (event) => {
    event.stopPropagation();
    applyLanguage(button.dataset.lang);
    setLanguageDropdown(false);
  });
});

document.addEventListener("click", (event) => {
  if (!languageDropdown?.contains(event.target)) setLanguageDropdown(false);
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") setLanguageDropdown(false);
});

document.querySelectorAll("[data-booking-cta]").forEach((link) => {
  link.addEventListener("click", (event) => {
    const bookingSection = document.querySelector("#booking");
    if (!bookingSection) return;
    event.preventDefault();
    bookingSection.classList.remove("is-scroll-focus");
    bookingSection.scrollIntoView({ behavior: "smooth", block: "start" });
    window.history.replaceState(null, "", "#booking");
    window.setTimeout(() => bookingSection.classList.add("is-scroll-focus"), 260);
    window.setTimeout(() => bookingSection.classList.remove("is-scroll-focus"), 1100);
  });
});

function setupRevealAnimations() {
  const selectors = [
    ".hero-content",
    ".section-heading",
    ".service-card",
    ".extra-option",
    ".plan-card",
    ".steps-grid article",
    ".trust-card",
    ".social-grid article",
    ".booking-layout > .section-heading",
    ".booking-panel",
    ".booking-summary",
    ".contact-section > *",
    ".site-footer > *",
  ];
  const elements = [...document.querySelectorAll(selectors.join(","))];

  elements.forEach((element) => element.classList.add("reveal"));

  [
    ".trust-grid",
    ".card-grid",
    ".extras-grid",
    ".pricing-grid",
    ".steps-grid",
    ".social-grid",
  ].forEach((groupSelector) => {
    document.querySelectorAll(groupSelector).forEach((group) => {
      [...group.children].forEach((child, index) => {
        child.style.setProperty("--reveal-delay", `${Math.min(index * 70, 280)}ms`);
      });
    });
  });

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    elements.forEach((element) => element.classList.add("is-visible"));
    return;
  }

  requestAnimationFrame(() => document.querySelector(".hero-content")?.classList.add("is-visible"));

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.16, rootMargin: "0px 0px -8% 0px" }
  );

  elements.forEach((element) => {
    if (element.classList.contains("hero-content")) return;
    observer.observe(element);
  });
}

initPreferredContact();
applyLanguage(activeLanguage);
setupRevealAnimations();
