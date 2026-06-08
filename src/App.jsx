import { useState } from 'react'
import { syllabusData } from './data/syllabus'
import Header from './components/Header'
import UnitSidebar from './components/UnitSidebar'
import TopicPanel from './components/TopicPanel'
import SubtopicPanel from './components/SubtopicPanel'
import ContentPanel from './components/ContentPanel'
import MobileNav from './components/MobileNav'
import './App.css'

export default function App() {
  const [activeUnit, setActiveUnit] = useState(syllabusData[0])
  const [activeTopic, setActiveTopic] = useState(syllabusData[0].topics[0])
  const [activeSubtopic, setActiveSubtopic] = useState(syllabusData[0].topics[0].subtopics[0])
  const [mobileTab, setMobileTab] = useState('units') // units | topics | subtopics | content

  const handleUnitSelect = (unit) => {
    setActiveUnit(unit)
    setActiveTopic(unit.topics[0])
    setActiveSubtopic(unit.topics[0].subtopics[0])
    setMobileTab('topics')
  }

  const handleTopicSelect = (topic) => {
    setActiveTopic(topic)
    setActiveSubtopic(topic.subtopics[0])
    setMobileTab('subtopics')
  }

  const handleSubtopicSelect = (subtopic) => {
    setActiveSubtopic(subtopic)
    setMobileTab('content')
  }

  return (
    <div className="app-layout">
      <Header />

      {/* Mobile bottom tab bar */}
      <MobileNav
        mobileTab={mobileTab}
        onTabChange={setMobileTab}
        activeUnit={activeUnit}
      />

      <div className="main-layout">
        {/* COLUMN 1 — Units */}
        <div className={`col-wrap ${mobileTab === 'units' ? 'mobile-show' : 'mobile-hide'}`}>
          <UnitSidebar
            units={syllabusData}
            activeUnit={activeUnit}
            onSelect={handleUnitSelect}
          />
        </div>

        {/* COLUMN 2 — Topics (Title) */}
        <div className={`col-wrap ${mobileTab === 'topics' ? 'mobile-show' : 'mobile-hide'}`}>
          <TopicPanel
            allTopics={activeUnit.topics}
            activeTopic={activeTopic}
            onTopicSelect={handleTopicSelect}
            unitColor={activeUnit.color}
          />
        </div>

        {/* COLUMN 3 — Subtopics */}
        <div className={`col-wrap ${mobileTab === 'subtopics' ? 'mobile-show' : 'mobile-hide'}`}>
          <SubtopicPanel
            subtopics={activeTopic?.subtopics || []}
            activeSubtopic={activeSubtopic}
            onSelect={handleSubtopicSelect}
            unitColor={activeUnit.color}
          />
        </div>

        {/* COLUMN 4 — Content */}
        <div className={`col-wrap ${mobileTab === 'content' ? 'mobile-show' : 'mobile-hide'}`}>
          <ContentPanel
            content={activeSubtopic?.content}
            unitColor={activeUnit.color}
          />
        </div>
      </div>
    </div>
  )
}
