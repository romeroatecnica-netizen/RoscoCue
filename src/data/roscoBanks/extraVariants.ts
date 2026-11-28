import type { LangCode, WordClueEntry } from '../../types/rosco';

export interface ExtraLetterVariants {
  starts: WordClueEntry[];
  contains: WordClueEntry[];
}

export const EXTRA_VARIANTS: Partial<Record<LangCode, Record<string, ExtraLetterVariants>>> = {
  es: {
    A: {
      starts: [
        {
          answer: 'Alambique',
          clue: 'Aparato utilizado para destilar líquidos mediante calor y condensación.',
          distractors: ['Autoclave', 'Agitador', 'Altar', 'Almacén'],
        },
        {
          answer: 'Acueducto',
          clue: 'Construcción de arcos elevada para transportar agua de un lugar a otro.',
          distractors: ['Anfiteatro', 'Alcázar', 'Aljibe', 'Atrio'],
        },
      ],
      contains: [
        {
          answer: 'Bruma',
          clue: 'Niebla ligera que se forma sobre el mar o en zonas húmedas.',
          distractors: ['Calma', 'Racha', 'Escarcha', 'Lluvia'],
        },
        {
          answer: 'Escafandra',
          clue: 'Traje hermético con casco usado por buzos o astronautas.',
          distractors: ['Máscara', 'Chaleco', 'Armadura', 'Bata'],
        },
      ],
    },
    B: {
      starts: [
        {
          answer: 'Bóveda',
          clue: 'Techo curvo de piedra o ladrillo que cubre un espacio arquitectónico.',
          distractors: ['Balustrada', 'Basílica', 'Barandilla', 'Buhardilla'],
        },
        {
          answer: 'Balanza',
          clue: 'Instrumento de precisión empleado para medir la masa de un cuerpo.',
          distractors: ['Barómetro', 'Bureta', 'Brújula', 'Bisturí'],
        },
      ],
      contains: [
        {
          answer: 'Tromba',
          clue: 'Columna giratoria de viento y agua que se forma sobre el mar.',
          distractors: ['Torbellino', 'Borrasca', 'Brisa', 'Chubasco'],
        },
        {
          answer: 'Tablero',
          clue: 'Superficie plana dividida en casillas para jugar al ajedrez o las damas.',
          distractors: ['Cubilete', 'Baraja', 'Taburete', 'Bombo'],
        },
      ],
    },
    C: {
      starts: [
        {
          answer: 'Cincel',
          clue: 'Herramienta metálica de filo recto usada con martillo para labrar piedra.',
          distractors: ['Cepillo', 'Calibre', 'Compás', 'Cuchilla'],
        },
        {
          answer: 'Crisol',
          clue: 'Recipiente refractario en el que se funden metales a alta temperatura.',
          distractors: ['Caldera', 'Cántaro', 'Cubeta', 'Cazoleta'],
        },
      ],
      contains: [
        {
          answer: 'Esclusa',
          clue: 'Compartimento con compuertas que permite salvar desniveles en un canal.',
          distractors: ['Acequia', 'Cuenca', 'Canal', 'Compuerta'],
        },
        {
          answer: 'Ábaco',
          clue: 'Marco con varillas y cuentas deslizantes usado para realizar cálculos.',
          distractors: ['Compás', 'Escuadra', 'Cartabón', 'Cálculo'],
        },
      ],
    },
    D: {
      starts: [
        {
          answer: 'Dintel',
          clue: 'Viga o pieza horizontal superior que sostiene el muro sobre una puerta.',
          distractors: ['Desván', 'Dársena', 'Dovela', 'Ducto'],
        },
        {
          answer: 'Diapasón',
          clue: 'Pieza metálica en forma de U que produce un tono fijo al vibrar.',
          distractors: ['Decibelio', 'Diagrama', 'Dinamo', 'Dial'],
        },
      ],
      contains: [
        {
          answer: 'Cuadrante',
          clue: 'Antiguo instrumento astronómico en forma de cuarto de círculo.',
          distractors: ['Alidada', 'Teodolito', 'Péndulo', 'Dioptra'],
        },
        {
          answer: 'Embudo',
          clue: 'Utensilio cónico usado para trasvasar líquidos a recipientes estrechos.',
          distractors: ['Colador', 'Caldero', 'Cedazo', 'Dosificador'],
        },
      ],
    },
    E: {
      starts: [
        {
          answer: 'Escalpelo',
          clue: 'Cuchillo quirúrgico muy fino empleado en disecciones y operaciones.',
          distractors: ['Espéculo', 'Estetoscopio', 'Espátula', 'Escoplo'],
        },
        {
          answer: 'Estandarte',
          clue: 'Insignia de tela bordada que cuelga de un mástil en actos ceremoniales.',
          distractors: ['Emblema', 'Escudo', 'Estela', 'Efigie'],
        },
      ],
      contains: [
        {
          answer: 'Fuelle',
          clue: 'Dispositivo plegable que sopla aire para avivar la fragua o sonar en un órgano.',
          distractors: ['Yunque', 'Tenaza', 'Soplete', 'Tecla'],
        },
        {
          answer: 'Galeón',
          clue: 'Gran navío armado de vela usado entre los siglos XVI y XVIII.',
          distractors: ['Bergantín', 'Carabela', 'Goleta', 'Velero'],
        },
      ],
    },
    F: {
      starts: [
        {
          answer: 'Fragua',
          clue: 'Fogón donde el herrero calienta los metales para forjarlos.',
          distractors: ['Fundición', 'Fuelle', 'Fornalla', 'Filón'],
        },
        {
          answer: 'Fresco',
          clue: 'Pintura mural realizada sobre yeso húmedo antes de que seque.',
          distractors: ['Friso', 'Fachada', 'Filigrana', 'Figura'],
        },
      ],
      contains: [
        {
          answer: 'Ánfora',
          clue: 'Vasija antigua de dos asas y cuello estrecho para transportar vino o aceite.',
          distractors: ['Garrafa', 'Frasco', 'Fuente', 'Orfebre'],
        },
        {
          answer: 'Semáforo',
          clue: 'Dispositivo luminoso que regula el tráfico en los cruces urbanos.',
          distractors: ['Farola', 'Reflector', 'Faro', 'Bifurcación'],
        },
      ],
    },
    G: {
      starts: [
        {
          answer: 'Gárgola',
          clue: 'Desagüe esculpido con figura fantástica en los tejados góticos.',
          distractors: ['Galería', 'Gablete', 'Grutesco', 'Guirnalda'],
        },
        {
          answer: 'Góndola',
          clue: 'Embarcación tradicional estrecha y alargada típica de los canales de Venecia.',
          distractors: ['Galera', 'Goleta', 'Gabarra', 'Galeaza'],
        },
      ],
      contains: [
        {
          answer: 'Pergamino',
          clue: 'Piel de res preparada para escribir documentos antes del papel moderno.',
          distractors: ['Pliego', 'Legajo', 'Registro', 'Siglo'],
        },
        {
          answer: 'Engranaje',
          clue: 'Conjunto de ruedas dentadas que transmiten movimiento mecánico.',
          distractors: ['Segundero', 'Regulador', 'Giróscopo', 'Magneto'],
        },
      ],
    },
    H: {
      starts: [
        {
          answer: 'Huso',
          clue: 'Instrumento manual alargado que gira para torcer fibras y hacer hilo.',
          distractors: ['Hilván', 'Hoz', 'Horquilla', 'Hebilla'],
        },
        {
          answer: 'Herbario',
          clue: 'Colección de plantas secas clasificadas y conservadas para estudio.',
          distractors: ['Huerto', 'Humedal', 'Hábitat', 'Hojarasca'],
        },
      ],
      contains: [
        {
          answer: 'Antorcha',
          clue: 'Palo con material inflamable en un extremo usado para iluminar.',
          distractors: ['Hoguera', 'Mechero', 'Chispa', 'Mecha'],
        },
        {
          answer: 'Cohete',
          clue: 'Vehículo espacial impulsado por la expulsión de gases a gran velocidad.',
          distractors: ['Helicóptero', 'Hidroavión', 'Vehículo', 'Hélice'],
        },
      ],
    },
    I: {
      starts: [
        {
          answer: 'Imprenta',
          clue: 'Taller o máquina con tipos móviles para reproducir textos en serie.',
          distractors: ['Incunable', 'Índice', 'Inscripción', 'Invento'],
        },
        {
          answer: 'Invernadero',
          clue: 'Recinto acristalado que mantiene el calor para cultivar plantas.',
          distractors: ['Irrigador', 'Isla', 'Injertador', 'Inmueble'],
        },
      ],
      contains: [
        {
          answer: 'Astillero',
          clue: 'Instalación costera donde se construyen y reparan embarcaciones.',
          distractors: ['Bahía', 'Dique', 'Navío', 'Marina'],
        },
        {
          answer: 'Estribillo',
          clue: 'Verso o conjunto de versos que se repite periódicamente en una canción.',
          distractors: ['Rima', 'Métrica', 'Melodía', 'Síntesis'],
        },
      ],
    },
    J: {
      starts: [
        {
          answer: 'Jabalina',
          clue: 'Lanza ligera que se arroja a gran distancia en pruebas de atletismo.',
          distractors: ['Jarcia', 'Jinete', 'Joya', 'Junta'],
        },
        {
          answer: 'Jardín',
          clue: 'Terreno donde se cultivan plantas ornamentales con fines estéticos.',
          distractors: ['Juncar', 'Jaral', 'Jornada', 'Junco'],
        },
      ],
      contains: [
        {
          answer: 'Aguja',
          clue: 'Varilla fina y puntiaguda con un ojo para pasar el hilo al coser.',
          distractors: ['Tijera', 'Ojal', 'Madeja', 'Tejido'],
        },
        {
          answer: 'Azulejo',
          clue: 'Ladrillo vidriado de colores usado para revestir paredes y suelos.',
          distractors: ['Teja', 'Laja', 'Espejo', 'Reja'],
        },
      ],
    },
    L: {
      starts: [
        {
          answer: 'Lira',
          clue: 'Antiguo instrumento musical de cuerdas pulsadas con forma de U.',
          distractors: ['Laúd', 'Lituo', 'Laurel', 'Lección'],
        },
        {
          answer: 'Linterna',
          clue: 'Foco portátil que funciona con pilas o batería para alumbrar.',
          distractors: ['Lámpara', 'Luminaria', 'Lupa', 'Lente'],
        },
      ],
      contains: [
        {
          answer: 'Polea',
          clue: 'Rueda acanalada por la que pasa una cuerda para levantar peso.',
          distractors: ['Palanca', 'Biela', 'Émbolo', 'Álabe'],
        },
        {
          answer: 'Cúpula',
          clue: 'Cubierta semiesférica que corona una catedral o edificio monumental.',
          distractors: ['Claustro', 'Pilar', 'Almena', 'Dintel'],
        },
      ],
    },
    M: {
      starts: [
        {
          answer: 'Morral',
          clue: 'Bolsa de lona que se lleva colgada al hombro en excursiones o marchas.',
          distractors: ['Maleta', 'Mochila', 'Maletín', 'Manta'],
        },
        {
          answer: 'Marcapáginas',
          clue: 'Tira de cartón o tela usada para señalar la hoja de lectura en un libro.',
          distractors: ['Manuscrito', 'Manual', 'Margen', 'Membrete'],
        },
      ],
      contains: [
        {
          answer: 'Camafeo',
          clue: 'Piedra preciosa tallada en relieve con una figura de perfil.',
          distractors: ['Amuleto', 'Diadema', 'Esmalte', 'Medallón'],
        },
        {
          answer: 'Estambre',
          clue: 'Órgano masculino de la flor donde se produce el polen.',
          distractors: ['Semilla', 'Rama', 'Germinal', 'Yema'],
        },
      ],
    },
    N: {
      starts: [
        {
          answer: 'Noria',
          clue: 'Rueda hidráulica con cangilones que eleva el agua de un pozo o río.',
          distractors: ['Navío', 'Nicho', 'Nudo', 'Nivel'],
        },
        {
          answer: 'Néctar',
          clue: 'Líquido azucarado que segregan las flores y atrae a las abejas.',
          distractors: ['Nódulo', 'Núcleo', 'Nuez', 'Nube'],
        },
      ],
      contains: [
        {
          answer: 'Linóleo',
          clue: 'Material flexible elaborado con aceite de linaza para revestir suelos.',
          distractors: ['Andamio', 'Barniz', 'Cemento', 'Granito'],
        },
        {
          answer: 'Tintero',
          clue: 'Recipiente pequeño donde se guarda la tinta para mojar la pluma.',
          distractors: ['Plumín', 'Candelabro', 'Cuaderno', 'Lámina'],
        },
      ],
    },
    Ñ: {
      starts: [
        {
          answer: 'Ñandú',
          clue: 'Ave corredora americana de gran tamaño incapaz de volar.',
          distractors: ['Ñoño', 'Ñora', 'Ñu', 'Ñame'],
        },
        {
          answer: 'Ñoqui',
          clue: 'Pasta italiana elaborada tradicionalmente con patata y harina.',
          distractors: ['Ñora', 'Ñame', 'Ñapa', 'Ñu'],
        },
      ],
      contains: [
        {
          answer: 'Viñedo',
          clue: 'Terreno plantado de vides para producir uva y vino.',
          distractors: ['Cabaña', 'Montaña', 'Campiña', 'Cañada'],
        },
        {
          answer: 'Señuelo',
          clue: 'Objeto usado para atraer o engañar a una presa o rival.',
          distractors: ['Engaño', 'Araña', 'Caña', 'Muñeco'],
        },
      ],
    },
    O: {
      starts: [
        {
          answer: 'Obelisco',
          clue: 'Monumento de piedra alto y estrecho terminado en punta piramidal.',
          distractors: ['Oráculo', 'Óculo', 'Oratorio', 'Otero'],
        },
        {
          answer: 'Orquesta',
          clue: 'Agrupación numerosa de músicos con instrumentos de cuerda, viento y percusión.',
          distractors: ['Ópera', 'Octeto', 'Orfeón', 'Organillo'],
        },
      ],
      contains: [
        {
          answer: 'Faro',
          clue: 'Torre alta con luz potente en la costa para guiar a los barcos.',
          distractors: ['Puerto', 'Golfo', 'Escollo', 'Boya'],
        },
        {
          answer: 'Torno',
          clue: 'Máquina giratoria que da forma cilíndrica a madera, metal o barro.',
          distractors: ['Forja', 'Molino', 'Martillo', 'Escoplo'],
        },
      ],
    },
    P: {
      starts: [
        {
          answer: 'Papiro',
          clue: 'Lámina vegetal empleada en el antiguo Egipto para escribir.',
          distractors: ['Pergamino', 'Pliego', 'Pincel', 'Pizarrín'],
        },
        {
          answer: 'Pararrayos',
          clue: 'Mástil metálico que protege un edificio conduciendo descargas eléctricas al suelo.',
          distractors: ['Parapeto', 'Péndulo', 'Parábola', 'Pluviógrafo'],
        },
      ],
      contains: [
        {
          answer: 'Trípode',
          clue: 'Armazón de tres patas que da estabilidad a una cámara o telescopio.',
          distractors: ['Soporte', 'Pedestal', 'Pértiga', 'Pieza'],
        },
        {
          answer: 'Arpa',
          clue: 'Instrumento musical triangular de cuerdas tensadas que se pulsan con los dedos.',
          distractors: ['Trompeta', 'Pífano', 'Pandereta', 'Piano'],
        },
      ],
    },
    Q: {
      starts: [
        {
          answer: 'Quilla',
          clue: 'Viga principal que recorre la parte inferior de un barco de proa a popa.',
          distractors: ['Quicio', 'Quitasol', 'Quiniela', 'Quimera'],
        },
        {
          answer: 'Quimera',
          clue: 'Ilusión o creación imaginaria que parece imposible de alcanzar.',
          distractors: ['Quiebra', 'Querella', 'Quietud', 'Quinteto'],
        },
      ],
      contains: [
        {
          answer: 'Maqueta',
          clue: 'Reproducción a escala reducida de un edificio, barco o proyecto.',
          distractors: ['Croquis', 'Bosquejo', 'Esquema', 'Bloque'],
        },
        {
          answer: 'Estanque',
          clue: 'Depósito artificial de agua donde suelen nadar peces o plantas acuáticas.',
          distractors: ['Acequia', 'Acueducto', 'Dique', 'Arqueta'],
        },
      ],
    },
    R: {
      starts: [
        {
          answer: 'Retablo',
          clue: 'Obra arquitectónica y pictórica colocada detrás del altar de una iglesia.',
          distractors: ['Relieve', 'Rosetón', 'Recinto', 'Rótulo'],
        },
        {
          answer: 'Remo',
          clue: 'Pala larga de madera usada para impulsar una barca sobre el agua.',
          distractors: ['Rueda', 'Roldana', 'Riel', 'Rastro'],
        },
      ],
      contains: [
        {
          answer: 'Cartabón',
          clue: 'Plantilla triangular de dibujo técnico con ángulos de 30, 60 y 90 grados.',
          distractors: ['Escuadra', 'Regla', 'Transportador', 'Trazador'],
        },
        {
          answer: 'Árbol',
          clue: 'Planta perenne de tronco leñoso que se ramifica a cierta altura.',
          distractors: ['Arbusto', 'Raíz', 'Corteza', 'Rama'],
        },
      ],
    },
    S: {
      starts: [
        {
          answer: 'Sextante',
          clue: 'Instrumento astronómico usado en navegación para medir la altura de los astros.',
          distractors: ['Sonda', 'Sonómetro', 'Silbato', 'Sello'],
        },
        {
          answer: 'Soneto',
          clue: 'Composición poética de catorce versos distribuidos en dos cuartetos y dos tercetos.',
          distractors: ['Sátira', 'Silva', 'Sainete', 'Sermón'],
        },
      ],
      contains: [
        {
          answer: 'Bisturí',
          clue: 'Cuchillo pequeño de hoja muy afilada utilizado en medicina y cirugía.',
          distractors: ['Pinzas', 'Tijeras', 'Escalpelo', 'Sonda'],
        },
        {
          answer: 'Mosaico',
          clue: 'Obra decorativa formada por pequeñas piezas de piedra o vidrio llamadas teselas.',
          distractors: ['Fresco', 'Tesela', 'Friso', 'Yeso'],
        },
      ],
    },
    T: {
      starts: [
        {
          answer: 'Teodolito',
          clue: 'Instrumento óptico topográfico empleado para medir ángulos horizontales y verticales.',
          distractors: ['Telescopio', 'Termostato', 'Tacómetro', 'Torno'],
        },
        {
          answer: 'Trova',
          clue: 'Composición poética lírica cantada por poetas medievales.',
          distractors: ['Tragedia', 'Tratado', 'Tregua', 'Tributo'],
        },
      ],
      contains: [
        {
          answer: 'Astrolabio',
          clue: 'Antiguo instrumento astronómico usado para determinar la posición de las estrellas.',
          distractors: ['Sextante', 'Cuadrante', 'Catalejo', 'Teodolito'],
        },
        {
          answer: 'Vitral',
          clue: 'Composición de vidrios de colores ensamblados en ventanales monumentales.',
          distractors: ['Rosetón', 'Retablo', 'Tapete', 'Esmalte'],
        },
      ],
    },
    U: {
      starts: [
        {
          answer: 'Urna',
          clue: 'Caja cerrada con una ranura superior usada para depositar votos en elecciones.',
          distractors: ['Utopía', 'Umbral', 'Unión', 'Uso'],
        },
        {
          answer: 'Umbral',
          clue: 'Parte inferior o escalón de la entrada de una puerta o comienzo de algo.',
          distractors: ['Urbanismo', 'Urbe', 'Uso', 'Unidad'],
        },
      ],
      contains: [
        {
          answer: 'Laúd',
          clue: 'Instrumento antiguo de cuerda pulsada con caja abombada y clavijero inclinado.',
          distractors: ['Vihuela', 'Bandurria', 'Guitarra', 'Ukelele'],
        },
        {
          answer: 'Estatua',
          clue: 'Escultura de bulto redondo que representa una figura humana o animal.',
          distractors: ['Busto', 'Figura', 'Columna', 'Escultura'],
        },
      ],
    },
    V: {
      starts: [
        {
          answer: 'Veleta',
          clue: 'Dispositivo giratorio situado en lo alto que señala la dirección del viento.',
          distractors: ['Válvula', 'Vara', 'Ventana', 'Viga'],
        },
        {
          answer: 'Vitrina',
          clue: 'Mueble cerrado con cristales para exponer objetos delicados o piezas de museo.',
          distractors: ['Ventanal', 'Vestíbulo', 'Velador', 'Verja'],
        },
      ],
      contains: [
        {
          answer: 'Clavicordio',
          clue: 'Instrumento de teclado cuyas cuerdas vibran al ser golpeadas por tangentes metálicas.',
          distractors: ['Clavecín', 'Clave', 'Viola', 'Vibráfono'],
        },
        {
          answer: 'Observatorio',
          clue: 'Edificio equipado con telescopios para estudiar el cielo y los astros.',
          distractors: ['Nave', 'Bóveda', 'Ventanal', 'Vértice'],
        },
      ],
    },
    X: {
      starts: [
        {
          answer: 'Xilografía',
          clue: 'Técnica de grabado artístico que emplea planchas de madera tallada.',
          distractors: ['Xilófono', 'Xenofobia', 'Xerografía', 'Xilema'],
        },
        {
          answer: 'Xilófono',
          clue: 'Instrumento musical de percusión formado por láminas de madera afinadas.',
          distractors: ['Xilografía', 'Xilema', 'Xerografía', 'Xeroftalmia'],
        },
      ],
      contains: [
        {
          answer: 'Léxico',
          clue: 'Conjunto de palabras que integran un idioma o el vocabulario de un autor.',
          distractors: ['Sintaxis', 'Texto', 'Contexto', 'Anexo'],
        },
        {
          answer: 'Sextante',
          clue: 'Instrumento óptico de navegación que mide el ángulo entre un astro y el horizonte.',
          distractors: ['Taxímetro', 'Axonometría', 'Extensómetro', 'Flexómetro'],
        },
      ],
    },
    Y: {
      starts: [
        {
          answer: 'Yacimiento',
          clue: 'Lugar subterráneo o superficial donde se hallan minerales o restos fósiles.',
          distractors: ['Yermo', 'Yugo', 'Yunque', 'Yate'],
        },
        {
          answer: 'Yugo',
          clue: 'Pieza de madera que une por la cabeza o el cuello a dos bueyes para arar.',
          distractors: ['Yunque', 'Yute', 'Yema', 'Yarda'],
        },
      ],
      contains: [
        {
          answer: 'Ensayo',
          clue: 'Género literario en prosa que analiza un tema con estilo personal y reflexivo.',
          distractors: ['Leyenda', 'Epopeya', 'Proyecto', 'Subrayado'],
        },
        {
          answer: 'Boya',
          clue: 'Cuerpo flotante anclado en el mar para señalizar canales o peligros.',
          distractors: ['Playa', 'Atalaya', 'Raya', 'Cayado'],
        },
      ],
    },
    Z: {
      starts: [
        {
          answer: 'Zócalo',
          clue: 'Franja inferior de una pared que la protege de golpes y humedad.',
          distractors: ['Zaguán', 'Zanja', 'Zarzuela', 'Zafiro'],
        },
        {
          answer: 'Zarzuela',
          clue: 'Género lírico teatral español que alterna escenas habladas y cantadas.',
          distractors: ['Zamba', 'Zambra', 'Zapateado', 'Zángano'],
        },
      ],
      contains: [
        {
          answer: 'Mazo',
          clue: 'Martillo grande de madera usado por escultores, carpinteros o jueces.',
          distractors: ['Tenaza', 'Punzón', 'Lezna', 'Zapa'],
        },
        {
          answer: 'Baliza',
          clue: 'Señal fija o flotante que indica un peligro o marca una ruta aérea o marítima.',
          distractors: ['Calzada', 'Plaza', 'Trazado', 'Zanja'],
        },
      ],
    },
  },
  en: {
    A: {
      starts: [
        {
          answer: 'Almanac',
          clue: 'Annual reference book listing calendars, tides, and astronomical data.',
          distractors: ['Anthology', 'Atlas', 'Archive', 'Abstract'],
        },
        {
          answer: 'Alembic',
          clue: 'Historical two-vessel apparatus used to distill liquids by heating.',
          distractors: ['Autoclave', 'Ampoule', 'Anvil', 'Armature'],
        },
      ],
      contains: [
        {
          answer: 'Quadrant',
          clue: 'Quarter-circle navigational tool used to measure celestial altitudes.',
          distractors: ['Astrolabe', 'Sextant', 'Compass', 'Barometer'],
        },
        {
          answer: 'Tapestry',
          clue: 'Heavy handwoven textile wall hanging depicting intricate historical scenes.',
          distractors: ['Mosaic', 'Canvas', 'Pastel', 'Enamel'],
        },
      ],
    },
    B: {
      starts: [
        {
          answer: 'Buttress',
          clue: 'Projecting stone structure built against a wall to reinforce and support it.',
          distractors: ['Balustrade', 'Battlement', 'Belfry', 'Basilica'],
        },
        {
          answer: 'Bellows',
          clue: 'Accordion-like device that blows a stream of air into a forge or organ.',
          distractors: ['Brazier', 'Beaker', 'Barometer', 'Bobbin'],
        },
      ],
      contains: [
        {
          answer: 'Alabaster',
          clue: 'Fine-grained translucent white mineral carved into vases and sculptures.',
          distractors: ['Marble', 'Obsidian', 'Basalt', 'Amber'],
        },
        {
          answer: 'Astrolabe',
          clue: 'Ancient handheld astronomical model used to find star positions.',
          distractors: ['Barometer', 'Abacus', 'Plumbline', 'Balance'],
        },
      ],
    },
    C: {
      starts: [
        {
          answer: 'Crucible',
          clue: 'Heat-resistant vessel used to melt metals or ores at high temperatures.',
          distractors: ['Cauldron', 'Chalice', 'Censer', 'Carafe'],
        },
        {
          answer: 'Caravel',
          clue: 'Small, highly maneuverable 15th-century sailing ship with lateen sails.',
          distractors: ['Corsair', 'Catamaran', 'Corvette', 'Clipper'],
        },
      ],
      contains: [
        {
          answer: 'Telescope',
          clue: 'Optical instrument using lenses or mirrors to observe distant stars.',
          distractors: ['Microscope', 'Periscope', 'Spectacle', 'Camera'],
        },
        {
          answer: 'Architecture',
          clue: 'Art and engineering discipline of designing and constructing buildings.',
          distractors: ['Carpentry', 'Stucco', 'Ceramics', 'Sculpture'],
        },
      ],
    },
    D: {
      starts: [
        {
          answer: 'Derrick',
          clue: 'Pivoting crane tower used on ships or oil rigs to hoist heavy loads.',
          distractors: ['Dynamo', 'Drydock', 'Drawbridge', 'Dredger'],
        },
        {
          answer: 'Diorama',
          clue: 'Three-dimensional miniature scene displayed inside a museum case.',
          distractors: ['Diagram', 'Draft', 'Diptych', 'Dome'],
        },
      ],
      contains: [
        {
          answer: 'Cathedral',
          clue: 'Principal church of a diocese housing the official seat of a bishop.',
          distractors: ['Pagoda', 'Citadel', 'Arcade', 'Rotunda'],
        },
        {
          answer: 'Sundial',
          clue: 'Timekeeping device that tracks the hour by the shadow cast by the sun.',
          distractors: ['Pendulum', 'Calendar', 'Clepsydra', 'Odometer'],
        },
      ],
    },
    E: {
      starts: [
        {
          answer: 'Easel',
          clue: 'Upright wooden stand supporting a canvas while an artist paints.',
          distractors: ['Etching', 'Engraving', 'Emblem', 'Enamel'],
        },
        {
          answer: 'Estuary',
          clue: 'Tidal mouth of a large river where freshwater meets the open sea.',
          distractors: ['Escarpment', 'Eddy', 'Equinox', 'Erosion'],
        },
      ],
      contains: [
        {
          answer: 'Vellum',
          clue: 'Fine calfskin parchment prepared for luxury manuscripts and binding.',
          distractors: ['Ledger', 'Codex', 'Sheet', 'Parchment'],
        },
        {
          answer: 'Galleon',
          clue: 'Multi-decked ocean sailing vessel used for trade and naval escort.',
          distractors: ['Caravel', 'Frigate', 'Schooner', 'Brigantine'],
        },
      ],
    },
    F: {
      starts: [
        {
          answer: 'Foundry',
          clue: 'Workshop where molten metal is poured into molds to cast parts.',
          distractors: ['Forge', 'Furnace', 'Flume', 'Factory'],
        },
        {
          answer: 'Folio',
          clue: 'Large sheet of paper folded once to make two leaves of a book.',
          distractors: ['Frontispiece', 'Foreword', 'Fragment', 'Footnote'],
        },
      ],
      contains: [
        {
          answer: 'Carafe',
          clue: 'Wide-bottomed glass vessel with a flared neck for serving wine or water.',
          distractors: ['Flagon', 'Flute', 'Flask', 'Faucet'],
        },
        {
          answer: 'Belfry',
          clue: 'Upper tower chamber where large church bells are hung and rung.',
          distractors: ['Fresco', 'Facade', 'Foyer', 'Refectory'],
        },
      ],
    },
    G: {
      starts: [
        {
          answer: 'Gargoyle',
          clue: 'Carved grotesque spout projecting from a Gothic roof to drain rainwater.',
          distractors: ['Gable', 'Gallery', 'Grille', 'Garland'],
        },
        {
          answer: 'Gondola',
          clue: 'Flat-bottomed Venetian rowing boat propelled by a single oar.',
          distractors: ['Galley', 'Galleon', 'Gig', 'Gaff'],
        },
      ],
      contains: [
        {
          answer: 'Hourglass',
          clue: 'Twin-bulbed glass timer measuring intervals through falling sand.',
          distractors: ['Magnet', 'Gauge', 'Gnomon', 'Chronograph'],
        },
        {
          answer: 'Origami',
          clue: 'Traditional Japanese craft of folding flat paper into sculptural shapes.',
          distractors: ['Engraving', 'Carving', 'Calligraphy', 'Etching'],
        },
      ],
    },
    H: {
      starts: [
        {
          answer: 'Harpsichord',
          clue: 'Baroque keyboard instrument whose strings are plucked rather than struck.',
          distractors: ['Harmonium', 'Hornpipe', 'Harp', 'Hammer'],
        },
        {
          answer: 'Herbarium',
          clue: 'Systematically preserved collection of pressed plants for botanical study.',
          distractors: ['Hothouse', 'Hedgerow', 'Habitat', 'Horticulture'],
        },
      ],
      contains: [
        {
          answer: 'Chisel',
          clue: 'Beveled steel hand tool driven by a mallet to carve stone or wood.',
          distractors: ['Hammer', 'Hatchet', 'Lathe', 'Spokeshave'],
        },
        {
          answer: 'Lighthouse',
          clue: 'Coastal tower equipped with a rotating beacon to warn mariners.',
          distractors: ['Anchor', 'Harbor', 'Wharf', 'Channel'],
        },
      ],
    },
    I: {
      starts: [
        {
          answer: 'Incunabula',
          clue: 'Rare European books printed with movable metal type before 1501.',
          distractors: ['Index', 'Infolio', 'Inscription', 'Illuminator'],
        },
        {
          answer: 'Isobar',
          clue: 'Line drawn on a weather map connecting points of equal atmospheric pressure.',
          distractors: ['Isotherm', 'Isotope', 'Isthmus', 'Inlet'],
        },
      ],
      contains: [
        {
          answer: 'Shipyard',
          clue: 'Coastal industrial dock where ocean vessels are assembled and repaired.',
          distractors: ['Pier', 'Marina', 'Basin', 'Slipway'],
        },
        {
          answer: 'Mosaic',
          clue: 'Decorative surface picture assembled from small colored glass or stone tiles.',
          distractors: ['Vitrail', 'Relief', 'Carving', 'Frieze'],
        },
      ],
    },
    J: {
      starts: [
        {
          answer: 'Javelin',
          clue: 'Lightweight spear thrown for maximum distance in track and field.',
          distractors: ['Joust', 'Jib', 'Journal', 'Joint'],
        },
        {
          answer: 'Junction',
          clue: 'Point where two or more railway tracks, roads, or rivers converge.',
          distractors: ['Jetty', 'Jaunt', 'Jamb', 'Journey'],
        },
      ],
      contains: [
        {
          answer: 'Fjord',
          clue: 'Deep, narrow coastal inlet carved between steep cliffs by ancient glaciers.',
          distractors: ['Jetty', 'Trajectory', 'Junction', 'Projection'],
        },
        {
          answer: 'Majolica',
          clue: 'Tin-glazed earthenware pottery decorated in bright metallic colors.',
          distractors: ['Jade', 'Jasper', 'Azulejo', 'Bijou'],
        },
      ],
    },
    K: {
      starts: [
        {
          answer: 'Kiln',
          clue: 'High-temperature insulated oven used to fire pottery, brick, or lime.',
          distractors: ['Kettle', 'Keg', 'Knurl', 'Kiosk'],
        },
        {
          answer: 'Kaleidoscope',
          clue: 'Optical tube with tilted mirrors forming symmetrical colored patterns.',
          distractors: ['Keystone', 'Kinetoscope', 'Keepsake', 'Knocker'],
        },
      ],
      contains: [
        {
          answer: 'Sketchbook',
          clue: 'Bound pad of heavy paper carried by artists for studies and drawings.',
          distractors: ['Notebook', 'Inkwell', 'Booklet', 'Workbook'],
        },
        {
          answer: 'Clockwork',
          clue: 'Precision gear-and-spring mechanism driving mechanical toys or timepieces.',
          distractors: ['Crankshaft', 'Sprocket', 'Bracket', 'Keystone'],
        },
      ],
    },
    L: {
      starts: [
        {
          answer: 'Loom',
          clue: 'Frame machine that interlaces warp and weft threads to weave cloth.',
          distractors: ['Lathe', 'Lever', 'Lantern', 'Lintel'],
        },
        {
          answer: 'Lintel',
          clue: 'Horizontal structural beam spanning the top of a doorway or window.',
          distractors: ['Loggia', 'Loft', 'Lattice', 'Landing'],
        },
      ],
      contains: [
        {
          answer: 'Pulley',
          clue: 'Grooved wheel carrying a rope or cable to change force direction and lift weight.',
          distractors: ['Lever', 'Axle', 'Wheel', 'Flywheel'],
        },
        {
          answer: 'Cupola',
          clue: 'Small domed pavilion crowning the top of a larger roof or tower.',
          distractors: ['Cloister', 'Pillar', 'Gable', 'Vault'],
        },
      ],
    },
    M: {
      starts: [
        {
          answer: 'Metronome',
          clue: 'Click-producing pendulum or digital tool setting a steady musical tempo.',
          distractors: ['Mandolin', 'Monolith', 'Micrometer', 'Medallion'],
        },
        {
          answer: 'Mural',
          clue: 'Large-scale artwork painted directly onto an interior or exterior wall.',
          distractors: ['Mosaic', 'Monogram', 'Miniature', 'Manuscript'],
        },
      ],
      contains: [
        {
          answer: 'Compass',
          clue: 'Navigational instrument whose magnetized needle aligns with Earth poles.',
          distractors: ['Barometer', 'Altimeter', 'Thermometer', 'Chronometer'],
        },
        {
          answer: 'Parchment',
          clue: 'Prepared animal membrane used as a durable writing surface before modern paper.',
          distractors: ['Manuscript', 'Vellum', 'Stamp', 'Emblem'],
        },
      ],
    },
    N: {
      starts: [
        {
          answer: 'Nautilus',
          clue: 'Spiral-shelled marine cephalopod with gas-filled buoyancy chambers.',
          distractors: ['Narwhal', 'Nematode', 'Newt', 'Nudibranch'],
        },
        {
          answer: 'Nave',
          clue: 'Central longitudinal hall of a church extending from entrance to altar.',
          distractors: ['Niche', 'Narthex', 'Newel', 'Nozzle'],
        },
      ],
      contains: [
        {
          answer: 'Anvil',
          clue: 'Heavy steel-faced iron block on which a blacksmith hammers hot metal.',
          distractors: ['Furnace', 'Tongs', 'Grindstone', 'Mandrel'],
        },
        {
          answer: 'Lantern',
          clue: 'Portable enclosed lamp with a protective glass housing and handle.',
          distractors: ['Candle', 'Sconce', 'Beacon', 'Oilcan'],
        },
      ],
    },
    O: {
      starts: [
        {
          answer: 'Obelisk',
          clue: 'Four-sided monolithic stone pillar tapering to a pyramid tip.',
          distractors: ['Oculus', 'Oratory', 'Oracle', 'Osier'],
        },
        {
          answer: 'Odometer',
          clue: 'Dashboard gauge recording the total distance traveled by a vehicle.',
          distractors: ['Oscilloscope', 'Ohmmeter', 'Optometer', 'Ordnance'],
        },
      ],
      contains: [
        {
          answer: 'Chronicle',
          clue: 'Continuous historical narrative arranged strictly by sequence of years.',
          distractors: ['Memoir', 'Biography', 'Prologue', 'Folklore'],
        },
        {
          answer: 'Gyroscope',
          clue: 'Spinning wheel mounted in gimbals that resists changes in orientation.',
          distractors: ['Telescope', 'Barometer', 'Odometer', 'Chronometer'],
        },
      ],
    },
    P: {
      starts: [
        {
          answer: 'Papyrus',
          clue: 'Reed-pith writing material crafted into scrolls in ancient Egypt.',
          distractors: ['Parchment', 'Palimpsest', 'Placard', 'Pamphlet'],
        },
        {
          answer: 'Periscope',
          clue: 'Tubular optical device with angled mirrors allowing unseen observation.',
          distractors: ['Pendulum', 'Prism', 'Projector', 'Photometer'],
        },
      ],
      contains: [
        {
          answer: 'Tripod',
          clue: 'Three-legged collapsible stand stabilizing a camera or surveyor tool.',
          distractors: ['Pedestal', 'Support', 'Clamp', 'Aperture'],
        },
        {
          answer: 'Tapestry',
          clue: 'Heavy handwoven textile wall hanging depicting intricate scenes.',
          distractors: ['Carpet', 'Drapery', 'Plaster', 'Pastel'],
        },
      ],
    },
    Q: {
      starts: [
        {
          answer: 'Quill',
          clue: 'Hollow feather shaft sharpened at the tip for dipping into ink.',
          distractors: ['Quire', 'Quoin', 'Quiver', 'Quad'],
        },
        {
          answer: 'Quarry',
          clue: 'Open-pit excavation site from which building stone or slate is cut.',
          distractors: ['Quay', 'Quagmire', 'Quadrant', 'Quarter'],
        },
      ],
      contains: [
        {
          answer: 'Aqueduct',
          clue: 'Engineered masonry channel and bridge conveying water across valleys.',
          distractors: ['Aquifer', 'Quay', 'Torque', 'Liquefier'],
        },
        {
          answer: 'Marquetry',
          clue: 'Inlay craft fitting contrasting wood veneers into decorative patterns.',
          distractors: ['Parquetry', 'Lacquer', 'Antiquity', 'Quilting'],
        },
      ],
    },
    R: {
      starts: [
        {
          answer: 'Rudder',
          clue: 'Submerged hinged blade at the stern used to steer a ship or aircraft.',
          distractors: ['Rigging', 'Ratchet', 'Rotor', 'Reel'],
        },
        {
          answer: 'Rosette',
          clue: 'Circular rose-like ornament carved in stone or stained glass.',
          distractors: ['Relief', 'Rotunda', 'Reredos', 'Reliquary'],
        },
      ],
      contains: [
        {
          answer: 'Protractor',
          clue: 'Semicircular drafting tool marked in degrees for measuring angles.',
          distractors: ['Ruler', 'Divider', 'Caliper', 'Drafting'],
        },
        {
          answer: 'Harbor',
          clue: 'Sheltered coastal basin where ships dock safely away from rough waves.',
          distractors: ['Pier', 'Anchorage', 'Estuary', 'Marina'],
        },
      ],
    },
    S: {
      starts: [
        {
          answer: 'Sundial',
          clue: 'Flat dial with a gnomon whose shadow marks solar time.',
          distractors: ['Sextant', 'Spectrometer', 'Spindle', 'Stencil'],
        },
        {
          answer: 'Sonnet',
          clue: 'Fourteen-line lyric poem following a strict traditional rhyme scheme.',
          distractors: ['Satire', 'Stanza', 'Sermon', 'Saga'],
        },
      ],
      contains: [
        {
          answer: 'Scalpel',
          clue: 'Small razor-sharp surgical blade mounted on a slim metal handle.',
          distractors: ['Forceps', 'Scissors', 'Syringe', 'Spreader'],
        },
        {
          answer: 'Fossil',
          clue: 'Mineralized trace or skeleton of an ancient organism preserved in rock.',
          distractors: ['Sediment', 'Basalt', 'Crystal', 'Shale'],
        },
      ],
    },
    T: {
      starts: [
        {
          answer: 'Theodolite',
          clue: 'Precision optical instrument used by surveyors to measure angles.',
          distractors: ['Telescope', 'Thermostat', 'Tachometer', 'Turnbuckle'],
        },
        {
          answer: 'Transept',
          clue: 'Crosswise wing intersecting the main nave of a cruciform church.',
          distractors: ['Turret', 'Tympanum', 'Trellis', 'Terrace'],
        },
      ],
      contains: [
        {
          answer: 'Sextant',
          clue: 'Mirror-equipped marine instrument measuring angles between horizon and star.',
          distractors: ['Astrolabe', 'Theodolite', 'Altimeter', 'Chronometer'],
        },
        {
          answer: 'Lectern',
          clue: 'Slanted reading desk holding a book or speaker notes at chest height.',
          distractors: ['Pulpit', 'Pedestal', 'Cabinet', 'Tabernacle'],
        },
      ],
    },
    U: {
      starts: [
        {
          answer: 'Urn',
          clue: 'Footed ceramic or metal vessel traditionally used to hold ashes or tea.',
          distractors: ['Utensil', 'Upland', 'Utopia', 'Umber'],
        },
        {
          answer: 'Upland',
          clue: 'Elevated area of hills or plateaus lying well above coastal plains.',
          distractors: ['Underbrush', 'Underflow', 'Updraft', 'Uplift'],
        },
      ],
      contains: [
        {
          answer: 'Lute',
          clue: 'Plucked pear-shaped string instrument popular in Renaissance music.',
          distractors: ['Guitar', 'Ukulele', 'Tambourine', 'Trumpet'],
        },
        {
          answer: 'Statue',
          clue: 'Freestanding carved or cast sculpture representing a person or animal.',
          distractors: ['Bust', 'Sculpture', 'Column', 'Mausoleum'],
        },
      ],
    },
    V: {
      starts: [
        {
          answer: 'Vane',
          clue: 'Rotating roof pointer mounted on a spire to show wind direction.',
          distractors: ['Valve', 'Vault', 'Veranda', 'Veneer'],
        },
        {
          answer: 'Vitrine',
          clue: 'Glass-walled display cabinet protecting fragile artifacts in a museum.',
          distractors: ['Vestibule', 'Verge', 'Vellum', 'Vault'],
        },
      ],
      contains: [
        {
          answer: 'Clavichord',
          clue: 'Early domestic keyboard instrument struck from below by brass tangents.',
          distractors: ['Vibraharp', 'Virginal', 'Violin', 'Viola'],
        },
        {
          answer: 'Observatory',
          clue: 'Domed scientific facility housing telescopes for astronomical research.',
          distractors: ['Pavilion', 'Archives', 'Vault', 'Aviary'],
        },
      ],
    },
    W: {
      starts: [
        {
          answer: 'Winch',
          clue: 'Mechanical drum wound with cable to haul heavy anchors or vehicles.',
          distractors: ['Wedge', 'Windlass', 'Wrench', 'Wharf'],
        },
        {
          answer: 'Watermark',
          clue: 'Faint translucent design pressed into paper during its manufacture.',
          distractors: ['Woodcut', 'Weave', 'Wainscot', 'Wrap'],
        },
      ],
      contains: [
        {
          answer: 'Shipwright',
          clue: 'Master craftsperson skilled in designing and building wooden vessels.',
          distractors: ['Wheelwright', 'Watchmaker', 'Sawyer', 'Steward'],
        },
        {
          answer: 'Clockwork',
          clue: 'Interlocking metal gears powered by a wound mainspring.',
          distractors: ['Flywheel', 'Switch', 'Counterweight', 'Wheelwork'],
        },
      ],
    },
    X: {
      starts: [
        {
          answer: 'Xylography',
          clue: 'Traditional art of engraving illustrations onto blocks of end-grain wood.',
          distractors: ['Xylophone', 'Xerography', 'Xenolith', 'Xylem'],
        },
        {
          answer: 'Xylem',
          clue: 'Vascular plant tissue transporting water upward from roots to leaves.',
          distractors: ['Xylophone', 'Xenolith', 'Xanthophyll', 'Xerophyte'],
        },
      ],
      contains: [
        {
          answer: 'Lexicon',
          clue: 'Complete vocabulary of a language or specialized dictionary of terms.',
          distractors: ['Syntax', 'Index', 'Context', 'Appendix'],
        },
        {
          answer: 'Equinox',
          clue: 'Biannual astronomical date when day and night are nearly equal in length.',
          distractors: ['Axis', 'Parallax', 'Vortex', 'Helix'],
        },
      ],
    },
    Y: {
      starts: [
        {
          answer: 'Yoke',
          clue: 'Carved wooden beam joining a pair of oxen across their necks to pull a plow.',
          distractors: ['Yardarm', 'Yawl', 'Yurt', 'Yarn'],
        },
        {
          answer: 'Yurt',
          clue: 'Portable circular felt-covered dwelling used by Central Asian nomads.',
          distractors: ['Yard', 'Yawl', 'Yoke', 'Yeoman'],
        },
      ],
      contains: [
        {
          answer: 'Essay',
          clue: 'Short analytical prose composition presenting an author viewpoint.',
          distractors: ['Mystery', 'Poetry', 'Story', 'Anthology'],
        },
        {
          answer: 'Buoy',
          clue: 'Anchored floating marker guiding ships clear of reefs and channels.',
          distractors: ['Bay', 'Jetty', 'Ferry', 'Kayak'],
        },
      ],
    },
    Z: {
      starts: [
        {
          answer: 'Ziggurat',
          clue: 'Stepped Mesopotamian mud-brick temple tower rising in receding tiers.',
          distractors: ['Zenith', 'Zephyr', 'Zodiac', 'Zone'],
        },
        {
          answer: 'Zephyr',
          clue: 'Gentle, mild breeze blowing softly from the west.',
          distractors: ['Zenith', 'Zodiac', 'Zonal', 'Zigzag'],
        },
      ],
      contains: [
        {
          answer: 'Brazier',
          clue: 'Metal pan or stand holding glowing coals for warmth or incense.',
          distractors: ['Bronze', 'Glaze', 'Nozzle', 'Quartz'],
        },
        {
          answer: 'Mezzanine',
          clue: 'Low intermediate story built between the ground floor and main ceiling.',
          distractors: ['Gazebo', 'Plaza', 'Piazza', 'Terrazzo'],
        },
      ],
    },
  },
  fr: {
    A: {
      starts: [{ answer: 'Alambic', clue: 'Appareil servant à distiller des liquides par chauffage et condensation.', distractors: ['Autoclave', 'Agitateur', 'Armature', 'Astrolabe'] }],
      contains: [{ answer: 'Cadran', clue: 'Surface graduée d’une montre ou d’une boussole portant les repères.', distractors: ['Compas', 'Sextant', 'Balancier', 'Astrolabe'] }],
    },
    B: {
      starts: [{ answer: 'Beffroi', clue: 'Tour communale abritant une cloche et un poste de guet.', distractors: ['Bastion', 'Balustrade', 'Baptistère', 'Basilique'] }],
      contains: [{ answer: 'Alambic', clue: 'Récipient de verre ou de cuivre utilisé pour la distillation.', distractors: ['Turbine', 'Burette', 'Balance', 'Sablier'] }],
    },
    C: {
      starts: [{ answer: 'Creuset', clue: 'Récipient réfractaire dans lequel on fond les métaux à haute température.', distractors: ['Chaudron', 'Calice', 'Carafe', 'Cornue'] }],
      contains: [{ answer: 'Écluse', clue: 'Ouvrage muni de portes permettant aux bateaux de franchir une dénivellation.', distractors: ['Canal', 'Cale', 'Cuve', 'Conduit'] }],
    },
    D: {
      starts: [{ answer: 'Diapason', clue: 'Outil métallique en U donnant une note de référence pour accorder un instrument.', distractors: ['Décibel', 'Diagramme', 'Dynamo', 'Disque'] }],
      contains: [{ answer: 'Cadran', clue: 'Face graduée d’une horloge ou d’un instrument de mesure.', distractors: ['Pendule', 'Odomètre', 'Diapason', 'Théodolite'] }],
    },
    E: {
      starts: [{ answer: 'Estuaire', clue: 'Embouchure large d’un fleuve soumise aux marées marines.', distractors: ['Escarpement', 'Écueil', 'Étang', 'Érosion'] }],
      contains: [{ answer: 'Frégate', clue: 'Navire de guerre rapide et fin gréé de trois mâts.', distractors: ['Caravelle', 'Corvette', 'Goélette', 'Galère'] }],
    },
    F: {
      starts: [{ answer: 'Fonderie', clue: 'Atelier où l’on coule le métal en fusion dans des moules.', distractors: ['Forge', 'Fourneau', 'Foyer', 'Filon'] }],
      contains: [{ answer: 'Carafe', clue: 'Récipient de verre à col étroit servant à présenter l’eau ou le vin.', distractors: ['Flacon', 'Fiole', 'Cafetière', 'Flûte'] }],
    },
    G: {
      starts: [{ answer: 'Gargouille', clue: 'Gouttière sculptée en figure fantastique sur les édifices gothiques.', distractors: ['Galerie', 'Guirlande', 'Gable', 'Grille'] }],
      contains: [{ answer: 'Horloge', clue: 'Mécanisme de précision à aiguilles ou balancier indiquant l’heure.', distractors: ['Engrenage', 'Gyroscope', 'Jauge', 'Chronographe'] }],
    },
    H: {
      starts: [{ answer: 'Herbier', clue: 'Collection de plantes séchées et classées pour l’étude botanique.', distractors: ['Hangar', 'Hameau', 'Humus', 'Horizon'] }],
      contains: [{ answer: 'Phare', clue: 'Tour côtière équipée d’une puissante lanterne guidant les navires.', distractors: ['Havre', 'Chenal', 'Roche', 'Hune'] }],
    },
    I: {
      starts: [{ answer: 'Isobare', clue: 'Ligne reliant sur une carte météo les points de même pression.', distractors: ['Isotherme', 'Isotope', 'Isthme', 'Indice'] }],
      contains: [{ answer: 'Mosaïque', clue: 'Décor formé de petits fragments colorés de pierre ou de verre.', distractors: ['Vitrail', 'Tapisserie', 'Bas-relief', 'Peinture'] }],
    },
    J: {
      starts: [{ answer: 'Javelot', clue: 'Lance légère lancée à la main le plus loin possible en athlétisme.', distractors: ['Jauge', 'Jalon', 'Jonque', 'Journal'] }],
      contains: [{ answer: 'Fjord', clue: 'Vallée glaciaire profonde et étroite envahie par la mer.', distractors: ['Jetée', 'Ajut', 'Jauge', 'Jonction'] }],
    },
    K: {
      starts: [{ answer: 'Kiosque', clue: 'Petit pavillon ouvert installé dans un jardin public ou une rue.', distractors: ['Képi', 'Kayak', 'Kiln', 'Kermesse'] }],
      contains: [{ answer: 'Anorak', clue: 'Veste imperméable à capuche protégeant du froid et du vent.', distractors: ['Parka', 'Képi', 'Kilt', 'Kaki'] }],
    },
    L: {
      starts: [{ answer: 'Linteau', clue: 'Poutre horizontale soutenant la maçonnerie au-dessus d’une porte.', distractors: ['Loggia', 'Lucarne', 'Lisse', 'Lambris'] }],
      contains: [{ answer: 'Poulie', clue: 'Roue à gorge guidant une corde pour soulever une charge.', distractors: ['Levier', 'Treuil', 'Volant', 'Clé'] }],
    },
    M: {
      starts: [{ answer: 'Métronome', clue: 'Appareil battant la mesure à une cadence réglable pour les musiciens.', distractors: ['Mandoline', 'Monolithe', 'Micromètre', 'Médaillon'] }],
      contains: [{ answer: 'Compas', clue: 'Instrument à deux branches servant à tracer des cercles ou reporter des distances.', distractors: ['Baromètre', 'Altimètre', 'Thermomètre', 'Mètre'] }],
    },
    N: {
      starts: [{ answer: 'Nautile', clue: 'Mollusque marin à coquille spiralée divisée en loges.', distractors: ['Narval', 'Nénuphar', 'Nymphe', 'Nœud'] }],
      contains: [{ answer: 'Enclume', clue: 'Bloc d’acier sur lequel le forgeron martèle le fer rougi.', distractors: ['Fourneau', 'Tenaille', 'Burin', 'Meunerie'] }],
    },
    O: {
      starts: [{ answer: 'Obélisque', clue: 'Monolithe quadrangulaire élevé terminé par une pointe pyramidale.', distractors: ['Oculus', 'Oratoire', 'Oracle', 'Orgue'] }],
      contains: [{ answer: 'Chronique', clue: 'Récit historique consignant les événements année par année.', distractors: ['Mémoire', 'Prologue', 'Folklore', 'Roman'] }],
    },
    P: {
      starts: [{ answer: 'Papyrus', clue: 'Support d’écriture fabriqué en Égypte antique à partir de tiges de roseau.', distractors: ['Parchemin', 'Palimpseste', 'Placard', 'Pamphlet'] }],
      contains: [{ answer: 'Trépied', clue: 'Support à trois pieds assurant la stabilité d’un appareil photo.', distractors: ['Piédestal', 'Appui', 'Pince', 'Support'] }],
    },
    Q: {
      starts: [{ answer: 'Quille', clue: 'Poutre maîtresse longitudinale formant l’épine dorsale d’un navire.', distractors: ['Quai', 'Quart', 'Quinquet', 'Quolibet'] }],
      contains: [{ answer: 'Aqueduc', clue: 'Ouvrage d’art acheminant l’eau potable par gravité sur des arches.', distractors: ['Quai', 'Équerre', 'Marqueterie', 'Reliquaire'] }],
    },
    R: {
      starts: [{ answer: 'Retable', clue: 'Construction sculptée et peinte placée derrière l’autel d’une église.', distractors: ['Rosace', 'Relief', 'Rempart', 'Rotonde'] }],
      contains: [{ answer: 'Rapporteur', clue: 'Instrument semi-circulaire gradué en degrés pour mesurer les angles.', distractors: ['Équerre', 'Règle', 'Traceur', 'Curseur'] }],
    },
    S: {
      starts: [{ answer: 'Sextant', clue: 'Instrument de navigation mesurant la hauteur angulaire d’un astre.', distractors: ['Sablier', 'Sonnette', 'Sonde', 'Stèle'] }],
      contains: [{ answer: 'Scalpel', clue: 'Petit couteau chirurgical à lame très fine utilisé pour inciser.', distractors: ['Ciseaux', 'Pinces', 'Seringue', 'Bistouri'] }],
    },
    T: {
      starts: [{ answer: 'Théodolite', clue: 'Appareil optique de géomètre mesurant les angles horizontaux et verticaux.', distractors: ['Télescope', 'Thermostat', 'Tachymètre', 'Treuil'] }],
      contains: [{ answer: 'Lutrin', clue: 'Pupitre sur pied soutenant un grand livre liturgique ou une partition.', distractors: ['Trône', 'Autel', 'Tabernacle', 'Chevalet'] }],
    },
    U: {
      starts: [{ answer: 'Urne', clue: 'Boîte scellée munie d’une fente où l’on dépose les bulletins de vote.', distractors: ['Utopie', 'Usine', 'Unité', 'Usage'] }],
      contains: [{ answer: 'Luth', clue: 'Instrument ancien à cordes pincées au dos bombé en forme de poire.', distractors: ['Guitare', 'Ukulélé', 'Tambour', 'Flûte'] }],
    },
    V: {
      starts: [{ answer: 'Vitrine', clue: 'Meuble vitré protégeant et exposant des objets de collection.', distractors: ['Verrière', 'Vestibule', 'Voûte', 'Vantail'] }],
      contains: [{ answer: 'Clavecin', clue: 'Instrument à clavier baroque dont les cordes sont pincées par des becs.', distractors: ['Violon', 'Viole', 'Vibraphone', 'Virole'] }],
    },
    W: {
      starts: [{ answer: 'Wagon', clue: 'Véhicule ferroviaire remorqué servant au transport de voyageurs ou de fret.', distractors: ['Watt', 'Wapiti', 'Wharf', 'Western'] }],
      contains: [{ answer: 'Tramway', clue: 'Train urbain léger circulant sur des rails intégrés à la chaussée.', distractors: ['Wagon', 'Switch', 'Bungalow', 'Trawler'] }],
    },
    X: {
      starts: [{ answer: 'Xylographie', clue: 'Procédé de gravure et d’impression utilisant des planches de bois.', distractors: ['Xylophone', 'Xénophobie', 'Xérographie', 'Xylème'] }],
      contains: [{ answer: 'Lexique', clue: 'Ensemble des mots d’une langue ou recueil de termes spécialisés.', distractors: ['Syntaxe', 'Index', 'Contexte', 'Texte'] }],
    },
    Y: {
      starts: [{ answer: 'Yourte', clue: 'Habitation circulaire démontable en feutre des nomades d’Asie centrale.', distractors: ['Yacht', 'Yole', 'Yeuse', 'Yack'] }],
      contains: [{ answer: 'Rayon', clue: 'Segment géométrique reliant le centre d’un cercle à un point du bord.', distractors: ['Symétrie', 'Polygone', 'Cylindre', 'Pyramide'] }],
    },
    Z: {
      starts: [{ answer: 'Zéphyr', clue: 'Brise douce et agréable soufflant généralement de l’ouest.', distractors: ['Zénith', 'Zodiaque', 'Zone', 'Ziggourat'] }],
      contains: [{ answer: 'Mezzanine', clue: 'Étage intermédiaire ménagé sous une grande hauteur sous plafond.', distractors: ['Plaza', 'Bazar', 'Gazebo', 'Terrazzo'] }],
    },
  },
  de: {
    A: {
      starts: [{ answer: 'Almanach', clue: 'Jährlich erscheinendes Nachschlagewerk mit Kalender und Fachdaten.', distractors: ['Anthologie', 'Atlas', 'Archiv', 'Auszug'] }],
      contains: [{ answer: 'Quadrant', clue: 'Viertelkreis-Messgerät zur Bestimmung der Höhe von Gestirnen.', distractors: ['Astrolabium', 'Sextant', 'Kompass', 'Barometer'] }],
    },
    B: {
      starts: [{ answer: 'Blasebalg', clue: 'Faltgerät zum Erzeugen eines Luftstroms für Schmiede oder Orgel.', distractors: ['Barometer', 'Brenner', 'Becher', 'Bolzen'] }],
      contains: [{ answer: 'Alabaster', clue: 'Feinkörniges, leicht durchscheinendes Gipsgestein für Skulpturen.', distractors: ['Basalt', 'Bernstein', 'Bimsstein', 'Rubin'] }],
    },
    C: {
      starts: [{ answer: 'Chronik', clue: 'Zeitlich geordnete Aufzeichnung geschichtlicher Ereignisse.', distractors: ['Charta', 'Chor', 'Chiffre', 'Chalet'] }],
      contains: [{ answer: 'Schleuse', clue: 'Bauwerk mit Toren zum Ausgleich von Wasserständen in Kanälen.', distractors: ['Becken', 'Deich', 'Bucht', 'Brücke'] }],
    },
    D: {
      starts: [{ answer: 'Diorama', clue: 'Räumliches Schau-Modell einer Szene hinter einer Museumsvitrine.', distractors: ['Diagramm', 'Dokument', 'Dom', 'Diptychon'] }],
      contains: [{ answer: 'Pendel', clue: 'Aufgehängtes Gewicht, das unter Schwerkraft gleichmäßig schwingt.', distractors: ['Gradmesser', 'Theodolit', 'Zylinder', 'Quadrant'] }],
    },
    E: {
      starts: [{ answer: 'Empore', clue: 'Erhöhte Galerie entlang der Innenwand einer Kirche oder Halle.', distractors: ['Erker', 'Eingang', 'Edelstein', 'Epitaph'] }],
      contains: [{ answer: 'Galeone', clue: 'Großes, bewaffnetes Segelschiff des 16. bis 18. Jahrhunderts.', distractors: ['Karavelle', 'Fregatte', 'Segler', 'Korvette'] }],
    },
    F: {
      starts: [{ answer: 'Fresko', clue: 'Wandmalerei auf noch feuchtem Kalkputz.', distractors: ['Fries', 'Fassade', 'Folio', 'Figur'] }],
      contains: [{ answer: 'Karaffe', clue: 'Bauchige Glasflasche mit engem Hals zum Ausschenken von Getränken.', distractors: ['Flasche', 'Flakon', 'Gefäß', 'Pfanne'] }],
    },
    G: {
      starts: [{ answer: 'Gondel', clue: 'Schmales, flaches Ruderboot der venezianischen Kanäle.', distractors: ['Galeere', 'Galeone', 'Gig', 'Gracht'] }],
      contains: [{ answer: 'Stundenglas', clue: 'Zeitmessgerät mit rieselndem Sand zwischen zwei Glaskolben.', distractors: ['Magnet', 'Zeiger', 'Gewicht', 'Gangwerk'] }],
    },
    H: {
      starts: [{ answer: 'Herbarium', clue: 'Systematische Sammlung gepresster und getrockneter Pflanzen.', distractors: ['Heide', 'Hain', 'Horizont', 'Hütte'] }],
      contains: [{ answer: 'Leuchtturm', clue: 'Hoher Küstenturm mit Leuchtfeuer zur Orientierung der Schifffahrt.', distractors: ['Hafen', 'Bucht', 'Fahne', 'Schiff'] }],
    },
    I: {
      starts: [{ answer: 'Isobare', clue: 'Wetterkartenlinie zwischen Orten gleichen Luftdrucks.', distractors: ['Isotherme', 'Isotop', 'Isthmus', 'Index'] }],
      contains: [{ answer: 'Mosaik', clue: 'Bildwerk aus vielen kleinen farbigen Stein- oder Glasstücken.', distractors: ['Malerei', 'Relief', 'Stickerei', 'Teppich'] }],
    },
    J: {
      starts: [{ answer: 'Jacht', clue: 'Elegantes Segel- oder Motorschiff für Freizeit und Regatten.', distractors: ['Jolle', 'Joch', 'Juwel', 'Journal'] }],
      contains: [{ answer: 'Fjord', clue: 'Tief ins Landesinnere reichender Meeresarm mit steilen Ufern.', distractors: ['Kajüte', 'Jacht', 'Boje', 'Jolle'] }],
    },
    K: {
      starts: [{ answer: 'Karavelle', clue: 'Wendiges Segelschiff des 15. Jahrhunderts für Entdeckungsfahrten.', distractors: ['Kutter', 'Kajüte', 'Kiel', 'Kanoe'] }],
      contains: [{ answer: 'Skizzenheft', clue: 'Gebundenes Heft für schnelle Zeichnungen und Entwürfe.', distractors: ['Notizblock', 'Karte', 'Kalender', 'Werkzeug'] }],
    },
    L: {
      starts: [{ answer: 'Laterne', clue: 'Tragbare oder stehende Lampe mit schützendem Glasgehäuse.', distractors: ['Leuchter', 'Lupe', 'Linse', 'Lunte'] }],
      contains: [{ answer: 'Flaschenzug', clue: 'Mechanische Vorrichtung aus Rollen und Seilen zum Heben schwerer Lasten.', distractors: ['Hebel', 'Kurbel', 'Welle', 'Spindel'] }],
    },
    M: {
      starts: [{ answer: 'Metronom', clue: 'Mechanisches Taktgerät zum Halten eines gleichmäßigen Musiktempos.', distractors: ['Mandoline', 'Monolith', 'Mikrometer', 'Medaillon'] }],
      contains: [{ answer: 'Kompass', clue: 'Orientierungsgerät mit magnetisierter Nadel nach Norden.', distractors: ['Barometer', 'Altimeter', 'Thermometer', 'Chronometer'] }],
    },
    N: {
      starts: [{ answer: 'Nautilus', clue: 'Meerestier aus der Gruppe der Kopffüßer mit gekammerter Spiralschale.', distractors: ['Narwal', 'Natter', 'Nymphe', 'Nadel'] }],
      contains: [{ answer: 'Zange', clue: 'Zweischenkliges Greif- und Biegewerkzeug des Handwerkers.', distractors: ['Ofen', 'Schleifstein', 'Brenner', 'Spindel'] }],
    },
    O: {
      starts: [{ answer: 'Obelisk', clue: 'Hoher, vierkantiger Steinpfeiler mit pyramidenförmiger Spitze.', distractors: ['Okulus', 'Orakel', 'Orgel', 'Oval'] }],
      contains: [{ answer: 'Teleskop', clue: 'Optisches Gerät zum Beobachten weit entfernter Himmelskörper.', distractors: ['Mikroskop', 'Periskop', 'Kompass', 'Chronograph'] }],
    },
    P: {
      starts: [{ answer: 'Papyrus', clue: 'Antiker Beschreibstoff aus dem Mark einer ägyptischen Sumpfpflanze.', distractors: ['Pergament', 'Palimpsest', 'Plakat', 'Protokoll'] }],
      contains: [{ answer: 'Podest', clue: 'Erhöhte Plattform für Redner, Musiker oder Kunstwerke.', distractors: ['Platte', 'Apparat', 'Plinth', 'Pult'] }],
    },
    Q: {
      starts: [{ answer: 'Quarz', clue: 'Weit verbreitetes hartes Mineral aus Siliciumdioxid.', distractors: ['Quelle', 'Quai', 'Quader', 'Quartett'] }],
      contains: [{ answer: 'Aquädukt', clue: 'Brückenartige Wasserleitung aus Steinbögen zur Versorgung von Städten.', distractors: ['Aquarium', 'Quader', 'Quelle', 'Aquamarin'] }],
    },
    R: {
      starts: [{ answer: 'Ruder', clue: 'Bewegliche Platte am Heck eines Schiffes zur Steuerung des Kurses.', distractors: ['Rah', 'Reling', 'Rolle', 'Riemen'] }],
      contains: [{ answer: 'Winkelmesser', clue: 'Halbkreisförmiges Zeichengerät zum Ablesen von Gradzahlen.', distractors: ['Zirkel', 'Kurve', 'Raster', 'Dreieck'] }],
    },
    S: {
      starts: [{ answer: 'Sextant', clue: 'Nautisches Winkelmaßgerät zur Bestimmung der Position nach den Gestirnen.', distractors: ['Sanduhr', 'Sonnenuhr', 'Senkblei', 'Sonde'] }],
      contains: [{ answer: 'Skalpell', clue: 'Sehr scharfes kleines Messer für chirurgische Schnitte.', distractors: ['Schere', 'Spritze', 'Messer', 'Sonde'] }],
    },
    T: {
      starts: [{ answer: 'Theodolit', clue: 'Vermessungsgerät zum präzisen Messen von Horizontal- und Höhenwinkeln.', distractors: ['Teleskop', 'Thermostat', 'Tachometer', 'Trichter'] }],
      contains: [{ answer: 'Pult', clue: 'Schräg stehendes Gestell zum Ablegen von Noten oder Büchern.', distractors: ['Tisch', 'Altar', 'Tabernakel', 'Ständer'] }],
    },
    U: {
      starts: [{ answer: 'Urne', clue: 'Verschlossener Behälter mit Schlitz zum Einwerfen von Stimmzetteln.', distractors: ['Ufer', 'Utopie', 'Uhrwerk', 'Umsatz'] }],
      contains: [{ answer: 'Laute', clue: 'Historisches Zupfinstrument mit birnenförmigem Resonanzkörper.', distractors: ['Ukulele', 'Pauke', 'Querflöte', 'Tuba'] }],
    },
    V: {
      starts: [{ answer: 'Vitrine', clue: 'Verglaster Schauschrank zum sicheren Ausstellen wertvoller Stücke.', distractors: ['Vorhalle', 'Vorbau', 'Veranda', 'Vignette'] }],
      contains: [{ answer: 'Klavichord', clue: 'Frühes Tasteninstrument, bei dem Metallzungen die Saiten anschlagen.', distractors: ['Klavier', 'Violine', 'Vibraphon', 'Viole'] }],
    },
    W: {
      starts: [{ answer: 'Winde', clue: 'Mechanische Trommel mit Seil zum Heben oder Ziehen schwerer Lasten.', distractors: ['Walze', 'Waage', 'Werkbank', 'Wehr'] }],
      contains: [{ answer: 'Uhrwerk', clue: 'Zahnradgetriebe im Inneren einer mechanischen Uhr.', distractors: ['Schwungrad', 'Gewicht', 'Welle', 'Walze'] }],
    },
    X: {
      starts: [{ answer: 'Xylografie', clue: 'Traditionelle Technik des Holzschnitts für Druckgrafiken.', distractors: ['Xylofon', 'Xerografie', 'Xylem', 'Xenolith'] }],
      contains: [{ answer: 'Lexikon', clue: 'Alphabetisch geordnetes Nachschlagewerk zu Begriffen oder Wörtern.', distractors: ['Syntax', 'Index', 'Kontext', 'Text'] }],
    },
    Y: {
      starts: [{ answer: 'Yucca', clue: 'Immergrüne Palmlilie aus trockenen Regionen Amerikas.', distractors: ['Yams', 'Yak', 'Ysop', 'Ypsilon'] }],
      contains: [{ answer: 'Zylinder', clue: 'Geometrischer Körper mit zwei parallelen kreisförmigen Grundflächen.', distractors: ['Pyramide', 'Polygon', 'Symmetrie', 'Asymptote'] }],
    },
    Z: {
      starts: [{ answer: 'Zirkel', clue: 'Zeichengerät mit zwei Schenkeln zum Schlagen von Kreisen.', distractors: ['Zollstock', 'Zange', 'Zifferblatt', 'Zylinder'] }],
      contains: [{ answer: 'Mezzanin', clue: 'Niedriges Zwischengeschoss über dem Erdgeschoss eines Gebäudes.', distractors: ['Platz', 'Terrazzo', 'Kranz', 'Zinne'] }],
    },
  },
  pt: {
    A: {
      starts: [{ answer: 'Alambique', clue: 'Aparelho usado para destilar líquidos por aquecimento e condensação.', distractors: ['Autoclave', 'Agitador', 'Astrolábio', 'Armadura'] }],
      contains: [{ answer: 'Quadrante', clue: 'Antigo instrumento de navegação em forma de quarto de círculo.', distractors: ['Astrolábio', 'Sextante', 'Bússola', 'Barômetro'] }],
    },
    B: {
      starts: [{ answer: 'Balança', clue: 'Instrumento utilizado para medir a massa de corpos ou mercadorias.', distractors: ['Barômetro', 'Bureta', 'Bússola', 'Bisturi'] }],
      contains: [{ answer: 'Alabastro', clue: 'Rocha mineral translúcida branca usada em esculturas e vasos.', distractors: ['Basalto', 'Âmbar', 'Gabro', 'Obsidiana'] }],
    },
    C: {
      starts: [{ answer: 'Cadinho', clue: 'Recipiente resistente ao calor onde se fundem metais.', distractors: ['Caldeirão', 'Cálice', 'Cântaro', 'Coador'] }],
      contains: [{ answer: 'Eclusa', clue: 'Obra hidráulica com comportas que permite vencer desníveis em canais.', distractors: ['Bacia', 'Canal', 'Comporta', 'Cais'] }],
    },
    D: {
      starts: [{ answer: 'Diapasão', clue: 'Peça metálica em forma de U que emite um tom fixo para afinar instrumentos.', distractors: ['Decibel', 'Diagrama', 'Dínamo', 'Disco'] }],
      contains: [{ answer: 'Quadrante', clue: 'Instrumento de navegação dividido em noventa graus para medir alturas.', distractors: ['Pêndulo', 'Teodolito', 'Transferidor', 'Calibrador'] }],
    },
    E: {
      starts: [{ answer: 'Estuário', clue: 'Foz ampla de um rio onde suas águas doces encontram as marés do mar.', distractors: ['Escarpa', 'Enseada', 'Estreito', 'Erosão'] }],
      contains: [{ answer: 'Galeão', clue: 'Grande navio à vela armado usado entre os séculos XVI e XVIII.', distractors: ['Caravela', 'Escuna', 'Bergantim', 'Veleiro'] }],
    },
    F: {
      starts: [{ answer: 'Forja', clue: 'Local com fogo e fole onde o ferreiro molda metais aquecidos.', distractors: ['Fundição', 'Fornalha', 'Fole', 'Filão'] }],
      contains: [{ answer: 'Ânfora', clue: 'Vaso antigo de duas asas usado para transportar vinho ou azeite.', distractors: ['Garrafa', 'Frasco', 'Cafeteira', 'Funil'] }],
    },
    G: {
      starts: [{ answer: 'Gárgula', clue: 'Escultura de pedra usada como escoadouro de chuva em telhados góticos.', distractors: ['Galeria', 'Guirlanda', 'Gablete', 'Grade'] }],
      contains: [{ answer: 'Relógio', clue: 'Instrumento mecânico ou digital que mede e indica as horas.', distractors: ['Engrenagem', 'Cronógrafo', 'Giroscópio', 'Regulador'] }],
    },
    H: {
      starts: [{ answer: 'Herbário', clue: 'Coleção científica de plantas secas prensadas e catalogadas.', distractors: ['Horto', 'Hábitat', 'Húmus', 'Horizonte'] }],
      contains: [{ answer: 'Tocha', clue: 'Haste inflamável acesa em uma ponta para iluminar caminhos.', distractors: ['Chama', 'Holofote', 'Chaminé', 'Linho'] }],
    },
    I: {
      starts: [{ answer: 'Isóbara', clue: 'Linha de mapa meteorológico que une pontos com a mesma pressão atmosférica.', distractors: ['Isoterma', 'Isótopo', 'Istmo', 'Índice'] }],
      contains: [{ answer: 'Mosaico', clue: 'Painel decorativo composto por pequenas peças coloridas de pedra ou vidro.', distractors: ['Vitral', 'Tapeçaria', 'Pintura', 'Friso'] }],
    },
    J: {
      starts: [{ answer: 'Jangada', clue: 'Embarcação tradicional feita de troncos amarrados.', distractors: ['Jazida', 'Jardim', 'Junta', 'Jornada'] }],
      contains: [{ answer: 'Azulejo', clue: 'Peça cerâmica vidrada usada para revestir paredes e fachadas.', distractors: ['Laje', 'Janela', 'Jardim', 'Tijolo'] }],
    },
    L: {
      starts: [{ answer: 'Lira', clue: 'Antigo instrumento musical de cordas dedilhadas em formato de U.', distractors: ['Laço', 'Lanterna', 'Lupa', 'Lente'] }],
      contains: [{ answer: 'Polia', clue: 'Roda com sulco por onde passa uma corda para erguer cargas.', distractors: ['Alavanca', 'Talha', 'Volante', 'Mola'] }],
    },
    M: {
      starts: [{ answer: 'Metrônomo', clue: 'Aparelho que marca o andamento musical com batidas regulares.', distractors: ['Manômetro', 'Monólito', 'Micrômetro', 'Medalhão'] }],
      contains: [{ answer: 'Compasso', clue: 'Instrumento de duas hastes usado para traçar círculos.', distractors: ['Barômetro', 'Altímetro', 'Termômetro', 'Cronômetro'] }],
    },
    N: {
      starts: [{ answer: 'Nora', clue: 'Roda hidráulica equipada com alcatruzes para elevar água.', distractors: ['Navio', 'Nicho', 'Nó', 'Nível'] }],
      contains: [{ answer: 'Bigorna', clue: 'Bloco maciço de ferro onde o ferreiro golpeia o metal quente.', distractors: ['Forno', 'Tenaz', 'Cinzel', 'Moenda'] }],
    },
    O: {
      starts: [{ answer: 'Obelisco', clue: 'Monumento alto de pedra de quatro faces terminado em ponta piramidal.', distractors: ['Oráculo', 'Óculo', 'Oratório', 'Órgão'] }],
      contains: [{ answer: 'Crônica', clue: 'Narrativa histórica organizada segundo a ordem dos acontecimentos.', distractors: ['Memória', 'Prólogo', 'Folclore', 'Romance'] }],
    },
    P: {
      starts: [{ answer: 'Papiro', clue: 'Folha vegetal fabricada no Egito antigo para escrita de rolos.', distractors: ['Pergaminho', 'Panfleto', 'Placa', 'Pincel'] }],
      contains: [{ answer: 'Tripé', clue: 'Suporte de três pés usado para estabilizar câmeras ou lunetas.', distractors: ['Pedestal', 'Apoio', 'Pinça', 'Suporte'] }],
    },
    Q: {
      starts: [{ answer: 'Quilha', clue: 'Viga estrutural inferior que percorre o casco de um barco da proa à popa.', distractors: ['Quarto', 'Quimera', 'Quintal', 'Quadro'] }],
      contains: [{ answer: 'Aqueduto', clue: 'Construção em arcos elevada para conduzir água a uma cidade.', distractors: ['Esquadro', 'Relíquias', 'Tanque', 'Arqueta'] }],
    },
    R: {
      starts: [{ answer: 'Retábulo', clue: 'Estrutura artística esculpida e pintada atrás do altar de uma igreja.', distractors: ['Relevo', 'Rosácea', 'Recinto', 'Rótulo'] }],
      contains: [{ answer: 'Transferidor', clue: 'Instrumento semicircular graduado usado para medir ângulos.', distractors: ['Régua', 'Esquadro', 'Riscador', 'Curva'] }],
    },
    S: {
      starts: [{ answer: 'Sextante', clue: 'Instrumento astronômico de navegação para medir ângulos de astros.', distractors: ['Sonda', 'Sonômetro', 'Selo', 'Sino'] }],
      contains: [{ answer: 'Bisturi', clue: 'Faca cirúrgica muito fina e afiada usada em incisões.', distractors: ['Tesoura', 'Pinças', 'Seringa', 'Escalpelo'] }],
    },
    T: {
      starts: [{ answer: 'Teodolito', clue: 'Instrumento óptico de topografia usado para medir ângulos.', distractors: ['Telescópio', 'Termostato', 'Tacômetro', 'Torno'] }],
      contains: [{ answer: 'Atril', clue: 'Suporte inclinado sobre o qual se apoiam livros ou partituras.', distractors: ['Altar', 'Cavalete', 'Estante', 'Tabernáculo'] }],
    },
    U: {
      starts: [{ answer: 'Urna', clue: 'Caixa fechada com fenda superior usada para depositar votos.', distractors: ['Utopia', 'Umbral', 'Unidade', 'Uso'] }],
      contains: [{ answer: 'Alaúde', clue: 'Antigo instrumento de cordas dedilhadas com caixa arredondada.', distractors: ['Guitarra', 'Ukulele', 'Flauta', 'Tuba'] }],
    },
    V: {
      starts: [{ answer: 'Vitrine', clue: 'Móvel fechado com vidro usado para expor peças valiosas em museus.', distractors: ['Vestíbulo', 'Varanda', 'Vidraça', 'Viga'] }],
      contains: [{ answer: 'Cravo', clue: 'Instrumento de teclado antigo cujas cordas são pinçadas por palhetas.', distractors: ['Violino', 'Viola', 'Vibrafone', 'Cravelha'] }],
    },
    X: {
      starts: [{ answer: 'Xilogravura', clue: 'Técnica de impressão artesanal que usa matrizes de madeira entalhada.', distractors: ['Xilofone', 'Xerografia', 'Xilema', 'Xenólito'] }],
      contains: [{ answer: 'Léxico', clue: 'Conjunto das palavras de uma língua ou vocabulário de um texto.', distractors: ['Sintaxe', 'Texto', 'Contexto', 'Anexo'] }],
    },
    Z: {
      starts: [{ answer: 'Zéfiro', clue: 'Brisa leve, suave e agradável vinda geralmente do oeste.', distractors: ['Zênite', 'Zodíaco', 'Zona', 'Zigurate'] }],
      contains: [{ answer: 'Mezanino', clue: 'Pavimento intermediário aberto construído entre dois andares.', distractors: ['Bazar', 'Gazebo', 'Azulejo', 'Arcaz'] }],
    },
  },
};
