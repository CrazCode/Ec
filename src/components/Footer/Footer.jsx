import styles from './footer.module.css'

function Footer() {
  return (
    <div style={{display: 'flex', flexDirection: 'column', backgroundColor: 'black',
                 color: 'white', marginTop: '200px', gap: '20px'}}>
      <div className={styles.top}>
        <div className={styles.exclusive}>
          <h1>Exclusive</h1>
          <h2>Subscribe</h2>
          <form>
            <label>Get 10% off your first order</label>
            <div style={{display: 'flex'}}><input type="email" placeholder="Enter your E-mail"/><img src='src/assets/icons/footer-arrow.svg'/></div>
          </form>
        </div>
        <div className={styles.support}>
          <h1>Support</h1>
          <p>111 Hamzah Yusif, Damascus,<br/>DS 1717, Syria.</p>
          <p>hamzayusif@gmail.com</p>
          <p>+963-999-888-777</p>
        </div>
        <div className={styles.account}>
          <h1>Account</h1>
          <p>My Account</p>
          <p>Login / Register</p>
          <p>Cart</p>
          <p>Wishlist</p>
          <p>Shop</p>
        </div>
        <div className={styles.quick_link}>
          <h1>Quick Link</h1>
          <p>Privacy Policy</p>
          <p>Terms of Use</p>
          <p>FAQ</p>
          <p>Contact</p>
        </div>
        <div className={styles.download_app}>
          <h1>Download App</h1>
          <div style={{display: 'flex', flexDirection: 'column', gap: '20px'}}>
            <p>Save $3 with app new user only</p>
            <div style={{display:'flex', flexDirection: 'row', justifyContent:'space-between', marginBottom:'20px'}}>
              <img src='src/assets/images/footer-qr.png'/>
              <div style={{display:'flex', flexDirection: 'column', gap: '10px'}}>
                <img src='src/assets/images/googleplay-logo.png'/>
                <img src='src/assets/images/app-store.png'/>
              </div>
            </div>
            <div style={{display:'flex', flexDirection: 'row', justifyContent:'space-between'}}>
                <img src='src/assets/images/facebook-icon.png'/>
                <img src='src/assets/images/twitter-icon.png'/>
                <img src='src/assets/images/instagram-icon.png'/>
                <img src='src/assets/images/linkedin-icon.png'/>
              </div>
          </div>
        </div>
      </div>
      <div className={styles.bottom}>&copy; Copyright Hamzah 2026 All Rights Reserved</div>
    </div>
  )
}

export default Footer