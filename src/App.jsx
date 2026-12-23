import { useState } from 'react'
import myAvtar from './assets/myAvtar.png'

function App() {

  return (
    <div className='w-full h-screen relative overflow-x-clip'>
    <div className='w-full bg-gray-500/50 flex justify-center content-center gap-8 p-4 font-bold text-white text-lg fixed top-0 z-50 backdrop-blur-sm'>
        <a href="#Home">Home</a>
        <a href="#About">About</a>
        <a href="#Contact">Contact</a>
      </div>
      <div className='w-full h-full bg-purple-600 relative' id='Home'>
        <div className='w-auto h-auto inline-block absolute left-15 top-1/3 p-4 rounded-3xl'>
          <h1 className='text-7xl pb-6 font-isometra text-white'>Shreyas Bhujbal</h1>
          <p className='text-2xl text-center font-rubik font-bold uppercase text-white tracking-wider'>Final Year Student | Full Stack Web Devloper</p>
        </div>
        <div className='w-150 h-155 bg-center bg-cover absolute bottom-0 right-7' style={{ backgroundImage: `url(${myAvtar})`}}>
        </div>
      </div>
      <div className='w-full h-auto bg-purple-600 px-6 flex gap-4 flex-wrap scroll-mt-20' id='About'>
        <div className='bg-white w-1/2 h-[55%] inline-block p-4 rounded-md flex-1'>
          <h3 className='font-isometra p-2 text-lg'>Education</h3>
          <hr className='my-2 border-t-2 border-dashed'/>
          <ul className='font-bold pl-8 font-rubik list-disc'>
            <li>01/Bachelor's Degree<br/>B.E. - Computer Science & Engineering<br/>Dr. Rajendra Gode Institute of Technology & Research, Amravati &bull; 2023 - 2027<br/>CGPA : 6.00</li>
            <hr/>
            <li>02/Higher Secondary<br/>HSC - Science<br/>Smt. Narsamma Arts,Commerce & Science Collage, Amravati &bull; 2023<br/>Percentage : 67.17&#37;</li>
            <hr/>
            <li>03/Secondary Education<br/>SSC - General<br/>Saraswati Vidyalaya, Amravati &bull; 2021<br/>Percentage : 85&#37;</li>
          </ul>
        </div>
          <div className='bg-white w-1/2 h-[55%] inline-block p-4 rounded-md flex-1'>
          <h3 className='font-isometra p-2 text-lg'>Skills</h3>
          <hr className='my-2 border-t-2 border-dashed'/>
          <ul className='font-bold pl-8 font-rubik list-disc'>
            <li>01/Frontend Devlopment
            <ul className='flex gap-2 py-2'>
              <li className='bg-red-300 px-2 py-1 rounded-full'>HTML5</li>
              <li className='bg-red-300 px-2 py-1 rounded-full'>CSS3</li>
              <li className='bg-red-300 px-2 py-1 rounded-full'>JavaScript</li>
              <li className='bg-red-300 px-2 py-1 rounded-full'>React.js</li>
              <li className='bg-red-300 px-2 py-1 rounded-full'>Tailwind CSS</li>
              </ul>
              </li>
             <li>02/Backend Devlopment
            <ul className='flex gap-2 py-2'>
              <li className='bg-red-300 px-2 py-1 rounded-full'>Python</li>
              <li className='bg-red-300 px-2 py-1 rounded-full'>Django</li>
              <li className='bg-red-300 px-2 py-1 rounded-full'>REST APIs</li>
              </ul>
              </li>
               <li>03/Database
            <ul className='flex gap-2 py-2'>
              <li className='bg-red-300 px-2 py-1 rounded-full'>MySQL</li>
              <li className='bg-red-300 px-2 py-1 rounded-full'>SQLite</li>
              </ul>
              </li>
               <li>04/Tools and Tachnologies
            <ul className='flex gap-2 py-2'>
              <li className='bg-red-300 px-2 py-1 rounded-full'>Git</li>
              <li className='bg-red-300 px-2 py-1 rounded-full'>GitHub</li>
              <li className='bg-red-300 px-2 py-1 rounded-full'>VS Code</li>
              <li className='bg-red-300 px-2 py-1 rounded-full'>Postmen</li>
              </ul>
              </li>
          </ul>
        </div>
          <div className='w-full h-[50%] bg-white basis-full rounded-md p-4 '>
            <h3 className='font-isometra p-2 text-lg'>Projects</h3>
            <hr className='my-2 border-t-2 border-dashed'/>
            <div className='flex gap-4'>
              <div className='w-1/3 h-50 bg-blue-300 rounded-md font-rubik font-bold p-4 relative'>
              <h5 className='text-lg font-mono'>E-Commerce Website</h5>
              <p>A responsive shopping platform with product browsing and cart functionaliy.</p>
              <ul className='font-rubik font-bold py-2 flex gap-2'>
                <li className='bg-red-300 px-2 py-1 rounded-full'>React</li>
                <li className='bg-red-300 px-2 py-1 rounded-full'>Tailwind</li>
                <li className='bg-red-300 px-2 py-1 rounded-full'>JavaScript</li>
              </ul>
              <ul className='font-rubik font-bold py-2 flex gap-2 absolute bottom-0'>
                <li className=' px-2 py-1'><a href="#">GitHub &#8599;</a></li>
                <li className=' px-2 py-1'><a href="#">Live Demo &#8599;</a></li>
              </ul>
            </div>
            <div className='w-1/3 h-50 bg-blue-300 rounded-md font-rubik font-bold p-4 relative'>
              <h5 className='text-lg font-mono'>E-Commerce Website</h5>
              <p>A responsive shopping platform with product browsing and cart functionaliy.</p>
              <ul className='font-rubik font-bold py-2 flex gap-2'>
                <li className='bg-red-300 px-2 py-1 rounded-full'>React</li>
                <li className='bg-red-300 px-2 py-1 rounded-full'>Tailwind</li>
                <li className='bg-red-300 px-2 py-1 rounded-full'>JavaScript</li>
              </ul>
              <ul className='font-rubik font-bold py-2 flex gap-2 absolute bottom-0'>
                <li className=' px-2 py-1'><a href="#">GitHub &#8599;</a></li>
                <li className=' px-2 py-1'><a href="#">Live Demo &#8599;</a></li>
              </ul>
            </div>
            <div className='w-1/3 h-50 bg-blue-300 rounded-md font-rubik font-bold p-4 relative'>
              <h5 className='text-lg font-mono'>E-Commerce Website</h5>
              <p>A responsive shopping platform with product browsing and cart functionaliy.</p>
              <ul className='font-rubik font-bold py-2 flex gap-2'>
                <li className='bg-red-300 px-2 py-1 rounded-full'>React</li>
                <li className='bg-red-300 px-2 py-1 rounded-full'>Tailwind</li>
                <li className='bg-red-300 px-2 py-1 rounded-full'>JavaScript</li>
              </ul>
              <ul className='font-rubik font-bold py-2 flex gap-2 absolute bottom-0'>
                <li className=' px-2 py-1'><a href="#">GitHub &#8599;</a></li>
                <li className=' px-2 py-1'><a href="#">Live Demo &#8599;</a></li>
              </ul>
            </div>
            </div>
          </div>
            <br/>
        </div>
        <div className='w-full bg-black p-4 text-white' id='Contact'>
          <h1 className='font-isometra text-xl p-2'>Let's Connect.</h1>
          <hr className='my-2 mx-auto border-t-4 border-dashed border-white'/>
          <p className='pl-4'>Have a project in mind or an opportunity to discuss?<br/>Feel free to reach out.</p>
          <ul className='font-rubik font-bold py-4 flex gap-2 pl-2'>
                <li className=' px-2 py-1'><a href="#">GitHub &#8599;</a></li>
                <li className=' px-2 py-1'><a href="#">Linkedin &#8599;</a></li>
                <li className=' px-2 py-1'><a href="#">Email &#8599;</a></li>
          </ul>
          <hr className='my-5'/>
          <div className='w-full flex justify-between pt-4 px-4 font-medium text-gray-400'>
            <p>&copy; 2026 Shreyas Bhujbal</p>
            <p>Designed & Built by Me.</p>
          </div>
        </div>
      </div>
  )
}

export default App
