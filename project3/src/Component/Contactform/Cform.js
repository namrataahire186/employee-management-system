import Button from'../Button/Button';
import styles from './Cform.module.css';
// import { MdMassege } from 'react-icons/md'
import { FaPhoneAlt} from 'react-icons/fa';
import { HiMail } from 'react-icons/hi';
const Cform = () => {
    return (
        <section className={styles.container}>
            <div className={styles.Cform}>
                <div className={styles.topbtn}>
                    {/* <Button text="Support Chat" icon={<MdMassege fontSize="24px" />}/> */}
                    <Button text="Via Call" icon={<FaPhoneAlt fontSize="24px" />}/>
               </div>
               <Button isOutline={true} text="via Email" icon={<HiMail fontSize="24px" />}/>
               <form>
                <div className={styles.form_control}>
                    <label htmlFor='name'>Name</label>
                    <input id="name" type="text" name="name" />
                </div>

                <div className={styles.form_control}>
                    <label htmlFor='email'>Email</label>
                    <input id="email" type="email" name='email' />
                </div>

                <div className={styles.form_control}>
                    <label htmlFor='messege'>Text</label>
                    <textarea id='messege' name='text' rows="8" />
                </div>
                <div style={{display:"flex", justifyContent:"center"}}>
                    <Button text="Submit" />
                </div>

               </form>
            </div>
            <div className={styles.cimg}>
                <img src="src/image/phone.jpg" alt='conatct_img'/>
            </div>
        </section>
    )
}
 
export default Cform