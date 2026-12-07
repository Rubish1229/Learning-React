import 'bootstrap/dist/css/bootstrap.min.css'
import styles from './Display.module.css'

import ButtonContainer from './ButtonsContainer'

function Display({displayValue, onButtonClick}){


    return <>
    <center>
    <div className={styles.main}>
    <h2>Calculator</h2>

  <textarea className={`form-control ${styles.customField}`}  aria-label="With textarea" value={displayValue} readOnly></textarea>

    <ButtonContainer onButtonClick={onButtonClick}></ButtonContainer>

</div>

</center>
    </>

}

export default Display