import Modal from "./Modal"
import { useState } from "react"

function ProjectCard({src,h3,p}) {
  const[showModal,setShowModal]=useState(false)
  return (
          <div >
          <img className="hover" src={src} alt={`${h3} logo`} />
          <h3>{h3}</h3>
          <p>{p}</p>
          <button onClick={()=>setShowModal(true)}>myproject</button>
          {showModal && <Modal onClose={()=>setShowModal(false)}/>}
          </div>
  )
}

export default ProjectCard
