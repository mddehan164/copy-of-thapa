import heroStyle from "../style/herosection.module.css";
import style from "../style/common.module.css";
import Link from "next/link";
import Image from "next/image";

export default function Hero() {
  return (
    <main>
        <div className={heroStyle.main_section}>
            <div className={style.container}>
                <div className={style.grid_two_section}>
                    <div className={heroStyle.hero_content}>
                        <h1>LET'S WATCH MOVIE TOGETHER</h1>
                         <p> From award-winning dramas to blockbuster action movies, we&apos;ve got you covered. Browse
                            our
                            selection of the latest and greatest movies, and find your new favorite today.
                        </p>
                        <Link href="/movies">
                            <button >
                                Explore Movies
                            </button>
                        </Link>
                    </div>
                    <div className={heroStyle.hero_image}>
                        <Image src="/hero-image.png" alt="hero-image" height={400} width={600}/>
                    </div>
                </div>
            </div>
        </div>
    </main>
  )
}
