import React from 'react'
import { data } from './mockData'
import { MdChevronLeft, MdChevronRight } from 'react-icons/md'

export const App = () => {
   
  const slideLeft =() =>{
    var slider = document.getElementById('slider');
    slider.scrollLeft = slider.scrollLeft - 500;
  }
  const slideRight = () =>{
    var slider = document.getElementById('slider');
    slider.scrollLeft = slider.scrollLeft + 500;
  }


  return (
    <>
      <img className='w-full h-[440px] object-cover' src="https://images.unsplash.com/photo-1501785888041-af3ef285b470" alt="" />
      <div className="relative flex items-center">

        <MdChevronLeft onClick={slideLeft} size={40} className="cursor-pointer z-10 opacity-50 hover:opacity-100" />

        <div
          id="slider"
          className="w-full overflow-x-scroll whitespace-nowrap scroll-smooth"
        >
          {data.map((item, index) => (
            <img
              key={index}
              className="w-[220px] h-[220px] inline-block p-2 cursor-pointer hover:scale-110 duration-300"
              src={item.img}
              alt=""
            />
          ))}
        </div>

        <MdChevronRight onClick={slideRight} size={40} className="cursor-pointer z-10 opacity-50 " />

      </div>
    </>
  )
}
