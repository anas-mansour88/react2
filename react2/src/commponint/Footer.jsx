import { FaFacebook } from "react-icons/fa6";
import { FaTwitter } from "react-icons/fa6";
import { FaLinkedinIn } from "react-icons/fa";
import './footer.css'
export default function Footer(){
    return <>
     <div className="footer">
        <div className="div1">
            <h2>Location</h2>
            <p>2215 John Daniel Drive
Clark, MO 65243</p>
        </div>
        <div className="div2">
            <h2>Around the Web</h2>
            <div className="icon">
            <FaFacebook />
            <FaTwitter />
            <FaLinkedinIn />
         </div>

        </div>
        <div>
            <h2>About Freelancer</h2>
            <p>Freelance is a free to use, MIT licensed Bootstrap theme created by Start Bootstrap .</p>
        </div>
     </div>
    </>
}