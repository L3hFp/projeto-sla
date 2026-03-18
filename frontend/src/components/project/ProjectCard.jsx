import styles from './ProjectCard.module.css'
import { BsPencil, BsFillTrashFill } from 'react-icons/bs'

function ProjectCard({ id, name, budget, category, handleRemove}) {
  return (
   <div className={styles.project_card}>
    <h4>{name}</h4>
    <p>
      <span>orçamento:</span> R${budget}
    </p>
    <p className={styles.category_text}>
      <span></span> {category}
    </p>
    <div>
      <p>editar</p>
      <p>remover</p>
    </div>
   </div>
  )
}

export default ProjectCard
