import { Link } from 'react-router-dom'
import styles from './signup.module.css'


function SignUp() {
  return (
    <div style={{padding: '5% 0', display:'flex', flexDirection: 'row', width:'100%'}}>
      <div className={styles.main_img}><img src="src/assets/images/phone-and-cart.png"/></div>
      <div className={styles.form}>
        <form>
          <h1>Create an account</h1>
          <p>Enter your details below</p>
          <input type="name" placeholder='Name'/>
          <input type="email" placeholder='E-mail or Phone Number' />
          <input type="password" placeholder='Password' />
          <button>Create Account</button>
          <button><img src="src/assets/images/google-icon.png"/>Sign up with Google</button>
        </form>
        <div className={styles.login}>Already have an account? <Link to='/login'><span>Log In</span></Link></div>
      </div>
    </div>
  )
}

export default SignUp