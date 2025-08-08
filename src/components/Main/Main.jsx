import React, { useContext } from 'react'
import { assets } from '../../assets/assets'
import { Context } from '../../context/Context'

const Main = () => {

  const {onSent,recentPrompt,showResult,loading,resultData,setInput,input} = useContext(Context)

  return (
    <>
      <div className='width w-screen'>
        <div className='flex justify-between items-center w-[90%] p-[10px] gap-1'>
          <p className='text-2xl font-extrabold font-sans'>SuVerse</p>
          <img className='rounded-full w-12 mt-4 cursor-pointer fixed top-0 right-3' src={assets.user_icon} alt="" />
        </div>

        {!showResult
          ?<>
          <div>
        <div className=' max-w-[1200px] m-2 items-center justify-center'>
            <p1 className='ml-[50px] text-[50px] text-[#c4c7c5] p-[5px] font-bold'>Hey, Hii !</p1>
            <p className='para ml-[50px] text-[45px] text-[#a4969b] p-[5px] font-bold'>How can i help you today?</p>
          </div>
        </div>
        <div className='box gap-15 flex justify-center items-center mr-30 mt-1 p-[20px]'>
          <div className='boxes p-5 w-[200px] h-[200px] rounded bg-gray-200 relative cursor-pointer'>
            <p className='font-bold opacity-60 font-sans'>Suggest beautiful place to see on an upcoming road trip</p>
            <img src={assets.compass_icon} alt="" />
          </div>
          <div className='boxes p-5 w-[200px] h-[200px] rounded bg-gray-200 relative cursor-pointer'>
            <p className='font-bold opacity-60 font-sans'>Briefly summarize this concept:urban planning</p>
            <img src={assets.bulb_icon} alt="" />
          </div>
          <div className='boxes p-5 w-[200px] h-[200px] rounded bg-gray-200 relative cursor-pointer'>
            <p className='font-bold opacity-60 font-sans'>Brainstrom team bonding activities for our work retreat</p>
            <img src={assets.message_icon} alt="" />
          </div>
          <div className='boxes p-5 w-[200px] h-[200px] rounded bg-gray-200 relative cursor-pointer'>
            <p className='font-bold opacity-60 font-sans'>Improve the readability of the following code</p>
            <img src={assets.code_icon} alt="" />
          </div>
        </div>
          </>
          :<div className='resultBox'>
          <div className='result w-[80%]'>
          <div className="result-title flex items-center gap-2">
            <img className='w-12 rounded-2xl' src={assets.user_icon} alt="" />
            <p className='font-bold text-2xl'>{recentPrompt}</p>
          </div>
          <div className="result-data flex items-start mt-6">
            <img className='gemini w-12' src={assets.gemini_icon} alt="" />
            {loading?<div className='loader'>
              <hr />
              <hr />
              <hr />
            </div>:<p className='line text-[17px]' dangerouslySetInnerHTML={{ __html: resultData}}></p>
            }
          </div>
          </div>
          </div>
          }
        
        <div className='rightMargin flex justify-center items-center mr-30 mt-0'>
          <div className='sbox flex justify-between items-center w-[970px] bg-[#ffc15e] rounded-4xl mt-[250px]'>
            <div className='search p-3'>
              <input onChange={(e)=>setInput(e.target.value)} value={input} className='swidth w-[800px] pl-3 outline-none text-[20px]' type="text" placeholder='Enter a prompt here' />
            </div>
            <div className='sicon flex mr-4 gap-2'>
              <img className='w-6 cursor-pointer' src={assets.gallery_icon} alt="" />
              <img className='w-6 cursor-pointer' src={assets.mic_icon} alt="" />
              <img onClick={()=>onSent()} className='w-6 cursor-pointer' src={assets.send_icon} alt="" />
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Main
