import React from "react";
import { mainCharacters } from "./About.js";
import img from "../assets/img3.jpg";

const Info = () => {
  return (
    <div>
      <div className="conatiner-fluid ">
        <h6 className="text-white bg-secondary rounded p-2 m-2">Charaters:</h6>
        <div className="row m-2 d-flex justify-content-between">
          {mainCharacters.map((char, i) => (
            <div className="card" style={{ width: "18rem" }}>
              <img src={img} className="card-img-top" alt="..." />
              <div className="card-body">
                <h5 className="card-title">{char.name}</h5>
              </div>
              <ul className="list-group list-group-flush">
                {char.traits.map((r) => (
                  <li className="list-group-item">{r}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Info;
