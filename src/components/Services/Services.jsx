import styles from './services.module.css'

function Services({text_h1, text_p, icon}) {
  return (
    <div className={styles.services}>
      <img src={icon} />
      <h2>{text_h1}</h2>
      <p>{text_p}</p>
    </div>
  )
}

export default Services