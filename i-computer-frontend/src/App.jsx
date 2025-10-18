import { useState } from 'react'
import './App.css'
import ProductCard from './components/productCard'

function App() {

  return (
    <>
     <ProductCard name="Laptop" price="100,0000" img="https://picsum.photos/id/3/200/300"></ProductCard>
     <ProductCard name="Phone" price="90,000" img="https://picsum.photos/id/7/200/300"></ProductCard>
    </>
  )
}

export default App
