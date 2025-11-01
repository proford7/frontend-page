import React from 'react'

const GITHUB_URL = 'https://github.com/proford7'
let currentYear = new Date().getFullYear()

function Footer() {
 
  let links = {
    Abstract: ['Branches'],  
    Resources: ['Blog', 'Help Center', 
      'Release Notes', 
      'Status'],
    Community: ['Twitter', 'LinkedIn', 
      'Facebook', 
      'Dribbble', 'Podcast'], 
    Company: [
      'About Us', 
      'Careers',  
      'Legal'    
    ],
  }

  
  function makeLinks(items, styles = '') {
    
    return items.map((text) => {
      return (
        <li key={text} className={'mb-2 ' + styles}>
          <a 
            href={GITHUB_URL} 
            className="hover:underline"
          >
            {text}
          </a>
        </li>
      )
    })
  }

  
  return (
    <footer className="bg-black text-white py-20">
      <div className="max-w-7xl mx-auto px-6">
       
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
          <div className="footer-section">
            <h4 className="text-2xl font-bold mb-4">Abstract</h4>
            <ul>{makeLinks(links.Abstract)}</ul>
          </div>

          <div className="footer-section">
            <h4 className="text-2xl font-bold mb-4">Resources</h4>
            <ul>
              {links.Resources.map(name => (
                <li key={name} className="mb-2">
                  <a href={GITHUB_URL} className="hover:underline">
                    {name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

         
          <div className="footer-section">
            <h4 className="text-2xl font-bold mb-4">Community</h4>
            <ul>
              {makeLinks(links.Community)}
            </ul>
          </div>

          <div className="footer-section">
            <h4 className="text-2xl font-bold mb-4">Company</h4>
            <ul>
             
              {links.Company.map(name => {
                return (
                  <li key={name} className="mb-2">
                    <a 
                      href={GITHUB_URL}
                      className="hover:underline"
                    >{name}</a>
                  </li>
                )
              })}
            </ul>

           
            <div className="mt-8">
              <h5 className="font-bold">Contact Us</h5>
              <p>info@abstract.com</p>
            </div>
          </div>
        </div>

        
        <div className="mt-20 pt-10 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center space-x-2 mb-4">
            <i className="bx bxl-abstract bx-md"></i>
            <span className="font-bold text-xl">Abstract</span>
          </div>
          <p className="text-gray-400">Copyright {currentYear}</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer;