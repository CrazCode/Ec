import styles from './hero.module.css'


function Hero() {
  return (
    <div className={styles.main}>
      <div>
        <p>Categories</p>
        <h1>Enhance Your <br/> Music Experience</h1>
        <div className={styles.time}>
          <div>05 <span>Days</span></div>
          <div>23 <span>Hours</span></div>
          <div>59 <span>Minutes</span></div>
          <div>35 <span>Seconds</span></div>
        </div>
        <button>Buy Now</button>
      </div>
      <div>
        <img src='src/assets/images/hero2.png'/>
        <div className={styles.radial_bkgrnd}></div>
      </div>
    </div>
  )
}

export default Hero