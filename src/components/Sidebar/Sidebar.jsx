import React, { useState } from 'react'
import {assets} from '../../assets/assets'
import { useContext } from 'react'
import { Context } from '../../context/Context'

const Sidebar = () => {

  const [extended,setExtended] = useState(false)
  const {onSent,prevPrompts,setRecentPrompt,newChat} = useContext(Context)

  const loadPrompt = async (prompt) => {
    setRecentPrompt(prompt)
    await onSent(prompt)
  }

  return (
    <>
    <div className='sidebar min-h-[100vh] inline-flex justify-between flex-col bg-amber-100'>
      <div className='h-[20vh] w-auto'>
        <img onClick={()=>setExtended(prev=>!prev)} className='items-start w-8 ml-2 p-1 pt-5 cursor-pointer' src={assets.menu_icon} alt="" />
        <div onClick={()=>newChat()} className='flex justify-center items-center rounded-4xl ml-4 mt-10 h-10 w-auto mr-4 bg-amber-200 cursor-pointer'>
          <img className='plus w-6 h-8 p-1' src={assets.plus_icon} alt="" />
          {extended?<p className='font-semibold opacity-40 p-1 pr-2'>New Chat</p>:null}
        </div>
        {extended?
        <div className=' mt-5 ml-4'>
          <p className='font-semibold'>Recent</p>
          {prevPrompts.map((item,index)=>{
            return (
              <div onClick={()=>loadPrompt(item)} className='flex m-1 gap-1 items-center mr-4 w-[135px] rounded-4xl p-2 hover:bg-amber-200 cursor-pointer'>
          <img className='w-5' src={assets.message_icon} alt="" />
          <p className='text-[14px]'>{item.slice(0,13)}...</p>
        </div>
            )
          })}
        </div>:null}
        
      </div>
      <div className='shight h-[10vh] pb-5 mb-5 fixed bottom-0'>
        <div className='flex justify-between gap-2 items-center ml-1 mr-1 p-1 pb-3 cursor-pointer rounded-3xl w-auto h-[35px] hover:bg-amber-200'>
          <img className='w-5 h-5 mt-2 ml-2' src={assets.question_icon} alt="" />
          {extended?<p className='font-semibold mt-2 mr-19'>Help</p>:null}
        </div>
        <div className='flex justify-between items-center ml-1 mr-1 p-1 pb-3 cursor-pointer rounded-3xl w-auto h-[35px] hover:bg-amber-200'>
          <img className='w-5 h-5 mt-2 ml-2' src={assets.history_icon} alt="" />
          {extended?<p className='font-semibold mt-2 mr-16'>Achive</p>:null}
        </div>
        <div className='flex justify-between items-center ml-1 mr-1 p-1 pb-3 cursor-pointer rounded-3xl w-auto h-[35px] hover:bg-amber-200'>
          <img className='w-5 h-5 mt-2 ml-2' src={assets.setting_icon} alt="" />
          {extended?<p className='font-semibold mt-2 mr-14'>Settings</p>:null}
        </div>
      </div>
    </div>
    </>
  )
}

export default Sidebar
