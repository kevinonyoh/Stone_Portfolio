import React from 'react'

const ContainerWidth = ({children}) => {
  return (
    <div  style={{"--containerWidth": "1280px"}}  className='w-full  mx-auto containerWidth px-4'>
      {children}
    </div>
  )
}

export default ContainerWidth
