import Styles from "./footer.module.css";
import Link from "next/link";
import Image from "next/image";

export default function Footer() {
    return(
        <div className={Styles.main}>
            <div className={Styles.subMain}>
                <div className={Styles.logoContainer}>
                     <div className={Styles.logo}>
                        <Link href={"/"}>
                        <Image
                            src="/dog.png"
                            alt="logo.png"
                            width={60}
                            height={60}
                        />
                        </Link>
                    </div>
                </div>
                <div className={Styles.innerContainer}>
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
            </div>

            <div className={Styles.credits}>
                <p>© 2024 WalkDogs. All rights reserved.</p>
            </div>
        </div>
        
    )
}