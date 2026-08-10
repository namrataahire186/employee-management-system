import { MDMessage } from 'react-icons/md';
import styles from './Button.module.css';

// install npm i react-icons to use icons
const Button = ({isOutline,icon,text}) => {
    return (
        <button  className={isOutline ? styles.isOutline : styles.primery}>
        {icon}
        {text}
       </button>
    );

};
 export default Button