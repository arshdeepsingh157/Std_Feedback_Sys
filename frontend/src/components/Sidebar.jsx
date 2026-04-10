import { LayoutDashboard, MessageSquarePlus, LineChart, Trophy, FileText, Settings, PanelLeftClose, PanelLeftOpen } from 'lucide-react'

const getIcon = (id) => {
  switch (id) {
    case 'dashboard': return <LayoutDashboard size={20} />
    case 'feedback': return <MessageSquarePlus size={20} />
    case 'reports': return <LineChart size={20} />
    case 'ranking': return <Trophy size={20} />
    case 'my-submissions': return <FileText size={20} />
    case 'profile-settings': return <Settings size={20} />
    default: return <LayoutDashboard size={20} />
  }
}

const Sidebar = ({ sections, activeSection, onSelectSection, collapsed, onToggle, mobileOpen }) => {
  return (
    <aside
      className={`fixed inset-y-0 left-0 z-30 mt-18 border-r border-[color:color-mix(in_oklab,var(--brand)_28%,white_72%)] bg-[var(--surface)/0.86] px-3 py-4 backdrop-blur-xl transition-all duration-300 md:sticky md:mt-0 md:h-[calc(100svh-72px)] ${
        collapsed ? 'w-[86px]' : 'w-72'
      } ${mobileOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}`}
    >
      <button
        type="button"
        onClick={onToggle}
        className="surface-soft mb-4 flex w-full items-center justify-center gap-2 rounded-xl border border-[color:color-mix(in_oklab,var(--brand)_32%,white_68%)] px-3 py-2.5 text-sm font-medium text-[var(--text-primary)] transition hover:bg-[var(--surface-2)] md:flex hidden"
        aria-label="Toggle sidebar"
      >
        {collapsed ? <PanelLeftOpen size={18} /> : <><PanelLeftClose size={18} /> <span>Collapse</span></>}
      </button>

      <nav className="space-y-2">
        {sections.map((section) => (
          <button
            key={section.id}
            type="button"
            onClick={() => onSelectSection(section.id)}
            className={`group flex w-full items-center gap-3 rounded-2xl px-3 py-3 text-left text-sm transition ${
              activeSection === section.id
                ? 'bg-gradient-to-r from-[var(--brand)] to-[var(--brand-2)] text-white shadow-[var(--soft-shadow)]'
                : 'surface-soft text-[var(--text-secondary)] hover:bg-[var(--surface-2)] hover:text-[var(--text-primary)] hover:shadow-sm'
            }`}
          >
            <span className={`grid h-8 w-8 place-items-center rounded-lg transition ${
                activeSection === section.id ? 'bg-white/20 text-white' : 'surface-deep text-[var(--brand)]'
            }`}>
              {getIcon(section.id)}
            </span>
            {!collapsed && <span className="font-semibold">{section.label}</span>}
          </button>
        ))}
      </nav>
    </aside>
  )
}

export default Sidebar
