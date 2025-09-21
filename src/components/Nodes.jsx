import React, { useState } from 'react';
import { nodesArray } from '../components/nodesArray';

const Nodes = () => {
  const [activeCard, changeActiveCard] = useState(null);

  const activeClick = (index) => {
    changeActiveCard(index)
  }


  return (
    <div className="container mt-10 mb-3 mt70px position-relative">
      <div className="d-flex flex-wrap justify-content-start gap-4">
        {nodesArray.map((node, index) => (
          <div className={`${activeCard === index ? "active" : ""} card clip-bottom rounded-0 card-clip border-0 border-danger bg-transparent blur-filter-dark p-0`} key={index} onClick={() => changeActiveCard(index)} style={{width:"25rem"}}>
            <div className='img-bg'></div>
            <div className="img-wrapper bg-danger"><img src={node.img} style={{objectFit:"cover", height:"15rem"}} className="rounded-0 clip-top card-img-top border-bottom border-danger img-bg-red" alt="..." /></div>
            <div className="card-body">
              <h5 className="card-title">{node.name}</h5>
              <p className="card-text fs-6">{node.info}</p>
            </div>
            <ul className="list-group list-group-flush">
              <li className="list-group-item bg-transparent blur-filter border-0">Threat level: {node.threatLevel}</li>
              <li className="list-group-item bg-transparent blur-filter border-0">Status: {node.status}</li>
              <li className="list-group-item bg-transparent blur-filter border-0">Last detected: {node.lastDetected}</li>
              <li className="list-group-item bg-transparent blur-filter"></li>
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Nodes;
