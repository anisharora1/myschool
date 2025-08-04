import React from 'react'
import image6 from "../assets/image6.png"

const ProgramCard = () => {
  return (
    <div class="flex flex-col bg-white shadow-sm border border-slate-200 rounded-lg my-6 w-96">
  <div class="m-2.5 overflow-hidden rounded-md h-80 flex justify-center items-center">
    <img class="w-full h-full object-cover" src={image6} alt="profile-picture" />
  </div>
  <div class="p-6 text-center">
    <h4 class="mb-1 text-xl font-semibold text-slate-800">
      Preschool (2- 3 Years)
    </h4>
  </div>
</div>
  )
}

export default ProgramCard