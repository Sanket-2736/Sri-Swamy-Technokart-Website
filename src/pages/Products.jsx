import React from 'react'
import { products_header_image } from '../assets/constants'
import ProductsHeader from '../components/ProductsHeader'
import ProductTabs from '../components/ProductTabs'

function Products() {
  return (
    <div className='mt-16'>
      <ProductsHeader img={products_header_image} />
      <ProductTabs/>
    </div>
  )
}

export default Products