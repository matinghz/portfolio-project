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
    <div className='flex flex-col gap-30 max-md:gap-25 max-sm:gap-20 pb-10'>
      <HeroSection id='heroSection' />
      <MyServicesSection id='myServicesSection' />
      <MySkillsSection id='mySkillsSection' />
      <MyResumeSection id='myResumeSection' />
      <ProductsSection id='productsSection' />
      <FrequentlyQuestionsSection id='frequentlyQuestionsSection' />
      <AboutMeSection id='aboutMeSection' />
      <Footer id='footer' />
    </div>
  )
}

export default App
