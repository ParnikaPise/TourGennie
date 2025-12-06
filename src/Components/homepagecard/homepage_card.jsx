import React from 'react'
import './homepage_card.css'

export default function Homepage_card({card_icon,title,subTitle}) {
  return (
    <div className='homepage-card'>
     <div className='homepage-card-icon'>{card_icon}</div>
     <h1 className='homepage-card-title'>{title}</h1>
     <h2 className='homepage-card-subTitle'>{subTitle}</h2>
    </div>
  )
}
