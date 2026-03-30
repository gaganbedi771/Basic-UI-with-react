import React from 'react'
import LeftContent from './LeftContent'
import RightContent from './RightContent'

const Main = (props) => {
  return (
    <div className='flex justify-between h-[80vh] py-10 px-18'>

      <LeftContent></LeftContent>
      <RightContent users={props.users}></RightContent>
    </div>
  )
}

export default Main