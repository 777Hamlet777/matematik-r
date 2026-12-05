
import styles from "@/app/footer/footer.module.scss";

export default function Footer() {
    return (
        <footer className={styles.footer}>
            <div className={styles.footerContainer}>
                <div className={styles.footerTop}>
                    <div>
                        <h3>ՀԱՎԱՆԱԿԱՆՈՒԹՅՈՒՆ ԵՎ ՎԻՃԱԿԱԳՐՈՒԹՅՈՒՆ</h3>
                        <p>
                            Բացահայտի՛ր օրինաչափությունները։ Կայացրո՛ւ գիտակցված որոշումներ։
                        </p>
                    </div>

                    <span>Կրթական նախագիծ&nbsp; 2026</span>
                </div>

                <div className={styles.footerContent}>
                    <h1>Սովորել՝ հասկանալու համար</h1>

                    <p>
                        Փոքր փորձերից մինչև մեծ բացահայտումներ՝ մեկ հարթակում։
                    </p>

                    <a href="#">Գիտելիքը սկսվում է հարցից։</a>
                </div>
            </div>
        </footer>
    );
}
