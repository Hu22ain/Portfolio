import React from "react";
import Navbar from "../Components/Navbar";
import {motion} from "framer-motion"



function Home(){
    return(
        <>
        <div className="hero-section">
        <Navbar/>

        <div className="hero-inner-div">
            <motion.div className="img-div"
            initial={{y: 100,opacity:0}}
            animate ={{y:0,opacity:1}}
            transition={{duration:1}}
            >
            <img src="Portfolio-image.png" alt="" className="hero-img"/>
            </motion.div>
            <motion.h1 className="hero-text"
              initial={{y: 100,opacity:0}}
            animate ={{y:0,opacity:1}}
            transition={{duration:1.4}}>
              <strong> I’m Hussain,</strong> a full-stack developer building scalable web solutions.
            </motion.h1>
            <motion.li className="keywords"
             initial={{y: 100,opacity:0}}
            animate ={{y:0,opacity:1}}
            transition={{duration:1.7}}>
              <ul>
                <li>Full-Stack Learner</li>
                <p>|</p>
                <li>Web Enthusiast</li>
                <p>|</p>
                <li>Problem Solver</li>
                </ul>
            </motion.li>
            
        </div>
        </div>
        </>
    );
}

export default Home;