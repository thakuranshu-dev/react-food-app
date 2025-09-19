import styles from './header.module.css'
import {Navbar} from '../navbar/Navbar'

function Header(){
  return(
    <div className={styles.header} >
      <div className={styles.logo}>LOGO</div> 
      <Navbar />
    </div>
  )
}
export {Header}