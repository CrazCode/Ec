import './Header.css'

import { useState } from 'react'
import { NavLink, Link } from 'react-router-dom'

function Header() {
    //states
    const [languageOptionsMenuOpened, setLanguageOptionsMenuOpened] = useState(false)
    const [userActive, setUserActive] = useState(false)

    //functions
    const openLanguageOptionsMenu = () => {
      setLanguageOptionsMenuOpened(!languageOptionsMenuOpened)
    }
    const showUserOptions = () => {
      setUserActive(!userActive)
    }

    //styles
    const Header__Link = {
      width: '30%',
      textAlign: 'center',
      padding: '10px',
      fontFamily: 'Arial, Helvetica, sans-serif',
      textDecoration: 'none',
      color: 'black',
    }
    const navLinkStyles = ({isActive}) => ({
      cursor: !isActive ? 'pointer' : 'default',
      textDecoration: isActive ? 'underline #db4444 1px' : 'none',
      textUnderlineOffset: isActive ? '7px' : 'none',
      fontWeight: isActive ? 'bold' : 'normal',
      color: isActive ? 'black' : 'black',
    })

    return (
        <div className="Header__main_div">
            <div className="Header__top_div">
                <p>Summer Sale For All Swim Suits And Free Express Delivery - OFF 50%! 
                    <span>Shop Now</span>
                </p>
                <div className="Header__lang_div">
                    <p>English</p>
                    <img src='src/assets/icons/arrow-down.svg' 
                         onClick={openLanguageOptionsMenu}/>
                    {languageOptionsMenuOpened && 
                      <div>
                          <p style={{padding: '10px 25px'}}>Arabic</p>
                          <p>English</p>
                      </div>}
                </div>
            </div>
            <div className="Header__bottom_div">
                <Link to="/" style={Header__Link} ><h1>Exclusive</h1></Link>
                <nav>
                  <NavLink to="/" style={navLinkStyles}>Home</NavLink>
                  <NavLink to="/contact" style={navLinkStyles}>Contact</NavLink>
                  <NavLink to="/about" style={navLinkStyles}>About</NavLink>
                  <NavLink to="/signUp" style={navLinkStyles}>Sign Up</NavLink>
                </nav>
                <div className="Header__search_bar">
                    <input placeholder="What are you looking for?" />
                    <img src='src/assets/icons/search.svg' />
                </div>
                <div className="Header__wishlist">
                  <Link to="/wishlist"><img src='src/assets/icons/heart.svg' /></Link>
                </div>
                <div className="Header__cart">
                  <Link to="/cart"><img src='src/assets/icons/cart.svg' /></Link>
                </div>
                <div className="Header__user"  onClick={showUserOptions}>
                  <img  src='src/assets/images/user.png' />
                  {userActive && 
                    <div className='Header__userMenu'>
                      <div>
                        <img src="src/assets/images/user.png"/>
                        <p>Manage My Account</p>
                      </div>
                      <div>
                        <img src="src/assets/images/mallbag.png"/>
                        <p> My Order</p>
                      </div>
                      <div>
                        <img src="src/assets/images/cancel.png"/>
                        <p> My Cancellations</p>
                      </div>
                      <div>
                        <img src="src/assets/images/reviews.png"/>
                        <p> My Reviews</p>
                      </div>
                      <div>
                        <img src="src/assets/images/logout.png"/>
                        <p>Logout</p>
                      </div>
                    </div>}
                </div>
            </div>
        </div>
    )
}

export default Header
