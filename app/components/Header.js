import Link from "next/link";
import style from "../style/navbar.module.css";
import Image from "next/image";
import Navbar from "./Navbar";

export default function Header() {
  return (
    <header className={style.main_header }>
        <div className={style.navbar_brand}>
            <Link href="/">
                <Image src="/logo.png" alt="my-image" height={40} width={150}/>
            </Link>
        </div>
        <Navbar />
    </header>
  )
}
