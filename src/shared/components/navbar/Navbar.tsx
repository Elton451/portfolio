import { useState } from 'react'
import { XIcon, GitBranchIcon, CheckCircleIcon, WarningDiamondIcon } from '@phosphor-icons/react'
import { cn } from '@shared/lib/utils'
import { NavLink } from 'react-router'

interface NavTab {
  id: string
  label: string
  path: string
  unsaved?: boolean
}

const DEFAULT_TABS: NavTab[] = [
  { id: 'home',     label: 'home.tsx',     path: '/' },
  { id: 'projects', label: 'projects.tsx', path: '/projects' },
  { id: 'blog',     label: 'blog.tsx',     path: '/blog' },
  { id: 'about',    label: 'about.tsx',    path: '/about', unsaved: true },
]

interface NavbarProps {
  tabs?: NavTab[]
}

export function Navbar({ tabs: initialTabs = DEFAULT_TABS }: NavbarProps) {
  const [tabs, setTabs]           = useState(initialTabs)
  const [activeId, setActiveId]   = useState(initialTabs.at(-1)?.id ?? '')

  function closeTab(e: React.MouseEvent, id: string) {
    e.stopPropagation()
    if (tabs.length <= 1) return
    const idx = tabs.findIndex(t => t.id === id)
    const next = tabs[idx === tabs.length - 1 ? idx - 1 : idx + 1]
    setTabs(prev => prev.filter(t => t.id !== id))
    if (activeId === id) setActiveId(next.id)
  }

  return (
    <nav className="w-full font-mono bg-[#181825] border-b border-[#313244] text-sm">
      {/* Tab bar */}
      <div className="flex items-stretch overflow-x-auto scrollbar-none h-8">
        {tabs.map(tab => (
          <NavLink
            key={tab.id}
            onClick={() => setActiveId(tab.id)}
						to={tab.path}
            className={cn(
              'flex items-center gap-1.5 px-3 border-r border-[#313244] whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-100',
              activeId === tab.id
                ? 'text-[#cdd6f4] bg-[#1e1e2e] border-t-2 border-t-[#89b4fa] pt-0.5'
                : 'text-[#6c7086] hover:text-[#cdd6f4] hover:bg-[#1e1e2e]',
            )}
          >
            {/* Modified indicator dot */}
            <span
              className={cn(
                'w-1.5 h-1.5 rounded-full shrink-0',
                tab.unsaved ? 'bg-[#f38ba8]' : 'bg-[#89b4fa]',
              )}
            />
            <span className="text-[#585b70]">~/</span>
            <span>{tab.label}</span>
            <span
              onClick={e => closeTab(e, tab.id)}
              className="ml-1 text-[10px] text-[#585b70] hover:text-[#f38ba8] hover:bg-[#313244] rounded px-0.5 leading-none flex items-center"
            >
              <XIcon size={10} />
            </span>
          </NavLink>
        ))}

        {/* Right-side hint */}
        <div className="ml-auto flex items-center px-3 text-[11px] text-[#585b70] shrink-0">
          Press ? for help
        </div>
      </div>

      {/* Status bar */}
      <div className="fixed bottom-0 w-full flex items-stretch h-[26px] text-[12px]">
        <span className="flex items-center gap-1.5 px-3 bg-[#89b4fa] text-[#1e1e2e] font-medium tracking-wide">
          NORMAL
        </span>
        <span className="flex items-center gap-1.5 px-3 bg-[#313244] text-[#cba6f7]">
          <GitBranchIcon size={12} /> main
        </span>
        <span className="flex items-center gap-1.5 px-3 bg-[#313244] text-[#a6e3a1]">
          <CheckCircleIcon size={12} /> 0
          <WarningDiamondIcon size={12} className="ml-1" /> 0
        </span>
        <div className="flex-1 bg-[#1e1e2e]" />
        <span className="flex items-center px-3 bg-[#313244] text-[#89b4fa]">
          {tabs.findIndex(t => t.id === activeId) + 1}:{tabs.length}
        </span>
        <span className="flex items-center px-3 bg-[#cba6f7] text-[#1e1e2e] font-medium">
          tsx
        </span>
      </div>
    </nav>
  )
}
