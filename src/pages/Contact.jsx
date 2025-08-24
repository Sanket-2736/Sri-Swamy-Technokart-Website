import React from 'react'
import ContactHeader from '../components/ContactHeader'
import { products_header_image } from "../assets/constants";
import ContactForm from '../components/ContactForm';

function Contact() {
  return (
    <div className='mt-16'>
        <ContactHeader img={products_header_image} />
        <ContactForm />
    </div>
  )
}

export default Contact