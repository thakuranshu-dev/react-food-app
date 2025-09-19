import styles from './navbar.module.css'
function Navbar() {
  return(
    <div className={styles.navbar} >
      <a href="">Home</a>
      <a href="">About</a>
      <a href="">More</a>

    </div>
  )
}

export {Navbar}