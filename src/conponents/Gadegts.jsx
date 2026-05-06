import React from 'react'
import { gadgets } from './About.js'

const Gadegts = () => {
  return (
    <div>
      <h4 className='text-center text-primary mt-4'>
        <i className="fa-solid fa-bell text"></i> AMAZING GADGETS <i className="fa-solid fa-bell text"></i>
      </h4>

      <div className="container mt-3">
        <div className="row">
          {gadgets.map((g, i) => (
            <div className="col-md-3 mb-3" key={i}>
              <div className="card customCard p-3" style={{ width: "100%" }}>
              
                <div className="card-body">
                    <img 
                src={g.image}
                  className=" customImggadet " 
                  alt="gadget" 

                />
                  <h5 className="card-title text-primary mt-2">{g.name}</h5>
                  <p className="card-text">{g.use}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Gadegts