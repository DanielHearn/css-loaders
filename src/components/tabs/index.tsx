import React, {useState} from 'react';
import { FaChevronDown } from "react-icons/fa";
import './tabs.scss';

export type TabOption = {
  value: string,
  label: string
}

type TabItem = {
  id: string,
  name: string,
  content: React.ReactNode,
  // When options are given, the tab is a dropdown: its value picks which option's content is shown.
  options?: TabOption[],
  value?: string,
  onValueChange?: (value: string) => void,
}

type Props = {
  tabs: TabItem[]
}

export default function Tabs({
  tabs = []
} : Props) {
  // Only the id is kept, so the active tab's content always comes from the latest tabs passed in.
  const [activeId, setActiveId] = useState(tabs[0]?.id)
  const activeTab = tabs.find(tab => tab.id === activeId) || tabs[0]

  return (
    <div className="tabs_container">
      <div className="tabs">
        {tabs.map((tab) => {
          const isActive = tab.id === activeTab?.id ? 'active' : ''
          if (tab.options && tab.onValueChange) {
            return (
              <span className="tab_dropdown" key={tab.id}>
                <select
                  className={`tab tab_select ${isActive}`}
                  aria-label={tab.name}
                  value={tab.value}
                  onMouseDown={() => {setActiveId(tab.id)}}
                  // Lets keyboard users show the current choice without having to change it.
                  onKeyDown={(event) => {
                    if (event.key === 'Enter' || event.key === ' ') setActiveId(tab.id)
                  }}
                  onChange={(event) => {
                    setActiveId(tab.id)
                    tab.onValueChange?.(event.target.value)
                  }}
                >
                  {tab.options.map((option) => (
                    <option key={option.value} value={option.value}>{option.label}</option>
                  ))}
                </select>
                <FaChevronDown className="tab_dropdown_arrow" aria-hidden="true"/>
              </span>
            )
          }
          return (
            <button
              className={`tab ${isActive}`}
              key={tab.id}
              onClick={() => {setActiveId(tab.id)}}
              >
              {tab.name}
            </button>
          )
        })}
      </div>
      <div className="tabs_content">
        {activeTab?.content}
      </div>
    </div>
  )
}
