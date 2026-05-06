import React from "react";
import { timeline } from "./About";

const OtherContent = () => {
  return (
    <div>
      <div className="container  mt-3 mb-3">
        <div className="d-flex justify-content-center flex-wrap gap-4 ">

          {/*  */}
          <div className="col-6 col-sm-12 ">
            <div className="card card2">
              {timeline.map((t, i) => (
                <div className="card-body">
                  <p>{t.year} <span>{t.event}</span></p>
                </div>
              ))}

            </div>
          </div>


          <div class=" col-6 col-sm-12">
            <div className="card card2">
              {timeline.map((t, i) => (
                <div className="card-body">
                  <p>{t.year} <span>{t.event}</span></p>
                </div>
              ))}

            </div>
          </div>

          {/*  */}
          <div class=" col-6 col-sm-12">
            <div className="card card2">
              {timeline.map((t, i) => (
                <div className="card-body">
                  <p>{t.year} <span>{t.event}</span></p>
                </div>
              ))}

            </div>



          </div>

          {/*  */}
        </div>
      </div>
    </div>
  );
};

export default OtherContent;
