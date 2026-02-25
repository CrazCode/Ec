import styles from './card2.module.css'

function Card2({categoryImage, categoryName, isActive}) {

  return (
    <>
    {/* {isActive ? 
                <div>
                  <div className={styles.card2_isActive}>
                    <img src={categoryImage} />
                    <p>{categoryName}</p>
                  </div>
                </div> 
                :
                <div>
                  <div className={styles.card2}>
                    <img src={categoryImage} />
                    <p>{categoryName}</p>
                  </div>
                </div>
    } */}
    <div>
      <div className={isActive ? styles.card2_isActive : styles.card2}>
        <img src={categoryImage} />
        <p>{categoryName}</p>
      </div>
    </div>
    </>
  )
}

export default Card2