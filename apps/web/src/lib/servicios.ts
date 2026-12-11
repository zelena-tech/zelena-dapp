// Catálogo comercial de ZELENA. Fuente única para la página /empresas/servicios,
// el formulario de contacto y su validación: si se agrega una línea aquí,
// aparece en los tres lugares a la vez.
//
// Sin SLA a propósito: publicados se vuelven un compromiso contractual.

export type Servicio = {
  slug: string;
  nombre: string;
  linea: string;
  incluye: string[];
  meta: string;
};

export const SERVICIOS: Servicio[] = [
  {
    slug: "gestion-ti",
    nombre: "Gestión de Área TI",
    linea: "Dirigimos la tecnología de tu empresa como si fuera nuestra.",
    incluye: [
      "Dirección tecnológica y roadmap anual",
      "Gestión de proveedores y licenciamiento",
      "Diseño de área, roles y comité mensual",
    ],
    meta: "Arranque en 1 semana · Mensualidad",
  },
  {
    slug: "odoo",
    nombre: "Odoo / ERP",
    linea: "Implementación y migración, con acompañamiento después de salir a producción.",
    incluye: [
      "Levantamiento y parametrización",
      "Migración de catálogo y maestros",
      "Capacitación y acompañamiento post salida",
    ],
    meta: "Arranque en 2 semanas · Proyecto + soporte mensual",
  },
  {
    slug: "wms",
    nombre: "WMS ZELENA",
    linea: "Nuestro sistema de bodega. En producción en Colombia y México.",
    incluye: [
      "Instancia dedicada y mapeo físico de bodega",
      "Recepción, picking con ruta optimizada, packing",
      "Averías, desempeño por operario, traslados",
    ],
    meta: "Arranque en 1 semana · Implementación + mensualidad",
  },
  {
    slug: "transformacion",
    nombre: "Transformación Digital",
    linea: "Diagnóstico de la operación, procesos, estructura de área y manuales de funciones.",
    incluye: [
      "Diagnóstico y rediseño de procesos",
      "Estructura de área y manuales de funciones",
      "Plan de mejoramiento continuo",
    ],
    meta: "Arranque en 2 semanas · Proyecto por fases",
  },
  {
    slug: "datos",
    nombre: "Datos y Analítica",
    linea: "Tableros, KPIs, limpieza de datos e integraciones entre sistemas.",
    incluye: [
      "Tableros Power BI y catálogo de KPIs",
      "Migraciones y limpieza masiva de datos",
      "Integraciones entre ERP, tienda y bodega",
    ],
    meta: "Arranque en 2 semanas · Proyecto de 4 a 6 semanas",
  },
  {
    slug: "cloud",
    nombre: "Cloud e Infraestructura",
    linea: "Azure, PostgreSQL, respaldos, monitoreo y soporte.",
    incluye: [
      "Despliegue dedicado en Azure",
      "PostgreSQL, respaldos y monitoreo",
      "Soporte y sostenimiento",
    ],
    meta: "Arranque inmediato · Mensualidad",
  },
];

// Opciones del formulario: las seis líneas, más Harmony (el producto de
// incentivos, que no es un servicio del catálogo), el desarrollo a la medida
// (la línea del portafolio para quien quiere construir algo propio; pedido del
// founder, 2026-11-17) y una salida para quien aún no sabe qué necesita.
export const INTERES_A_LA_MEDIDA = "a-la-medida";
/** ZELENA Social Listening: el segundo producto propio, al lado del WMS (founder, 2026-11-17). */
export const INTERES_SOCIAL_LISTENING = "social-listening";
/** ZELENA Agentes IA: el tercer producto propio (founder, 2026-12-11). */
export const INTERES_AGENTES_IA = "agentes-ia";

export const INTERESES: Array<{ slug: string; nombre: string }> = [
  { slug: "harmony", nombre: "Harmony · Incentivos por desempeño" },
  { slug: INTERES_SOCIAL_LISTENING, nombre: "ZELENA Social Listening" },
  { slug: INTERES_AGENTES_IA, nombre: "ZELENA Agentes IA" },
  ...SERVICIOS.map(({ slug, nombre }) => ({ slug, nombre })),
  { slug: INTERES_A_LA_MEDIDA, nombre: "Desarrollo a la medida" },
  { slug: "otro", nombre: "Todavía no sé, quiero conversarlo" },
];

export const SLUGS_INTERES = INTERESES.map((i) => i.slug) as [string, ...string[]];

// Los avisos de /encuentros viven en la misma tabla, pero no son una opción
// del formulario comercial.
export const INTERES_ENCUENTROS = "encuentros";

export function nombreInteres(slug: string): string {
  if (slug === INTERES_ENCUENTROS) return "Aviso de encuentros";
  return INTERESES.find((i) => i.slug === slug)?.nombre ?? slug;
}
