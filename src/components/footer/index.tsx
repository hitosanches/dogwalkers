import Styles from "./footer.module.css";

export default function Footer() {
    return(
        <div className={Styles.main}>
            <div className={Styles.subMain}>
                <div className={Styles.firstDiv}>
                    <ul className={Styles.firstUl}>
                        <li className={Styles.list}>Sobre-nós</li>
                        <li className={Styles.list}>Fale-conosco</li>
                    </ul>
                </div>
                <div className={Styles.secondDiv}>
                    <ul className={Styles.secondUl}>
                        <li className={Styles.list}>Facebook</li>
                        <li className={Styles.list}>Instagram</li>
                        <li className={Styles.list}>TikTok</li>
                    </ul>
                </div>
            </div>

            <div className={Styles.credits}>
                <p>© 2024 WalkDogs. All rights reserved.</p>
            </div>
        </div>
        
    )
}