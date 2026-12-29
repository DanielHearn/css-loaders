
import React, {useState} from 'react';
import './mobileNav.scss';

type TabItem = {
  icon: React.ReactNode,
  id: string,
  name: string,
  content: React.ReactNode
}

type Props = {
  tabs: TabItem[],
  defaultTab?: TabItem | null
}

export default function MobileNav({
  tabs,
  defaultTab = null
} : Props) {
  // Only the id is kept, so the active tab's content always comes from the latest tabs passed in.
  const [activeId, setActiveId] = useState((defaultTab || tabs[0]).id)
  const activeTab = tabs.find(tab => tab.id === activeId) || tabs[0]

  return (
    <div className="mobile_nav_container">
      <div className="mobile_nav_content">
        {activeTab.content}
      </div>
      <div className="mobile_nav_tabs">
        {tabs.map((tab) => {
          return (
            <button 
              className={`mobile_nav_tab ${tab.id === activeTab.id ? 'active' : ''}`}
              key={tab.id}
              onClick={() => {setActiveId(tab.id)}}
              >
              <div className="mobile_nav_tab_icon">
                {tab.icon}
              </div>
              <p className="mobile_nav_tab_name">
                {tab.name}
              </p>
            </button>
          )
        })}
      </div>
    </div>
  )
}