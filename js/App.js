// Inicializar animaciones AOS
AOS.init({ duration: 700, once: true });

// Ruta a tu archivo GeoJSON local en la carpeta js/
const GEOJSON_URL = "js/elsalvador.geojson";

let geoDataGlobal = null;

// Paleta de azules para las 3 regiones
const COLORES_ZONA = {
  Occidental: ["#0F2C59", "#1D5B79", "#468B97"],
  Central: ["#0D1B2A", "#1B263B", "#415A77", "#778DA9", "#2B9EB3", "#00A896", "#028090"],
  Oriental: ["#14213D", "#006D77", "#83C5BE", "#2A9D8F"]
};

// Función para invertir el sentido de los polígonos (winding order) para D3 v7
function corregirPoligonosGeoJSON(geojson) {
  geojson.features.forEach(feature => {
    const geom = feature.geometry;
    if (geom.type === "Polygon") {
      geom.coordinates.forEach(ring => ring.reverse());
    } else if (geom.type === "MultiPolygon") {
      geom.coordinates.forEach(polygon => {
        polygon.forEach(ring => ring.reverse());
      });
    }
  });
  return geojson;
}

// Quitar tildes y pasar a minúsculas para comparar nombres sin fallos
function quitarTildes(texto) {
  return String(texto)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

// Empatar cada polígono del GeoJSON con su ficha en datos.js
function obtenerDatosDepto(feature) {
  const props = feature.properties || {};
  const rawName = props.shapeName || props.NAME_1 || props.name || "";
  const limpio = rawName.replace("Departamento de ", "").trim();
  const limpioSinTilde = quitarTildes(limpio);

  const clave = Object.keys(DATOS_DEPARTAMENTOS).find(k => {
    const kSinTilde = quitarTildes(k);
    return kSinTilde === limpioSinTilde || limpioSinTilde.includes(kSinTilde);
  });

  return { nombre: clave || limpio, info: DATOS_DEPARTAMENTOS[clave] };
}

// Cargar GeoJSON local y renderizar todos los mapas
d3.json(GEOJSON_URL).then(rawData => {
  const data = corregirPoligonosGeoJSON(rawData);
  geoDataGlobal = data;
  llenarMenuZonas();
  dibujarMapaNacional(data);
  dibujarMiniMapa("Occidental", "#mini-occidental");
  dibujarMiniMapa("Central", "#mini-central");
  dibujarMiniMapa("Oriental", "#mini-oriental");
}).catch(err => {
  console.error("Error cargando el GeoJSON:", err);
  document.getElementById("mapa-nacional").innerHTML =
    `<p class="text-red-600 text-sm">No se pudo cargar el mapa. Verifica que js/elsalvador.geojson exista.</p>`;
});

// 1. MAPA NACIONAL INTERACTIVO
function dibujarMapaNacional(geojson, zonaResaltada = null) {
  const contenedor = document.getElementById("mapa-nacional");
  contenedor.innerHTML = "";

  const width = 760;
  const height = 400;

  const svg = d3.select("#mapa-nacional")
    .append("svg")
    .attr("viewBox", `0 0 ${width} ${height}`)
    .attr("class", "w-full h-full overflow-visible");

  const projection = d3.geoMercator().fitSize([width, height], geojson);
  const path = d3.geoPath().projection(projection);
  const tooltip = d3.select("#tooltip");

  svg.selectAll("path")
    .data(geojson.features)
    .enter()
    .append("path")
    .attr("d", path)
    .attr("class", "departamento")
    .attr("fill", d => {
      const { info } = obtenerDatosDepto(d);
      if (!zonaResaltada) return "#2B6CB0";
      return (info && info.zona === zonaResaltada) ? "#1E40AF" : "#CBD5E1";
    })
    .on("mouseover", function (event, d) {
      const { nombre, info } = obtenerDatosDepto(d);
      d3.select(this).raise();
      tooltip.style("opacity", 1);
      document.getElementById("tt-nombre").textContent = info ? `${nombre} (${info.zona})` : nombre;
      document.getElementById("tt-cabecera").textContent = info ? info.cabecera : "Sin datos";
      document.getElementById("tt-extension").textContent = info ? info.extension : "Sin datos";
      document.getElementById("tt-habitantes").textContent = info ? info.habitantes : "Sin datos";
      document.getElementById("tt-fiestas").textContent = info ? info.fiestas : "Sin datos";
    })
    .on("mousemove", function (event) {
      tooltip
        .style("left", (event.clientX + 16) + "px")
        .style("top", (event.clientY - 20) + "px");
    })
    .on("mouseout", function () {
      tooltip.style("opacity", 0);
    })
    .on("click", function (event, d) {
      tooltip.style("opacity", 0);
      const { nombre } = obtenerDatosDepto(d);
      abrirDepartamento(nombre);
    });
}

// 2. MINI-MAPAS DE REGIONES GEOGRÁFICAS
function dibujarMiniMapa(zona, selector) {
  const cont = document.querySelector(selector);
  if (!cont) return;
  cont.innerHTML = "";

  const featuresZona = geoDataGlobal.features.filter(f => {
    const { info } = obtenerDatosDepto(f);
    return info && info.zona === zona;
  });

  const subGeoJson = { type: "FeatureCollection", features: featuresZona };
  const width = 180;
  const height = 180;

  const svg = d3.select(selector)
    .append("svg")
    .attr("viewBox", `0 0 ${width} ${height}`)
    .attr("class", "w-full h-full");

  const projection = d3.geoMercator().fitSize([width, height], subGeoJson);
  const path = d3.geoPath().projection(projection);
  const paleta = COLORES_ZONA[zona];

  svg.selectAll("path")
    .data(featuresZona)
    .enter()
    .append("path")
    .attr("d", path)
    .attr("class", "mini-depto")
    .attr("stroke", "#ffffff")
    .attr("stroke-width", 1.2)
    .attr("fill", (d, i) => paleta[i % paleta.length])
    .style("cursor", "pointer")
    .on("click", (e, d) => {
      const { nombre } = obtenerDatosDepto(d);
      abrirDepartamento(nombre);
    });
}

// 3. MENÚ SUPERIOR POR ZONAS (COMPATIBLE CON PC, TABLET Y CELULAR)
function llenarMenuZonas() {
  ["occidental", "central", "oriental"].forEach(z => {
    const ul = document.getElementById(`menu-${z}`);
    if (ul) ul.innerHTML = "";
  });

  Object.entries(DATOS_DEPARTAMENTOS).forEach(([nombre, info]) => {
    const li = document.createElement("li");
    li.innerHTML = `<button onclick="abrirDepartamento('${nombre}'); cerrarMenuZonas();" class="hover:text-indigo-600 hover:font-semibold transition text-left w-full py-0.5 cursor-pointer">${nombre}</button>`;

    if (info.zona === "Occidental") document.getElementById("menu-occidental").appendChild(li);
    if (info.zona === "Central") document.getElementById("menu-central").appendChild(li);
    if (info.zona === "Oriental") document.getElementById("menu-oriental").appendChild(li);
  });
}

function toggleMenuZonas(event) {
  event.stopPropagation();
  seleccionarNav("nav-zonas");
  const dropdown = document.getElementById("dropdown-zonas");
  const flecha = document.getElementById("flecha-zonas");
  dropdown.classList.toggle("hidden");
  flecha.style.transform = dropdown.classList.contains("hidden") ? "rotate(0deg)" : "rotate(180deg)";
}

function cerrarMenuZonas() {
  const dropdown = document.getElementById("dropdown-zonas");
  const flecha = document.getElementById("flecha-zonas");
  if (dropdown) dropdown.classList.add("hidden");
  if (flecha) flecha.style.transform = "rotate(0deg)";
}

document.addEventListener("click", (e) => {
  const cont = document.getElementById("contenedor-menu-zonas");
  if (cont && !cont.contains(e.target)) {
    cerrarMenuZonas();
  }
});

// Línea inferior de selección de sección
function seleccionarNav(idActivo) {
  document.querySelectorAll(".nav-link").forEach(el => {
    el.classList.remove("border-white");
    el.classList.add("border-transparent");
  });
  const activo = document.getElementById(idActivo);
  if (activo) {
    activo.classList.remove("border-transparent");
    activo.classList.add("border-white");
  }
}

// 4. FILTRAR ZONA DESDE TARJETAS INFERIORES
function filtrarZona(zona) {
  window.scrollTo({ top: 0, behavior: "smooth" });
  dibujarMapaNacional(geoDataGlobal, zona);
}

// 5. VISTA DETALLADA DE DEPARTAMENTO
function abrirDepartamento(nombre) {
  const info = DATOS_DEPARTAMENTOS[nombre];
  if (!info) return;

  document.getElementById("vista-inicio").classList.add("hidden");
  document.getElementById("vista-detalle").classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });

  document.getElementById("det-zona").textContent = `Zona ${info.zona}`;
  document.getElementById("det-nombre").textContent = nombre;
  document.getElementById("det-cabecera").textContent = info.cabecera;
  document.getElementById("det-extension").textContent = info.extension;
  document.getElementById("det-habitantes").textContent = info.habitantes;
  document.getElementById("det-fiestas").textContent = info.fiestas;
  document.getElementById("det-historia").textContent = info.historia;

  llenarLista("det-municipios", info.municipios);
  llenarLista("det-turismo", info.turismo);
  llenarLista("det-geografia", info.geografia);
  llenarLista("det-personajes", info.personajes);

  const featureDepto = geoDataGlobal.features.find(f => obtenerDatosDepto(f).nombre === nombre);
  const contIndiv = document.getElementById("mapa-individual");
  contIndiv.innerHTML = "";

  if (featureDepto) {
    const svg = d3.select("#mapa-individual")
      .append("svg")
      .attr("viewBox", "0 0 260 220")
      .attr("class", "w-full h-full");

    const projection = d3.geoMercator().fitSize([240, 200], featureDepto);
    const path = d3.geoPath().projection(projection);

    svg.append("path")
      .datum(featureDepto)
      .attr("d", path)
      .attr("fill", "#2B6CB0")
      .attr("stroke", "#ffffff")
      .attr("stroke-width", 2)
      .style("filter", "drop-shadow(0px 6px 8px rgba(30, 58, 138, 0.35))");

    svg.append("clipPath")
      .attr("id", "recorte-departamento")
      .append("path")
      .datum(featureDepto)
      .attr("d", path);

    svg.append("g")
      .attr("clip-path", "url(#recorte-departamento)")
      .style("pointer-events", "none")
      .selectAll("path")
      .data(geoDataGlobal.divisiones || [])
      .enter()
      .append("path")
      .attr("d", path)
      .attr("fill", "none")
      .attr("stroke", "#ffffff")
      .attr("stroke-width", 0.7);
  }
}

function llenarLista(elementId, items) {
  const ul = document.getElementById(elementId);
  if (ul) ul.innerHTML = items.map(item => `<li>${item}</li>`).join("");
}

function mostrarInicio(reiniciarMapa = true) {
  document.getElementById("vista-detalle").classList.add("hidden");
  document.getElementById("vista-inicio").classList.remove("hidden");
  if (reiniciarMapa && geoDataGlobal) dibujarMapaNacional(geoDataGlobal, null);
}

// 6. BOTÓN PARA REGRESAR ARRIBA
const btnArriba = document.getElementById("btn-arriba");
window.addEventListener("scroll", () => {
  if (!btnArriba) return;
  if (window.scrollY > 300) {
    btnArriba.classList.remove("opacity-0", "pointer-events-none");
    btnArriba.classList.add("opacity-100");
  } else {
    btnArriba.classList.add("opacity-0", "pointer-events-none");
    btnArriba.classList.remove("opacity-100");
  }
});

function subirArriba() {
  window.scrollTo({ top: 0, behavior: "smooth" });
}