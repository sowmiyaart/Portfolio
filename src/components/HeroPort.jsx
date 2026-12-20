import React from 'react'
import Robot1 from './Robot1'
import { useNavigate } from 'react-router-dom'

function HeroPort() {
  const navigate = useNavigate();
  return (
    <div className='heroPort'>
      <div className='introText'>
        <h1 className="nameTitle">
          <span>H</span>
          <span>i</span>
          <span>,</span>
          <span>&nbsp;</span>
          <span>I</span>
          <span>'</span>
          <span>m</span>
          <span>&nbsp;</span>
          <span>S</span>
          <span>o</span>
          <span>w</span>
          <span>m</span>
          <span>i</span>
          <span>y</span>
          <span>a</span>
        </h1>
        <h2>A <span>developer</span> and tech enthusiast exploring the world of <span>Software Engineering</span> and <span>AI</span>.</h2>
        <h3>Just Click the Robot and Explore</h3>
      </div>
      <div className='robotArea'>
        <Robot1 onRobotClick={() =>{
          navigate('/about')
        }}/>
        <div className="robotHint">Click me!</div>
      </div>
    </div>
  )
}

export default HeroPort