import React from 'react'

const Gallary = () => {
  return (
    <div>
      <div className="container-fluid">
        <h6 className='text-white bg-secondary p-2 rounded'>ImageGallary:</h6>
        <div className="row d-flex justify-content-between">
          <div className="col-3">
            <div className="card bg-card " >
              <div className="card-body   customImg ">

              </div>
            </div>

          </div>
           <div className="col-3">
            <div className="card bg-card customImg ">
              <div className="card-body   customImg ">

              </div>
            </div>

          </div>
           <div className="col-3">
            <div className="card bg-card ">
              <div className="card-body   customImg ">

              </div>
            </div>

          </div>
           <div className="col-3">
            <div className="card bg-card ">
              <div className="card-body   customImg ">

              </div>
            </div>

          </div>


        </div>
      </div>

    </div>
  )
}

export default Gallary
