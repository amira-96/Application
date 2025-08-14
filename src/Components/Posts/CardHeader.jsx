import React from 'react'
import userphoto from '/src/assets/userphoto.jpg'
// import userphoto from '../assets/userphoto.jpg'


export default function CardHeader(avatar,header,subheader) {
  return (
                    <div className="flex">
                    <img onError={(e)=>e.target.src=userphoto}   className=" rounded-full w-10 h-10 mr-3" src={avatar} alt/>
                    <div>
                        <h3 className="text-md font-semibold ">{header}</h3>
                        <p className="text-xs text-gray-500">{subheader}</p>
                    </div>
                </div>
          
  )
}
