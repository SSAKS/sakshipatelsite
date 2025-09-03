import React from 'react'
import { siteMeta } from '../data'

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-6">
      <div className="max-w-6xl mx-auto text-center">
        <p>&copy; {new Date().getFullYear()} {siteMeta.name}. All rights reserved.</p>
        <p className="text-sm mt-2">Made with ❤️ using React & Tailwind CSS</p>
      </div>
    </footer>
  )
}

export default Footer