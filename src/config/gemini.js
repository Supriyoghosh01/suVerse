

import axios from 'axios';
import React from 'react'

const gemini = async(prompt) => {

    const response = await axios({
      url:"https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key= AIzaSyD0lUVFWkJU-N_9gs29L-SRPsWykBKywI8",
      method:"post",
      data:{
    "contents": [
      {
        "parts": [
          {
            "text": prompt
          }
        ]
      }
    ]
  }
    })
    console.log(response['data']['candidates'][0]['content']['parts'][0]['text']);
    return(response['data']['candidates'][0]['content']['parts'][0]['text']);
    
    
  }


export default gemini
