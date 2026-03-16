import { useState } from "react";
import {
  Search, ChevronDown, ChevronUp, ArrowRight, ArrowLeft, Phone, Mail, MapPin, Clock,
  MessageCircle, Image, Monitor, Server, Shield, Zap, Snowflake, Users, HardDrive,
  Cable, Radio, Battery, ShoppingCart, Minus, Plus, Trash2, Lock, Truck, FileText,
  Check, X, ExternalLink, Linkedin, Facebook, Instagram, CheckCircle2, CircleDot,
  LayoutGrid, List, SlidersHorizontal, Globe, Cpu, Wrench, Package, CreditCard, Building2
} from "lucide-react";

/* ══════════════════════════════════════════
   CONSTANTS & DATA
   ══════════════════════════════════════════ */
const PAGES = { INICIO: "inicio", SERVICIOS: "servicios", TIENDA: "tienda", NOSOTROS: "nosotros", CONTACTO: "contacto", PRODUCTO: "producto", CARRITO: "carrito", CHECKOUT: "checkout" };

const PRODUCTS = [
  { id: 1, name: "Servidor Dell PowerEdge R750", cat: "Servidores", price: 45800, icon: Server },
  { id: 2, name: "Switch Cisco Catalyst 9200", cat: "Redes", price: 28500, icon: Globe },
  { id: 3, name: "UPS APC Smart-UPS 3000VA", cat: "Energía", price: 18200, icon: Battery },
  { id: 4, name: "Rack 42U Estándar", cat: "Infraestructura", price: 12900, icon: HardDrive },
  { id: 5, name: "Firewall FortiGate 60F", cat: "Seguridad", price: 22400, icon: Shield },
  { id: 6, name: "NAS Synology DS1621+", cat: "Almacenamiento", price: 32600, icon: Package },
  { id: 7, name: "Cable UTP Cat6A (305m)", cat: "Cableado", price: 4200, icon: Cable },
  { id: 8, name: "Access Point Ubiquiti U6 Pro", cat: "Redes", price: 8900, icon: Radio },
  { id: 9, name: "Minisplit Precisión 5 Ton", cat: "Climatización", price: 67500, icon: Snowflake },
];

const CATEGORIES = ["Todos", "Servidores", "Redes", "Energía", "Infraestructura", "Seguridad", "Almacenamiento", "Cableado", "Climatización"];

const SVC_CATEGORIES = [
  { name: "Infraestructura TI", icon: Monitor, services: ["Suministro de Servidores", "Cableado Estructurado", "Mantenimiento Preventivo"] },
  { name: "Sistemas Operativos y Virtualización", icon: Cpu },
  { name: "Implementación y Soporte", icon: Wrench },
  { name: "Media y Baja Tensión", icon: Zap },
  { name: "Aire Acondicionado", icon: Snowflake },
  { name: "Centros de Servicios Compartidos", icon: Users },
];

const fmt = (n) => "$" + n.toLocaleString("es-MX");

/* ══════════════════════════════════════════
   SHARED COMPONENTS
   ══════════════════════════════════════════ */

// Image placeholder matching originals (gray bg + centered icon)
const ImgPlaceholder = ({ label = "Placeholder", Icon = Image, h = "h-48", className = "" }) => (
  <div className={`bg-gray-100 ${h} flex flex-col items-center justify-center rounded-lg ${className}`}>
    <Icon className="w-10 h-10 text-gray-300 mb-1" strokeWidth={1.2} />
    <span className="text-xs text-gray-400">{label}</span>
  </div>
);

// Navbar — matches original exactly
const Navbar = ({ page, go, cartCount }) => (
  <nav className="sticky top-0 z-50 bg-white border-b border-gray-200 px-8 lg:px-12 py-3 flex items-center justify-between">
    <button onClick={() => go(PAGES.INICIO)} className="flex items-center gap-2">
      <div className="w-7 h-7 bg-gray-900 rounded-md flex items-center justify-center">
        <div className="w-3.5 h-3.5 border-2 border-white rounded-sm" />
      </div>
      <span className="font-semibold text-sm">Facilyti</span>
    </button>
    <div className="flex items-center gap-7">
      {[["inicio","Inicio"],["servicios","Servicios"],["tienda","Tienda"],["nosotros","Nosotros"],["contacto","Contacto"]].map(([k,l]) => (
        <button key={k} onClick={() => go(k)}
          className={`text-sm transition-colors pb-0.5 ${page === k || (k === "tienda" && ["producto","carrito","checkout"].includes(page)) ? "text-gray-900 font-medium border-b-2 border-gray-900" : "text-gray-500 hover:text-gray-800"}`}>
          {l}
        </button>
      ))}
    </div>
    <div className="flex items-center gap-3">
      <button onClick={() => go(PAGES.CONTACTO)} className="text-sm text-gray-600 underline underline-offset-4 hover:text-gray-900">Solicitar cotización</button>
      <button onClick={() => go(PAGES.CARRITO)} className="relative p-2 rounded-md border border-gray-200 hover:bg-gray-50">
        <ShoppingCart className="w-4 h-4" />
        {cartCount > 0 && <span className="absolute -top-1 -right-1 bg-gray-900 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">{cartCount}</span>}
      </button>
      <button className="text-sm bg-gray-900 text-white rounded-md px-4 py-2 flex items-center gap-1.5 hover:bg-gray-800">
        <MessageCircle className="w-3.5 h-3.5" /> WhatsApp
      </button>
    </div>
  </nav>
);

// Footer — matches original 4-column layout
const Footer = ({ go }) => (
  <footer className="bg-gray-50 border-t border-gray-200 mt-20">
    <div className="max-w-6xl mx-auto px-8 py-12 grid grid-cols-4 gap-8">
      <div>
        <button onClick={() => go(PAGES.INICIO)} className="flex items-center gap-2 mb-3">
          <div className="w-6 h-6 bg-gray-900 rounded-md flex items-center justify-center"><div className="w-3 h-3 border-[1.5px] border-white rounded-sm" /></div>
          <span className="font-semibold text-sm">Facilyti</span>
        </button>
        <p className="text-xs text-gray-500 leading-relaxed mb-4">Expertos en soluciones TI, infraestructura y soporte técnico para empresas que buscan excelencia operativa.</p>
        <div className="flex gap-2">
          {[Linkedin, Facebook, Instagram].map((I,i) => (
            <div key={i} className="w-7 h-7 rounded-full border border-gray-300 flex items-center justify-center"><I className="w-3.5 h-3.5 text-gray-500" /></div>
          ))}
        </div>
      </div>
      <div>
        <h4 className="text-[11px] font-semibold text-gray-400 tracking-widest mb-3">NAVEGACIÓN</h4>
        {[["Inicio","inicio"],["Servicios","servicios"],["Tienda","tienda"],["Nosotros","nosotros"],["Contacto","contacto"]].map(([l,k]) => (
          <button key={k} onClick={() => go(k)} className="block text-sm text-gray-600 hover:text-gray-900 mb-1.5">{l}</button>
        ))}
      </div>
      <div>
        <h4 className="text-[11px] font-semibold text-gray-400 tracking-widest mb-3">SERVICIOS</h4>
        {["Infraestructura TI","Sistemas Operativos","Implementación","Media y Baja Tensión","Aire Acondicionado"].map(s => (
          <p key={s} className="text-sm text-gray-600 mb-1.5">{s}</p>
        ))}
      </div>
      <div>
        <h4 className="text-[11px] font-semibold text-gray-400 tracking-widest mb-3">CONTACTO</h4>
        {[[MapPin,"Av. Principal #123, Edificio Corporativo"],[Phone,"+52 (55) 1234-5678"],[Mail,"cotizaciones@facilyti.com"],[MessageCircle,"WhatsApp: +52 (55) 9876-5432"]].map(([I,t],i) => (
          <div key={i} className="flex items-start gap-2 mb-2"><I className="w-3.5 h-3.5 text-gray-400 mt-0.5 flex-shrink-0" /><span className="text-sm text-gray-600">{t}</span></div>
        ))}
      </div>
    </div>
    <div className="max-w-6xl mx-auto px-8 py-4 border-t border-gray-200 flex justify-between text-xs text-gray-400">
      <span>© 2025 Facilyti. Todos los derechos reservados.</span>
      <div className="flex gap-6"><span>Política de Privacidad</span><span>Términos de Servicio</span></div>
    </div>
  </footer>
);

// CTA Banner
const CTABanner = ({ go, title = "¿Listo para optimizar su tecnología?", sub = "Contáctenos hoy para una evaluación gratuita de su infraestructura o solicite una cotización personalizada." }) => (
  <section className="bg-gray-900 text-white py-16 text-center mt-20 mx-8 rounded-xl">
    <h2 className="text-2xl font-semibold mb-3">{title}</h2>
    <p className="text-gray-400 text-sm max-w-lg mx-auto mb-6">{sub}</p>
    <div className="flex justify-center gap-3">
      <button className="bg-white text-gray-900 px-5 py-2.5 rounded-md text-sm font-medium flex items-center gap-2 hover:bg-gray-100"><MessageCircle className="w-4 h-4" /> Hablar por WhatsApp</button>
      <button onClick={() => go(PAGES.CONTACTO)} className="border border-gray-500 text-white px-5 py-2.5 rounded-md text-sm hover:bg-gray-800">Ir a Contacto</button>
    </div>
  </section>
);

// Page header (gray bg, centered title/search)
const PageHeader = ({ title, sub, search, onSearch, placeholder = "Buscar..." }) => (
  <section className="bg-gray-50 py-14 text-center px-8 border-b border-gray-100">
    <h1 className="text-3xl font-bold mb-3">{title}</h1>
    {sub && <p className="text-gray-500 text-sm max-w-lg mx-auto mb-6">{sub}</p>}
    {search !== undefined && (
      <div className="max-w-md mx-auto relative">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
        <input value={search} onChange={e => onSearch(e.target.value)} placeholder={placeholder}
          className="w-full border border-gray-300 rounded-lg pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-gray-200" />
      </div>
    )}
  </section>
);

/* ══════════════════════════════════════════
   PAGE: INICIO
   ══════════════════════════════════════════ */
const PgInicio = ({ go }) => (
  <div>
    {/* Hero */}
    <section className="max-w-6xl mx-auto px-8 py-16 grid grid-cols-2 gap-12 items-center">
      <div>
        <h1 className="text-4xl font-bold text-gray-900 leading-tight mb-4">Soluciones TI integrales para empresas en crecimiento</h1>
        <p className="text-gray-500 text-sm leading-relaxed mb-6">Optimizamos su infraestructura tecnológica con servicios de soporte, virtualización y mantenimiento de alta disponibilidad.</p>
        <div className="flex gap-3">
          <button className="bg-gray-900 text-white px-5 py-2.5 rounded-md text-sm flex items-center gap-2 hover:bg-gray-800"><MessageCircle className="w-4 h-4" /> Contactar por WhatsApp</button>
          <button onClick={() => go(PAGES.CONTACTO)} className="border border-gray-300 px-5 py-2.5 rounded-md text-sm hover:bg-gray-50">Solicitar cotización</button>
        </div>
      </div>
      <ImgPlaceholder label="Hero Image Placeholder" Icon={Monitor} h="h-72" />
    </section>

    {/* Stats */}
    <section className="border-y border-gray-200 py-8">
      <div className="max-w-6xl mx-auto grid grid-cols-4 text-center">
        {[["+10","AÑOS DE EXPERIENCIA"],["+500","PROYECTOS EJECUTADOS"],["99.9%","UPTIME GARANTIZADO"],["24/7","SOPORTE TÉCNICO"]].map(([v,l]) => (
          <div key={l}><p className="text-2xl font-bold">{v}</p><p className="text-[11px] text-gray-400 tracking-wide mt-1">{l}</p></div>
        ))}
      </div>
    </section>

    {/* Categories */}
    <section className="py-16 max-w-6xl mx-auto px-8">
      <h2 className="text-2xl font-semibold text-center mb-2">Categorías de Servicios</h2>
      <p className="text-gray-500 text-sm text-center mb-10">Cubrimos todas las necesidades tecnológicas de su organización con soluciones a medida.</p>
      <div className="grid grid-cols-3 gap-5">
        {SVC_CATEGORIES.map(({ name, icon: I }) => (
          <button key={name} onClick={() => go(PAGES.SERVICIOS)} className="border border-gray-200 rounded-lg p-6 text-left hover:shadow-md transition-shadow">
            <I className="w-8 h-8 text-gray-700 mb-3" strokeWidth={1.5} />
            <h3 className="font-semibold text-sm mb-2">{name}</h3>
            <p className="text-xs text-gray-500 mb-3">Soluciones integrales para optimizar sus operaciones tecnológicas.</p>
            <span className="text-xs text-gray-900 font-medium inline-flex items-center gap-1">Ver servicios <ArrowRight className="w-3 h-3" /></span>
          </button>
        ))}
      </div>
    </section>

    {/* Casos de Éxito */}
    <section className="py-16 bg-gray-50 px-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-end mb-8">
          <div><h2 className="text-2xl font-semibold">Casos de Éxito</h2><p className="text-gray-500 text-sm mt-1">Descubra cómo hemos ayudado a empresas líderes a transformar su tecnología.</p></div>
          <span className="text-sm text-gray-900 font-medium inline-flex items-center gap-1 cursor-pointer">Ver todos los casos <ArrowRight className="w-3.5 h-3.5" /></span>
        </div>
        <div className="grid grid-cols-3 gap-5">
          {[["Banca","Modernización de Data Center","Migración completa de infraestructura legacy a sistemas virtualizados de alta disponibilidad."],["Retail","Soporte TI Multi-sucursal","Implementación de mesa de ayuda centralizada para más de 50 sucursales."],["Manufactura","Climatización Industrial","Diseño e instalación de sistema de aire acondicionado de precisión para planta."]].map(([tag,t,d]) => (
            <div key={t} className="bg-white rounded-lg overflow-hidden border border-gray-200">
              <ImgPlaceholder label={t} h="h-36" className="rounded-none" />
              <div className="p-5">
                <span className="text-[11px] bg-gray-900 text-white px-2 py-0.5 rounded">{tag}</span>
                <h3 className="font-semibold text-sm mt-2.5 mb-1">{t}</h3>
                <p className="text-xs text-gray-500 mb-3">{d}</p>
                <span className="text-xs font-medium underline cursor-pointer">Leer caso</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Partners */}
    <section className="py-12 px-8">
      <p className="text-[11px] text-gray-400 text-center tracking-widest mb-6">PARTNERS Y CERTIFICACIONES</p>
      <div className="flex justify-center gap-12 items-center">
        {["Microsoft","AWS","Google Cloud","Cisco","Dell"].map(p => (
          <span key={p} className="text-sm text-gray-400 font-medium">{p}</span>
        ))}
      </div>
    </section>

    <CTABanner go={go} />
  </div>
);

/* ══════════════════════════════════════════
   PAGE: SERVICIOS
   ══════════════════════════════════════════ */
const PgServicios = ({ go, openModal }) => {
  const [openCat, setOpenCat] = useState(0);
  return (
    <div>
      <PageHeader title="Nuestros Servicios" sub="Ofrecemos un portafolio integral de soluciones tecnológicas diseñadas para optimizar sus operaciones, asegurar su infraestructura y potenciar el crecimiento de su negocio." search="" onSearch={() => {}} placeholder="Buscar servicio..." />
      <section className="max-w-4xl mx-auto py-12 px-8">
        {SVC_CATEGORIES.map((cat, ci) => (
          <div key={ci} className="mb-4">
            <button onClick={() => setOpenCat(openCat === ci ? -1 : ci)} className="w-full flex items-center justify-between border border-gray-200 rounded-lg px-5 py-4 hover:bg-gray-50 transition-colors">
              <div className="flex items-center gap-3">
                <cat.icon className="w-5 h-5 text-gray-600" strokeWidth={1.5} />
                <span className="font-medium text-sm">{ci + 1}. {cat.name}</span>
              </div>
              {openCat === ci ? <ChevronUp className="w-5 h-5 text-gray-400" /> : <ChevronDown className="w-5 h-5 text-gray-400" />}
            </button>
            {openCat === ci && cat.services && (
              <>
                <div className="grid grid-cols-3 gap-4 mt-4 mb-2">
                  {cat.services.map(svc => (
                    <div key={svc} className="border border-gray-200 rounded-lg overflow-hidden">
                      <ImgPlaceholder label={svc} Icon={Server} h="h-28" className="rounded-none" />
                      <div className="p-4">
                        <h3 className="font-semibold text-sm mb-1">{svc}</h3>
                        <p className="text-xs text-gray-500 mb-3">Venta y configuración de equipos de alto rendimiento.</p>
                        <button onClick={() => openModal(svc)} className="text-xs text-gray-900 underline mb-3 block">Ver detalle</button>
                        <button onClick={() => go(PAGES.CONTACTO)} className="w-full bg-gray-900 text-white text-xs py-2.5 rounded-lg hover:bg-gray-800">Cotizar</button>
                      </div>
                    </div>
                  ))}
                </div>
                <p className="text-center text-sm text-gray-600 underline cursor-pointer mb-2">Ver más servicios de {cat.name} <ArrowRight className="w-3.5 h-3.5 inline" /></p>
              </>
            )}
          </div>
        ))}
      </section>
    </div>
  );
};

/* ══════════════════════════════════════════
   SERVICE MODAL
   ══════════════════════════════════════════ */
const ServiceModal = ({ name, onClose, go }) => (
  <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-6" onClick={onClose}>
    <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6" onClick={e => e.stopPropagation()}>
      <div className="flex justify-between items-start mb-4">
        <div><span className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded">INFRAESTRUCTURA TI</span><h2 className="text-xl font-bold mt-2">{name}</h2></div>
        <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded-md"><X className="w-5 h-5 text-gray-400" /></button>
      </div>
      <div className="grid grid-cols-2 gap-3 mb-6">
        <ImgPlaceholder label="Vista Frontal Rack" Icon={Server} h="h-36" />
        <ImgPlaceholder label="Detalle Hardware" Icon={Cpu} h="h-36" />
      </div>
      <div className="grid grid-cols-5 gap-6 mb-6">
        <div className="col-span-3">
          <h3 className="font-semibold text-sm mb-2">Descripción General</h3>
          <p className="text-xs text-gray-600 leading-relaxed">Proveemos servidores de última generación adaptados a las necesidades específicas de procesamiento, almacenamiento y redundancia de su empresa. Nuestra solución incluye desde el análisis de requerimientos hasta la puesta en marcha, trabajando con las marcas líderes del mercado para garantizar un rendimiento óptimo y escalabilidad futura.</p>
        </div>
        <div className="col-span-2 bg-gray-50 rounded-lg p-4">
          <h4 className="font-semibold text-xs mb-3">CARACTERÍSTICAS CLAVE</h4>
          {[["Hardware Nuevo y Certificado", Shield],["Implementación Rápida", Clock],["Garantía Directa de Fabricante", FileText]].map(([f, I]) => (
            <div key={f} className="flex items-center gap-2 mb-2.5"><I className="w-4 h-4 text-gray-400" /><span className="text-xs text-gray-700">{f}</span></div>
          ))}
        </div>
      </div>
      <h3 className="font-semibold text-sm mb-3">Alcance y Entregables</h3>
      {[["Consultoría de Dimensionamiento","Análisis de carga de trabajo actual y proyección de crecimiento para seleccionar el hardware adecuado."],["Instalación y Configuración","Montaje físico en rack, cableado estructurado, configuración de RAID y actualización de firmware."],["Pruebas de Validación","Ejecución de diagnósticos de hardware y pruebas de estrés antes de la entrega final."]].map(([t,d]) => (
        <div key={t} className="flex gap-3 mb-3 bg-gray-50 rounded-lg p-3">
          <CheckCircle2 className="w-5 h-5 text-gray-400 flex-shrink-0 mt-0.5" />
          <div><p className="text-xs font-semibold">{t}</p><p className="text-xs text-gray-500">{d}</p></div>
        </div>
      ))}
      <div className="bg-gray-900 rounded-lg p-5 text-center text-white mt-4 mb-6">
        <MessageCircle className="w-8 h-8 mx-auto mb-1" />
        <p className="text-sm mt-1">¿Necesitas asesoría inmediata?</p>
        <p className="text-sm font-semibold">Escríbenos ahora</p>
      </div>
      <div className="flex gap-3 justify-end pt-4 border-t border-gray-200">
        <button onClick={onClose} className="px-5 py-2 border border-gray-300 rounded-lg text-sm hover:bg-gray-50">Cerrar</button>
        <button onClick={() => { onClose(); go(PAGES.CONTACTO); }} className="px-5 py-2 bg-gray-900 text-white rounded-lg text-sm hover:bg-gray-800 flex items-center gap-2">Solicitar cotización <ArrowRight className="w-4 h-4" /></button>
      </div>
    </div>
  </div>
);

/* ══════════════════════════════════════════
   PAGE: TIENDA
   ══════════════════════════════════════════ */
const PgTienda = ({ go, addToCart }) => {
  const [cat, setCat] = useState("Todos");
  const [search, setSearch] = useState("");
  const filtered = PRODUCTS.filter(p => (cat === "Todos" || p.cat === cat) && p.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div>
      <PageHeader title="Tienda" sub="Explore nuestro catálogo de productos y equipos de TI. Precios sujetos a disponibilidad y configuración." search={search} onSearch={setSearch} placeholder="Buscar producto..." />
      <section className="max-w-6xl mx-auto py-10 px-8 grid grid-cols-[180px_1fr] gap-8">
        {/* Sidebar */}
        <div>
          <p className="text-[11px] font-semibold text-gray-400 tracking-widest mb-3">CATEGORÍAS</p>
          {CATEGORIES.map(c => (
            <button key={c} onClick={() => setCat(c)} className={`block w-full text-left text-sm py-1.5 px-2.5 rounded-md mb-0.5 transition-colors ${cat === c ? "bg-gray-900 text-white font-medium" : "text-gray-600 hover:bg-gray-100"}`}>{c}</button>
          ))}
          <div className="mt-6 pt-4 border-t border-gray-200">
            <p className="text-[11px] font-semibold text-gray-400 tracking-widest mb-3">ORDENAR POR</p>
            <select className="w-full border border-gray-300 rounded-lg px-2.5 py-2 text-xs focus:outline-none">
              <option>Relevancia</option><option>Precio: menor a mayor</option><option>Precio: mayor a menor</option>
            </select>
          </div>
        </div>
        {/* Grid */}
        <div>
          <div className="flex justify-between items-center mb-5">
            <p className="text-xs text-gray-500">{filtered.length} productos encontrados</p>
            <div className="flex gap-1.5">
              <button className="w-7 h-7 border border-gray-300 rounded-md flex items-center justify-center bg-gray-100"><LayoutGrid className="w-3.5 h-3.5" /></button>
              <button className="w-7 h-7 border border-gray-300 rounded-md flex items-center justify-center"><List className="w-3.5 h-3.5 text-gray-400" /></button>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-4">
            {filtered.map(p => (
              <div key={p.id} className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-shadow">
                <div className="bg-gray-100 h-36 flex flex-col items-center justify-center relative">
                  <p.icon className="w-10 h-10 text-gray-300" strokeWidth={1.2} />
                  <span className="text-[11px] text-gray-400 mt-1">Imagen Producto</span>
                  <span className="absolute top-2 left-2 text-[11px] bg-white px-2 py-0.5 rounded-full text-gray-500 border border-gray-200">{p.cat}</span>
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-sm mb-1 leading-tight">{p.name}</h3>
                  <p className="text-xs text-gray-500 mb-2">Descripción breve del producto y especificaciones principales.</p>
                  <p className="text-lg font-bold mb-3">{fmt(p.price)} <span className="text-xs font-normal text-gray-400">MXN +IVA</span></p>
                  <div className="grid grid-cols-2 gap-2">
                    <button onClick={() => go(PAGES.PRODUCTO, p)} className="border border-gray-300 text-xs py-2 rounded-lg hover:bg-gray-50 font-medium">Ver detalle</button>
                    <button onClick={() => addToCart(p)} className="bg-gray-900 text-white text-xs py-2 rounded-lg hover:bg-gray-800 font-medium">Agregar</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

/* ══════════════════════════════════════════
   PAGE: PRODUCTO
   ══════════════════════════════════════════ */
const PgProducto = ({ product, go, addToCart }) => {
  const p = product || PRODUCTS[0];
  const Icon = p.icon || Server;
  return (
    <div>
      <div className="max-w-6xl mx-auto px-8 py-4 text-xs text-gray-400">
        <button onClick={() => go(PAGES.TIENDA)} className="hover:text-gray-600">Tienda</button> / <span className="text-gray-500">{p.cat}</span> / <span className="text-gray-900">{p.name}</span>
      </div>
      <section className="max-w-6xl mx-auto px-8 pb-12 grid grid-cols-2 gap-10">
        {/* Images */}
        <div>
          <div className="bg-gray-100 h-80 flex flex-col items-center justify-center rounded-lg border border-gray-200">
            <Icon className="w-16 h-16 text-gray-300" strokeWidth={1} />
            <span className="text-sm text-gray-400 mt-2">Imagen Principal del Producto</span>
          </div>
          <div className="grid grid-cols-4 gap-2 mt-3">
            {[1,2,3,4].map(i => (
              <div key={i} className="bg-gray-100 h-20 flex items-center justify-center rounded-lg border border-gray-200 cursor-pointer hover:border-gray-400">
                <span className="text-xs text-gray-400">Img {i}</span>
              </div>
            ))}
          </div>
        </div>
        {/* Details */}
        <div>
          <span className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded">{p.cat}</span>
          <h1 className="text-2xl font-bold mt-3 mb-2">{p.name}</h1>
          <div className="flex items-center gap-3 mb-4">
            <span className="text-xs text-gray-400">SKU: FTI-{String(p.id).padStart(4,"0")}</span>
            <span className="text-xs text-green-600 bg-green-50 px-2 py-0.5 rounded-full flex items-center gap-1"><CircleDot className="w-2.5 h-2.5" /> En stock</span>
          </div>
          <p className="text-3xl font-bold mb-1">{fmt(p.price)} <span className="text-sm font-normal text-gray-400">MXN +IVA</span></p>
          <p className="text-xs text-gray-400 mb-6">Precio sujeto a configuración y disponibilidad.</p>
          <div className="bg-gray-50 rounded-lg p-4 mb-6">
            <p className="text-[11px] font-semibold text-gray-400 tracking-widest mb-3">ESPECIFICACIONES CLAVE</p>
            <div className="grid grid-cols-2 gap-3">
              {[["Marca","Dell Technologies"],["Modelo","PowerEdge R750"],["Garantía","3 años"],["Disponibilidad","Inmediata"]].map(([k,v]) => (
                <div key={k}><p className="text-xs text-gray-400">{k}</p><p className="text-sm font-medium">{v}</p></div>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-3 mb-4">
            <span className="text-sm text-gray-600">Cantidad:</span>
            <div className="flex items-center border border-gray-300 rounded-lg">
              <button className="px-3 py-1.5 hover:bg-gray-50"><Minus className="w-3.5 h-3.5" /></button>
              <span className="px-4 py-1.5 border-x border-gray-300 text-sm">1</span>
              <button className="px-3 py-1.5 hover:bg-gray-50"><Plus className="w-3.5 h-3.5" /></button>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3 mb-3">
            <button onClick={() => addToCart(p)} className="bg-gray-900 text-white py-3 rounded-lg text-sm font-medium hover:bg-gray-800 flex items-center justify-center gap-2"><ShoppingCart className="w-4 h-4" /> Agregar al carrito</button>
            <button onClick={() => { addToCart(p); go(PAGES.CHECKOUT); }} className="border-2 border-gray-900 py-3 rounded-lg text-sm font-semibold hover:bg-gray-50">Comprar ahora</button>
          </div>
          <button className="w-full border border-gray-300 py-2.5 rounded-lg text-sm text-gray-600 hover:bg-gray-50 flex items-center justify-center gap-2"><MessageCircle className="w-4 h-4" /> Cotizar por WhatsApp</button>
          <div className="mt-6 pt-4 border-t border-gray-200 space-y-2">
            {[[Truck,"Envío disponible a todo México"],[Lock,"Pago seguro con Stripe / MercadoPago"],[FileText,"Facturación CFDI disponible"]].map(([I,t]) => (
              <div key={t} className="flex items-center gap-2 text-xs text-gray-500"><I className="w-3.5 h-3.5" />{t}</div>
            ))}
          </div>
        </div>
      </section>
      {/* Related */}
      <section className="max-w-6xl mx-auto px-8 pb-12 mt-8 border-t border-gray-200 pt-10">
        <h2 className="text-xl font-semibold mb-6">Productos relacionados</h2>
        <div className="grid grid-cols-4 gap-4">
          {PRODUCTS.filter(pr => pr.id !== p.id).slice(0,4).map(rp => (
            <button key={rp.id} onClick={() => go(PAGES.PRODUCTO, rp)} className="border border-gray-200 rounded-lg overflow-hidden text-left hover:shadow-md transition-shadow">
              <div className="bg-gray-100 h-24 flex items-center justify-center"><rp.icon className="w-8 h-8 text-gray-300" strokeWidth={1.2} /></div>
              <div className="p-3"><h3 className="text-xs font-semibold leading-tight mb-1">{rp.name}</h3><p className="text-sm font-bold">{fmt(rp.price)}</p></div>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
};

/* ══════════════════════════════════════════
   PAGE: CARRITO
   ══════════════════════════════════════════ */
const PgCarrito = ({ cart, go, removeFromCart, updateQty }) => {
  const subtotal = cart.reduce((a, i) => a + i.price * i.qty, 0);
  const iva = Math.round(subtotal * 0.16);
  const envio = cart.length > 0 ? 850 : 0;
  const total = subtotal + iva + envio;

  if (cart.length === 0) return (
    <div className="text-center py-24 max-w-md mx-auto">
      <ShoppingCart className="w-16 h-16 text-gray-300 mx-auto mb-4" />
      <h2 className="text-xl font-semibold mb-2">Tu carrito está vacío</h2>
      <p className="text-gray-500 text-sm mb-6">Explora nuestra tienda para encontrar los mejores equipos de TI.</p>
      <button onClick={() => go(PAGES.TIENDA)} className="bg-gray-900 text-white px-6 py-2.5 rounded-md text-sm hover:bg-gray-800">Explorar tienda</button>
    </div>
  );

  return (
    <div className="max-w-6xl mx-auto px-8 py-10">
      <h1 className="text-2xl font-bold mb-1">Carrito de compras</h1>
      <p className="text-sm text-gray-500 mb-8">{cart.length} producto{cart.length > 1 ? "s" : ""} en tu carrito</p>
      <div className="grid grid-cols-[1fr_320px] gap-8">
        <div>
          <div className="grid grid-cols-[1fr_100px_100px_100px] text-[11px] text-gray-400 font-semibold tracking-wider pb-3 border-b border-gray-200">
            <span>PRODUCTO</span><span className="text-center">CANTIDAD</span><span className="text-right">PRECIO</span><span className="text-right">SUBTOTAL</span>
          </div>
          {cart.map((item, i) => (
            <div key={i} className="grid grid-cols-[1fr_100px_100px_100px] items-center py-4 border-b border-gray-100">
              <div className="flex items-center gap-3">
                <div className="w-14 h-14 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0"><item.icon className="w-7 h-7 text-gray-300" strokeWidth={1.2} /></div>
                <div>
                  <p className="text-sm font-medium leading-tight">{item.name}</p>
                  <p className="text-xs text-gray-400 mt-0.5">{item.cat}</p>
                  <button onClick={() => removeFromCart(i)} className="text-xs text-red-400 hover:text-red-600 mt-1 flex items-center gap-1"><Trash2 className="w-3 h-3" /> Eliminar</button>
                </div>
              </div>
              <div className="flex items-center justify-center">
                <div className="flex items-center border border-gray-300 rounded-md">
                  <button onClick={() => updateQty(i, -1)} className="px-2 py-1 hover:bg-gray-50"><Minus className="w-3 h-3" /></button>
                  <span className="px-3 py-1 border-x border-gray-300 text-xs">{item.qty}</span>
                  <button onClick={() => updateQty(i, 1)} className="px-2 py-1 hover:bg-gray-50"><Plus className="w-3 h-3" /></button>
                </div>
              </div>
              <p className="text-right text-sm">{fmt(item.price)}</p>
              <p className="text-right text-sm font-semibold">{fmt(item.price * item.qty)}</p>
            </div>
          ))}
          <button onClick={() => go(PAGES.TIENDA)} className="text-sm text-gray-600 hover:text-gray-900 mt-4 flex items-center gap-1"><ArrowLeft className="w-4 h-4" /> Seguir comprando</button>
        </div>
        {/* Summary */}
        <div className="bg-gray-50 rounded-xl p-6 self-start sticky top-24">
          <h3 className="font-semibold text-sm mb-4">Resumen del pedido</h3>
          <div className="space-y-1.5 text-sm pb-4 border-b border-gray-200">
            {[["Subtotal", fmt(subtotal)],["IVA (16%)", fmt(iva)],["Envío estimado", fmt(envio)]].map(([k,v]) => (
              <div key={k} className="flex justify-between"><span className="text-gray-500">{k}</span><span>{v}</span></div>
            ))}
          </div>
          <div className="flex justify-between font-bold text-lg pt-3 mb-6"><span>Total</span><span>{fmt(total)} MXN</span></div>
          <button onClick={() => go(PAGES.CHECKOUT)} className="w-full bg-gray-900 text-white py-3 rounded-lg text-sm font-medium hover:bg-gray-800 flex items-center justify-center gap-2">Proceder al pago <ArrowRight className="w-4 h-4" /></button>
          <button className="w-full border border-gray-300 py-2.5 rounded-lg text-xs text-gray-600 hover:bg-white mt-2 flex items-center justify-center gap-1.5"><MessageCircle className="w-3.5 h-3.5" /> Cotizar todo por WhatsApp</button>
          <div className="mt-4 pt-4 border-t border-gray-200 space-y-1.5">
            {[[Lock,"Pago seguro"],[Truck,"Envío a todo México"],[FileText,"Factura CFDI"]].map(([I,t]) => (
              <div key={t} className="flex items-center gap-1.5 text-xs text-gray-400"><I className="w-3 h-3" />{t}</div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

/* ══════════════════════════════════════════
   PAGE: CHECKOUT
   ══════════════════════════════════════════ */
const PgCheckout = ({ cart, go }) => {
  const [step, setStep] = useState(1);
  const items = cart.length > 0 ? cart : [{ ...PRODUCTS[0], qty: 1 }];
  const subtotal = items.reduce((a, i) => a + i.price * i.qty, 0);
  const iva = Math.round(subtotal * 0.16);
  const total = subtotal + iva + 850;

  const StepDot = ({ n, label }) => (
    <div className="flex items-center gap-2">
      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${step >= n ? "bg-gray-900 text-white" : "bg-gray-200 text-gray-400"}`}>{n}</div>
      <span className={`text-sm ${step >= n ? "text-gray-900 font-medium" : "text-gray-400"}`}>{label}</span>
    </div>
  );

  const Input = ({ label, ph, half }) => (
    <div className={half ? "" : ""}>
      <label className="text-xs text-gray-600 mb-1 block">{label}</label>
      <input placeholder={ph} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-200" />
    </div>
  );

  const RadioOpt = ({ label, price, selected, icon: I }) => (
    <div className={`flex items-center justify-between border rounded-lg p-3.5 cursor-pointer transition-colors ${selected ? "border-gray-900 bg-gray-50" : "border-gray-200 hover:border-gray-300"}`}>
      <div className="flex items-center gap-3">
        <div className={`w-4 h-4 rounded-full border-2 ${selected ? "border-gray-900 bg-gray-900 shadow-[inset_0_0_0_2.5px_#fff]" : "border-gray-300"}`} />
        {I && <I className="w-4 h-4 text-gray-500" />}
        <span className="text-sm">{label}</span>
      </div>
      {price && <span className="text-sm font-medium">{price}</span>}
    </div>
  );

  return (
    <div className="max-w-6xl mx-auto px-8 py-10">
      {/* Steps */}
      <div className="flex items-center justify-center gap-4 mb-10">
        <StepDot n={1} label="Datos" />
        <span className="text-gray-300 text-sm">————</span>
        <StepDot n={2} label="Envío" />
        <span className="text-gray-300 text-sm">————</span>
        <StepDot n={3} label="Pago" />
        <span className="text-gray-300 text-sm">————</span>
        <StepDot n={4} label="Confirmación" />
      </div>

      <div className="grid grid-cols-[1fr_320px] gap-8">
        <div>
          {step <= 3 && (
            <>
              {/* Step 1 */}
              <h2 className="text-xl font-bold mb-1">Datos de contacto</h2>
              <p className="text-xs text-gray-400 mb-5">Información para procesar su pedido y enviar confirmación.</p>
              <div className="grid grid-cols-2 gap-4 mb-2">
                <Input label="Nombre *" ph="Ej. Juan" /><Input label="Apellidos *" ph="Ej. Pérez López" />
                <Input label="Correo electrónico *" ph="nombre@empresa.com" /><Input label="Teléfono *" ph="+52 (55) 0000-0000" />
                <Input label="Empresa" ph="Nombre de su organización" /><Input label="RFC (para facturación)" ph="XAXX010101000" />
              </div>
              <label className="flex items-center gap-2 text-xs text-gray-600 mb-8"><input type="checkbox" className="rounded border-gray-300" /> Requiero factura CFDI</label>

              {/* Step 2 */}
              <h2 className="text-xl font-bold mb-1">Dirección de envío</h2>
              <p className="text-xs text-gray-400 mb-5">¿A dónde enviamos su pedido?</p>
              <div className="grid grid-cols-2 gap-4 mb-6">
                <Input label="Calle y número *" ph="Av. Reforma 222" /><Input label="Colonia *" ph="Juárez" />
                <Input label="Ciudad *" ph="Ciudad de México" /><Input label="Estado *" ph="CDMX" />
                <Input label="Código Postal *" ph="06600" /><Input label="Referencias" ph="Piso 18, entre..." />
              </div>
              <h3 className="font-semibold text-sm mb-3">Método de envío</h3>
              <div className="space-y-2 mb-8">
                <RadioOpt label="Envío estándar (5-7 días hábiles)" price="$850 MXN" selected icon={Truck} />
                <RadioOpt label="Envío express (2-3 días hábiles)" price="$1,650 MXN" icon={Truck} />
                <RadioOpt label="Recoger en sucursal" price="Gratis" icon={Building2} />
              </div>

              {/* Step 3 */}
              <h2 className="text-xl font-bold mb-1">Método de pago</h2>
              <p className="text-xs text-gray-400 mb-5">Seleccione su forma de pago preferida.</p>
              <div className="space-y-2 mb-4">
                <RadioOpt label="Tarjeta de crédito/débito" selected icon={CreditCard} />
                <RadioOpt label="MercadoPago" icon={Globe} />
                <RadioOpt label="Transferencia bancaria (SPEI)" icon={Building2} />
              </div>
              <div className="bg-gray-50 border border-gray-200 rounded-lg p-5 mb-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="col-span-2"><Input label="Número de tarjeta" ph="0000 0000 0000 0000" /></div>
                  <Input label="Fecha de expiración" ph="MM / AA" /><Input label="CVV" ph="000" />
                  <div className="col-span-2"><Input label="Nombre en la tarjeta" ph="Como aparece en la tarjeta" /></div>
                </div>
                <p className="flex items-center gap-1.5 text-xs text-gray-400 mt-3"><Lock className="w-3.5 h-3.5" /> Pago procesado de forma segura por Stripe. No almacenamos datos de tarjeta.</p>
              </div>
              <label className="flex items-center gap-2 text-xs text-gray-600 mb-6"><input type="checkbox" className="rounded border-gray-300" /> Acepto los <span className="underline">Términos y Condiciones</span> y la <span className="underline">Política de Privacidad</span></label>
              <div className="flex gap-3">
                <button onClick={() => go(PAGES.CARRITO)} className="border border-gray-300 px-5 py-2.5 rounded-lg text-sm hover:bg-gray-50 flex items-center gap-1"><ArrowLeft className="w-4 h-4" /> Regresar</button>
                <button onClick={() => setStep(4)} className="bg-gray-900 text-white px-6 py-2.5 rounded-lg text-sm hover:bg-gray-800 flex items-center gap-2"><Lock className="w-4 h-4" /> Pagar {fmt(total)} MXN</button>
              </div>
            </>
          )}

          {step === 4 && (
            <div className="text-center py-16">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4"><Check className="w-8 h-8 text-green-600" /></div>
              <h2 className="text-2xl font-bold mb-2">¡Pedido confirmado!</h2>
              <p className="text-gray-500 mb-1">Orden #FTI-2026-00847</p>
              <p className="text-sm text-gray-400 mb-6">Hemos enviado los detalles a tu correo electrónico.</p>
              <div className="bg-gray-50 rounded-lg p-6 text-left max-w-sm mx-auto mb-6">
                <p className="text-[11px] font-semibold text-gray-400 tracking-widest mb-3">RESUMEN</p>
                {[["Total pagado", fmt(total) + " MXN"],["Método","Tarjeta ****3993"],["Envío estimado","5-7 días hábiles"]].map(([k,v]) => (
                  <div key={k} className="flex justify-between text-sm py-1"><span className="text-gray-500">{k}</span><span className="font-medium">{v}</span></div>
                ))}
              </div>
              <div className="flex justify-center gap-3">
                <button onClick={() => go(PAGES.TIENDA)} className="border border-gray-300 px-5 py-2.5 rounded-md text-sm hover:bg-gray-50">Seguir comprando</button>
                <button className="bg-gray-900 text-white px-5 py-2.5 rounded-md text-sm hover:bg-gray-800 flex items-center gap-2"><MessageCircle className="w-4 h-4" /> Contactar soporte</button>
              </div>
            </div>
          )}
        </div>

        {/* Sidebar */}
        {step < 4 && (
          <div className="bg-gray-50 rounded-xl p-5 self-start sticky top-24">
            <h3 className="font-semibold text-sm mb-4">Tu pedido</h3>
            {items.map((item, i) => (
              <div key={i} className="flex items-center gap-3 mb-3 pb-3 border-b border-gray-200">
                <div className="w-10 h-10 bg-gray-200 rounded-lg flex items-center justify-center flex-shrink-0"><item.icon className="w-5 h-5 text-gray-400" strokeWidth={1.2} /></div>
                <div className="flex-1 min-w-0"><p className="text-xs font-medium leading-tight truncate">{item.name}</p><p className="text-xs text-gray-400">x{item.qty}</p></div>
                <p className="text-xs font-semibold flex-shrink-0">{fmt(item.price * item.qty)}</p>
              </div>
            ))}
            <div className="space-y-1 text-sm pt-1 pb-3 border-b border-gray-200">
              {[["Subtotal", fmt(subtotal)],["IVA (16%)", fmt(iva)],["Envío","$850"]].map(([k,v]) => (
                <div key={k} className="flex justify-between"><span className="text-gray-500">{k}</span><span>{v}</span></div>
              ))}
            </div>
            <div className="flex justify-between font-bold pt-3"><span>Total</span><span>{fmt(total)} MXN</span></div>
          </div>
        )}
      </div>
    </div>
  );
};

/* ══════════════════════════════════════════
   PAGE: NOSOTROS
   ══════════════════════════════════════════ */
const PgNosotros = ({ go }) => (
  <div>
    <section className="py-16 max-w-6xl mx-auto px-8 grid grid-cols-2 gap-12 items-center">
      <div>
        <span className="text-xs bg-gray-100 text-gray-600 px-2.5 py-1 rounded">NUESTRA HISTORIA</span>
        <h1 className="text-3xl font-bold mt-4 mb-4 leading-tight">Impulsando la transformación digital en México</h1>
        <p className="text-sm text-gray-600 leading-relaxed mb-3">Facilyti nació con la visión de simplificar la tecnología para las empresas. Desde nuestros inicios, nos hemos dedicado a construir infraestructuras robustas y soluciones TI a la medida.</p>
        <p className="text-sm text-gray-600 leading-relaxed">Con un equipo de especialistas certificados y una pasión por la innovación, nos hemos convertido en el aliado estratégico de confianza.</p>
        <div className="flex items-center gap-3 mt-5 bg-gray-50 rounded-lg p-3 w-fit">
          <span className="text-3xl font-bold">10+</span>
          <span className="text-xs text-gray-500 leading-tight">Años de<br/>experiencia</span>
        </div>
      </div>
      <ImgPlaceholder label="Oficinas Corporativas / Equipo" Icon={Users} h="h-72" />
    </section>

    <section className="bg-gray-50 py-16 px-8">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-2xl font-semibold mb-2">¿Por qué elegir Facilyti?</h2>
        <p className="text-sm text-gray-500 mb-10">Nos distinguimos por un enfoque centrado en el cliente y la excelencia técnica.</p>
        <div className="grid grid-cols-3 gap-6">
          {[[Monitor,"Equipo Especializado","Contamos con ingenieros certificados en las tecnologías más demandadas del mercado."],[SlidersHorizontal,"Atención Personalizada","Analizamos a fondo las necesidades para diseñar estrategias que se alineen con sus objetivos."],[Zap,"Respuesta Ágil","Nuestros protocolos de servicio están optimizados para minimizar tiempos de inactividad."]].map(([I,t,d]) => (
            <div key={t} className="bg-white rounded-lg p-6 border border-gray-200 text-left">
              <I className="w-8 h-8 text-gray-700 mb-3" strokeWidth={1.5} />
              <h3 className="font-semibold text-sm mb-2">{t}</h3>
              <p className="text-xs text-gray-500">{d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="py-16 max-w-6xl mx-auto px-8 grid grid-cols-2 gap-12">
      <div>
        <p className="text-xs text-gray-400 tracking-widest mb-3">NUESTRA MISIÓN</p>
        <p className="text-lg font-semibold leading-relaxed">Proveer soluciones tecnológicas integrales que potencien la competitividad y seguridad de las empresas mexicanas.</p>
      </div>
      <div>
        <p className="text-xs text-gray-400 tracking-widest mb-4">NUESTROS VALORES</p>
        <div className="grid grid-cols-2 gap-3">
          {[["Integridad","Transparencia y honestidad en cada proyecto."],["Innovación","Búsqueda constante de mejores soluciones."],["Compromiso","Responsabilidad total con los resultados."],["Calidad","Excelencia en cada entrega y servicio."]].map(([t,d]) => (
            <div key={t} className="bg-gray-50 rounded-lg p-3.5"><p className="text-sm font-semibold mb-0.5">{t}</p><p className="text-xs text-gray-500">{d}</p></div>
          ))}
        </div>
      </div>
    </section>

    <CTABanner go={go} title="¿Listo para optimizar su infraestructura TI?" sub="Contáctenos hoy mismo para discutir cómo podemos ayudar a su empresa." />
  </div>
);

/* ══════════════════════════════════════════
   PAGE: CONTACTO
   ══════════════════════════════════════════ */
const PgContacto = () => (
  <div>
    <section className="bg-gray-50 py-14 text-center px-8 border-b border-gray-100">
      <span className="text-xs bg-gray-200 text-gray-600 px-3 py-1 rounded-full">HABLEMOS DE NEGOCIOS</span>
      <h1 className="text-3xl font-bold mt-4 mb-3">Contáctenos para iniciar su transformación digital</h1>
      <p className="text-gray-500 text-sm max-w-lg mx-auto">Estamos listos para escuchar sus necesidades y proponer soluciones tecnológicas a la medida de su empresa.</p>
    </section>

    <section className="max-w-6xl mx-auto px-8 py-12 grid grid-cols-[3fr_2fr] gap-10">
      <div>
        <h2 className="text-lg font-semibold mb-1">Envíenos un mensaje</h2>
        <p className="text-xs text-gray-500 mb-6">Un especialista se pondrá en contacto con usted en breve.</p>
        <div className="grid grid-cols-2 gap-4">
          {[["Nombre *","Ej. Juan"],["Apellidos *","Ej. Pérez López"],["Empresa *","Nombre de su organización"],["Correo Electrónico Corporativo *","nombre@empresa.com"],["Teléfono *","+52 (55) 0000-0000"]].map(([l,p]) => (
            <div key={l}><label className="text-xs text-gray-600 mb-1 block">{l}</label><input placeholder={p} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-200" /></div>
          ))}
          <div><label className="text-xs text-gray-600 mb-1 block">Tema de interés *</label><select className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-400 focus:outline-none"><option>Seleccione una opción...</option></select></div>
        </div>
        <div className="mt-4"><label className="text-xs text-gray-600 mb-1 block">Mensaje *</label><textarea placeholder="Describa brevemente sus necesidades o proyecto..." className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm h-28 resize-none focus:outline-none focus:ring-2 focus:ring-gray-200" /></div>
        <button className="mt-4 bg-gray-900 text-white px-6 py-2.5 rounded-lg text-sm hover:bg-gray-800 flex items-center gap-2">Solicitar cotización <ArrowRight className="w-4 h-4" /></button>
        <p className="text-xs text-gray-400 mt-2">Al enviar este formulario, acepta nuestros <span className="underline">Términos y Condiciones</span> y <span className="underline">Política de Privacidad</span>.</p>
      </div>

      <div>
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-5 mb-4">
          <h3 className="font-semibold text-sm mb-4">Información de Contacto</h3>
          {[[MapPin,"Oficinas Centrales","Av. Reforma 222, Piso 18\nCol. Juárez, Cuauhtémoc\n06600 Ciudad de México, CDMX"],[Phone,"Teléfono","+52 (55) 1234-5678\nLínea directa corporativa"],[Mail,"Correo de cotizaciones","ventas@facilyti.com\nsoporte@facilyti.com"],[Clock,"Horario de Atención","Lunes a Viernes: 9:00 AM - 6:00 PM\nSábado: 9:00 AM - 2:00 PM"]].map(([I,t,info]) => (
            <div key={t} className="flex gap-3 mb-4">
              <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center flex-shrink-0"><I className="w-4 h-4 text-gray-500" /></div>
              <div><p className="text-xs font-semibold mb-0.5">{t}</p>{info.split("\n").map((l,i) => <p key={i} className="text-xs text-gray-500">{l}</p>)}</div>
            </div>
          ))}
        </div>
        <div className="bg-gray-900 rounded-lg p-5 text-center text-white">
          <MessageCircle className="w-8 h-8 mx-auto mb-2" />
          <p className="text-sm font-medium">¿Prefiere chatear?</p>
          <p className="text-xs text-gray-400 mt-1 mb-3">Atención inmediata vía WhatsApp para consultas rápidas.</p>
          <button className="w-full bg-white text-gray-900 py-2.5 rounded-lg text-sm font-medium hover:bg-gray-100 flex items-center justify-center gap-2"><MessageCircle className="w-4 h-4" /> Abrir WhatsApp</button>
        </div>
      </div>
    </section>

    {/* Map */}
    <section className="bg-gray-800 py-16 text-center">
      <MapPin className="w-10 h-10 text-gray-500 mx-auto mb-2" />
      <p className="text-white text-sm">Ubicación en Mapa</p>
      <p className="text-gray-500 text-xs">Google Maps Placeholder</p>
    </section>

    {/* FAQ */}
    <section className="max-w-3xl mx-auto py-16 px-8">
      <h2 className="text-xl font-semibold text-center mb-2">Preguntas Frecuentes</h2>
      <p className="text-sm text-gray-500 text-center mb-8">Resolvemos algunas de las dudas más comunes antes de contactarnos.</p>
      {[["¿Cuál es el tiempo de respuesta para una cotización?","Generalmente enviamos una propuesta preliminar en un lapso de 24 a 48 horas hábiles después de recibir todos los requerimientos técnicos."],["¿Ofrecen soporte técnico fuera de horario laboral?","Sí, contamos con pólizas de mantenimiento y soporte 24/7 para clientes con contratos de servicio crítico."],["¿Tienen cobertura en todo México?","Así es, tenemos capacidad de despliegue y atención en las principales ciudades de la República Mexicana."]].map(([q,a]) => (
        <div key={q} className="border border-gray-200 rounded-lg p-4 mb-2">
          <div className="flex justify-between items-center"><p className="text-sm font-medium">{q}</p><ChevronDown className="w-4 h-4 text-gray-400 flex-shrink-0" /></div>
          <p className="text-xs text-gray-500 mt-2">{a}</p>
        </div>
      ))}
    </section>
  </div>
);

/* ══════════════════════════════════════════
   MAIN APP
   ══════════════════════════════════════════ */
export default function App() {
  const [page, setPage] = useState(PAGES.INICIO);
  const [modal, setModal] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [cart, setCart] = useState([]);

  const go = (p, data) => {
    if (data) setSelectedProduct(data);
    setPage(p);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const addToCart = (product) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === product.id);
      if (existing) return prev.map(i => i.id === product.id ? { ...i, qty: i.qty + 1 } : i);
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const removeFromCart = (index) => setCart(prev => prev.filter((_, i) => i !== index));
  const updateQty = (index, delta) => setCart(prev => prev.map((item, i) => i === index ? { ...item, qty: Math.max(1, item.qty + delta) } : item));
  const cartCount = cart.reduce((a, i) => a + i.qty, 0);

  return (
    <div className="min-h-screen bg-white text-gray-900">
      <Navbar page={page} go={go} cartCount={cartCount} />

      {/* Quick nav indicator */}
      <div className="bg-gray-50 border-b border-gray-100 px-8 py-1.5 flex items-center justify-between">
        <p className="text-[11px] text-gray-400">WIREFRAME PROTOTYPE — Propuesta B (E-commerce) — <span className="font-medium text-gray-600">{page.charAt(0).toUpperCase() + page.slice(1)}</span></p>
        <div className="flex gap-1">
          {Object.entries(PAGES).map(([key, val]) => (
            <button key={val} onClick={() => go(val)} className={`text-[10px] px-2 py-0.5 rounded-md transition-colors ${page === val ? "bg-gray-900 text-white" : "bg-white border border-gray-200 text-gray-500 hover:bg-gray-50"}`}>
              {key.charAt(0) + key.slice(1).toLowerCase()}
            </button>
          ))}
        </div>
      </div>

      {page === PAGES.INICIO && <PgInicio go={go} />}
      {page === PAGES.SERVICIOS && <PgServicios go={go} openModal={setModal} />}
      {page === PAGES.TIENDA && <PgTienda go={go} addToCart={addToCart} />}
      {page === PAGES.PRODUCTO && <PgProducto product={selectedProduct} go={go} addToCart={addToCart} />}
      {page === PAGES.CARRITO && <PgCarrito cart={cart} go={go} removeFromCart={removeFromCart} updateQty={updateQty} />}
      {page === PAGES.CHECKOUT && <PgCheckout cart={cart} go={go} />}
      {page === PAGES.NOSOTROS && <PgNosotros go={go} />}
      {page === PAGES.CONTACTO && <PgContacto />}

      <Footer go={go} />
      {modal && <ServiceModal name={modal} onClose={() => setModal(null)} go={go} />}
    </div>
  );
}
