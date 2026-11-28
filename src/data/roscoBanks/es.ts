import type { LetterBankEntry, TopicId } from '../../types/rosco';

export const ES_BANK: Record<TopicId, LetterBankEntry[]> = {
  general: [
    {
      letter: 'A',
      starts: {
        answer: 'Ancla',
        clue: 'Pieza pesada de hierro que sujeta una embarcación al fondo del mar.',
        distractors: ['Arpeo', 'Amarra', 'Argolla', 'Astrolabio'],
      },
      contains: {
        answer: 'Brújula',
        clue: 'Instrumento de orientación con una aguja imantada que señala el norte.',
        distractors: ['Astrolabio', 'Catalejo', 'Cuadrante', 'Sextante'],
      },
    },
    {
      letter: 'B',
      starts: {
        answer: 'Bitácora',
        clue: 'Cuaderno donde se registran las incidencias y rumbos de una travesía.',
        distractors: ['Breviario', 'Boletín', 'Borrador', 'Baliza'],
      },
      contains: {
        answer: 'Biblioteca',
        clue: 'Lugar donde se conservan, ordenan y prestan libros al público.',
        distractors: ['Librería', 'Gabinete', 'Pabellón', 'Albergue'],
      },
    },
    {
      letter: 'C',
      starts: {
        answer: 'Crónica',
        clue: 'Relato histórico o periodístico que sigue el orden temporal de los hechos.',
        distractors: ['Códice', 'Compendio', 'Crítica', 'Cartulario'],
      },
      contains: {
        answer: 'Arquitecto',
        clue: 'Profesional encargado de proyectar y dirigir la construcción de edificios.',
        distractors: ['Constructor', 'Escultor', 'Decorador', 'Calculista'],
      },
    },
    {
      letter: 'D',
      starts: {
        answer: 'Dilema',
        clue: 'Situación que obliga a elegir entre dos opciones igualmente difíciles.',
        distractors: ['Disyuntiva', 'Debate', 'Disputa', 'Duda'],
      },
      contains: {
        answer: 'Pradera',
        clue: 'Extensión llana de tierra cubierta de hierba y flores silvestres.',
        distractors: ['Dehesa', 'Ladera', 'Arboleda', 'Alameda'],
      },
    },
    {
      letter: 'E',
      starts: {
        answer: 'Eco',
        clue: 'Repetición de un sonido tras rebotar contra un obstáculo lejano.',
        distractors: ['Estruendo', 'Estribillo', 'Efluvio', 'Estela'],
      },
      contains: {
        answer: 'Linterna',
        clue: 'Farol portátil con pila o batería para alumbrar en la oscuridad.',
        distractors: ['Candela', 'Lumbre', 'Reflector', 'Vela'],
      },
    },
    {
      letter: 'F',
      starts: {
        answer: 'Fábula',
        clue: 'Relato breve con moraleja cuyos personajes suelen ser animales.',
        distractors: ['Ficción', 'Fantasía', 'Farsa', 'Folletín'],
      },
      contains: {
        answer: 'Alfombra',
        clue: 'Tejido grueso de lana o fibra con que se cubre el suelo de una estancia.',
        distractors: ['Felpudo', 'Frazada', 'Fieltro', 'Funda'],
      },
    },
    {
      letter: 'G',
      starts: {
        answer: 'Gaceta',
        clue: 'Publicación periódica oficial que difunde noticias o decretos.',
        distractors: ['Guía', 'Glosa', 'Gacetilla', 'Grabado'],
      },
      contains: {
        answer: 'Origami',
        clue: 'Arte japonés de crear figuras doblando papel sin usar tijeras ni pegamento.',
        distractors: ['Caligrafía', 'Grabado', 'Filigrana', 'Litografía'],
      },
    },
    {
      letter: 'H',
      starts: {
        answer: 'Hito',
        clue: 'Poste de piedra que marca una distancia o acontecimiento clave.',
        distractors: ['Hermo', 'Horcón', 'Huso', 'Hogar'],
      },
      contains: {
        answer: 'Búho',
        clue: 'Ave rapaz nocturna de grandes ojos frontales y vuelo silencioso.',
        distractors: ['Halcón', 'Mochuelo', 'Aguilucho', 'Chotacabras'],
      },
    },
    {
      letter: 'I',
      starts: {
        answer: 'Idilio',
        clue: 'Relación amorosa intensa y romántica, o poema pastoril.',
        distractors: ['Ilusión', 'Ímpetu', 'Intento', 'Indicio'],
      },
      contains: {
        answer: 'Mosaico',
        clue: 'Obra artística formada con pequeñas piezas de piedra o vidrio de colores.',
        distractors: ['Vitral', 'Tapiz', 'Relieve', 'Miniatura'],
      },
    },
    {
      letter: 'J',
      starts: {
        answer: 'Jeroglífico',
        clue: 'Sistema antiguo de escritura basado en símbolos y figuras.',
        distractors: ['Jerga', 'Juramento', 'Jornal', 'Jácara'],
      },
      contains: {
        answer: 'Relojería',
        clue: 'Oficio o taller dedicado a fabricar y reparar relojes.',
        distractors: ['Joyería', 'Forja', 'Cerrajería', 'Ajuste'],
      },
    },
    {
      letter: 'L',
      starts: {
        answer: 'Laberinto',
        clue: 'Lugar construido con pasadizos enredados donde es fácil perderse.',
        distractors: ['Ladera', 'Lindero', 'Lóbrego', 'Lozanía'],
      },
      contains: {
        answer: 'Escultura',
        clue: 'Arte de modelar o tallar figuras en volumen sobre piedra, madera o metal.',
        distractors: ['Alfarería', 'Talla', 'Relieve', 'Modelado'],
      },
    },
    {
      letter: 'M',
      starts: {
        answer: 'Manuscrito',
        clue: 'Texto o libro escrito a mano antes de la invención de la imprenta.',
        distractors: ['Memorial', 'Manual', 'Misiva', 'Monografía'],
      },
      contains: {
        answer: 'Pergamino',
        clue: 'Lámina preparada a partir de piel animal usada antiguamente para escribir.',
        distractors: ['Almanaque', 'Compendio', 'Documento', 'Volumen'],
      },
    },
    {
      letter: 'N',
      starts: {
        answer: 'Nómada',
        clue: 'Persona o pueblo que se traslada de un lugar a otro sin residencia fija.',
        distractors: ['Nativo', 'Novicio', 'Notario', 'Náufrago'],
      },
      contains: {
        answer: 'Soneto',
        clue: 'Composición poética de catorce versos endecasílabos en dos cuartetos y dos tercetos.',
        distractors: ['Romance', 'Canción', 'Himno', 'Redondilla'],
      },
    },
    {
      letter: 'Ñ',
      starts: {
        answer: 'Ñandú',
        clue: 'Ave corredora sudamericana de gran tamaño, parecida al avestruz.',
        distractors: ['Ñoñería', 'Ñame', 'Ñapa', 'Ñoño'],
      },
      contains: {
        answer: 'Viñedo',
        clue: 'Terreno plantado de vides destinado a producir uvas para vino.',
        distractors: ['Cabaña', 'Montaña', 'Campiña', 'Castañar'],
      },
    },
    {
      letter: 'O',
      starts: {
        answer: 'Orfebre',
        clue: 'Artesano que labra objetos artísticos con metales preciosos.',
        distractors: ['Obrero', 'Oficial', 'Operario', 'Organista'],
      },
      contains: {
        answer: 'Sinfonía',
        clue: 'Obra musical extensa compuesta para ser interpretada por una orquesta.',
        distractors: ['Concierto', 'Ópera', 'Oratorio', 'Sonata'],
      },
    },
    {
      letter: 'P',
      starts: {
        answer: 'Paradoja',
        clue: 'Idea aparentemente contradictoria que encierra una verdad profunda.',
        distractors: ['Parábola', 'Premisa', 'Postulado', 'Proverbio'],
      },
      contains: {
        answer: 'Tapiz',
        clue: 'Paño tejido con dibujos y figuras que se cuelga en las paredes.',
        distractors: ['Pintura', 'Pergamino', 'Paño', 'Estampa'],
      },
    },
    {
      letter: 'Q',
      starts: {
        answer: 'Quimera',
        clue: 'Ilusión o fantasía imposible que se persigue con empeño.',
        distractors: ['Quiebra', 'Querella', 'Quietud', 'Quinteto'],
      },
      contains: {
        answer: 'Esquina',
        clue: 'Ángulo exterior que forman dos calles o paredes al cruzarse.',
        distractors: ['Parque', 'Adoquín', 'Croquis', 'Requiebro'],
      },
    },
    {
      letter: 'R',
      starts: {
        answer: 'Retórica',
        clue: 'Arte de hablar o escribir con eficacia y persuasión.',
        distractors: ['Reseña', 'Rúbrica', 'Réplica', 'Relato'],
      },
      contains: {
        answer: 'Paraguas',
        clue: 'Utensilio portátil plegable para resguardarse de la lluvia.',
        distractors: ['Impermeable', 'Chubasquero', 'Sombrilla', 'Gabardina'],
      },
    },
    {
      letter: 'S',
      starts: {
        answer: 'Silueta',
        clue: 'Contorno oscuro de una figura recortado sobre un fondo claro.',
        distractors: ['Sombra', 'Simetría', 'Semblanza', 'Síntesis'],
      },
      contains: {
        answer: 'Silbato',
        clue: 'Instrumento pequeño que produce un sonido agudo al soplar.',
        distractors: ['Cascabel', 'Sonajero', 'Saxofón', 'Castañuela'],
      },
    },
    {
      letter: 'T',
      starts: {
        answer: 'Tesoro',
        clue: 'Conjunto de monedas, joyas u objetos muy valiosos guardados u ocultos.',
        distractors: ['Tributo', 'Trofeo', 'Título', 'Tapiz'],
      },
      contains: {
        answer: 'Paleta',
        clue: 'Tabla pequeña con agujero donde el pintor mezcla los colores.',
        distractors: ['Espátula', 'Caballete', 'Tableta', 'Pintura'],
      },
    },
    {
      letter: 'U',
      starts: {
        answer: 'Utopía',
        clue: 'Plan o sociedad ideal muy deseable pero difícil de realizar.',
        distractors: ['Usanza', 'Unión', 'Urdimbre', 'Utilidad'],
      },
      contains: {
        answer: 'Acuarela',
        clue: 'Pintura realizada con pigmentos diluidos en agua sobre papel.',
        distractors: ['Escultura', 'Ilustración', 'Mural', 'Dibujo'],
      },
    },
    {
      letter: 'V',
      starts: {
        answer: 'Vanguardia',
        clue: 'Conjunto de personas o ideas que van por delante renovando su época.',
        distractors: ['Vertiente', 'Vigencia', 'Vocación', 'Vehemencia'],
      },
      contains: {
        answer: 'Festival',
        clue: 'Serie organizada de espectáculos artísticos, musicales o de cine.',
        distractors: ['Carnaval', 'Evento', 'Velada', 'Verbena'],
      },
    },
    {
      letter: 'X',
      starts: {
        answer: 'Xilófono',
        clue: 'Instrumento de percusión con láminas de madera afinadas.',
        distractors: ['Xilografía', 'Xenofobia', 'Xilófago', 'Xerocopia'],
      },
      contains: {
        answer: 'Sintaxis',
        clue: 'Parte de la gramática que estudia cómo se combinan las palabras en oraciones.',
        distractors: ['Léxico', 'Texto', 'Contexto', 'Exégesis'],
      },
    },
    {
      letter: 'Y',
      starts: {
        answer: 'Yunque',
        clue: 'Bloque macizo de hierro sobre el que el herrero golpea el metal.',
        distractors: ['Yelmo', 'Yugo', 'Yacimiento', 'Yunta'],
      },
      contains: {
        answer: 'Leyenda',
        clue: 'Narración tradicional que mezcla hechos históricos con elementos fantásticos.',
        distractors: ['Epopeya', 'Ensayo', 'Yambo', 'Pléyade'],
      },
    },
    {
      letter: 'Z',
      starts: {
        answer: 'Zócalo',
        clue: 'Franja inferior de una pared o base que sostiene una columna.',
        distractors: ['Zaguán', 'Zarzuela', 'Zanja', 'Zafiro'],
      },
      contains: {
        answer: 'Horizonte',
        clue: 'Línea aparente donde parecen juntarse el cielo y la tierra o el mar.',
        distractors: ['Azimut', 'Luz', 'Matiz', 'Cruz'],
      },
    },
  ],
  science: [
    {
      letter: 'A',
      starts: {
        answer: 'Átomo',
        clue: 'Unidad más pequeña de un elemento químico que conserva sus propiedades.',
        distractors: ['Anión', 'Alótropo', 'Amperio', 'Aerosol'],
      },
      contains: {
        answer: 'Catalizador',
        clue: 'Sustancia que acelera una reacción química sin consumirse en ella.',
        distractors: ['Reactivo', 'Sustrato', 'Activador', 'Estabilizador'],
      },
    },
    {
      letter: 'B',
      starts: {
        answer: 'Barómetro',
        clue: 'Instrumento empleado para medir la presión atmosférica.',
        distractors: ['Balanza', 'Batímetro', 'Bolómetro', 'Bureta'],
      },
      contains: {
        answer: 'Nebulosa',
        clue: 'Inmensa nube interestelar de gas y polvo cósmico.',
        distractors: ['Órbita', 'Bólido', 'Nube', 'Observatorio'],
      },
    },
    {
      letter: 'C',
      starts: {
        answer: 'Clorofila',
        clue: 'Pigmento verde esencial para la fotosíntesis en las plantas.',
        distractors: ['Celulosa', 'Citoplasma', 'Cromosoma', 'Cutícula'],
      },
      contains: {
        answer: 'Electrón',
        clue: 'Partícula subatómica con carga eléctrica negativa.',
        distractors: ['Núcleo', 'Partícula', 'Cuark', 'Carga'],
      },
    },
    {
      letter: 'D',
      starts: {
        answer: 'Densidad',
        clue: 'Relación entre la masa de un cuerpo y el volumen que ocupa.',
        distractors: ['Difusión', 'Dilatación', 'Ductilidad', 'Dureza'],
      },
      contains: {
        answer: 'Hidrógeno',
        clue: 'Elemento químico más ligero y abundante del universo.',
        distractors: ['Dióxido', 'Sodio', 'Yodo', 'Paladio'],
      },
    },
    {
      letter: 'E',
      starts: {
        answer: 'Entropía',
        clue: 'Magnitud termodinámica que mide el grado de desorden de un sistema.',
        distractors: ['Entalpía', 'Energía', 'Elasticidad', 'Emisión'],
      },
      contains: {
        answer: 'Genoma',
        clue: 'Conjunto completo de instrucciones genéticas de un organismo.',
        distractors: ['Alelo', 'Enzima', 'Proteína', 'Herencia'],
      },
    },
    {
      letter: 'F',
      starts: {
        answer: 'Fósil',
        clue: 'Resto o huella petrificada de un ser vivo de épocas geológicas pasadas.',
        distractors: ['Feldespato', 'Falla', 'Filón', 'Fragmento'],
      },
      contains: {
        answer: 'Refracción',
        clue: 'Desviación de un rayo de luz al pasar de un medio a otro.',
        distractors: ['Reflexión', 'Difracción', 'Interferencia', 'Fluorescencia'],
      },
    },
    {
      letter: 'G',
      starts: {
        answer: 'Gravedad',
        clue: 'Fuerza fundamental que atrae entre sí a los cuerpos con masa.',
        distractors: ['Gradiente', 'Giroscopio', 'Galvanismo', 'Gravitón'],
      },
      contains: {
        answer: 'Magneto',
        aliases: ['Magnético'],
        clue: 'Cuerpo o dispositivo que genera un campo magnético para atraer hierro.',
        distractors: ['Generador', 'Galvanómetro', 'Carga', 'Energía'],
      },
    },
    {
      letter: 'H',
      starts: {
        answer: 'Helio',
        clue: 'Gas noble ligero usado en globos y refrigeración científica.',
        distractors: ['Hidrógeno', 'Hafnio', 'Holmio', 'Halógeno'],
      },
      contains: {
        answer: 'Hélice',
        clue: 'Estructura en doble espiral característica de la molécula de ADN.',
        distractors: ['Hebra', 'Histona', 'Híbrido', 'Hormona'],
      },
    },
    {
      letter: 'I',
      starts: {
        answer: 'Isótopo',
        clue: 'Átomo de un mismo elemento con distinto número de neutrones.',
        distractors: ['Isómero', 'Ion', 'Inercia', 'Isoterma'],
      },
      contains: {
        answer: 'Cinética',
        clue: 'Tipo de energía que posee un cuerpo por estar en movimiento.',
        distractors: ['Potencial', 'Térmica', 'Eléctrica', 'Mecánica'],
      },
    },
    {
      letter: 'J',
      starts: {
        answer: 'Julio',
        clue: 'Unidad del Sistema Internacional para medir energía y trabajo.',
        distractors: ['Joule', 'Jeringa', 'Junta', 'Jauría'],
      },
      contains: {
        answer: 'Júpiter',
        clue: 'Planeta más grande del sistema solar, famoso por su Gran Mancha Roja.',
        distractors: ['Agujero', 'Eje', 'Reflejo', 'Conjunción'],
      },
    },
    {
      letter: 'L',
      starts: {
        answer: 'Láser',
        clue: 'Dispositivo que emite un haz de luz coherente y muy concentrado.',
        distractors: ['Lente', 'Luminiscencia', 'Lumen', 'Litio'],
      },
      contains: {
        answer: 'Molécula',
        clue: 'Agrupación estable de dos o más átomos unidos químicamente.',
        distractors: ['Célula', 'Partícula', 'Polímero', 'Enlace'],
      },
    },
    {
      letter: 'M',
      starts: {
        answer: 'Mitosis',
        clue: 'División celular que origina dos células hijas idénticas.',
        distractors: ['Meiosis', 'Mutación', 'Metabolismo', 'Morfología'],
      },
      contains: {
        answer: 'Termómetro',
        clue: 'Instrumento graduado utilizado para medir la temperatura.',
        distractors: ['Barómetro', 'Manómetro', 'Higrómetro', 'Calorímetro'],
      },
    },
    {
      letter: 'N',
      starts: {
        answer: 'Neutrón',
        clue: 'Partícula sin carga eléctrica situada en el núcleo del átomo.',
        distractors: ['Núcleo', 'Nucleótido', 'Neón', 'Nebulosa'],
      },
      contains: {
        answer: 'Sinapsis',
        clue: 'Unión funcional por la que se comunican dos neuronas.',
        distractors: ['Neurona', 'Axón', 'Mielina', 'Dendrita'],
      },
    },
    {
      letter: 'Ñ',
      starts: {
        answer: 'Ñu',
        clue: 'Antílope africano conocido por sus grandes migraciones en manada.',
        distractors: ['Ñandú', 'Ñoqui', 'Ñame', 'Ñeque'],
      },
      contains: {
        answer: 'Señal',
        clue: 'Onda o impulso que transmite información física o biológica.',
        distractors: ['Diseño', 'Tamaño', 'Estaño', 'Empeño'],
      },
    },
    {
      letter: 'O',
      starts: {
        answer: 'Ósmosis',
        clue: 'Paso de agua a través de una membrana semipermeable.',
        distractors: ['Oxidación', 'Órbita', 'Onda', 'Ozono'],
      },
      contains: {
        answer: 'Fotón',
        clue: 'Partícula elemental portadora de la radiación electromagnética.',
        distractors: ['Protón', 'Electrón', 'Neutrón', 'Bosón'],
      },
    },
    {
      letter: 'P',
      starts: {
        answer: 'Plasma',
        clue: 'Cuarto estado de la materia formado por gas ionizado.',
        distractors: ['Polímero', 'Protón', 'Potencial', 'Presión'],
      },
      contains: {
        answer: 'Espectro',
        clue: 'Banda de colores resultante de descomponer la luz blanca.',
        distractors: ['Prisma', 'Dispersión', 'Óptica', 'Amplitud'],
      },
    },
    {
      letter: 'Q',
      starts: {
        answer: 'Quásar',
        clue: 'Núcleo galáctico remoto extremadamente luminoso.',
        distractors: ['Quark', 'Quantum', 'Quelato', 'Química'],
      },
      contains: {
        answer: 'Equilibrio',
        clue: 'Estado en el que las fuerzas que actúan sobre un cuerpo se compensan.',
        distractors: ['Torque', 'Choque', 'Líquido', 'Quark'],
      },
    },
    {
      letter: 'R',
      starts: {
        answer: 'Radiación',
        clue: 'Propagación de energía en forma de ondas o partículas.',
        distractors: ['Refracción', 'Resonancia', 'Reacción', 'Reflexión'],
      },
      contains: {
        answer: 'Órbita',
        clue: 'Trayectoria curva descrita por un astro alrededor de otro.',
        distractors: ['Rotación', 'Traslación', 'Gravedad', 'Perigeo'],
      },
    },
    {
      letter: 'S',
      starts: {
        answer: 'Solsticio',
        clue: 'Momento astronómico del día más largo o más corto del año.',
        distractors: ['Sismo', 'Sinapsis', 'Sublimación', 'Supernova'],
      },
      contains: {
        answer: 'Telescopio',
        clue: 'Instrumento óptico para observar astros lejanos.',
        distractors: ['Microscopio', 'Espectrómetro', 'Sextante', 'Periscopio'],
      },
    },
    {
      letter: 'T',
      starts: {
        answer: 'Turbina',
        clue: 'Máquina rotatoria movida por la fuerza de un fluido.',
        distractors: ['Transistor', 'Transformador', 'Termostato', 'Torre'],
      },
      contains: {
        answer: 'Batería',
        clue: 'Dispositivo electroquímico que almacena energía eléctrica.',
        distractors: ['Cátodo', 'Alternador', 'Resistencia', 'Circuito'],
      },
    },
    {
      letter: 'U',
      starts: {
        answer: 'Uranio',
        clue: 'Elemento químico radiactivo utilizado en reactores nucleares.',
        distractors: ['Urano', 'Urea', 'Ultravioleta', 'Umbral'],
      },
      contains: {
        answer: 'Ecuación',
        clue: 'Igualdad matemática entre dos expresiones que contiene al menos una incógnita.',
        distractors: ['Fórmula', 'Función', 'Cálculo', 'Magnitud'],
      },
    },
    {
      letter: 'V',
      starts: {
        answer: 'Velocidad',
        clue: 'Magnitud física que relaciona el desplazamiento con el tiempo.',
        distractors: ['Viscosidad', 'Voltaje', 'Varianza', 'Vector'],
      },
      contains: {
        answer: 'Evolución',
        clue: 'Transformación gradual de las especies a lo largo del tiempo.',
        distractors: ['Variación', 'Supervivencia', 'División', 'Conservación'],
      },
    },
    {
      letter: 'X',
      starts: {
        answer: 'Xenón',
        clue: 'Gas noble pesado usado en lámparas de flash y propulsión iónica.',
        distractors: ['Xilema', 'Xilosa', 'Xerófilo', 'Xantofila'],
      },
      contains: {
        answer: 'Oxígeno',
        clue: 'Gas vital que constituye alrededor del 21 % de la atmósfera terrestre.',
        distractors: ['Dióxido', 'Óxido', 'Hexano', 'Xenón'],
      },
    },
    {
      letter: 'Y',
      starts: {
        answer: 'Yodo',
        clue: 'Elemento químico esencial para la glándula tiroides.',
        distractors: ['Ytrio', 'Yacimiento', 'Yeso', 'Yema'],
      },
      contains: {
        answer: 'Rayo',
        clue: 'Descarga eléctrica natural de gran intensidad en la atmósfera.',
        distractors: ['Trayectoria', 'Proyección', 'Ensayo', 'Yodo'],
      },
    },
    {
      letter: 'Z',
      starts: {
        answer: 'Zigoto',
        aliases: ['Cigoto'],
        clue: 'Célula resultante de la unión de dos gametos.',
        distractors: ['Zinc', 'Zumo', 'Zócalo', 'Zoología'],
      },
      contains: {
        answer: 'Ozono',
        clue: 'Gas formado por tres átomos de oxígeno que filtra la radiación ultravioleta.',
        distractors: ['Azufre', 'Cuarzo', 'Ionización', 'Enzima'],
      },
    },
  ],
  geography: [
    {
      letter: 'A',
      starts: {
        answer: 'Archipiélago',
        clue: 'Conjunto de islas agrupadas en una misma zona marítima.',
        distractors: ['Atolón', 'Albufera', 'Acantilado', 'Arrecife'],
      },
      contains: {
        answer: 'Sáhara',
        clue: 'Desierto cálido más extenso de la Tierra, en el norte de África.',
        distractors: ['Atacama', 'Kalahari', 'Arabia', 'Patagonia'],
      },
    },
    {
      letter: 'B',
      starts: {
        answer: 'Bahía',
        clue: 'Entrada de mar en la costa más amplia que una ensenada.',
        distractors: ['Banco', 'Barra', 'Barranco', 'Bosque'],
      },
      contains: {
        answer: 'Estambul',
        clue: 'Gran ciudad euroasiática situada a ambos lados del estrecho del Bósforo.',
        distractors: ['Baku', 'Beirut', 'Dubái', 'Berna'],
      },
    },
    {
      letter: 'C',
      starts: {
        answer: 'Cañón',
        clue: 'Garganta profunda excavada por un río entre paredes rocosas.',
        distractors: ['Cabo', 'Cordillera', 'Cráter', 'Cuenca'],
      },
      contains: {
        answer: 'Ecuador',
        clue: 'Línea imaginaria de latitud cero que divide la Tierra en dos hemisferios.',
        distractors: ['Trópico', 'Círculo', 'Cuadrante', 'Arco'],
      },
    },
    {
      letter: 'D',
      starts: {
        answer: 'Delta',
        clue: 'Terreno triangular formado por sedimentos en la desembocadura de un río.',
        distractors: ['Duna', 'Depresión', 'Desfiladero', 'Dorsal'],
      },
      contains: {
        answer: 'Andes',
        clue: 'Cordillera más larga del mundo, paralela a la costa del Pacífico sudamericano.',
        distractors: ['Dolomitas', 'Cordillera', 'Sudetes', 'Ardenas'],
      },
    },
    {
      letter: 'E',
      starts: {
        answer: 'Estuario',
        clue: 'Desembocadura ancha de un río donde se mezclan agua dulce y salada.',
        distractors: ['Estrecho', 'Ensenada', 'Estepa', 'Embalse'],
      },
      contains: {
        answer: 'Mediterráneo',
        clue: 'Mar rodeado por el sur de Europa, norte de África y Asia occidental.',
        distractors: ['Negro', 'Egeo', 'Caribe', 'Bermejo'],
      },
    },
    {
      letter: 'F',
      starts: {
        answer: 'Fiordo',
        clue: 'Valle glaciar estrecho y profundo invadido por el mar.',
        distractors: ['Falla', 'Fosa', 'Faro', 'Frontera'],
      },
      contains: {
        answer: 'Pacífico',
        clue: 'Océano de mayor superficie y profundidad del planeta.',
        distractors: ['Golfo', 'Fosa', 'Fiordo', 'Arrecife'],
      },
    },
    {
      letter: 'G',
      starts: {
        answer: 'Glaciar',
        clue: 'Masa espesa de hielo en lento movimiento formada por nieve acumulada.',
        distractors: ['Géiser', 'Golfo', 'Gruta', 'Garganta'],
      },
      contains: {
        answer: 'Magreb',
        clue: 'Región del noroeste africano que abarca Marruecos, Argelia y Túnez.',
        distractors: ['Congo', 'Guinea', 'Angola', 'Senegal'],
      },
    },
    {
      letter: 'H',
      starts: {
        answer: 'Hemisferio',
        clue: 'Cada una de las dos mitades en que un plano divide la esfera terrestre.',
        distractors: ['Horizonte', 'Humedal', 'Hondonada', 'Hoya'],
      },
      contains: {
        answer: 'Himalaya',
        clue: 'Cordillera asiática donde se alza el monte Everest.',
        distractors: ['Hindu Kush', 'Tian Shan', 'Chaco', 'Sáhara'],
      },
    },
    {
      letter: 'I',
      starts: {
        answer: 'Istmo',
        clue: 'Franja estrecha de tierra que une dos continentes o territorios mayores.',
        distractors: ['Isla', 'Islote', 'Inlet', 'Iceberg'],
      },
      contains: {
        answer: 'Península',
        clue: 'Porción de tierra rodeada de agua por todas partes salvo por una.',
        distractors: ['Isla', 'Archipiélago', 'Litoral', 'Continente'],
      },
    },
    {
      letter: 'J',
      starts: {
        answer: 'Jungla',
        clue: 'Selva tropical densa y húmeda de vegetación espesa.',
        distractors: ['Jardín', 'Jaral', 'Juncar', 'Joya'],
      },
      contains: {
        answer: 'Kilimanjaro',
        clue: 'Montaña más alta de África, situada en Tanzania.',
        distractors: ['Fuji', 'Jura', 'Tajumulco', 'Jabal'],
      },
    },
    {
      letter: 'L',
      starts: {
        answer: 'Laguna',
        clue: 'Depósito natural de agua dulce o salobre de menor profundidad que un lago.',
        distractors: ['Llanura', 'Ladera', 'Litoral', 'Latitud'],
      },
      contains: {
        answer: 'Atlas',
        clue: 'Cordillera del norte de África o libro de mapas geográficos.',
        distractors: ['Alpes', 'Urales', 'Balcanes', 'Cordillera'],
      },
    },
    {
      letter: 'M',
      starts: {
        answer: 'Meridiano',
        clue: 'Semicírculo máximo imaginario que une ambos polos geográficos.',
        distractors: ['Meandro', 'Meseta', 'Macizo', 'Morrena'],
      },
      contains: {
        answer: 'Amazonas',
        clue: 'Río sudamericano de mayor caudal del mundo.',
        distractors: ['Misisipi', 'Mekong', 'Misuri', 'Támesis'],
      },
    },
    {
      letter: 'N',
      starts: {
        answer: 'Nilo',
        clue: 'Gran río africano que recorre Egipto hasta el mar Mediterráneo.',
        distractors: ['Níger', 'Nevado', 'Norte', 'Núcleo'],
      },
      contains: {
        answer: 'Sabana',
        clue: 'Llanura tropical de hierbas altas y árboles dispersos.',
        distractors: ['Tundra', 'Llanura', 'Pantano', 'Cuenca'],
      },
    },
    {
      letter: 'Ñ',
      starts: {
        answer: 'Ñuble',
        clue: 'Región chilena situada entre Maule y Biobío.',
        distractors: ['Ñandú', 'Ñu', 'Ñapindá', 'Ñoño'],
      },
      contains: {
        answer: 'España',
        clue: 'País europeo situado en su mayor parte en la península ibérica.',
        distractors: ['Cataluña', 'Coruña', 'Cerdeña', 'Bretaña'],
      },
    },
    {
      letter: 'O',
      starts: {
        answer: 'Oasis',
        clue: 'Paraje fértil con agua y palmeras en medio de un desierto.',
        distractors: ['Océano', 'Orografía', 'Oriente', 'Oeste'],
      },
      contains: {
        answer: 'Volcán',
        clue: 'Abertura de la corteza terrestre por donde salen lava y cenizas.',
        distractors: ['Cañón', 'Fiordo', 'Atolón', 'Golfo'],
      },
    },
    {
      letter: 'P',
      starts: {
        answer: 'Páramo',
        clue: 'Terreno elevado, llano y despejado de vegetación arbórea.',
        distractors: ['Península', 'Planicie', 'Pantano', 'Pradera'],
      },
      contains: {
        answer: 'Estepa',
        clue: 'Gran llanura seca de vegetación herbácea en climas continentales.',
        distractors: ['Pampa', 'Pradera', 'Altiplano', 'Depresión'],
      },
    },
    {
      letter: 'Q',
      starts: {
        answer: 'Quito',
        clue: 'Capital andina de Ecuador, situada a más de 2.800 metros de altitud.',
        distractors: ['Quebec', 'Querétaro', 'Quetzaltenango', 'Quibdó'],
      },
      contains: {
        answer: 'Parque',
        aliases: ['Albuquerque'],
        clue: 'Territorio protegido natural o urbano (o ciudad de Nuevo México).',
        distractors: ['Bosque', 'Estanque', 'Arequipa', 'Albuquerque'],
      },
    },
    {
      letter: 'R',
      starts: {
        answer: 'Ría',
        clue: 'Valle fluvial costero inundado por el mar.',
        distractors: ['Risco', 'Ribera', 'Rápido', 'Rada'],
      },
      contains: {
        answer: 'Tundra',
        clue: 'Bioma polar sin árboles de suelo helado gran parte del año.',
        distractors: ['Pradera', 'Desierto', 'Cordillera', 'Sierra'],
      },
    },
    {
      letter: 'S',
      starts: {
        answer: 'Sabana',
        clue: 'Extensa llanura tropical cubierta de hierbas altas y árboles dispersos.',
        distractors: ['Selva', 'Serranía', 'Sima', 'Salina'],
      },
      contains: {
        answer: 'Alisio',
        clue: 'Viento constante que sopla desde los trópicos hacia el ecuador.',
        distractors: ['Siroco', 'Brisa', 'Mistral', 'Chubasco'],
      },
    },
    {
      letter: 'T',
      starts: {
        answer: 'Taiga',
        clue: 'Extenso bosque boreal de coníferas en el hemisferio norte.',
        distractors: ['Tundra', 'Talud', 'Tómbolo', 'Trópico'],
      },
      contains: {
        answer: 'Atolón',
        clue: 'Isla coralina en forma de anillo con una laguna interior.',
        distractors: ['Islote', 'Estuario', 'Delta', 'Acantilado'],
      },
    },
    {
      letter: 'U',
      starts: {
        answer: 'Urales',
        clue: 'Montes que marcan el límite tradicional entre Europa y Asia.',
        distractors: ['Ushuaia', 'Uruguay', 'Ucrania', 'Uzbekistán'],
      },
      contains: {
        answer: 'Danubio',
        clue: 'Segundo río más largo de Europa, que atraviesa diez países.',
        distractors: ['Éufrates', 'Misuri', 'Columbia', 'Hudson'],
      },
    },
    {
      letter: 'V',
      starts: {
        answer: 'Valle',
        clue: 'Depresión alargada entre montañas por cuyo fondo suele correr un río.',
        distractors: ['Vega', 'Vertiente', 'Volcán', 'Vado'],
      },
      contains: {
        answer: 'Everest',
        clue: 'Cumbre más alta de la Tierra sobre el nivel del mar.',
        distractors: ['Vesubio', 'Cervino', 'Vinson', 'Nevado'],
      },
    },
    {
      letter: 'X',
      starts: {
        answer: 'Xingú',
        clue: 'Importante río brasileño afluente del Amazonas.',
        distractors: ['Xalapa', 'Xochimilco', 'Xanten', 'Xiang'],
      },
      contains: {
        answer: 'México',
        aliases: ['Méjico'],
        clue: 'País norteamericano cuya capital se levanta sobre la antigua Tenochtitlán.',
        distractors: ['Texas', 'Oaxaca', 'Luxemburgo', 'Xalapa'],
      },
    },
    {
      letter: 'Y',
      starts: {
        answer: 'Yucatán',
        clue: 'Península del sureste mexicano famosa por sus cenotes y sitios mayas.',
        distractors: ['Yukón', 'Yangtsé', 'Yemen', 'Yalta'],
      },
      contains: {
        answer: 'Paraguay',
        clue: 'País sudamericano sin salida al mar recorrido por el río Paraná.',
        distractors: ['Uruguay', 'Guayana', 'Himalaya', 'Yucatán'],
      },
    },
    {
      letter: 'Z',
      starts: {
        answer: 'Zambeze',
        clue: 'Río del sur de África donde se encuentran las cataratas Victoria.',
        distractors: ['Zaire', 'Zúrich', 'Zanzibar', 'Zagros'],
      },
      contains: {
        answer: 'Suiza',
        clue: 'País europeo alpino famoso por sus lagos, relojes y cantones.',
        distractors: ['Tanzania', 'Venezuela', 'Zambia', 'Kazajistán'],
      },
    },
  ],
};
