const DATOS_DEPARTAMENTOS = {
  "Ahuachapán": {
    zona: "Occidental",
    cabecera: "Ahuachapán",
    extension: "1,239.6 km²",
    habitantes: "348,880 hab.",
    fiestas: "5 al 14 de febrero (Dulce Nombre de Jesús)",
    historia: "Conocida como la 'Ciudad de los Ausoles', fue erigida como departamento el 9 de febrero de 1869. En la época prehispánica fue un importante asentamiento pokomam y pipil. Durante el siglo XIX se consolidó como uno de los motores de la caficultura salvadoreña y escenario clave en la defensa de la soberanía nacional.",
    municipios: [
      "Ahuachapán Norte (Atiquizaya, El Refugio, San Lorenzo, Turín)",
      "Ahuachapán Centro (Ahuachapán, Apaneca, Concepción de Ataco, Tacuba)",
      "Ahuachapán Sur (Guaymango, Jujutla, San Francisco Menéndez, San Pedro Puxtla)"
    ],
    turismo: ["Ruta de las Flores (Ataco y Apaneca)", "Parque Nacional El Imposible", "Barra de Santiago", "Los Ausoles"],
    geografia: ["Río Paz", "Laguna El Espino", "Laguna Verde", "Cerro Grande de Apaneca"],
    personajes: ["Alfredo Espino (Poeta)", "Francisco Menéndez (Expresidente)", "Arturo Romero (Médico y líder civil)"]
  },
  "Santa Ana": {
    zona: "Occidental",
    cabecera: "Santa Ana",
    extension: "2,023.2 km²",
    habitantes: "552,938 hab.",
    fiestas: "17 al 26 de julio (Señora Santa Ana)",
    historia: "Llamada la 'Ciudad Morena', su territorio alberga vestigios mayas milenarios como Tazumal y Casa Blanca en Chalchuapa. Creado como departamento en 1855, vivió una época dorada a finales del siglo XIX gracias al auge del café, periodo en el que se construyeron su Teatro Nacional y su Catedral neogótica.",
    municipios: [
      "Santa Ana Norte (Masahuat, Metapán, Santa Rosa Guachipilín, Texistepeque)",
      "Santa Ana Centro (Santa Ana)",
      "Santa Ana Este (Coatepeque, El Congo)",
      "Santa Ana Oeste (Candelaria de la Frontera, Chalchuapa, El Porvenir, San Antonio Pajonal, San Sebastián Salitrillo, Santiago de la Frontera)"
    ],
    turismo: ["Teatro Nacional de Santa Ana", "Catedral de Santa Ana", "Sitio Arqueológico Tazumal", "Lago de Coatepeque", "Parque Nacional Montecristo"],
    geografia: ["Volcán Ilamatepec (Santa Ana)", "Lago de Coatepeque", "Lago de Güija", "Río Lempa"],
    personajes: ["David Granadino (Compositor de 'Bajo el Almendro')", "Álvaro Menen Desleal (Escritor)", "Tomás Regalado (Expresidente)"]
  },
  "Sonsonate": {
    zona: "Occidental",
    cabecera: "Sonsonate",
    extension: "1,225.8 km²",
    habitantes: "470,455 hab.",
    fiestas: "25 de enero al 2 de febrero (Virgen de Candelaria)",
    historia: "Antigua Villa de la Santísima Trinidad y capital de la Provincia de los Izalcos, fue uno de los centros económicos más ricos de Centroamérica durante la colonia por la producción de cacao y bálsamo. En 1824 fue erigido como uno de los primeros departamentos del país y conserva profundas raíces indígenas náhuat.",
    municipios: [
      "Sonsonate Norte (Juayúa, Nahuizalco, Salcoatitán, Santa Catarina Masahuat)",
      "Sonsonate Centro (Nahulingo, San Antonio del Monte, Santo Domingo de Guzmán, Sonsonate, Sonzacate)",
      "Sonsonate Este (Armenia, Caluco, Cuisnahuat, Izalco, San Julián, Santa Isabel Ishuatán)",
      "Sonsonate Oeste (Acajutla)"
    ],
    turismo: ["Playa Los Cóbanos", "Juayúa y Chorros de la Calera", "Nahuizalco (artesanías)", "Puerto de Acajutla"],
    geografia: ["Volcán de Izalco (Faro del Pacífico)", "Río Sensunapán", "Cerro Verde"],
    personajes: ["Salarrué (Escritor y pintor)", "Claudia Lars (Poetisa)", "Feliciano Ama (Líder indígena)"]
  },
  "Chalatenango": {
    zona: "Central",
    cabecera: "Chalatenango",
    extension: "2,016.6 km²",
    habitantes: "185,930 hab.",
    fiestas: "15 al 24 de junio (San Juan Bautista)",
    historia: "Creado como departamento el 14 de febrero de 1855, su nombre proviene del náhuat y significa 'Valle de aguas y arenas'. Durante la colonia destacó por los obrajes de añil en la zona norte del país y hoy es reconocido por albergar el punto más alto de El Salvador y el arte popular de La Palma.",
    municipios: [
      "Chalatenango Norte (Citalá, La Palma, San Ignacio)",
      "Chalatenango Centro (Agua Caliente, Dulce Nombre de María, El Paraíso, La Reina, Nueva Concepción, San Fernando, San Francisco Morazán, San Rafael, Santa Rita, Tejutla)",
      "Chalatenango Sur (Arcatao, Azacualpa, Comalapa, Concepción Quezaltepeque, Chalatenango, El Carrizal, La Laguna, Las Vueltas, Nombre de Jesús, Nueva Trinidad, Ojos de Agua, Potonico, San Antonio de la Cruz, San Antonio Los Ranchos, San Francisco Lempa, San Isidro Labrador, San José Cancasque, San José Las Flores, San Luis del Carmen, San Miguel de Mercedes)"
    ],
    turismo: ["Cerro El Pital", "La Palma (artesanía)", "Embalse Cerrón Grande", "Río Sumpul"],
    geografia: ["Cerro El Pital (2,730 m)", "Río Lempa", "Río Sumpul"],
    personajes: ["Fernando Llort (Artista creador del estilo La Palma)", "Miguel Félix Charlaix"]
  },
  "La Libertad": {
    zona: "Central",
    cabecera: "Santa Tecla",
    extension: "1,652.9 km²",
    habitantes: "765,879 hab.",
    fiestas: "1 al 25 de diciembre (Niño Jesús)",
    historia: "Santa Tecla fue fundada en 1854 como Nueva San Salvador tras un terremoto que destruyó la capital, convirtiéndose en un próspero centro cafetalero. El departamento fue creado en 1865 y resguarda en Joya de Cerén el testimonio único de la vida cotidiana agrícola maya.",
    municipios: [
      "La Libertad Norte (Quezaltepeque, San Matías, San Pablo Tacachico)",
      "La Libertad Centro (Ciudad Arce, San Juan Opico)",
      "La Libertad Oeste (Colón, Jayaque, Sacacoyo, Talnique, Tepecoyo)",
      "La Libertad Este (Antiguo Cuscatlán, Huizúcar, Nuevo Cuscatlán, San José Villanueva, Zaragoza)",
      "La Libertad Costa (Chiltiupán, Jicalapa, La Libertad, Tamanique, Teotepeque)",
      "La Libertad Sur (Comasagua, Santa Tecla)"
    ],
    turismo: ["Surf City (El Tunco, El Sunzal, El Zonte)", "Parque Nacional El Boquerón", "Sitio Arqueológico Joya de Cerén", "Puerto de La Libertad"],
    geografia: ["Volcán de San Salvador (El Boquerón)", "Río Chilama", "Cordillera del Bálsamo"],
    personajes: ["José Matías Delgado", "Toño Salazar (Caricaturista)"]
  },
  "San Salvador": {
    zona: "Central",
    cabecera: "San Salvador",
    extension: "886.2 km²",
    habitantes: "1,563,371 hab.",
    fiestas: "1 al 6 de agosto (Divino Salvador del Mundo)",
    historia: "Corazón político, económico y cultural del país desde la fundación de la villa de San Salvador en 1525. Fue cuna del Primer Grito de Independencia de Centroamérica en 1811, protagonista del movimiento de 1814 y capital definitiva de la República desde 1834.",
    municipios: [
      "San Salvador Norte (Aguilares, El Paisnal, Guazapa)",
      "San Salvador Oeste (Apopa, Nejapa)",
      "San Salvador Este (Ilopango, San Martín, Soyapango, Tonacatepeque)",
      "San Salvador Centro (Ayutuxtepeque, Mejicanos, San Salvador, Cuscatancingo, Ciudad Delgado)",
      "San Salvador Sur (Panchimalco, Rosario de Mora, San Marcos, Santo Tomás, Santiago Texacuangos)"
    ],
    turismo: ["Centro Histórico y Biblioteca Nacional (BINAES)", "Lago de Ilopango", "Puerta del Diablo", "Parque Bicentenario"],
    geografia: ["Lago de Ilopango", "Cerro de Guazapa", "Volcán de San Salvador", "Río Acelhuate"],
    personajes: ["Francisco Gavidia (Humanista)", "Roque Dalton (Poeta)", "Óscar Arnulfo Romero", "Mágico González (Futbolista)"]
  },
  "Cuscatlán": {
    zona: "Central",
    cabecera: "Cojutepeque",
    extension: "756.2 km²",
    habitantes: "244,901 hab.",
    fiestas: "15 al 29 de enero (San Sebastián Mártir)",
    historia: "Su nombre en náhuat significa 'Tierra de cosas preciosas'. Creado como departamento en 1835, Cojutepeque fungió como capital provisional de El Salvador en varias ocasiones del siglo XIX debido a terremotos e invasiones, mientras que Suchitoto conserva su legado arquitectónico colonial.",
    municipios: [
      "Cuscatlán Norte (Suchitoto, San José Guayabal, Oratorio de Concepción, San Bartolomé Perulapía, San Pedro Perulapán)",
      "Cuscatlán Sur (Cojutepeque, San Rafael Cedros, Candelaria, Monte San Juan, El Carmen, San Cristóbal, Santa Cruz Michapa, San Ramón, El Rosario, Santa Cruz Analquito, Tenancingo)"
    ],
    turismo: ["Ciudad colonial de Suchitoto", "Lago Suchitlán", "Cerro de las Pavas", "Cascada Los Tercios"],
    geografia: ["Lago Suchitlán", "Cerro de las Pavas", "Cerro Tecomatepe"],
    personajes: ["Rafael Cabrera (Poeta)", "Alejandro Cotto (Cineasta y promotor cultural de Suchitoto)"]
  },
  "La Paz": {
    zona: "Central",
    cabecera: "Zacatecoluca",
    extension: "1,223.6 km²",
    habitantes: "318,374 hab.",
    fiestas: "13 al 26 de diciembre (Virgen de Santa Lucía)",
    historia: "Creado como departamento en 1852, es tierra ancestral de los indígenas nonualcos. En Zacatecoluca nació el prócer José Simeón Cañas, quien pidió la abolición de la esclavitud en Centroamérica en 1823, y en 1833 fue escenario de la rebelión indígena encabezada por Anastasio Aquino.",
    municipios: [
      "La Paz Oeste (Cuyultitán, Olocuilta, San Juan Talpa, San Luis Talpa, San Pedro Masahuat, Tapalhuaca, San Francisco Chinameca)",
      "La Paz Centro (El Rosario, Jerusalén, Mercedes La Ceiba, Paraíso de Osorio, San Antonio Masahuat, San Emigdio, San Juan Tepezontes, San Luis La Herradura, San Miguel Tepezontes, San Pedro Nonualco, Santa María Ostuma, Santiago Nonualco)",
      "La Paz Este (San Juan Nonualco, San Rafael Obrajuelo, Zacatecoluca)"
    ],
    turismo: ["Costa del Sol", "Estero de Jaltepeque", "Turicentro Ichanmichen", "Olocuilta (Capital de las pupusas de arroz)"],
    geografia: ["Volcán Chinchontepec (San Vicente)", "Río Jiboa", "Estero de Jaltepeque"],
    personajes: ["José Simeón Cañas", "Anastasio Aquino (Líder indígena nonualco)"]
  },
  "Cabañas": {
    zona: "Central",
    cabecera: "Sensuntepeque",
    extension: "1,103.5 km²",
    habitantes: "143,049 hab.",
    fiestas: "25 de noviembre al 5 de diciembre (Santa Bárbara)",
    historia: "Erigido como departamento el 10 de febrero de 1873, recibió su nombre en honor al general hondureño José Trinidad Cabañas por su defensa de la unión centroamericana. Destacó históricamente por la producción de añil y la alfarería tradicional de Ilobasco.",
    municipios: [
      "Cabañas Este (Sensuntepeque, Victoria, Dolores, Guacotecti, San Isidro)",
      "Cabañas Oeste (Ilobasco, Tejutepeque, Jutiapa, Cinquera)"
    ],
    turismo: ["Ilobasco (Artesanías en barro y sorpresas)", "Bosque de Cinquera", "Presa 5 de Noviembre"],
    geografia: ["Río Lempa", "Río Titihuapa", "Cerro El Ocotillo"],
    personajes: ["Maura Echeverría (Poetisa)", "Dominga Herrera (Artesana de Ilobasco)"]
  },
  "San Vicente": {
    zona: "Central",
    cabecera: "San Vicente",
    extension: "1,184.0 km²",
    habitantes: "161,857 hab.",
    fiestas: "12 al 31 de diciembre (San Vicente Abad)",
    historia: "Fundada el 26 de diciembre de 1635 bajo el árbol de Tempisque, San Vicente de Austria y Lorenzana fue una de las villas españolas más importantes de la colonia. Fue capital de El Salvador entre 1834 y 1840 y conserva su emblemática Torre Vicentina.",
    municipios: [
      "San Vicente Norte (Apastepeque, Santa Clara, San Ildefonso, San Esteban Catarina, San Sebastián, San Lorenzo, Santo Domingo)",
      "San Vicente Sur (San Vicente, Guadalupe, San Cayetano Istepeque, Tecoluca, Tepetitán, Verapaz)"
    ],
    turismo: ["Torre de San Vicente", "Laguna de Apastepeque", "Turicentro Amapulapa", "San Sebastián (telares)"],
    geografia: ["Volcán Chinchontepec", "Laguna de Apastepeque", "Río Acahuapa"],
    personajes: ["Manuel José Arce (Primer presidente de Centroamérica)", "Esteban Castro"]
  },
  "Usulután": {
    zona: "Oriental",
    cabecera: "Usulután",
    extension: "2,130.4 km²",
    habitantes: "325,494 hab.",
    fiestas: "18 al 25 de noviembre (Santa Catalina de Alejandría)",
    historia: "Es el departamento más extenso de El Salvador, creado el 22 de junio de 1865. Su nombre en náhuat significa 'Ciudad de los ocelotes'. Conocido como el 'Granero de El Salvador' por la fertilidad de sus tierras agrícolas y su producción cafetalera y algodonera.",
    municipios: [
      "Usulután Norte (Santiago de María, Alegría, Berlín, Mercedes Umaña, Jucuapa, El Triunfo, Nueva Granada, San Buenaventura, Estanzuelas)",
      "Usulután Este (Usulután, Jucuarán, San Dionisio, Concepción Batres, Santa María, Ozatlán, Tecapán, Santa Elena, California, Ereguayquín)",
      "Usulután Oeste (Jiquilisco, Puerto El Triunfo, San Agustín, San Francisco Javier)"
    ],
    turismo: ["Bahía de Jiquilisco", "Laguna de Alegría", "Playa El Espino", "Berlín (ecoturismo y café)"],
    geografia: ["Río Lempa", "Volcán de Usulután", "Volcán de Tecapa y Laguna de Alegría", "Bahía de Jiquilisco"],
    personajes: ["Alberto Masferrer (Ensayista y filósofo)", "Vicente Rosales y Rosales (Poeta)"]
  },
  "San Miguel": {
    zona: "Oriental",
    cabecera: "San Miguel",
    extension: "2,077.1 km²",
    habitantes: "447,634 hab.",
    fiestas: "Todo el mes de noviembre (Virgen de la Paz y Carnaval de San Miguel)",
    historia: "Fundada en 1530 por Luis de Moscoso, San Miguel de la Frontera fue el principal polo urbano, comercial y agrícola del oriente salvadoreño desde la época colonial. Creado como departamento en 1824, prosperó con el añil, el algodón y el café alrededor del volcán Chaparrastique.",
    municipios: [
      "San Miguel Norte (Ciudad Barrios, Sesori, Nuevo Edén de San Juan, San Gerardo, San Luis de la Reina, Carolina, San Antonio del Mosco, Chapeltique)",
      "San Miguel Centro (San Miguel, Comacarán, Uluazapa, Moncagua, Quelepa, Chirilagua)",
      "San Miguel Oeste (Chinameca, Nueva Guadalupe, Lolotique, San Jorge, San Rafael Oriente, El Tránsito)"
    ],
    turismo: ["Catedral Basílica Reina de la Paz", "Sitio Arqueológico Quelepa", "Laguna de Olomega", "Playa El Cuco", "Turicentro Altos de la Cueva"],
    geografia: ["Volcán Chaparrastique (San Miguel)", "Río Grande de San Miguel", "Laguna de Olomega", "Laguna El Jocotal"],
    personajes: ["Gerardo Barrios (Expresidente y héroe nacional)", "Juan José Cañas (Autor de la letra del Himno Nacional)", "Francisco Gavidia (Crióse en San Miguel)"]
  },
  "La Unión": {
    zona: "Oriental",
    cabecera: "La Unión",
    extension: "2,074.3 km²",
    habitantes: "224,375 hab.",
    fiestas: "1 al 15 de diciembre (Inmaculada Concepción de María)",
    historia: "Creado como departamento el 22 de junio de 1865, ocupa el extremo suroriental del país frente al estratégico Golfo de Fonseca, avistado por los españoles en 1522. Su puerto histórico de San Carlos de La Unión fue puerta clave del comercio marítimo internacional en el siglo XIX.",
    municipios: [
      "La Unión Norte (Anamorós, Bolívar, Concepción de Oriente, El Sauce, Lislique, Nueva Esparta, Pasaquina, Polorós, San José La Fuente, Santa Rosa de Lima)",
      "La Unión Sur (Conchagua, El Carmen, Intipucá, La Unión, Meanguera del Golfo, San Alejo, Yayantique, Yucuaiquín)"
    ],
    turismo: ["Volcán de Conchagua", "Golfo de Fonseca e Islas Zacatillo y Meanguera", "Playa Las Tunas y Playas Negras", "Iglesia Colonial de Conchagua"],
    geografia: ["Volcán de Conchagua", "Golfo de Fonseca", "Río Goascorán", "Bahía de La Unión"],
    personajes: ["Hugo Lindo (Poeta, diplomático y novelista)", "Napoleón Viera Altamirano (Periodista)"]
  },
  "Morazán": {
    zona: "Oriental",
    cabecera: "San Francisco Gotera",
    extension: "1,447.4 km²",
    habitantes: "169,784 hab.",
    fiestas: "1 al 5 de noviembre (San Francisco de Asís)",
    historia: "Creado originalmente en 1875 como departamento de Gotera, fue rebautizado en 1887 como Morazán en homenaje al general Francisco Morazán. Posee una profunda herencia cultural lenca en municipios como Guatajiagua y Cacaopera, y sitios de memoria histórica como Perquín.",
    municipios: [
      "Morazán Norte (Arambala, Cacaopera, Corinto, El Rosario, Joateca, Jocoaitique, Meanguera, Perquín, San Fernando, San Isidro, Torola)",
      "Morazán Sur (Chilanga, Delicias de Concepción, El Divisadero, Gualococti, Guatajiagua, Jocoro, Lolotiquillo, Osicala, San Carlos, San Francisco Gotera, San Simón, Sensembra, Sociedad, Yamabal, Yoloaiquín)"
    ],
    turismo: ["Ruta de la Paz (Perquín y Museo de la Revolución)", "Cascada El Chorrerón y Río Sapo", "Grutas de Corinto", "Guatajiagua (artesanías de barro negro)"],
    geografia: ["Río Torola", "Río Sapo", "Cerro Cacahuatique", "Cerro Pericón"],
    personajes: ["Fidel Sánchez Hernández (Expresidente)", "Los Torogoces de Morazán (Agrupación musical tradicional)"]
  }
};