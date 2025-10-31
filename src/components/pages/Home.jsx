import React from 'react'
import Layout from '../common/Layout'
import Hero from '../common/Hero'
import Skills from '../common/Skills'
import About from '../common/About'

const Home = () => {
  return (
    <Layout>
      <Hero />
      <About />
      <Skills />
    </Layout>
  )
}

export default Home