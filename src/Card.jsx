import React from 'react'
import "./CardStyle.css"
const Card = () => {
  return (
    <div>
        <div className = "Parent">
            <img className='PdtImg' src = "https://i.pinimg.com/736x/51/d3/76/51d376026510172d7d3607926f34564a.jpg"></img>
            <div className='Colors'>
                <div className='c1'>1</div>
                <div className='c2'>2</div>
                <div className='c3'>3</div>
            </div>
            <div className='PdtDes'>
                <div className="des">
                    <p>Lorem, ipsum.</p>
                </div>
                <div className="des">
                    <h1>Lorem, ipsum dolor.</h1>
                </div>
                <div className="des">
                    <p>Lorem ipsum dolor sit amet, consectetur adipisicing.</p>
                </div>
            </div>
            <div className='PdtOpt'></div>
            <div className='Price'></div>
            <div className='Options'></div>
        </div>
    </div>
  )
}

export default Card