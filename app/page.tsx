import Hero from './components/AboutMe/Hero'
import { LookingFor } from './components/LookingFor/LookingFor'
import { About } from './components/About/About'
import { Skills } from './components/Skills/Skills'
import { Experience } from './components/Experience/Experience'

const Page = () => {
  return (
    <>
      <Hero />
      <div className='border-b-1 border-gray-800'></div>
      <LookingFor />
      <div className='border-b-1 border-gray-800'></div>
      <About />
      <div className='border-b-1 border-gray-800'></div>
      <Skills />
      <div className='border-b-1 border-gray-800'></div>
      <Experience />
      <div className='border-b-1 border-gray-800'></div>
    </>
  )
}

export default Page
