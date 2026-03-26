// ── FLORIDA – Class E Knowledge Exam ────────────────────────────
// Based on the official FLHSMV Florida Driver License Handbook 2026
// 50 questions · 5 languages: en, it, es, pt, fr
window.STATE_DATA = window.STATE_DATA || {};
window.STATE_DATA.fl = {
  id: "fl",
  nameEn: "Florida",
  emoji: "🌴",
  examInfo: { total: 50, toPass: 40, passPct: 80, minutes: 60 },
  questions: [
    // ── ROAD SIGNS ──────────────────────────────────────────────
    {
      cat:"signs",
      q:{ en:"A red octagonal sign means:",
          it:"Un segnale ottagonale rosso significa:",
          es:"Una señal octagonal roja significa:",
          pt:"Uma placa octagonal vermelha significa:",
          fr:"Un panneau octogonal rouge signifie :" },
      options:[
        { en:"Slow down",             it:"Rallentare",                    es:"Reducir la velocidad",       pt:"Diminuir a velocidade",       fr:"Ralentir" },
        { en:"Stop completely",       it:"Fermarsi completamente",        es:"Detenerse completamente",    pt:"Parar completamente",         fr:"S'arrêter complètement" },
        { en:"Yield to traffic",      it:"Dare la precedenza",            es:"Ceder el paso",              pt:"Ceder a passagem",            fr:"Céder la priorité" },
        { en:"No entry",              it:"Divieto di accesso",            es:"Prohibido el acceso",        pt:"Proibida a entrada",          fr:"Accès interdit" }
      ],
      correct:1,
      x:{ en:"The red octagon (STOP) requires a complete stop before the stop line or crosswalk.",
          it:"Il segnale ottagonale rosso (STOP) richiede un arresto completo prima della linea di stop o del passaggio pedonale.",
          es:"El octágono rojo (STOP) exige una parada completa antes de la línea de pare o el cruce peatonal.",
          pt:"O octógono vermelho (PARE) exige parada completa antes da faixa de pedestre ou linha de parada.",
          fr:"L'octogone rouge (STOP) exige un arrêt complet avant la ligne d'arrêt ou le passage piéton." }
    },
    {
      cat:"signs",
      q:{ en:"A yellow diamond-shaped sign indicates:",
          it:"Un segnale a rombo giallo indica:",
          es:"Una señal en forma de diamante amarillo indica:",
          pt:"Uma placa losangular amarela indica:",
          fr:"Un panneau en losange jaune indique :" },
      options:[
        { en:"A regulatory rule",         it:"Una norma obbligatoria",        es:"Una norma obligatoria",       pt:"Uma norma obrigatória",        fr:"Une règle réglementaire" },
        { en:"A potential hazard ahead",  it:"Un pericolo potenziale",        es:"Un peligro potencial",        pt:"Um perigo potencial à frente",  fr:"Un danger potentiel" },
        { en:"A school zone",             it:"Una zona scolastica",           es:"Una zona escolar",            pt:"Uma zona escolar",             fr:"Une zone scolaire" },
        { en:"A construction speed limit",it:"Limite in zona lavori",         es:"Límite en zona de obras",     pt:"Limite em obra",               fr:"Limite en zone de travaux" }
      ],
      correct:1,
      x:{ en:"Yellow diamonds are warning signs alerting drivers to hazards, curves, or merging traffic.",
          it:"I rombi gialli sono segnali di avvertimento per pericoli, curve o traffico in confluenza.",
          es:"Los rombos amarillos son señales de advertencia sobre peligros, curvas o confluencias.",
          pt:"Os losangos amarelos são placas de advertência sobre perigos, curvas ou confluências.",
          fr:"Les losanges jaunes sont des panneaux d'avertissement signalant des dangers, des virages ou des convergences." }
    },
    {
      cat:"signs",
      q:{ en:"A white rectangular sign with black lettering is a:",
          it:"Un segnale rettangolare bianco con lettere nere è:",
          es:"Una señal rectangular blanca con letras negras es:",
          pt:"Uma placa retangular branca com letras pretas é:",
          fr:"Un panneau rectangulaire blanc à lettres noires est :" },
      options:[
        { en:"Warning sign",              it:"Segnale di avvertimento",       es:"Señal de advertencia",        pt:"Placa de advertência",         fr:"Panneau d'avertissement" },
        { en:"Regulatory sign you must obey",it:"Segnale normativo da rispettare",es:"Señal reglamentaria a obedecer",pt:"Placa regulatória a obedecer",fr:"Panneau réglementaire à respecter" },
        { en:"Guide/informational sign",  it:"Segnale informativo",           es:"Señal informativa",           pt:"Placa informativa",            fr:"Panneau d'information" },
        { en:"Temporary traffic sign",    it:"Segnale temporaneo",            es:"Señal temporal",              pt:"Placa temporária",             fr:"Panneau temporaire" }
      ],
      correct:1,
      x:{ en:"White rectangular signs are regulatory (speed limits, no turns). Drivers must comply.",
          it:"I segnali rettangolari bianchi sono normativi (limiti, divieti). I conducenti devono rispettarli.",
          es:"Las señales rectangulares blancas son reglamentarias (límites, prohibiciones). Los conductores deben obedecerlas.",
          pt:"As placas retangulares brancas são regulatórias (limites, proibições). Os motoristas devem obedecê-las.",
          fr:"Les panneaux rectangulaires blancs sont réglementaires (limitations, interdictions). Les conducteurs doivent les respecter." }
    },
    {
      cat:"signs",
      q:{ en:"A triangular red-bordered inverted sign is a:",
          it:"Un segnale triangolare capovolto con bordo rosso è:",
          es:"Una señal triangular invertida con borde rojo es:",
          pt:"Uma placa triangular invertida com borda vermelha é:",
          fr:"Un panneau triangulaire inversé à bordure rouge est :" },
      options:[
        { en:"STOP sign",     it:"Segnale STOP",           es:"Señal de ALTO",         pt:"Placa de PARE",          fr:"Panneau STOP" },
        { en:"YIELD sign",    it:"Segnale di precedenza",  es:"Señal de CEDA el paso", pt:"Placa de DÊ A PREFERÊNCIA",fr:"Panneau CÉDEZ le passage" },
        { en:"Warning sign",  it:"Segnale di avvertimento",es:"Señal de advertencia",  pt:"Placa de advertência",   fr:"Panneau d'avertissement" },
        { en:"No-passing zone",it:"Zona sorpasso vietato", es:"Zona de no adelantar",  pt:"Proibido ultrapassar",   fr:"Zone de dépassement interdit" }
      ],
      correct:1,
      x:{ en:"The inverted red triangle (YIELD) means slow down and give right-of-way to traffic in the intersection.",
          it:"Il triangolo rovesciato rosso (YIELD) significa rallentare e cedere la precedenza al traffico nell'incrocio.",
          es:"El triángulo invertido rojo (CEDA) significa reducir velocidad y ceder el paso al tráfico.",
          pt:"O triângulo invertido vermelho (DÊ A PREFERÊNCIA) significa reduzir a velocidade e ceder a passagem.",
          fr:"Le triangle inversé rouge (CÉDEZ) signifie ralentir et céder la priorité aux véhicules dans l'intersection." }
    },
    {
      cat:"signs",
      q:{ en:"An orange sign in a work zone means:",
          it:"Un segnale arancione in una zona di lavori significa:",
          es:"Una señal naranja en una zona de obras significa:",
          pt:"Uma placa laranja em zona de obras significa:",
          fr:"Un panneau orange en zone de travaux signifie :" },
      options:[
        { en:"Speed up to exit the zone",       it:"Accelerare per uscire dalla zona",  es:"Acelerar para salir de la zona",    pt:"Acelerar para sair da zona",       fr:"Accélérer pour quitter la zone" },
        { en:"Temporary traffic control in effect",it:"Controllo traffico temporaneo", es:"Control de tráfico temporal vigente",pt:"Controle de tráfego temporário",  fr:"Contrôle temporaire du trafic" },
        { en:"Road permanently closed",         it:"Strada chiusa definitivamente",    es:"Vía cerrada permanentemente",       pt:"Via permanentemente fechada",      fr:"Route définitivement fermée" },
        { en:"Workers not present",             it:"Gli operai sono assenti",          es:"No hay trabajadores presentes",     pt:"Trabalhadores ausentes",           fr:"Pas de travailleurs présents" }
      ],
      correct:1,
      x:{ en:"Orange signs mark temporary controls in work zones. Fines are doubled for violations here.",
          it:"I segnali arancioni indicano controlli temporanei nelle zone lavori. Le multe sono raddoppiate.",
          es:"Las señales naranjas indican controles temporales en zonas de obras. Las multas se duplican.",
          pt:"Placas laranjas indicam controles temporários em obras. As multas são dobradas por infrações.",
          fr:"Les panneaux orange indiquent des contrôles temporaires en zone de travaux. Les amendes sont doublées." }
    },
    {
      cat:"signs",
      q:{ en:"A green highway sign provides:",
          it:"Un segnale autostradale verde fornisce:",
          es:"Una señal verde en la autopista proporciona:",
          pt:"Uma placa verde na rodovia fornece:",
          fr:"Un panneau vert sur l'autoroute fournit :" },
      options:[
        { en:"Speed limit info",         it:"Informazioni sul limite",          es:"Información sobre límite de velocidad",pt:"Informações sobre limite de velocidade",fr:"Informations sur la vitesse limite" },
        { en:"Direction and distance",   it:"Direzione e distanza",             es:"Dirección y distancia",             pt:"Direção e distância",              fr:"Direction et distance" },
        { en:"Hazard warnings",          it:"Avvisi di pericolo",               es:"Advertencias de peligro",           pt:"Avisos de perigo",                 fr:"Avertissements de danger" },
        { en:"Regulatory instructions",  it:"Istruzioni normative",             es:"Instrucciones reglamentarias",      pt:"Instruções regulatórias",          fr:"Instructions réglementaires" }
      ],
      correct:1,
      x:{ en:"Green signs are guide signs providing directional and distance information.",
          it:"I segnali verdi sono segnali di orientamento con informazioni su direzione e distanza.",
          es:"Las señales verdes son señales de guía con información de dirección y distancia.",
          pt:"Placas verdes são placas de orientação com informações de direção e distância.",
          fr:"Les panneaux verts sont des panneaux de guidage indiquant la direction et la distance." }
    },
    {
      cat:"signs",
      q:{ en:"A pennant-shaped yellow sign on the left marks:",
          it:"Un segnale a pennacchio giallo a sinistra segna:",
          es:"Una señal amarilla en forma de banderín a la izquierda marca:",
          pt:"Uma placa amarela em forma de flâmula à esquerda marca:",
          fr:"Un panneau jaune en fanion à gauche marque :" },
      options:[
        { en:"No U-turn ahead",              it:"Divieto di inversione",            es:"Prohibida la vuelta en U",          pt:"Proibido retorno",                fr:"Demi-tour interdit" },
        { en:"Beginning of a no-passing zone",it:"Inizio zona sorpasso vietato",    es:"Inicio de zona de no adelantar",    pt:"Início de zona de proibição de ultrapassagem",fr:"Début de zone de dépassement interdit" },
        { en:"Merging traffic ahead",        it:"Traffico in confluenza",           es:"Tráfico confluyente adelante",      pt:"Tráfego convergindo à frente",     fr:"Convergence de trafic" },
        { en:"School zone warning",          it:"Avviso zona scolastica",           es:"Advertencia zona escolar",          pt:"Aviso zona escolar",               fr:"Avertissement zone scolaire" }
      ],
      correct:1,
      x:{ en:"The pennant-shaped sign marks the start of a no-passing zone and is placed on the left side.",
          it:"Il segnale a pennacchio segna l'inizio di una zona di sorpasso vietato ed è posizionato a sinistra.",
          es:"La señal en banderín marca el inicio de una zona de no adelantar y está en el lado izquierdo.",
          pt:"A placa em flâmula marca o início de zona de proibição de ultrapassagem, no lado esquerdo.",
          fr:"Le panneau en fanion marque le début d'une zone de dépassement interdit, placé à gauche." }
    },
    {
      cat:"signs",
      q:{ en:"A blue highway sign provides information about:",
          it:"Un segnale autostradale blu fornisce informazioni su:",
          es:"Una señal azul en la autopista informa sobre:",
          pt:"Uma placa azul na rodovia informa sobre:",
          fr:"Un panneau bleu sur l'autoroute renseigne sur :" },
      options:[
        { en:"Speed limits",                      it:"Limiti di velocità",              es:"Límites de velocidad",             pt:"Limites de velocidade",            fr:"Limitations de vitesse" },
        { en:"Motorist services (gas, food, lodging)",it:"Servizi per automobilisti",   es:"Servicios para automovilistas",    pt:"Serviços para motoristas",         fr:"Services aux automobilistes" },
        { en:"Hazards and road conditions",       it:"Pericoli e condizioni stradali",  es:"Peligros y condiciones viales",    pt:"Perigos e condições da via",       fr:"Dangers et conditions routières" },
        { en:"State and national parks",          it:"Parchi statali e nazionali",      es:"Parques estatales y nacionales",   pt:"Parques estaduais e nacionais",    fr:"Parcs d'État et nationaux" }
      ],
      correct:1,
      x:{ en:"Blue signs indicate motorist services: gas stations, rest areas, restaurants, lodging, hospitals.",
          it:"I segnali blu indicano servizi per automobilisti: stazioni di servizio, aree sosta, ristoranti, ospedali.",
          es:"Las señales azules indican servicios: gasolineras, áreas de descanso, restaurantes, alojamiento, hospitales.",
          pt:"Placas azuis indicam serviços: postos de gasolina, áreas de descanso, restaurantes, hospedagem, hospitais.",
          fr:"Les panneaux bleus indiquent les services : stations-service, aires de repos, restaurants, hébergement, hôpitaux." }
    },

    // ── TRAFFIC LAWS ────────────────────────────────────────────
    {
      cat:"laws",
      q:{ en:"Speed limit in a Florida school zone when children are present:",
          it:"Limite di velocità in una zona scolastica della Florida con bambini presenti:",
          es:"Límite de velocidad en zona escolar de Florida cuando hay niños:",
          pt:"Limite de velocidade em zona escolar na Flórida com crianças presentes:",
          fr:"Limite de vitesse en zone scolaire en Floride en présence d'enfants :" },
      options:[
        { en:"15 mph (24 km/h)", it:"15 mph (24 km/h)", es:"15 mph (24 km/h)", pt:"15 mph (24 km/h)", fr:"15 mph (24 km/h)" },
        { en:"20 mph (32 km/h)", it:"20 mph (32 km/h)", es:"20 mph (32 km/h)", pt:"20 mph (32 km/h)", fr:"20 mph (32 km/h)" },
        { en:"25 mph (40 km/h)", it:"25 mph (40 km/h)", es:"25 mph (40 km/h)", pt:"25 mph (40 km/h)", fr:"25 mph (40 km/h)" },
        { en:"30 mph (48 km/h)", it:"30 mph (48 km/h)", es:"30 mph (48 km/h)", pt:"30 mph (48 km/h)", fr:"30 mph (48 km/h)" }
      ],
      correct:1,
      x:{ en:"Florida school zones require 20 mph when children are present. Fines are doubled.",
          it:"Nelle zone scolastiche della Florida il limite è 20 mph con bambini presenti. Le multe sono raddoppiate.",
          es:"En zonas escolares de Florida el límite es 20 mph con niños presentes. Las multas se duplican.",
          pt:"Em zonas escolares na Flórida o limite é 20 mph com crianças. As multas são dobradas.",
          fr:"En Floride, les zones scolaires imposent 20 mph en présence d'enfants. Les amendes sont doublées." }
    },
    {
      cat:"laws",
      q:{ en:"Maximum speed on most Florida interstate highways:",
          it:"Velocità massima sulla maggior parte delle autostrade interstatali della Florida:",
          es:"Velocidad máxima en la mayoría de las autopistas interestatales de Florida:",
          pt:"Velocidade máxima na maioria das rodovias interestatais da Flórida:",
          fr:"Vitesse maximale sur la plupart des autoroutes inter-États de Floride :" },
      options:[
        { en:"55 mph (89 km/h)",  it:"55 mph (89 km/h)",  es:"55 mph (89 km/h)",  pt:"55 mph (89 km/h)",  fr:"55 mph (89 km/h)" },
        { en:"65 mph (105 km/h)", it:"65 mph (105 km/h)", es:"65 mph (105 km/h)", pt:"65 mph (105 km/h)", fr:"65 mph (105 km/h)" },
        { en:"70 mph (113 km/h)", it:"70 mph (113 km/h)", es:"70 mph (113 km/h)", pt:"70 mph (113 km/h)", fr:"70 mph (113 km/h)" },
        { en:"75 mph (121 km/h)", it:"75 mph (121 km/h)", es:"75 mph (121 km/h)", pt:"75 mph (121 km/h)", fr:"75 mph (121 km/h)" }
      ],
      correct:2,
      x:{ en:"Most Florida interstates have a 70 mph maximum. Urban interstates are typically 65 mph.",
          it:"La maggior parte delle autostrade interstatali della Florida ha un massimo di 70 mph. Le urbane tipicamente 65 mph.",
          es:"La mayoría de las interestatales de Florida tienen máximo 70 mph. Las urbanas típicamente 65 mph.",
          pt:"A maioria das interestatais da Flórida tem máximo de 70 mph. As urbanas tipicamente 65 mph.",
          fr:"La plupart des autoroutes inter-États de Floride ont un maximum de 70 mph. Les urbaines sont généralement à 65 mph." }
    },
    {
      cat:"laws",
      q:{ en:"When must you turn on headlights in Florida?",
          it:"Quando devi accendere i fari in Florida?",
          es:"¿Cuándo debes encender los faros en Florida?",
          pt:"Quando você deve acender os faróis na Flórida?",
          fr:"Quand doit-on allumer ses phares en Floride ?" },
      options:[
        { en:"Only at night",                                    it:"Solo di notte",                                es:"Solo de noche",                              pt:"Apenas à noite",                             fr:"Seulement la nuit" },
        { en:"Sunset to sunrise AND visibility < 1,000 ft",     it:"Dal tramonto all'alba E visibilità < 300 m",   es:"De anochecer a amanecer Y visibilidad < 300 m",pt:"Do pôr ao nascer do sol E visibilidade < 300 m",fr:"Du coucher au lever ET visibilité < 300 m" },
        { en:"Only in rain or fog",                              it:"Solo con pioggia o nebbia",                    es:"Solo con lluvia o niebla",                   pt:"Somente com chuva ou névoa",                  fr:"Seulement sous la pluie ou le brouillard" },
        { en:"Only on highways",                                 it:"Solo in autostrada",                           es:"Solo en autopistas",                         pt:"Somente em rodovias",                         fr:"Seulement sur autoroute" }
      ],
      correct:1,
      x:{ en:"Florida requires headlights from sunset to sunrise and whenever visibility is less than 1,000 feet.",
          it:"La Florida richiede i fari dal tramonto all'alba e ogni volta che la visibilità è inferiore a 300 metri.",
          es:"Florida exige faros desde el atardecer hasta el amanecer y cuando la visibilidad es menor a 300 m.",
          pt:"A Flórida exige faróis do pôr ao nascer do sol e sempre que a visibilidade for inferior a 300 m.",
          fr:"La Floride exige les phares du coucher au lever du soleil et dès que la visibilité est inférieure à 300 m." }
    },
    {
      cat:"laws",
      q:{ en:"Florida Move Over Law on a multi-lane road requires you to:",
          it:"La legge Move Over della Florida su strada a più corsie richiede di:",
          es:"La Ley Move Over de Florida en vía de varios carriles exige:",
          pt:"A Lei Move Over da Flórida em via de várias faixas exige:",
          fr:"La loi Move Over de Floride sur route à plusieurs voies exige :" },
      options:[
        { en:"Maintain speed and lane",                                      it:"Mantenere velocità e corsia",              es:"Mantener velocidad y carril",                pt:"Manter velocidade e faixa",                  fr:"Maintenir la vitesse et la voie" },
        { en:"Move one lane away OR slow 20 mph below posted limit",        it:"Spostarti di una corsia O rallentare 20 mph",es:"Cambiar de carril O reducir 20 mph",         pt:"Mudar de faixa OU reduzir 20 mph",            fr:"Changer de voie OU réduire de 20 mph" },
        { en:"Stop completely until vehicle moves",                          it:"Fermarti completamente",                    es:"Detenerse completamente",                    pt:"Parar completamente",                         fr:"S'arrêter complètement" },
        { en:"Flash headlights as warning",                                  it:"Lampeggiare i fari",                        es:"Poner las luces intermitentes",              pt:"Piscar os faróis",                            fr:"Faire un appel de phares" }
      ],
      correct:1,
      x:{ en:"Move Over Law: change lanes away from the stopped vehicle OR reduce speed 20 mph below the limit.",
          it:"Legge Move Over: cambia corsia O riduci la velocità di 20 mph sotto il limite.",
          es:"Ley Move Over: cambia de carril O reduce velocidad 20 mph por debajo del límite.",
          pt:"Lei Move Over: mude de faixa OU reduza 20 mph abaixo do limite.",
          fr:"Loi Move Over : changer de voie OU réduire la vitesse de 20 mph sous la limite." }
    },
    {
      cat:"laws",
      q:{ en:"A stopped school bus with flashing red lights on an undivided road requires:",
          it:"Uno scuolabus con luci rosse lampeggianti su strada non divisa richiede di:",
          es:"Un autobús escolar detenido con luces rojas intermitentes en vía no dividida:",
          pt:"Um ônibus escolar parado com luzes vermelhas piscando em via não dividida:",
          fr:"Un bus scolaire arrêté avec feux rouges clignotants sur route non divisée :" },
      options:[
        { en:"Slow to 15 mph and proceed",         it:"Rallentare a 15 mph e procedere",  es:"Reducir a 15 mph y continuar",    pt:"Reduzir a 15 mph e prosseguir",   fr:"Ralentir à 15 mph et continuer" },
        { en:"Stop at least 30 ft away until lights stop",it:"Fermarsi ad almeno 9 m",    es:"Detenerse a 9 m hasta que paren las luces",pt:"Parar a pelo menos 9 m",     fr:"S'arrêter à 9 m jusqu'à extinction des feux" },
        { en:"Pass on the right slowly",           it:"Superare a destra lentamente",     es:"Adelantar por la derecha despacio",pt:"Ultrapassar pela direita devagar", fr:"Dépasser par la droite lentement" },
        { en:"Honk and proceed",                   it:"Suonare e procedere",              es:"Tocar el claxon y continuar",     pt:"Buzinar e prosseguir",            fr:"Klaxonner et continuer" }
      ],
      correct:1,
      x:{ en:"All traffic must stop at least 30 feet from a stopped school bus with red lights until they stop flashing.",
          it:"Tutto il traffico deve fermarsi ad almeno 9 m da uno scuolabus con luci rosse finché non si spengono.",
          es:"Todo el tráfico debe detenerse a al menos 9 m del autobús con luces rojas hasta que dejen de parpadear.",
          pt:"Todo o tráfego deve parar a pelo menos 9 m do ônibus com luzes vermelhas até que parem de piscar.",
          fr:"Tout le trafic doit s'arrêter à au moins 9 m d'un bus scolaire feux rouges allumés jusqu'à extinction." }
    },
    {
      cat:"laws",
      q:{ en:"At a four-way stop, right-of-way goes to:",
          it:"A un incrocio a 4 vie, la precedenza va a:",
          es:"En un cruce de 4 vías, el derecho de paso corresponde a:",
          pt:"Em um cruzamento de 4 vias, a preferência vai para:",
          fr:"À un carrefour à 4 voies, la priorité est accordée à :" },
      options:[
        { en:"Vehicle from the left",                        it:"Il veicolo da sinistra",              es:"El vehículo de la izquierda",             pt:"O veículo da esquerda",              fr:"Le véhicule venant de gauche" },
        { en:"First to arrive; if simultaneous, vehicle on the right",it:"Il primo; se pari, quello a destra",es:"El primero; si simultáneo, el de la derecha",pt:"O primeiro; se simultâneo, o da direita",fr:"Le premier arrivé; si simultané, celui de droite" },
        { en:"Vehicle going straight",                       it:"Il veicolo che va dritto",             es:"El vehículo que va recto",               pt:"O veículo que vai reto",              fr:"Le véhicule allant tout droit" },
        { en:"Largest vehicle",                              it:"Il veicolo più grande",                es:"El vehículo más grande",                 pt:"O maior veículo",                    fr:"Le plus grand véhicule" }
      ],
      correct:1,
      x:{ en:"First to arrive goes first. If simultaneous, yield to the vehicle on your right.",
          it:"Chi arriva prima va per primo. Se simultaneo, cedere la precedenza al veicolo sulla destra.",
          es:"El primero en llegar va primero. Si es simultáneo, cede el paso al de la derecha.",
          pt:"O primeiro a chegar vai primeiro. Se simultâneo, ceder a preferência ao veículo da direita.",
          fr:"Le premier arrivé passe en premier. Si simultané, céder la priorité au véhicule à droite." }
    },
    {
      cat:"laws",
      q:{ en:"Minimum following distance per Florida Driver Handbook:",
          it:"Distanza di sicurezza minima secondo il manuale del conducente della Florida:",
          es:"Distancia mínima de seguimiento según el manual de Florida:",
          pt:"Distância mínima de seguimento segundo o manual da Flórida:",
          fr:"Distance de suivi minimale selon le manuel du conducteur de Floride :" },
      options:[
        { en:"1-second rule", it:"Regola di 1 secondo",      es:"Regla de 1 segundo",      pt:"Regra de 1 segundo",      fr:"Règle des 1 seconde" },
        { en:"3-second rule", it:"Regola dei 3 secondi",     es:"Regla de 3 segundos",     pt:"Regra dos 3 segundos",    fr:"Règle des 3 secondes" },
        { en:"10 car lengths", it:"10 lunghezze auto",       es:"10 longitudes de auto",   pt:"10 comprimentos de carro",fr:"10 longueurs de voiture" },
        { en:"50-foot minimum",it:"Minimo 50 piedi (15 m)",  es:"Mínimo 50 pies (15 m)",   pt:"Mínimo 15 metros",        fr:"Minimum 15 mètres" }
      ],
      correct:1,
      x:{ en:"The 3-second rule is the minimum. Increase to 4–6 seconds in rain, fog, or at night.",
          it:"La regola dei 3 secondi è il minimo. Aumentare a 4–6 secondi in caso di pioggia, nebbia o di notte.",
          es:"La regla de los 3 segundos es el mínimo. Aumentar a 4–6 en lluvia, niebla o de noche.",
          pt:"A regra dos 3 segundos é o mínimo. Aumentar para 4–6 em chuva, névoa ou à noite.",
          fr:"La règle des 3 secondes est le minimum. Augmenter à 4–6 secondes sous la pluie, le brouillard ou la nuit." }
    },
    {
      cat:"laws",
      q:{ en:"When turning left at an intersection, yield to:",
          it:"Svoltando a sinistra a un incrocio, cedere la precedenza a:",
          es:"Al girar a la izquierda en una intersección, ceder el paso a:",
          pt:"Ao virar à esquerda, ceder a preferência a:",
          fr:"En tournant à gauche, céder la priorité à :" },
      options:[
        { en:"Vehicles behind only",                    it:"Solo i veicoli dietro",             es:"Solo vehículos detrás",             pt:"Somente veículos atrás",            fr:"Seulement aux véhicules derrière" },
        { en:"Oncoming traffic and crosswalk pedestrians",it:"Traffico in arrivo e pedoni",    es:"Tráfico contrario y peatones",      pt:"Tráfego em sentido contrário e pedestres",fr:"Trafic venant en face et piétons" },
        { en:"Right-turning vehicles opposite",         it:"Veicoli che svoltano a destra",    es:"Vehículos girando a la derecha",    pt:"Veículos virando à direita",        fr:"Véhicules tournant à droite" },
        { en:"No one",                                  it:"Nessuno",                          es:"Nadie",                             pt:"Ninguém",                           fr:"Personne" }
      ],
      correct:1,
      x:{ en:"Left-turning vehicles must yield to all oncoming traffic and pedestrians crossing the intersection.",
          it:"Chi svolta a sinistra deve cedere la precedenza a tutto il traffico in arrivo e ai pedoni nell'incrocio.",
          es:"Quien gira a la izquierda debe ceder el paso a todo el tráfico contrario y a los peatones.",
          pt:"Quem vira à esquerda deve ceder a preferência a todo tráfego contrário e pedestres.",
          fr:"Les véhicules tournant à gauche doivent céder la priorité à tout le trafic venant en face et aux piétons." }
    },
    {
      cat:"laws",
      q:{ en:"Required signal distance before turning in a Florida residential area:",
          it:"Distanza minima per segnalare prima di svoltare in zona residenziale in Florida:",
          es:"Distancia mínima para señalizar antes de girar en zona residencial en Florida:",
          pt:"Distância mínima para sinalizar antes de virar em zona residencial na Flórida:",
          fr:"Distance minimale de signalisation avant de tourner en zone résidentielle en Floride :" },
      options:[
        { en:"50 feet (15 m)",  it:"50 piedi (15 m)",  es:"50 pies (15 m)",  pt:"15 metros",  fr:"15 mètres" },
        { en:"100 feet (30 m)", it:"100 piedi (30 m)", es:"100 pies (30 m)", pt:"30 metros",  fr:"30 mètres" },
        { en:"200 feet (60 m)", it:"200 piedi (60 m)", es:"200 pies (60 m)", pt:"60 metros",  fr:"60 mètres" },
        { en:"300 feet (90 m)", it:"300 piedi (90 m)", es:"300 pies (90 m)", pt:"90 metros",  fr:"90 mètres" }
      ],
      correct:1,
      x:{ en:"Signal at least 100 ft before turning in a residential area, 200 ft on a highway.",
          it:"Segnalare almeno 100 piedi (30 m) prima di svoltare in zona residenziale, 200 piedi (60 m) in autostrada.",
          es:"Señalizar al menos 100 pies (30 m) antes de girar en zona residencial, 200 pies en autopista.",
          pt:"Sinalizar pelo menos 30 m antes de virar em zona residencial, 60 m em rodovia.",
          fr:"Signaler au moins 30 m avant de tourner en zone résidentielle, 60 m sur autoroute." }
    },
    {
      cat:"laws",
      q:{ en:"A solid yellow center line on your side means:",
          it:"Una linea centrale gialla continua sul tuo lato significa:",
          es:"Una línea central amarilla continua en tu lado significa:",
          pt:"Uma linha central amarela contínua do seu lado significa:",
          fr:"Une ligne centrale jaune continue de votre côté signifie :" },
      options:[
        { en:"Passing permitted if safe", it:"Sorpasso consentito se sicuro", es:"Adelantamiento permitido si es seguro",pt:"Ultrapassagem permitida se segura", fr:"Dépassement autorisé si sûr" },
        { en:"No passing zone",           it:"Zona sorpasso vietato",         es:"Zona de no adelantamiento",         pt:"Proibido ultrapassar",             fr:"Zone de dépassement interdit" },
        { en:"Pass at reduced speed",     it:"Sorpasso a velocità ridotta",   es:"Adelantar a velocidad reducida",    pt:"Ultrapassar em velocidade reduzida",fr:"Dépasser à vitesse réduite" },
        { en:"One-way road",              it:"Strada a senso unico",          es:"Vía de un solo sentido",            pt:"Via de mão única",                 fr:"Route à sens unique" }
      ],
      correct:1,
      x:{ en:"Solid yellow on your side = no passing. Broken yellow = passing permitted when safe.",
          it:"Linea gialla continua = sorpasso vietato. Linea gialla tratteggiata = sorpasso consentito se sicuro.",
          es:"Línea amarilla continua = prohibido adelantar. Discontinua = permitido si es seguro.",
          pt:"Linha amarela contínua = proibido ultrapassar. Tracejada = permitido se seguro.",
          fr:"Ligne jaune continue = dépassement interdit. Ligne pointillée = dépassement autorisé si sûr." }
    },
    {
      cat:"laws",
      q:{ en:"Pedestrians in a crosswalk have right-of-way:",
          it:"I pedoni in un passaggio pedonale hanno la precedenza:",
          es:"Los peatones en un cruce peatonal tienen derecho de paso:",
          pt:"Pedestres na faixa de pedestre têm preferência:",
          fr:"Les piétons sur un passage piéton ont la priorité :" },
      options:[
        { en:"Only when signals say stop",       it:"Solo quando i semafori ordinano di fermarsi",es:"Solo cuando las señales dicen parar",  pt:"Somente quando os sinais indicam parar",fr:"Seulement quand les feux l'ordonnent" },
        { en:"At all times, with or without signals",it:"In qualsiasi momento, con o senza semaforo",es:"En todo momento, con o sin señal",   pt:"A qualquer momento, com ou sem sinal", fr:"À tout moment, avec ou sans feux" },
        { en:"Only during daylight",             it:"Solo di giorno",                          es:"Solo durante el día",                   pt:"Somente durante o dia",                fr:"Seulement de jour" },
        { en:"Only at marked crosswalks",        it:"Solo ai passaggi segnalati",              es:"Solo en cruces señalizados",            pt:"Somente em faixas sinalizadas",        fr:"Seulement aux passages balisés" }
      ],
      correct:1,
      x:{ en:"Florida law requires yielding to pedestrians at any crosswalk — marked or unmarked — at all times.",
          it:"La legge della Florida richiede di cedere la precedenza ai pedoni in qualsiasi passaggio, sempre.",
          es:"La ley de Florida exige ceder el paso a peatones en todo cruce, señalizado o no, siempre.",
          pt:"A lei da Flórida exige ceder a preferência a pedestres em qualquer faixa, a qualquer momento.",
          fr:"La loi de Floride exige de céder la priorité aux piétons sur tout passage, marqué ou non, à tout moment." }
    },
    {
      cat:"laws",
      q:{ en:"A flashing red traffic signal means:",
          it:"Un segnale semaforico rosso lampeggiante significa:",
          es:"Una señal de tráfico roja intermitente significa:",
          pt:"Um semáforo vermelho piscante significa:",
          fr:"Un feu rouge clignotant signifie :" },
      options:[
        { en:"Slow and proceed with caution",         it:"Rallenta e procedi con cautela",    es:"Reduce velocidad y avanza con cuidado", pt:"Reduza e prossiga com cuidado",    fr:"Ralentir et avancer avec prudence" },
        { en:"Stop completely, then proceed when safe",it:"Fermati completamente, poi procedi",es:"Detente totalmente, luego avanza",    pt:"Pare completamente, depois prossiga",fr:"Arrêt complet, puis avancer si sûr" },
        { en:"Yield to cross traffic",                it:"Cedi la precedenza",                es:"Ceder el paso al tráfico transversal",  pt:"Ceder a preferência ao tráfego cruzado",fr:"Céder la priorité au trafic croisé" },
        { en:"Treat as a yield sign",                 it:"Trattarlo come un YIELD",            es:"Tratarlo como señal de ceder el paso",  pt:"Tratar como placa de dê a preferência",fr:"Traiter comme un cédez le passage" }
      ],
      correct:1,
      x:{ en:"A flashing red = STOP sign: complete stop, yield, then proceed when safe.",
          it:"Rosso lampeggiante = STOP: arresto completo, cedere la precedenza, poi procedere.",
          es:"Rojo intermitente = ALTO: parada completa, ceder el paso, luego avanzar.",
          pt:"Vermelho piscante = PARE: parada completa, ceder preferência, depois prosseguir.",
          fr:"Rouge clignotant = STOP : arrêt complet, céder la priorité, puis avancer si sûr." }
    },
    {
      cat:"laws",
      q:{ en:"A flashing yellow traffic signal means:",
          it:"Un segnale semaforico giallo lampeggiante significa:",
          es:"Una señal de tráfico amarilla intermitente significa:",
          pt:"Um semáforo amarelo piscante significa:",
          fr:"Un feu jaune clignotant signifie :" },
      options:[
        { en:"Stop completely",                  it:"Fermarsi completamente",       es:"Detenerse completamente",          pt:"Parar completamente",              fr:"S'arrêter complètement" },
        { en:"Slow down and proceed with caution",it:"Rallentare e procedere con cautela",es:"Reducir velocidad y avanzar con cuidado",pt:"Reduzir e prosseguir com cuidado",fr:"Ralentir et avancer avec prudence" },
        { en:"Light about to turn red",          it:"Semaforo sta per diventare rosso",es:"El semáforo está a punto de ponerse rojo",pt:"Semáforo prestes a ficar vermelho",fr:"Le feu va passer au rouge" },
        { en:"Signal out of order",              it:"Segnale fuori servizio",         es:"Señal fuera de servicio",          pt:"Semáforo com defeito",             fr:"Feu en panne" }
      ],
      correct:1,
      x:{ en:"A flashing yellow means slow down and proceed with caution. No full stop required.",
          it:"Giallo lampeggiante significa rallentare e procedere con cautela. Non è richiesto un arresto completo.",
          es:"Amarillo intermitente significa reducir la velocidad y avanzar con cuidado. No se requiere parada completa.",
          pt:"Amarelo piscante significa reduzir e prosseguir com cuidado. Não é necessária parada completa.",
          fr:"Jaune clignotant signifie ralentir et avancer avec prudence. Arrêt complet non requis." }
    },
    {
      cat:"laws",
      q:{ en:"Default speed limit in a Florida business/residential district:",
          it:"Limite di velocità predefinito in zona residenziale/commerciale in Florida:",
          es:"Límite de velocidad predeterminado en zona residencial/comercial en Florida:",
          pt:"Limite de velocidade padrão em zona residencial/comercial na Flórida:",
          fr:"Limite de vitesse par défaut en zone résidentielle/commerciale en Floride :" },
      options:[
        { en:"25 mph (40 km/h)", it:"25 mph (40 km/h)", es:"25 mph (40 km/h)", pt:"25 mph (40 km/h)", fr:"25 mph (40 km/h)" },
        { en:"30 mph (48 km/h)", it:"30 mph (48 km/h)", es:"30 mph (48 km/h)", pt:"30 mph (48 km/h)", fr:"30 mph (48 km/h)" },
        { en:"35 mph (56 km/h)", it:"35 mph (56 km/h)", es:"35 mph (56 km/h)", pt:"35 mph (56 km/h)", fr:"35 mph (56 km/h)" },
        { en:"45 mph (72 km/h)", it:"45 mph (72 km/h)", es:"45 mph (72 km/h)", pt:"45 mph (72 km/h)", fr:"45 mph (72 km/h)" }
      ],
      correct:1,
      x:{ en:"Default speed limit in Florida business/residential districts is 30 mph unless posted otherwise.",
          it:"Il limite predefinito nelle zone residenziali/commerciali della Florida è 30 mph salvo diversa indicazione.",
          es:"El límite predeterminado en zonas residenciales/comerciales de Florida es 30 mph salvo señalización.",
          pt:"O limite padrão em zonas residenciais/comerciais na Flórida é 30 mph salvo indicação contrária.",
          fr:"La limite par défaut en zone résidentielle/commerciale en Floride est 30 mph sauf indication contraire." }
    },
    {
      cat:"laws",
      q:{ en:"Two vehicles arrive simultaneously at an uncontrolled intersection. Who yields?",
          it:"Due veicoli arrivano contemporaneamente a un incrocio non controllato. Chi cede?",
          es:"Dos vehículos llegan simultáneamente a una intersección no controlada. ¿Quién cede?",
          pt:"Dois veículos chegam simultaneamente a uma interseção não controlada. Quem cede?",
          fr:"Deux véhicules arrivent simultanément à un carrefour non contrôlé. Qui cède ?" },
      options:[
        { en:"Vehicle on left yields to vehicle on right", it:"Il veicolo a sinistra cede a quello a destra",es:"El de la izquierda cede al de la derecha",pt:"O da esquerda cede ao da direita",    fr:"Celui de gauche cède à celui de droite" },
        { en:"Vehicle on right yields to vehicle on left", it:"Il veicolo a destra cede a quello a sinistra",es:"El de la derecha cede al de la izquierda",pt:"O da direita cede ao da esquerda",   fr:"Celui de droite cède à celui de gauche" },
        { en:"Larger vehicle has right-of-way",            it:"Il veicolo più grande ha la precedenza",    es:"El más grande tiene preferencia",        pt:"O maior tem preferência",              fr:"Le plus grand a la priorité" },
        { en:"Faster vehicle has right-of-way",            it:"Il veicolo più veloce ha la precedenza",   es:"El más rápido tiene preferencia",        pt:"O mais rápido tem preferência",        fr:"Le plus rapide a la priorité" }
      ],
      correct:0,
      x:{ en:"The vehicle on the left must yield to the vehicle on the right at an uncontrolled intersection.",
          it:"Il veicolo a sinistra deve cedere la precedenza al veicolo a destra a un incrocio non controllato.",
          es:"El vehículo de la izquierda debe ceder el paso al de la derecha en una intersección no controlada.",
          pt:"O veículo da esquerda deve ceder a preferência ao da direita em interseção não controlada.",
          fr:"Le véhicule de gauche doit céder la priorité à celui de droite à un carrefour non contrôlé." }
    },
    {
      cat:"laws",
      q:{ en:"When can you legally pass on the right in Florida?",
          it:"Quando puoi legalmente sorpassare a destra in Florida?",
          es:"¿Cuándo puedes adelantar por la derecha legalmente en Florida?",
          pt:"Quando você pode legalmente ultrapassar pela direita na Flórida?",
          fr:"Quand peut-on légalement dépasser par la droite en Floride ?" },
      options:[
        { en:"Anytime",                                              it:"In qualsiasi momento",            es:"Cuando quieras",                        pt:"A qualquer momento",                 fr:"N'importe quand" },
        { en:"When vehicle ahead is turning left and a clear lane exists",it:"Quando il veicolo davanti svolta a sinistra e c'è una corsia libera",es:"Cuando el de adelante gira a la izquierda y hay carril libre",pt:"Quando o de frente vira à esquerda e há faixa livre",fr:"Quand le véhicule devant tourne à gauche et une voie est libre" },
        { en:"Only on one-way streets",                              it:"Solo su strade a senso unico",    es:"Solo en vías de un solo sentido",       pt:"Somente em vias de mão única",        fr:"Seulement sur les routes à sens unique" },
        { en:"Only above 55 mph",                                    it:"Solo sopra i 55 mph",             es:"Solo a más de 55 mph",                  pt:"Somente acima de 55 mph",             fr:"Seulement au-dessus de 55 mph" }
      ],
      correct:1,
      x:{ en:"You may pass on the right when the vehicle ahead turns left AND a usable right lane exists, or on one-way roads.",
          it:"Puoi sorpassare a destra quando il veicolo davanti svolta a sinistra E c'è una corsia a destra, o su strade a senso unico.",
          es:"Puedes adelantar por la derecha cuando el de adelante gira a la izquierda Y hay carril libre, o en vías de un solo sentido.",
          pt:"Pode ultrapassar pela direita quando o de frente vira à esquerda E há faixa livre, ou em vias de mão única.",
          fr:"Vous pouvez dépasser par la droite quand le véhicule devant tourne à gauche ET une voie est disponible, ou sur les routes à sens unique." }
    },
    {
      cat:"laws",
      q:{ en:"At a Florida roundabout you must:",
          it:"A una rotatoria in Florida devi:",
          es:"En una rotonda de Florida debes:",
          pt:"Em uma rotatória na Flórida você deve:",
          fr:"À un rond-point en Floride, vous devez :" },
      options:[
        { en:"Accelerate to merge quickly",                   it:"Accelerare per immetterti rapidamente",  es:"Acelerar para incorporarte",              pt:"Acelerar para entrar rapidamente",       fr:"Accélérer pour s'insérer" },
        { en:"Yield to circulating traffic, enter when safe", it:"Cedere al traffico in circolo ed entrare quando sicuro",es:"Ceder el paso al tráfico en circulación y entrar cuando sea seguro",pt:"Ceder ao tráfego circulante e entrar quando seguro",fr:"Céder aux véhicules en circulation, entrer quand c'est sûr" },
        { en:"Stop completely before entering",               it:"Fermarti completamente prima di entrare", es:"Detenerte completamente antes de entrar",  pt:"Parar completamente antes de entrar",    fr:"S'arrêter complètement avant d'entrer" },
        { en:"Honk to alert drivers inside",                  it:"Suonare per avvisare i conducenti",       es:"Tocar el claxon para avisar",             pt:"Buzinar para avisar os motoristas",      fr:"Klaxonner pour avertir" }
      ],
      correct:1,
      x:{ en:"At a roundabout: yield to circulating vehicles, then enter when safe and travel counterclockwise.",
          it:"In una rotatoria: cedi al traffico in circolo, poi entra quando sicuro e viaggia in senso antiorario.",
          es:"En una rotonda: cede al tráfico circulante, entra cuando sea seguro y circula en sentido antihorario.",
          pt:"Em rotatória: ceda ao tráfego circulante, entre quando seguro e circule no sentido anti-horário.",
          fr:"Au rond-point : céder aux véhicules en circulation, entrer quand c'est sûr et circuler dans le sens antihoraire." }
    },
    {
      cat:"laws",
      q:{ en:"In Florida you may not park closer than __ to a fire hydrant:",
          it:"In Florida non puoi parcheggiare a meno di __ da un idrante:",
          es:"En Florida no puedes estacionarte a menos de __ de una boca de incendios:",
          pt:"Na Flórida você não pode estacionar a menos de __ de um hidrante:",
          fr:"En Floride vous ne pouvez pas vous garer à moins de __ d'une borne d'incendie :" },
      options:[
        { en:"10 feet (3 m)",  it:"10 piedi (3 m)",  es:"10 pies (3 m)",  pt:"3 metros",  fr:"3 mètres" },
        { en:"15 feet (4.5 m)",it:"15 piedi (4,5 m)",es:"15 pies (4,5 m)",pt:"4,5 metros",fr:"4,5 mètres" },
        { en:"20 feet (6 m)",  it:"20 piedi (6 m)",  es:"20 pies (6 m)",  pt:"6 metros",  fr:"6 mètres" },
        { en:"30 feet (9 m)",  it:"30 piedi (9 m)",  es:"30 pies (9 m)",  pt:"9 metros",  fr:"9 mètres" }
      ],
      correct:1,
      x:{ en:"Florida law prohibits parking within 15 feet of a fire hydrant. Violators may be fined and towed.",
          it:"La legge della Florida vieta di parcheggiare entro 15 piedi (4,5 m) da un idrante. Multa e rimozione.",
          es:"La ley de Florida prohíbe estacionar a menos de 15 pies (4,5 m) de una boca de incendios. Multa y grúa.",
          pt:"A lei da Flórida proíbe estacionar a menos de 4,5 m de um hidrante. Multa e reboque.",
          fr:"La loi de Floride interdit de stationner à moins de 4,5 m d'une borne d'incendie. Amende et mise en fourrière." }
    },

    // ── SAFE DRIVING ────────────────────────────────────────────
    {
      cat:"safety",
      q:{ en:"Safest action when you become drowsy while driving:",
          it:"Azione più sicura quando ti viene sonno durante la guida:",
          es:"Acción más segura cuando te da sueño manejando:",
          pt:"Ação mais segura quando você fica com sono dirigindo:",
          fr:"Action la plus sûre quand vous avez sommeil en conduisant :" },
      options:[
        { en:"Open window and turn up radio",       it:"Aprire il finestrino e alzare la radio",  es:"Abrir ventana y subir la radio",          pt:"Abrir a janela e aumentar o rádio",      fr:"Ouvrir la fenêtre et monter la radio" },
        { en:"Drink coffee and keep driving",        it:"Bere caffè e continuare",                 es:"Tomar café y seguir",                      pt:"Tomar café e continuar",                 fr:"Boire un café et continuer" },
        { en:"Pull off safely and rest",             it:"Accostare in sicurezza e riposarsi",      es:"Orillarse de forma segura y descansar",    pt:"Encostar com segurança e descansar",     fr:"S'arrêter prudemment et se reposer" },
        { en:"Drive faster to arrive sooner",        it:"Accelerare per arrivare prima",           es:"Manejar más rápido para llegar antes",     pt:"Dirigir mais rápido para chegar logo",   fr:"Conduire plus vite pour arriver plus tôt" }
      ],
      correct:2,
      x:{ en:"The only safe solution for drowsy driving is to stop and rest. Other methods only briefly delay fatigue.",
          it:"L'unica soluzione sicura è fermarsi e riposarsi. Gli altri metodi ritardano solo brevemente la stanchezza.",
          es:"La única solución segura es detenerse y descansar. Los demás métodos solo retrasan brevemente la fatiga.",
          pt:"A única solução segura é parar e descansar. Outros métodos apenas atrasam brevemente a fadiga.",
          fr:"La seule solution sûre est de s'arrêter et se reposer. Les autres méthodes ne font que retarder brièvement la fatigue." }
    },
    {
      cat:"safety",
      q:{ en:"At highway speeds your minimum following distance should be:",
          it:"Ad alta velocità la distanza di sicurezza minima dovrebbe essere:",
          es:"A velocidades de autopista la distancia mínima de seguimiento debe ser:",
          pt:"Em alta velocidade a distância mínima de seguimento deve ser:",
          fr:"À grande vitesse, la distance de suivi minimale doit être :" },
      options:[
        { en:"2 seconds",    it:"2 secondi",    es:"2 segundos",    pt:"2 segundos",    fr:"2 secondes" },
        { en:"3 seconds",    it:"3 secondi",    es:"3 segundos",    pt:"3 segundos",    fr:"3 secondes" },
        { en:"4–6 seconds",  it:"4–6 secondi",  es:"4–6 segundos",  pt:"4–6 segundos",  fr:"4–6 secondes" },
        { en:"1 sec per 10 mph",it:"1 sec per 10 mph",es:"1 seg por 10 mph",pt:"1 seg por 10 mph",fr:"1 s par 10 mph" }
      ],
      correct:2,
      x:{ en:"At highway speeds or in poor conditions, increase following distance to 4–6 seconds.",
          it:"Ad alta velocità o in condizioni avverse, aumentare la distanza a 4–6 secondi.",
          es:"A velocidades de autopista o en malas condiciones, aumentar a 4–6 segundos.",
          pt:"Em alta velocidade ou condições ruins, aumentar para 4–6 segundos.",
          fr:"À grande vitesse ou par mauvaises conditions, augmenter la distance à 4–6 secondes." }
    },
    {
      cat:"safety",
      q:{ en:"In fog, smoke, or heavy rain you should use:",
          it:"In caso di nebbia, fumo o pioggia intensa devi usare:",
          es:"En niebla, humo o lluvia intensa debes usar:",
          pt:"Em névoa, fumaça ou chuva forte você deve usar:",
          fr:"Par brouillard, fumée ou pluie forte, vous devez utiliser :" },
      options:[
        { en:"High-beam headlights",              it:"Abbaglianti",                   es:"Luces largas",                    pt:"Farol alto",                      fr:"Pleins phares" },
        { en:"Low-beam headlights or fog lights",  it:"Anabbaglianti o fendinebbia",   es:"Luces bajas o antiniebla",        pt:"Farol baixo ou farol de neblina",  fr:"Feux de croisement ou antibrouillards" },
        { en:"Hazard lights only",                 it:"Solo luci di pericolo",         es:"Solo luces de emergencia",        pt:"Somente pisca-alerta",             fr:"Seulement les feux de détresse" },
        { en:"No lights",                          it:"Nessuna luce",                  es:"Sin luces",                       pt:"Sem luzes",                        fr:"Aucune lumière" }
      ],
      correct:1,
      x:{ en:"Use low beams or fog lights in fog/rain. High beams reflect off water droplets reducing visibility.",
          it:"Usa anabbaglianti o fendinebbia in nebbia/pioggia. Gli abbaglianti si riflettono sulle goccioline riducendo la visibilità.",
          es:"Usa luces bajas o antiniebla en lluvia/niebla. Las luces largas se reflejan en las gotas reduciendo la visibilidad.",
          pt:"Use farol baixo ou de neblina em névoa/chuva. O farol alto reflete nas gotas d'água reduzindo a visibilidade.",
          fr:"Utilisez les feux de croisement ou antibrouillards. Les pleins phares se reflètent sur les gouttelettes et réduisent la visibilité." }
    },
    {
      cat:"safety",
      q:{ en:"Hydroplaning occurs when:",
          it:"L'aquaplaning si verifica quando:",
          es:"El aquaplaning ocurre cuando:",
          pt:"A aquaplanagem ocorre quando:",
          fr:"L'aquaplaning se produit quand :" },
      options:[
        { en:"You drive too fast in a flooded area",        it:"Guidi troppo velocemente in zona allagata",es:"Manejas muy rápido en zona inundada",    pt:"Você dirige rápido em área alagada",    fr:"Vous roulez trop vite dans une zone inondée" },
        { en:"Tires lose road contact due to water",        it:"I pneumatici perdono il contatto con la strada a causa dell'acqua",es:"Los neumáticos pierden contacto con la vía por el agua",pt:"Os pneus perdem contato com a pista por causa da água",fr:"Les pneus perdent le contact avec la route à cause de l'eau" },
        { en:"Brakes fail on a wet road",                   it:"I freni cedono su strada bagnata",         es:"Los frenos fallan en carretera mojada",   pt:"Os freios falham em pista molhada",    fr:"Les freins lâchent sur route mouillée" },
        { en:"Windshield fogs up in rain",                  it:"Il parabrezza si appanna",                 es:"El parabrisas se empaña",                pt:"O para-brisa embacia",                 fr:"Le pare-brise s'embue" }
      ],
      correct:1,
      x:{ en:"Hydroplaning: a water layer forms between tires and road, causing loss of steering and braking. Reduce speed in wet conditions.",
          it:"Aquaplaning: uno strato d'acqua si forma tra pneumatici e strada causando perdita di sterzo e frenata. Ridurre la velocità.",
          es:"Aquaplaning: una capa de agua entre neumáticos y vía causa pérdida de dirección y frenado. Reducir velocidad.",
          pt:"Aquaplanagem: camada de água entre pneus e pista causa perda de direção e frenagem. Reduzir velocidade.",
          fr:"Aquaplaning : couche d'eau entre pneus et route causant perte de direction et freinage. Réduire la vitesse." }
    },
    {
      cat:"safety",
      q:{ en:"If your vehicle starts to skid, you should:",
          it:"Se il veicolo inizia a slittare, dovresti:",
          es:"Si tu vehículo empieza a derrapar, debes:",
          pt:"Se o veículo começar a derrapar, você deve:",
          fr:"Si votre véhicule commence à déraper, vous devez :" },
      options:[
        { en:"Slam on the brakes",                          it:"Frenare bruscamente",              es:"Frenar bruscamente",                   pt:"Frear bruscamente",                  fr:"Freiner brusquement" },
        { en:"Steer where you want front to go, ease off gas",it:"Sterzare dove vuoi andare e togliere il piede dal gas",es:"Girar hacia donde quieres ir y soltar el gas",pt:"Direcionar para onde quer ir e tirar o pé do acelerador",fr:"Braquer vers où vous voulez aller et relâcher l'accélérateur" },
        { en:"Turn wheel sharply opposite direction",        it:"Girare bruscamente in direzione opposta",es:"Girar bruscamente en dirección contraria",pt:"Virar bruscamente na direção oposta",  fr:"Braquer brusquement en sens inverse" },
        { en:"Accelerate to regain control",                 it:"Accelerare per riprendere il controllo",es:"Acelerar para recuperar el control",  pt:"Acelerar para recuperar o controle",  fr:"Accélérer pour reprendre le contrôle" }
      ],
      correct:1,
      x:{ en:"In a skid: steer into the skid and ease off the accelerator. Avoid sharp braking.",
          it:"In caso di slittamento: sterzare verso la direzione desiderata e togliere gradualmente il piede dall'acceleratore. Evitare frenate brusche.",
          es:"En un derrape: girar hacia donde quieres ir y soltar el acelerador. Evitar frenar bruscamente.",
          pt:"Em derrapagem: direcionar para onde quer ir e tirar o pé do acelerador. Evitar frear bruscamente.",
          fr:"En dérapage : braquer dans la direction souhaitée et relâcher l'accélérateur. Éviter de freiner brusquement." }
    },
    {
      cat:"safety",
      q:{ en:"Most effective safety device in your vehicle:",
          it:"Dispositivo di sicurezza più efficace nel veicolo:",
          es:"Dispositivo de seguridad más efectivo en tu vehículo:",
          pt:"Dispositivo de segurança mais eficaz no seu veículo:",
          fr:"Dispositif de sécurité le plus efficace dans votre véhicule :" },
      options:[
        { en:"Airbags",                     it:"Airbag",                          es:"Bolsas de aire",                   pt:"Airbags",                          fr:"Airbags" },
        { en:"Anti-lock brakes (ABS)",       it:"Freni ABS",                       es:"Frenos antibloqueo (ABS)",         pt:"Freios ABS",                       fr:"Freins antiblocage (ABS)" },
        { en:"Seat belt",                    it:"Cintura di sicurezza",            es:"Cinturón de seguridad",            pt:"Cinto de segurança",               fr:"Ceinture de sécurité" },
        { en:"Electronic stability control", it:"Controllo stabilità elettronico", es:"Control electrónico de estabilidad",pt:"Controle eletrônico de estabilidade",fr:"Contrôle électronique de stabilité" }
      ],
      correct:2,
      x:{ en:"The seat belt is the single most effective life-saving device. Florida requires all front-seat occupants and all under-18 passengers to wear one.",
          it:"La cintura di sicurezza è il dispositivo più efficace per salvare vite. La Florida richiede che tutti i passeggeri anteriori e i minori di 18 anni la indossino.",
          es:"El cinturón es el dispositivo más eficaz para salvar vidas. Florida exige que todos los ocupantes delanteros y menores de 18 lo usen.",
          pt:"O cinto de segurança é o dispositivo mais eficaz para salvar vidas. A Flórida exige que todos os ocupantes dianteiros e menores de 18 anos o usem.",
          fr:"La ceinture de sécurité est le dispositif le plus efficace pour sauver des vies. La Floride exige que tous les occupants avant et les passagers de moins de 18 ans la portent." }
    },
    {
      cat:"safety",
      q:{ en:"When an emergency vehicle with lights/siren approaches from behind:",
          it:"Quando un veicolo di emergenza con luci/sirena si avvicina da dietro:",
          es:"Cuando un vehículo de emergencia con luces/sirena se acerca por detrás:",
          pt:"Quando um veículo de emergência com luzes/sirene se aproxima por trás:",
          fr:"Quand un véhicule d'urgence avec feux et sirène s'approche par derrière :" },
      options:[
        { en:"Speed up to stay ahead",          it:"Accelerare per restare davanti",  es:"Acelerar para mantenerse adelante",  pt:"Acelerar para ficar à frente",      fr:"Accélérer pour rester devant" },
        { en:"Pull to the right edge and stop", it:"Accostare al bordo destro e fermarsi",es:"Orillarse a la derecha y detenerse",pt:"Encostar à direita e parar",       fr:"Se rabattre à droite et s'arrêter" },
        { en:"Move to center lane and slow",    it:"Spostarsi alla corsia centrale",  es:"Moverse al carril central y reducir",pt:"Mover para faixa central e reduzir",fr:"Se déplacer en voie centrale et ralentir" },
        { en:"Maintain speed and watch mirrors",it:"Mantenere la velocità",            es:"Mantener velocidad y mirar espejos", pt:"Manter velocidade e observar espelhos",fr:"Maintenir la vitesse et surveiller les rétroviseurs" }
      ],
      correct:1,
      x:{ en:"Pull to the right edge and stop. Remain stopped until the emergency vehicle has passed.",
          it:"Accostare al bordo destro e fermarsi. Rimanere fermi finché il veicolo di emergenza è passato.",
          es:"Orillarse a la derecha y detenerse. Permanecer detenido hasta que el vehículo de emergencia haya pasado.",
          pt:"Encostar à direita e parar. Permanecer parado até o veículo de emergência passar.",
          fr:"Se rabattre à droite et s'arrêter. Rester à l'arrêt jusqu'au passage du véhicule d'urgence." }
    },
    {
      cat:"safety",
      q:{ en:"Florida's texting-while-driving law prohibits:",
          it:"La legge sulla messaggistica alla guida della Florida vieta:",
          es:"La ley de Florida sobre el uso del teléfono al volante prohíbe:",
          pt:"A lei da Flórida sobre uso do celular ao dirigir proíbe:",
          fr:"La loi de Floride sur l'usage du téléphone au volant interdit :" },
      options:[
        { en:"Texting only at red lights",             it:"Messaggiare solo ai semafori rossi",  es:"Enviar mensajes solo en semáforos",   pt:"Mensagens somente em semáforos",     fr:"SMS uniquement aux feux rouges" },
        { en:"Manually typing or reading messages while driving",it:"Digitare o leggere manualmente messaggi durante la guida",es:"Escribir o leer mensajes manualmente mientras se maneja",pt:"Digitar ou ler mensagens manualmente ao dirigir",fr:"Taper ou lire des messages manuellement en conduisant" },
        { en:"Voice-to-text at any time",              it:"Uso della voce per messaggi",         es:"Uso de voz a texto",                  pt:"Uso de voz para texto",              fr:"Dictée vocale à tout moment" },
        { en:"Applies only to drivers under 18",       it:"Si applica solo ai conducenti under 18",es:"Solo aplica a menores de 18",        pt:"Aplica-se apenas a menores de 18",   fr:"S'applique seulement aux moins de 18 ans" }
      ],
      correct:1,
      x:{ en:"Florida's texting law prohibits manually typing/reading messages while driving. It is a primary offense.",
          it:"La legge della Florida vieta di digitare/leggere manualmente messaggi durante la guida. È un reato primario.",
          es:"La ley de Florida prohíbe escribir/leer mensajes manualmente al manejar. Es una infracción primaria.",
          pt:"A lei da Flórida proíbe digitar/ler mensagens manualmente ao dirigir. É uma infração primária.",
          fr:"La loi de Floride interdit de taper/lire des messages manuellement en conduisant. C'est une infraction principale." }
    },
    {
      cat:"safety",
      q:{ en:"Before backing up you should:",
          it:"Prima di fare retromarcia, dovresti:",
          es:"Antes de retroceder debes:",
          pt:"Antes de dar ré você deve:",
          fr:"Avant de reculer vous devez :" },
      options:[
        { en:"Check only the rearview mirror",              it:"Controllare solo lo specchietto retrovisore",es:"Revisar solo el espejo retrovisor",   pt:"Verificar apenas o retrovisor",       fr:"Vérifier seulement le rétroviseur central" },
        { en:"Check mirrors and look over both shoulders",   it:"Controllare gli specchi e guardare oltre entrambe le spalle",es:"Revisar espejos y mirar sobre ambos hombros",pt:"Verificar espelhos e olhar sobre os dois ombros",fr:"Vérifier les rétroviseurs et regarder des deux côtés" },
        { en:"Tap the horn once",                           it:"Suonare il clacson una volta",              es:"Tocar el claxon una vez",             pt:"Buzinar uma vez",                     fr:"Klaxonner une fois" },
        { en:"Turn on hazard lights",                       it:"Accendere le luci di pericolo",             es:"Encender las luces de emergencia",    pt:"Acender o pisca-alerta",              fr:"Allumer les feux de détresse" }
      ],
      correct:1,
      x:{ en:"Always check all mirrors and physically turn to look over both shoulders before reversing.",
          it:"Controlla sempre tutti gli specchi e girare fisicamente per guardare oltre entrambe le spalle prima della retromarcia.",
          es:"Siempre revisa todos los espejos y gira físicamente para mirar sobre ambos hombros antes de retroceder.",
          pt:"Sempre verifique todos os espelhos e vire fisicamente para olhar sobre os dois ombros antes de dar ré.",
          fr:"Toujours vérifier tous les rétroviseurs et se retourner physiquement des deux côtés avant de reculer." }
    },
    {
      cat:"safety",
      q:{ en:"Recommended hand position on the steering wheel:",
          it:"Posizione raccomandata delle mani sul volante:",
          es:"Posición recomendada de las manos en el volante:",
          pt:"Posição recomendada das mãos no volante:",
          fr:"Position recommandée des mains sur le volant :" },
      options:[
        { en:"10 and 2 o'clock", it:"10 e 2 in punto", es:"10 y 2 en punto", pt:"10 e 2 horas", fr:"10 h et 14 h" },
        { en:"9 and 3 o'clock",  it:"9 e 3 in punto",  es:"9 y 3 en punto",  pt:"9 e 3 horas",  fr:"9 h et 15 h" },
        { en:"8 and 4 o'clock",  it:"8 e 4 in punto",  es:"8 y 4 en punto",  pt:"8 e 4 horas",  fr:"8 h et 16 h" },
        { en:"One hand at 12",   it:"Una mano alle 12", es:"Una mano a las 12",pt:"Uma mão às 12",fr:"Une main à 12 h" }
      ],
      correct:1,
      x:{ en:"9 and 3 o'clock is current best practice — better control and safer with airbags.",
          it:"9 e 3 in punto è la pratica attuale raccomandata — miglior controllo e più sicuro con gli airbag.",
          es:"9 y 3 en punto es la práctica actual recomendada — mejor control y más seguro con airbags.",
          pt:"9 e 3 horas é a prática atual recomendada — melhor controle e mais seguro com airbags.",
          fr:"9 h et 15 h est la pratique actuelle recommandée — meilleur contrôle et plus sûr avec les airbags." }
    },
    {
      cat:"safety",
      q:{ en:"If your brakes fail while driving:",
          it:"Se i freni si guastano durante la guida:",
          es:"Si los frenos fallan mientras manejas:",
          pt:"Se os freios falharem enquanto dirige:",
          fr:"Si vos freins lâchent en conduisant :" },
      options:[
        { en:"Turn off ignition immediately",            it:"Spegnere immediatamente il motore",    es:"Apagar el motor inmediatamente",          pt:"Desligar o motor imediatamente",         fr:"Couper le contact immédiatement" },
        { en:"Pump brakes (non-ABS), downshift, steer to safety",it:"Pompare i freni (non-ABS), scalare marcia, sterzare verso area sicura",es:"Bombear frenos (no ABS), reducir marcha, dirigirse a zona segura",pt:"Bombear freios (não-ABS), reduzir marcha, dirigir para área segura",fr:"Pomper les freins (non-ABS), rétrograder, se diriger vers un endroit sûr" },
        { en:"Drag your foot out the door",              it:"Trascinare il piede fuori dalla portiera",es:"Arrastrar el pie fuera del auto",         pt:"Arrastar o pé para fora do carro",        fr:"Traîner le pied hors de la portière" },
        { en:"Swerve into oncoming traffic to slow",     it:"Sterzare verso il traffico opposto",   es:"Girar hacia el tráfico contrario",        pt:"Virar para o tráfego contrário",          fr:"Dévier vers le trafic venant en face" }
      ],
      correct:1,
      x:{ en:"If brakes fail: pump (non-ABS), downshift, gently use emergency brake, and guide to a safe stop.",
          it:"Se i freni si guastano: pompare (non-ABS), scalare marcia, usare delicatamente il freno di emergenza e dirigersi verso un'area sicura.",
          es:"Si fallan los frenos: bombear (no ABS), reducir marcha, usar freno de emergencia suavemente y dirigirse a zona segura.",
          pt:"Se os freios falharem: bombear (não-ABS), reduzir marcha, usar freio de emergência suavemente e ir para local seguro.",
          fr:"Si les freins lâchent : pomper (non-ABS), rétrograder, utiliser doucement le frein de stationnement et aller vers un endroit sûr." }
    },
    {
      cat:"safety",
      q:{ en:"A safe driver's key characteristic:",
          it:"La caratteristica chiave di un guidatore sicuro:",
          es:"Característica clave de un conductor seguro:",
          pt:"Característica principal de um motorista seguro:",
          fr:"Caractéristique clé d'un conducteur prudent :" },
      options:[
        { en:"Always driving at maximum speed",        it:"Guidare sempre al limite massimo",       es:"Manejar siempre al límite máximo",        pt:"Sempre dirigir na velocidade máxima",    fr:"Toujours conduire à la vitesse maximale" },
        { en:"Scanning ahead and anticipating hazards",it:"Scansionare la strada e anticipare i pericoli",es:"Explorar la vía y anticipar peligros",  pt:"Verificar a frente e antecipar perigos",fr:"Explorer la route et anticiper les dangers" },
        { en:"Driving aggressively to match traffic",  it:"Guidare in modo aggressivo",             es:"Manejar agresivamente para seguir el flujo",pt:"Dirigir agressivamente para acompanhar o tráfego",fr:"Conduire agressivement pour suivre le flux" },
        { en:"Relying on other drivers",               it:"Affidarsi agli altri conducenti",        es:"Depender de otros conductores",           pt:"Depender dos outros motoristas",         fr:"Compter sur les autres conducteurs" }
      ],
      correct:1,
      x:{ en:"Safe drivers scan 12–15 seconds ahead, identify hazards early, and maintain space to maneuver.",
          it:"I guidatori sicuri scansionano 12–15 secondi in avanti, identificano precocemente i pericoli e mantengono spazio per manovrare.",
          es:"Los conductores seguros exploran 12–15 segundos adelante, identifican peligros a tiempo y mantienen espacio para maniobrar.",
          pt:"Motoristas seguros verificam 12–15 segundos à frente, identificam perigos cedo e mantêm espaço para manobrar.",
          fr:"Les conducteurs prudents balayent 12–15 secondes à l'avance, identifient les dangers tôt et maintiennent un espace de manœuvre." }
    },
    {
      cat:"safety",
      q:{ en:"First action at a crash scene with injuries:",
          it:"Prima azione sulla scena di un incidente con feriti:",
          es:"Primera acción en la escena de un accidente con lesionados:",
          pt:"Primeira ação em cena de acidente com feridos:",
          fr:"Première action sur les lieux d'un accident avec blessés :" },
      options:[
        { en:"Exchange insurance information",            it:"Scambiare le informazioni assicurative",  es:"Intercambiar información del seguro",      pt:"Trocar informações do seguro",           fr:"Échanger les informations d'assurance" },
        { en:"Call 911 and render reasonable assistance", it:"Chiamare il 911 e prestare assistenza",   es:"Llamar al 911 y brindar asistencia razonable",pt:"Ligar 911 e prestar assistência razoável",fr:"Appeler le 911 et porter secours" },
        { en:"Take photos before anything else",          it:"Fare foto prima di qualsiasi cosa",       es:"Tomar fotos antes que nada",              pt:"Tirar fotos antes de qualquer coisa",     fr:"Prendre des photos avant tout" },
        { en:"Move all vehicles off the road",            it:"Spostare tutti i veicoli dalla strada",   es:"Mover todos los vehículos de la vía",     pt:"Mover todos os veículos da via",          fr:"Déplacer tous les véhicules hors de la route" }
      ],
      correct:1,
      x:{ en:"Florida law requires calling 911 and providing reasonable assistance. Fleeing is a serious felony ('hit and run').",
          it:"La legge della Florida richiede di chiamare il 911 e prestare assistenza. Fuggire è un grave reato ('hit and run').",
          es:"La ley de Florida exige llamar al 911 y brindar asistencia. Huir es un delito grave ('atropello y fuga').",
          pt:"A lei da Flórida exige ligar 911 e prestar assistência. Fugir é crime grave ('bater e fugir').",
          fr:"La loi de Floride exige d'appeler le 911 et de porter secours. Fuir est un délit grave ('délit de fuite')." }
    },

    // ── DUI / ALCOHOL ────────────────────────────────────────────
    {
      cat:"alcohol",
      q:{ en:"Legal BAC limit for drivers 21+ in Florida:",
          it:"Limite legale di BAC per conducenti 21+ in Florida:",
          es:"Límite legal de BAC para conductores de 21+ en Florida:",
          pt:"Limite legal de BAC para motoristas de 21+ na Flórida:",
          fr:"Limite légale de BAC pour conducteurs 21+ en Floride :" },
      options:[
        { en:"0.05%", it:"0,05%", es:"0,05%", pt:"0,05%", fr:"0,05 %" },
        { en:"0.08%", it:"0,08%", es:"0,08%", pt:"0,08%", fr:"0,08 %" },
        { en:"0.10%", it:"0,10%", es:"0,10%", pt:"0,10%", fr:"0,10 %" },
        { en:"0.12%", it:"0,12%", es:"0,12%", pt:"0,12%", fr:"0,12 %" }
      ],
      correct:1,
      x:{ en:"The legal BAC limit for drivers 21+ in Florida (and all US states) is 0.08%.",
          it:"Il limite legale di BAC per conducenti 21+ in Florida (e in tutti gli stati USA) è 0,08%.",
          es:"El límite legal de BAC para conductores de 21+ en Florida (y todos los estados) es 0,08%.",
          pt:"O limite legal de BAC para motoristas de 21+ na Flórida (e todos os estados) é 0,08%.",
          fr:"La limite légale de BAC pour les conducteurs 21+ en Floride (et tous les États) est 0,08 %." }
    },
    {
      cat:"alcohol",
      q:{ en:"Under Florida Implied Consent Law, refusing a breath/blood test when arrested for DUI results in:",
          it:"Rifiutando il test del respiro/sangue quando arrestato per DUI in Florida:",
          es:"Negarse a la prueba de aliento/sangre al ser arrestado por DUI en Florida resulta en:",
          pt:"Recusar o teste de bafômetro/sangue quando preso por DUI na Flórida resulta em:",
          fr:"Refuser le test d'haleine/sang lors d'une arrestation pour DUI en Floride entraîne :" },
      options:[
        { en:"No penalty if found not guilty",              it:"Nessuna sanzione se non colpevole",    es:"Sin penalidad si se le declara inocente",  pt:"Sem penalidade se for inocente",        fr:"Aucune pénalité si non coupable" },
        { en:"Automatic 1-year license suspension (first refusal)",it:"Sospensione automatica di 1 anno (primo rifiuto)",es:"Suspensión automática de 1 año (primera negativa)",pt:"Suspensão automática de 1 ano (primeira recusa)",fr:"Suspension automatique de 1 an (1ère refus)" },
        { en:"Fine only, no suspension",                    it:"Solo multa, nessuna sospensione",       es:"Solo multa, sin suspensión",              pt:"Somente multa, sem suspensão",          fr:"Amende seulement, pas de suspension" },
        { en:"Community service only",                      it:"Solo servizio alla comunità",           es:"Solo servicio comunitario",               pt:"Somente serviço comunitário",           fr:"Service communautaire seulement" }
      ],
      correct:1,
      x:{ en:"Implied Consent: 1-year automatic suspension for first refusal; 18 months for second.",
          it:"Consenso implicito: 1 anno di sospensione automatica per il primo rifiuto; 18 mesi per il secondo.",
          es:"Consentimiento implícito: suspensión automática de 1 año por primera negativa; 18 meses por segunda.",
          pt:"Consentimento implícito: suspensão automática de 1 ano pela primeira recusa; 18 meses pela segunda.",
          fr:"Consentement implicite : suspension automatique de 1 an pour 1er refus ; 18 mois pour le 2ème." }
    },
    {
      cat:"alcohol",
      q:{ en:"Which is TRUE about alcohol and driving?",
          it:"Quale affermazione è VERA sull'alcol e la guida?",
          es:"¿Cuál es VERDADERO sobre el alcohol y el manejo?",
          pt:"Qual é VERDADEIRO sobre álcool e direção?",
          fr:"Quelle affirmation est VRAIE sur l'alcool et la conduite ?" },
      options:[
        { en:"Coffee sobers you up quickly",      it:"Il caffè elimina l'ubriachezza rapidamente", es:"El café te despeja rápidamente",        pt:"O café te deixa sóbrio rapidamente",    fr:"Le café vous dessaoule rapidement" },
        { en:"Cold air sobers you up",             it:"L'aria fredda elimina l'ubriachezza",        es:"El aire frío te despeja",               pt:"O ar frio te deixa sóbrio",             fr:"L'air froid vous dessaoule" },
        { en:"Only time eliminates alcohol",       it:"Solo il tempo elimina l'alcol dal corpo",    es:"Solo el tiempo elimina el alcohol",     pt:"Somente o tempo elimina o álcool",      fr:"Seul le temps élimine l'alcool" },
        { en:"Exercise speeds up alcohol metabolism",it:"L'esercizio accelera il metabolismo dell'alcol",es:"El ejercicio acelera el metabolismo del alcohol",pt:"O exercício acelera o metabolismo do álcool",fr:"L'exercice accélère le métabolisme de l'alcool" }
      ],
      correct:2,
      x:{ en:"Only time removes alcohol. The liver processes ~1 standard drink per hour. Nothing speeds this up.",
          it:"Solo il tempo elimina l'alcol dal corpo. Il fegato elabora circa 1 drink standard all'ora. Niente accelera questo processo.",
          es:"Solo el tiempo elimina el alcohol. El hígado procesa ~1 trago estándar por hora. Nada acelera esto.",
          pt:"Somente o tempo elimina o álcool. O fígado processa ~1 drinque padrão por hora. Nada acelera isso.",
          fr:"Seul le temps élimine l'alcool. Le foie traite ~1 verre standard par heure. Rien n'accélère ce processus." }
    },
    {
      cat:"alcohol",
      q:{ en:"BAC limit for drivers under 21 in Florida (Zero Tolerance):",
          it:"Limite BAC per conducenti under 21 in Florida (Zero Tolerance):",
          es:"Límite BAC para conductores menores de 21 en Florida (Tolerancia Cero):",
          pt:"Limite BAC para motoristas menores de 21 na Flórida (Tolerância Zero):",
          fr:"Limite BAC pour conducteurs de moins de 21 ans en Floride (Tolérance Zéro) :" },
      options:[
        { en:"0.00%", it:"0,00%", es:"0,00%", pt:"0,00%", fr:"0,00 %" },
        { en:"0.02%", it:"0,02%", es:"0,02%", pt:"0,02%", fr:"0,02 %" },
        { en:"0.05%", it:"0,05%", es:"0,05%", pt:"0,05%", fr:"0,05 %" },
        { en:"0.08%", it:"0,08%", es:"0,08%", pt:"0,08%", fr:"0,08 %" }
      ],
      correct:1,
      x:{ en:"Florida Zero Tolerance: BAC of 0.02%+ for under-21 drivers results in license suspension.",
          it:"Tolleranza zero Florida: BAC di 0,02% o superiore per under 21 comporta sospensione della patente.",
          es:"Tolerancia cero Florida: BAC de 0,02%+ para menores de 21 resulta en suspensión de licencia.",
          pt:"Tolerância zero Flórida: BAC de 0,02%+ para menores de 21 resulta em suspensão da carteira.",
          fr:"Tolérance zéro Floride : BAC de 0,02 %+ pour moins de 21 ans entraîne suspension du permis." }
    },
    {
      cat:"alcohol",
      q:{ en:"A first DUI conviction in Florida can result in:",
          it:"Una prima condanna per DUI in Florida può comportare:",
          es:"Una primera condena por DUI en Florida puede resultar en:",
          pt:"Uma primeira condenação por DUI na Flórida pode resultar em:",
          fr:"Une première condamnation pour DUI en Floride peut entraîner :" },
      options:[
        { en:"Only a fine",                                        it:"Solo una multa",                      es:"Solo una multa",                         pt:"Somente uma multa",                    fr:"Seulement une amende" },
        { en:"Fines, license revocation, possible jail, community service",it:"Multe, revoca patente, eventuale carcere, servizio alla comunità",es:"Multas, revocación de licencia, posible cárcel, servicio comunitario",pt:"Multas, revogação da carteira, possível prisão, serviço comunitário",fr:"Amendes, révocation du permis, prison possible, travaux d'intérêt général" },
        { en:"Warning and alcohol class only",                     it:"Solo avviso e classe sull'alcol",      es:"Solo advertencia y clase de alcohol",     pt:"Somente aviso e curso de álcool",       fr:"Avertissement et cours d'alcool seulement" },
        { en:"Automatic 10-year suspension",                       it:"Sospensione automatica di 10 anni",   es:"Suspensión automática de 10 años",        pt:"Suspensão automática de 10 anos",       fr:"Suspension automatique de 10 ans" }
      ],
      correct:1,
      x:{ en:"First DUI FL: fines $500–$2,000, up to 6 months jail, up to 1-year revocation, 50 hrs community service, probation.",
          it:"Primo DUI in Florida: multe $500–$2.000, fino a 6 mesi di carcere, fino a 1 anno di revoca patente, 50 ore servizio comunità, libertà vigilata.",
          es:"Primer DUI en FL: multas $500–$2,000, hasta 6 meses de cárcel, hasta 1 año de revocación, 50 horas de servicio comunitario, probatoria.",
          pt:"Primeiro DUI na FL: multas $500–$2.000, até 6 meses de prisão, até 1 ano de revogação, 50 horas de serviço comunitário, liberdade condicional.",
          fr:"Premier DUI en FL : amendes 500–2 000 $, jusqu'à 6 mois de prison, jusqu'à 1 an de révocation, 50 h de travaux d'intérêt général, probation." }
    },

    // ── LICENSE RULES ────────────────────────────────────────────
    {
      cat:"license",
      q:{ en:"Change of address must be reported to FLHSMV within:",
          it:"Il cambio di indirizzo va comunicato al FLHSMV entro:",
          es:"El cambio de dirección debe reportarse al FLHSMV en:",
          pt:"A mudança de endereço deve ser comunicada ao FLHSMV em:",
          fr:"Le changement d'adresse doit être signalé au FLHSMV dans :" },
      options:[
        { en:"10 days", it:"10 giorni", es:"10 días", pt:"10 dias", fr:"10 jours" },
        { en:"30 days", it:"30 giorni", es:"30 días", pt:"30 dias", fr:"30 jours" },
        { en:"60 days", it:"60 giorni", es:"60 días", pt:"60 dias", fr:"60 jours" },
        { en:"90 days", it:"90 giorni", es:"90 días", pt:"90 dias", fr:"90 jours" }
      ],
      correct:1,
      x:{ en:"Florida requires notifying FLHSMV of address change within 30 days.",
          it:"La Florida richiede di notificare al FLHSMV il cambio di indirizzo entro 30 giorni.",
          es:"Florida exige notificar al FLHSMV el cambio de dirección en 30 días.",
          pt:"A Flórida exige notificar o FLHSMV sobre mudança de endereço em 30 dias.",
          fr:"La Floride exige de notifier le FLHSMV du changement d'adresse dans les 30 jours." }
    },
    {
      cat:"license",
      q:{ en:"A standard Florida driver license is valid for:",
          it:"Una patente di guida standard della Florida è valida per:",
          es:"Una licencia de conducir estándar de Florida es válida por:",
          pt:"Uma carteira de motorista padrão da Flórida é válida por:",
          fr:"Un permis de conduire standard de Floride est valable :" },
      options:[
        { en:"2 years", it:"2 anni", es:"2 años", pt:"2 anos", fr:"2 ans" },
        { en:"4 years", it:"4 anni", es:"4 años", pt:"4 anos", fr:"4 ans" },
        { en:"6 years", it:"6 anni", es:"6 años", pt:"6 anos", fr:"6 ans" },
        { en:"8 years", it:"8 anni", es:"8 años", pt:"8 anos", fr:"8 ans" }
      ],
      correct:3,
      x:{ en:"Standard Florida licenses are valid for 8 years. Drivers 80+ must renew every 6 years.",
          it:"Le patenti standard della Florida sono valide 8 anni. I conducenti di 80+ anni devono rinnovarle ogni 6 anni.",
          es:"Las licencias estándar de Florida son válidas 8 años. Los conductores de 80+ deben renovar cada 6 años.",
          pt:"Carteiras padrão da Flórida são válidas por 8 anos. Motoristas de 80+ devem renovar a cada 6 anos.",
          fr:"Les permis standard de Floride sont valables 8 ans. Les conducteurs de 80+ doivent renouveler tous les 6 ans." }
    },
    {
      cat:"license",
      q:{ en:"Florida point system: accumulating 12 points in 12 months results in:",
          it:"Sistema a punti Florida: 12 punti in 12 mesi comporta:",
          es:"Sistema de puntos de Florida: 12 puntos en 12 meses resulta en:",
          pt:"Sistema de pontos da Flórida: 12 pontos em 12 meses resulta em:",
          fr:"Système de points de Floride : 12 points en 12 mois entraîne :" },
      options:[
        { en:"Warning letter only",       it:"Solo lettera di avvertimento",  es:"Solo carta de advertencia",      pt:"Somente carta de aviso",        fr:"Seulement une lettre d'avertissement" },
        { en:"30-day license suspension", it:"Sospensione di 30 giorni",      es:"Suspensión de 30 días",          pt:"Suspensão de 30 dias",          fr:"Suspension de 30 jours" },
        { en:"3-month suspension",        it:"Sospensione di 3 mesi",         es:"Suspensión de 3 meses",          pt:"Suspensão de 3 meses",          fr:"Suspension de 3 mois" },
        { en:"1-year suspension",         it:"Sospensione di 1 anno",         es:"Suspensión de 1 año",            pt:"Suspensão de 1 ano",            fr:"Suspension d'1 an" }
      ],
      correct:1,
      x:{ en:"12 pts/12 mo = 30-day suspension; 18 pts/18 mo = 3 months; 24 pts/36 mo = 1 year.",
          it:"12 punti/12 mesi = 30 giorni; 18 punti/18 mesi = 3 mesi; 24 punti/36 mesi = 1 anno.",
          es:"12 pts/12 meses = 30 días; 18 pts/18 meses = 3 meses; 24 pts/36 meses = 1 año.",
          pt:"12 pts/12 meses = 30 dias; 18 pts/18 meses = 3 meses; 24 pts/36 meses = 1 ano.",
          fr:"12 pts/12 mois = 30 jours ; 18 pts/18 mois = 3 mois ; 24 pts/36 mois = 1 an." }
    },
    {
      cat:"license",
      q:{ en:"Florida seat belt law requires who to wear a belt?",
          it:"La legge sulle cinture della Florida richiede che chi la indossi?",
          es:"¿A quién exige el cinturón la ley de Florida?",
          pt:"A lei do cinto de segurança da Flórida exige que quem use o cinto?",
          fr:"La loi de Floride sur la ceinture exige que qui la porte ?" },
      options:[
        { en:"Driver only",                                           it:"Solo il conducente",                es:"Solo el conductor",                       pt:"Somente o motorista",                  fr:"Seulement le conducteur" },
        { en:"Driver and front-seat passengers only",                 it:"Solo conducente e passeggeri anteriori",es:"Conductor y pasajeros delanteros",   pt:"Motorista e passageiros dianteiros",    fr:"Conducteur et passagers avant seulement" },
        { en:"All front-seat occupants AND all passengers under 18 in any seat",it:"Tutti gli occupanti anteriori E tutti i passeggeri under 18",es:"Todos los ocupantes delanteros Y todos los pasajeros menores de 18",pt:"Todos os ocupantes dianteiros E todos os passageiros menores de 18",fr:"Tous les occupants avant ET tous les passagers de moins de 18 ans" },
        { en:"Everyone regardless of age",                            it:"Tutti indipendentemente dall'età",   es:"Todos sin importar la edad",             pt:"Todos independentemente da idade",       fr:"Tout le monde sans distinction d'âge" }
      ],
      correct:2,
      x:{ en:"Florida requires belts for all front-seat occupants and all passengers under 18 in any seat.",
          it:"La Florida richiede cinture per tutti gli occupanti anteriori e tutti i passeggeri under 18 in qualsiasi sedile.",
          es:"Florida exige cinturón para todos los ocupantes delanteros y todos los pasajeros menores de 18 en cualquier asiento.",
          pt:"A Flórida exige cinto para todos os ocupantes dianteiros e todos os passageiros menores de 18 em qualquer assento.",
          fr:"La Floride exige la ceinture pour tous les occupants avant et tous les passagers de moins de 18 ans sur n'importe quel siège." }
    },
    {
      cat:"license",
      q:{ en:"Florida's minimum required vehicle insurance:",
          it:"L'assicurazione minima richiesta per i veicoli in Florida:",
          es:"El seguro mínimo requerido para vehículos en Florida:",
          pt:"O seguro mínimo exigido para veículos na Flórida:",
          fr:"L'assurance minimale requise pour les véhicules en Floride :" },
      options:[
        { en:"$10,000 PIP and $10,000 PDL",                   it:"$10.000 PIP e $10.000 PDL",           es:"$10,000 PIP y $10,000 PDL",              pt:"$10.000 PIP e $10.000 PDL",            fr:"10 000 $ PIP et 10 000 $ PDL" },
        { en:"$25,000 bodily injury / $50,000 per accident",  it:"$25.000 per lesioni / $50.000 per incidente",es:"$25,000 daños corporales / $50,000 por accidente",pt:"$25.000 lesão corporal / $50.000 por acidente",fr:"25 000 $ dommages corporels / 50 000 $ par accident" },
        { en:"$100,000 bodily injury only",                   it:"Solo $100.000 per lesioni",            es:"Solo $100,000 daños corporales",         pt:"Somente $100.000 lesão corporal",       fr:"100 000 $ dommages corporels seulement" },
        { en:"$50,000 comprehensive coverage",                it:"$50.000 copertura completa",           es:"$50,000 cobertura completa",             pt:"$50.000 cobertura abrangente",          fr:"50 000 $ couverture complète" }
      ],
      correct:0,
      x:{ en:"Florida requires $10,000 PIP (Personal Injury Protection) and $10,000 PDL (Property Damage Liability). Florida is a no-fault state.",
          it:"La Florida richiede $10.000 PIP (Personal Injury Protection) e $10.000 PDL (Property Damage Liability). La Florida è uno stato 'no-fault'.",
          es:"Florida exige $10,000 PIP y $10,000 PDL. Florida es un estado de 'no culpa'.",
          pt:"A Flórida exige $10.000 PIP e $10.000 PDL. A Flórida é um estado 'no-fault'.",
          fr:"La Floride exige 10 000 $ PIP et 10 000 $ PDL. La Floride est un État à responsabilité sans faute." }
    },
    {
      cat:"license",
      q:{ en:"New Florida residents must obtain a Florida license within:",
          it:"I nuovi residenti in Florida devono ottenere la patente Florida entro:",
          es:"Los nuevos residentes de Florida deben obtener licencia en:",
          pt:"Novos residentes da Flórida devem obter carteira em:",
          fr:"Les nouveaux résidents de Floride doivent obtenir leur permis dans :" },
      options:[
        { en:"10 days",  it:"10 giorni", es:"10 días", pt:"10 dias", fr:"10 jours" },
        { en:"30 days",  it:"30 giorni", es:"30 días", pt:"30 dias", fr:"30 jours" },
        { en:"60 days",  it:"60 giorni", es:"60 días", pt:"60 dias", fr:"60 jours" },
        { en:"90 days",  it:"90 giorni", es:"90 días", pt:"90 dias", fr:"90 jours" }
      ],
      correct:1,
      x:{ en:"New Florida residents must get a Florida driver license within 30 days of establishing residency.",
          it:"I nuovi residenti in Florida devono ottenere la patente Florida entro 30 giorni dall'acquisizione della residenza.",
          es:"Los nuevos residentes de Florida deben obtener licencia en 30 días de establecer residencia.",
          pt:"Novos residentes da Flórida devem obter carteira em 30 dias de estabelecer residência.",
          fr:"Les nouveaux résidents de Floride doivent obtenir leur permis dans les 30 jours suivant l'établissement de leur résidence." }
    }
  ]
};
