import ProductSlider from '@/widgets/ProductManagement/productSlider.jsx'
import React from 'react'

const page = () => {
  const slides  = [
    { id: 1, content: 'Card 1 Content' },
    { id: 2, content: 'Card 2 Content' },
    { id: 3, content: 'Card 3 Content' },
    { id: 4, content: 'Card 4 Content' },
    { id: 5, content: 'Card 5 Content' },
    { id: 6, content: 'Card 6 Content' },
    { id: 7, content: 'Card 7 Content' },
    { id: 8, content: 'Card 8 Content' },
    { id: 9, content: 'Card 9 Content' },
  ]; 
  return (
    <div>
        <ProductSlider slides={slides}/>
    </div>
  )
}

export default page
