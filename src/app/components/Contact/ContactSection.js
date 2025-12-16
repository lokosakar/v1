"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { 
  MailOutlined, 
  SendOutlined, 
  LinkedinFilled, 
  GithubFilled, 
  InstagramFilled,
  LoadingOutlined,
  EnvironmentFilled
} from "@ant-design/icons";
import styles from "./contact.module.css";

gsap.registerPlugin(ScrollTrigger);

export default function ContactSection() {
  const sectionRef = useRef(null);
  const formRef = useRef(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSent, setIsSent] = useState(false);

  const [rainDrops, setRainDrops] = useState([]);

  useEffect(() => {
  
    const drops = Array.from({ length: 30 }).map((_, i) => ({
      id: i,
      left: Math.random() * 100, 
      delay: Math.random() * 5, 
      duration: 3 + Math.random() * 5, 
      opacity: 0.3 + Math.random() * 0.7 
    }));
    setRainDrops(drops);

    
    gsap.fromTo(formRef.current,
      { y: 100, opacity: 0, scale: 0.9 },
      {
        y: 0, opacity: 1, scale: 1,
        duration: 1, ease: "power4.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
        }
      }
    );
  }, []);


  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  
  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);


    setTimeout(() => {
      setIsSubmitting(false);
      setIsSent(true);
      
    }, 2000);
  };

  return (
    <section ref={sectionRef} className={styles.contactSection}>
      
      
      <div className={styles.rainContainer}>
        {rainDrops.map((drop) => (
          <div 
            key={drop.id} 
            className={styles.mailDrop}
            style={{
              left: `${drop.left}%`,
              animationDelay: `${drop.delay}s`,
              animationDuration: `${drop.duration}s`,
              opacity: drop.opacity
            }}
          >
            <MailOutlined />
          </div>
        ))}
  
        <div className={styles.floorGrid}></div>
        <div className={styles.vignette}></div>
      </div>

      <div className={styles.container}>
        
     
        <div className={styles.header}>
          <div className={styles.subtitle}>// ENCRYPTED CHANNEL</div>
          <h2 className={styles.title}>CONTACT <span className={styles.hollow}>ME!!!!</span></h2>
        </div>

        <div className={styles.contentWrapper}>
          
          {/* KIRI: CONTACT INFO */}
          <div className={styles.infoCol}>
             <div className={styles.statusBox}>
                <div className={styles.statusDot}></div>
                <span>SYSTEM STATUS: ONLINE / READY TO CHAT</span>
             </div>
             
             <h3 className={styles.bigText}>
               GOT A PROJECT?<br/>
               LET'S <span className={styles.highlight}>BUILD IT.</span>
             </h3>

             <div className={styles.contactDetails}>
                <div className={styles.detailItem}>
                   <MailOutlined className={styles.icon}/>
                   <div>
                      <span className={styles.label}>MAIL FREQUENCY</span>
                      <a href="mailto:lionel@example.com" className={styles.value}>lionel_liauw@dev.com</a>
                   </div>
                </div>
                <div className={styles.detailItem}>
                   <EnvironmentFilled className={styles.icon}/>
                   <div>
                      <span className={styles.label}>BASE COORDINATES</span>
                      <span className={styles.value}>JAKARTA, INDONESIA</span>
                   </div>
                </div>
             </div>

             <div className={styles.socials}>
                <a href="#" className={styles.socialBtn}><LinkedinFilled /></a>
                <a href="#" className={styles.socialBtn}><GithubFilled /></a>
                <a href="#" className={styles.socialBtn}><InstagramFilled /></a>
             </div>
          </div>

          {/* KANAN: THE FORM (HOLOGRAPHIC TERMINAL) */}
          <div className={styles.formCol}>
            <div ref={formRef} className={styles.terminalCard}>
               
               {/* Terminal Header */}
               <div className={styles.terminalHeader}>
                  <div className={styles.dots}>
                     <span className={styles.dot} style={{background: '#ff5f57'}}></span>
                     <span className={styles.dot} style={{background: '#febc2e'}}></span>
                     <span className={styles.dot} style={{background: '#28c840'}}></span>
                  </div>
                  <div className={styles.terminalTitle}>MSG_TRANSMITTER.EXE</div>
               </div>

               {/* Form Body */}
               <form onSubmit={handleSubmit} className={styles.formBody}>
                  
                  <div className={styles.inputGroup}>
                     <label>USER_ID // NAME</label>
                     <input 
                       type="text" 
                       name="name"
                       placeholder="Enter your name..." 
                       value={formData.name}
                       onChange={handleChange}
                       required
                       className={styles.inputField}
                     />
                     <div className={styles.inputLine}></div>
                  </div>

                  <div className={styles.inputGroup}>
                     <label>COMMS_LINK // EMAIL</label>
                     <input 
                       type="email" 
                       name="email"
                       placeholder="Enter your email..."
                       value={formData.email}
                       onChange={handleChange}
                       required 
                       className={styles.inputField}
                     />
                     <div className={styles.inputLine}></div>
                  </div>

                  <div className={styles.inputGroup}>
                     <label>DATA_PACKET // MESSAGE</label>
                     <textarea 
                       name="message"
                       rows="4" 
                       placeholder="Type your transmission here..."
                       value={formData.message}
                       onChange={handleChange}
                       required
                       className={styles.inputField}
                     ></textarea>
                     <div className={styles.inputLine}></div>
                  </div>

                  <button 
                    type="submit" 
                    disabled={isSubmitting || isSent}
                    className={`${styles.submitBtn} ${isSent ? styles.sent : ''}`}
                  >
                     {isSubmitting ? (
                        <><LoadingOutlined spin /> TRANSMITTING...</>
                     ) : isSent ? (
                        <>TRANSMISSION SECURE <MailOutlined /></>
                     ) : (
                        <>INITIATE TRANSMISSION <SendOutlined /></>
                     )}
                  </button>

               </form>
               
               {/* Terminal Footer */}
               <div className={styles.terminalFooter}>
                  SECURE CONNECTION // 2048-BIT ENCRYPTION
               </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}