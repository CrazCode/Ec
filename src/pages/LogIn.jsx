import styles from './login.module.css'

function LogIn() {
  return (
    <div style={{padding: '5% 0', display:'flex', flexDirection: 'row', width:'100%'}}>
      <div className={styles.main_img}><img src="src/assets/images/phone-and-cart.png"/></div>
      <div className={styles.form}>
        <form>
          <h1>Log in to Exclusive</h1>
          <p>Enter your details below</p>
          <input type="email" placeholder='E-mail or Phone Number' />
          <input type="password" placeholder='Password' />
          <div style={{display:'flex',placeContent:'center',placeItems:'center',gap:'20px'}}>
            <button>Log in</button>
            <p style={{color:'#db4444', paddingTop:'20px',cursor:'pointer'}}>Forgot Password?</p>
          </div>
        </form>
      </div>
    </div>
  )
}

export default LogIn