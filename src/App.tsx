import { Activity, Bell, ChartNoAxesCombined, ChevronDown, CircleHelp, FlaskConical, LayoutDashboard, LockKeyhole, Settings, ShieldCheck, BrainCircuit } from "lucide-react";

const sections = [
  { label: "Gráficos", icon: ChartNoAxesCombined },
  { label: "Estado de las cuentas", icon: Activity },
  { label: "Laboratorio de mercados", icon: FlaskConical },
  { label: "Centro de inteligencia", icon: BrainCircuit },
  { label: "Configuración personalizada", icon: Settings },
  { label: "Estado operativo", icon: LayoutDashboard },
  { label: "Estado de protección", icon: ShieldCheck }
];

export default function App() {
  return (
    <main className="shell">
      <aside className="sidebar">
        <div className="brand">
          <span className="brand-symbol">A</span>
          <span><b>AUR.</b><strong>OS</strong></span>
        </div>
        <div className="private-label"><LockKeyhole size={14}/> ESPACIO PRIVADO</div>
        <nav>
          {sections.map(({ label, icon: Icon }, index) => (
            <button className={`nav-item ${index === 0 ? "selected" : ""}`} key={label}>
              <Icon size={18}/><span>{label}</span>
            </button>
          ))}
        </nav>
        <div className="sidebar-bottom">POWER BY OSCAR BERNAL</div>
      </aside>

      <section className="workspace">
        <header className="topbar">
          <span className="eyebrow">PLATAFORMA DE INTELIGENCIA</span>
          <div className="top-actions">
            <button className="icon-button" aria-label="Ayuda"><CircleHelp/></button>
            <button className="icon-button" aria-label="Notificaciones"><Bell/></button>
            <button className="profile">Perfil 1 <ChevronDown size={15}/></button>
          </div>
        </header>

        <div className="content">
          <div className="welcome">
            <div>
              <span className="eyebrow">SISTEMA AUR.OS</span>
              <h1>Centro de control</h1>
              <p>Bienvenido a tu espacio privado.</p>
            </div>
            <span className="status"><i/> INTERFAZ INICIAL</span>
          </div>

          <section className="capital">
            <span className="eyebrow">CAPITAL TOTAL</span>
            <div className="capital-value">— <ChevronDown size={20}/></div>
            <p>Esperando conexión segura con las cuentas.</p>
          </section>

          <div className="section-heading">
            <h2>Panel de control</h2>
            <span>Vista inicial</span>
          </div>
          <div className="cards">
            <article className="info-card">
              <Activity/><h3>Estado de las cuentas</h3>
              <p>La conexión con MT5 estará disponible al integrar el servidor.</p>
            </article>
            <article className="info-card">
              <FlaskConical/><h3>Laboratorio de mercados</h3>
              <p>Espacio preparado para el aprendizaje y las pruebas aisladas.</p>
            </article>
            <article className="info-card">
              <BrainCircuit/><h3>Centro de inteligencia</h3>
              <p>Panel inicial para los servicios de análisis de AUR.OS.</p>
            </article>
          </div>
          <p className="notice">Prototipo visual inicial. No hay cuentas conectadas ni operaciones reales habilitadas.</p>
        </div>
      </section>
    </main>
  );
}
