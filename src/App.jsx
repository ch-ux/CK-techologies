import { useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Stats from './components/Stats'
import CourseGrid from './components/CourseGrid'
import FounderLab from './components/FounderLab'
import Testimonials from './components/Testimonials'
import FAQ from './components/FAQ'
import Contact from './components/Contact'
import LeadGenModal from './components/LeadGenModal'
import Footer from './components/Footer'

export default function App() {
  const [modalOpen, setModalOpen] = useState(false)
  const [selectedCourse, setSelectedCourse] = useState('')

  const openModal = (courseName) => {
    setSelectedCourse(courseName || '')
    setModalOpen(true)
  }

  return (
    <>
      <Navbar />
      <Hero onViewSyllabus={() => openModal('Machine Learning')} />
      <Stats />
      <CourseGrid onViewSyllabus={(name) => openModal(name)} />
      <Testimonials />
      <FounderLab />
      <FAQ />
      <Contact />
      <Footer />
      <LeadGenModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        courseName={selectedCourse}
      />
    </>
  )
}
