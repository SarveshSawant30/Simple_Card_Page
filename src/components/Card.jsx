import React from 'react'

const Card = (props) => {

  return (
   <div className='card'>
      <img src={props.img} alt="nachooooooo" />
      <h2 className="">{props.nam}</h2>
      <h4 id="role">{props.role}</h4>
      <p>{props.desc}</p>
      
       <div className='tags'>
          <div>project</div>
          <div>following</div>
          <div>follower</div>
        </div>
    
         <div className='num'>
          <div>{props.pro}</div>
          <div>{props.fol}</div>
          <div>{props.foll}</div>
        </div>

        <section className='btn'>
          <div>
            <button id='bt1'>Follow</button>
          </div>
          <div>
            <button id='bt2'>Hire Me</button>
          </div>
          
        </section>
      </div>
  )
}

export default Card