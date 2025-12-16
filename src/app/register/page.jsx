'use client';
import Image from "next/image";
import styles from "./register.module.scss";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Register() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
    character: ''
  });
  const [errorMessage, setErrorMessage] = useState('');

  const characters = [
    {name: "Cloud", img: "https://final-fantasy-vii-project.s3.eu-north-1.amazonaws.com/2d-characters/cloud-strife/Cloud%20Strife%202D.png"},
    {name: "Tifa", img: "https://final-fantasy-vii-project.s3.eu-north-1.amazonaws.com/2d-characters/tifa-lockhart/Tifa%20Lockhart%202D.png"},
    {name: "Barret", img: "https://final-fantasy-vii-project.s3.eu-north-1.amazonaws.com/2d-characters/barret-wallace/Barret%20Wallace%202D.png"},
    {name: "Aerith", img: "https://final-fantasy-vii-project.s3.eu-north-1.amazonaws.com/2d-characters/aerith-gainsborough/Aerith%20Gainsborough%202D.png"},
    {name: "Red XIII", img: "https://final-fantasy-vii-project.s3.eu-north-1.amazonaws.com/2d-characters/red-xiii/Red%20XIII%202D.png"}
  ]

  const handleNextStep = () => {
    if (step === 1 && !formData.username.trim()) {
      setErrorMessage("L'username est obligatoire !");
      return;
    }

    if (step === 2 && !formData.email.trim()) {
      setErrorMessage("L'email est obligatoire !");
      return;
    }

    if (step === 3 && !formData.password.trim()) {
      setErrorMessage("Le mot de passe est obligatoire !");
      return;
    }

    if (step === 4 && !formData.confirmPassword.trim()) {
      setErrorMessage("La confirmation du mot de passe est obligatoire !");
      return;
    }

    if (step === 5 && !formData.character.trim()) {
      setErrorMessage("Le choix du personnage est obligatoire !");
      return;
    }

    setErrorMessage('');
    if (step < 5) {
      setStep(step + 1);
    }
  }

  const handlePreviousStep = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  }

  return (
    <>
      <section className={styles.background}>
        <div className={styles.center}>
          <Image 
            src="https://final-fantasy-vii-project.s3.eu-north-1.amazonaws.com/Logo-Final-Fantasy-VII-Remake/Final_Fantasy_VII_Remake_Logo.png"
            alt="Logo Final Fantasy"
            width={250}
            height={137}
          />
        </div>

        <div className={styles.spaceAround}>
          <form className={styles.formBlock}>
            <p className={styles.titleForm}>Inscription</p>

            <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.div
                  key="step1"
                  initial={{opacity: 0, x: -20}}
                  animate={{opacity: 1, x:0}}
                  exit={{opacity: 0, x: 20}}
                  transition={{duration: 0.4}}
                  className={styles.column}
                >
                  <label htmlFor="username">Username</label>
                  <input 
                    type="text"
                    id="username"
                    name="username"
                    placeholder="Votre username"
                    value={formData.username}
                    onChange={(e) => 
                      setFormData({...formData, username: e.target.value})
                    }
                  />

                  {errorMessage && <p>{errorMessage}</p>}
                  <button type="button" onClick={handleNextStep}>Continuer</button>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div
                  key="step2"
                  initial={{opacity: 0, x: -20}}
                  animate={{opacity: 1, x:0}}
                  exit={{opacity: 0, x: 20}}
                  transition={{duration: 0.4}}
                  className={styles.column}
                >
                  <label htmlFor="email">Email</label>
                  <input 
                    type="email"
                    id="email"
                    name="email"
                    placeholder="Votre email"
                    value={formData.email}
                    onChange={(e) => 
                      setFormData({...formData, email: e.target.value})
                    }
                  />

                  {errorMessage && <p>{errorMessage}</p>}
                  <div className={styles.flex}>
                    <button type="button" onClick={handlePreviousStep}>Précédent</button>
                    <button type="button" onClick={handleNextStep}>Continuer</button>
                  </div>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div
                  key="step3"
                  initial={{opacity: 0, x: -20}}
                  animate={{opacity: 1, x:0}}
                  exit={{opacity: 0, x: 20}}
                  transition={{duration: 0.4}}
                  className={styles.column}
                >
                  <label htmlFor="password">Mot de passe</label>
                  <input 
                    type="password"
                    id="password"
                    name="password"
                    placeholder="Votre mot de passe"
                    value={formData.password}
                    onChange={(e) => 
                      setFormData({...formData, password: e.target.value})
                    }
                  />

                  {errorMessage && <p>{errorMessage}</p>}
                  <div className={styles.flex}>
                    <button type="button" onClick={handlePreviousStep}>Précédent</button>
                    <button type="button" onClick={handleNextStep}>Continuer</button>
                  </div>
                </motion.div>
              )}

              {step === 4 && (
                <motion.div
                  key="step4"
                  initial={{opacity: 0, x: -20}}
                  animate={{opacity: 1, x:0}}
                  exit={{opacity: 0, x: 20}}
                  transition={{duration: 0.4}}
                  className={styles.column}
                >
                  <label htmlFor="confirmPassword">Confirmer le mot de passe</label>
                  <input 
                    type="password"
                    id="confirmPassword"
                    name="confirmPassword"
                    placeholder="Confirmer votre mot de passe"
                    value={formData.confirmPassword}
                    onChange={(e) => 
                      setFormData({...formData, confirmPassword: e.target.value})
                    }
                  />

                  {errorMessage && <p>{errorMessage}</p>}
                  <div className={styles.flex}>
                    <button type="button" onClick={handlePreviousStep}>Précédent</button>
                    <button type="button" onClick={handleNextStep}>Continuer</button>
                  </div>
                </motion.div>
              )}

              {step === 5 && (
                <motion.div
                  key="step5"
                  initial={{opacity: 0, x: -20}}
                  animate={{opacity: 1, x:0}}
                  exit={{opacity: 0, x: 20}}
                  transition={{duration: 0.4}}
                  className={styles.column}
                >
                  <p>Choissez votre personnage</p>
                  <div className={styles.characterRow}>
                    {characters.map((char) => (
                      <div
                        key={char.name}
                        className={`${styles.character} ${formData.character === char.img ? styles.selected : ''}`}
                        onClick={() => 
                          setFormData({...formData, character: char.img})
                        }
                      >
                        <img src={char.img} alt={char.name}/>
                      </div>
                    ))}
                  </div>

                  {errorMessage && <p>{errorMessage}</p>}
                  <div className={styles.flex}>
                    <button type="button" onClick={handlePreviousStep}>Précédent</button>
                    <button type="button" onClick={handleNextStep}>Jouer</button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <p className={styles.quote}>"Laisse tomber le destin. C'est pas important. <br /> On peut pas s'en soucier."</p>
            <p>Cloud</p>
            
          </form>
          
          <div>
            <Image
              src="https://final-fantasy-vii-project.s3.eu-north-1.amazonaws.com/register-page/Cloud+Strife.png"
              alt="Cloud Strife"
              width={620}
              height={753}
            />
          </div>
        </div>

      </section>
    </>
  )
}