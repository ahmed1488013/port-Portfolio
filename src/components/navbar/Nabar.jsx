import Sidebar from "../sidbar/Sidebar";
import "./navbar.scss";
import { motion } from "framer-motion";
import facebook from '../../assets/facebook.png'
import instagram from '../../assets/instagram.png'
import youtube from '../../assets/youtube.png'
import dribbble from '../../assets/dribbble.png'

const Nabar = () => {
  return (
    <div className="navbar">
    <Sidebar/>
      <div className="wrpper">
        <motion.span
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          Ahmed Hamada
        </motion.span>
        <div className="social">
          <a href="#">
            <img src={facebook} alt="asas" />
          </a>
          <a href="#">
            <img src={instagram} alt="asas" />
          </a>
          <a href="#">
            <img src={youtube} alt="asas" />
          </a>
          <a href="#">
            <img src={dribbble}alt="asas" />
          </a>
        </div>
      </div>
    </div>
  );
};

export default Nabar;
