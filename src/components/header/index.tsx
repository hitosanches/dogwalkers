import Link from "next/link";
import Styles from "./header.module.css";
import Image from "next/image";

export default function Header() {
    return(
        <header>
            <div>
                <div className={Styles.header}>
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
                    <nav className="nav-header">
                        <ul className={Styles.ulHeader}>
                            <li className={Styles.link}><Link href={"/"}>Home</Link></li>
                            <li className={Styles.link}><Link href={"/walkers"}>Walkers</Link></li>
                            <li className={Styles.link}><Link href={"/user"}>Minha Conta</Link></li>
                        </ul>
                    </nav>
                </div>  
            </div>
        </header>
    )
}