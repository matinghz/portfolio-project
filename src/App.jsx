import './App.css'
import { HeroSection } from './components/sections/HeroSection'
import { MyServicesSection } from './components/sections/MyServicesSection'
import { MySkillsSection } from './components/sections/MySkillsSection'
import { FrequentlyQuestionsSection } from './components/sections/FrequentlyQuestionsSection'
import { AboutMeSection } from './components/sections/AboutMeSection';
import { Footer } from './components/layout/Footer';
import { ProductsSection } from './components/sections/ProductsSection'
import { MyResumeSection } from './components/sections/MyResumeSection'
function App() {

  return (
    <div className='flex flex-col gap-30 pb-10'>
      <HeroSection />
      <MyServicesSection />
      <MySkillsSection />
      <MyResumeSection />
      <ProductsSection />
      <FrequentlyQuestionsSection />
      <AboutMeSection />
      <Footer />
    </div>
  )
}

export default App
