import React from 'react'

const RightCardContext = ({user,id}) => {
  return (
     <div className="p-6 absolute inset-0 h-full w-full flex flex-col justify-between ">
        <h2 className="bg-white/80 font-bold text-xl rounded-full h-10 w-10 flex justify-center items-center">
          {id+1}
        </h2>
        <div className="text-white/80 text-lg font-medium mt-25">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Ad
          cupiditate, nostrum laborum distinctio adipisci et!
        </div>
        <div className=" flex justify-center items-center">
          <button className="bg-blue-200 rounded-2xl px-4 py-1 text-white font-bold tracking-widest ">
            {user.tag}
          </button>
          <button className="bg-blue-200 rounded-full px-4 py-1 mx-1 text-white font-bold">
            <i className="ri-arrow-right-line"></i>
          </button>
        </div>
      </div>
  )
}

export default RightCardContext