import React from 'react'

function Props(p) {
  return (
    <>
    <div className=''>
        <div className='card p-4 w-[300px] border-1 shadow-2xl bg-white border-gray-100 rounded-2xl flex flex-col '>
      <img className='h-50 w-50 object-cover block mx-auto' src={p.image} alt="" />
      <h1 className='text-2xl font-bold pt-3'>{p.title}</h1>
      <p>{p.description}</p>
         </div>
    </div>
    </>
  )
}

export default Props
