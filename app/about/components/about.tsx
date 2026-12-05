
import React from "react";
import styles from "@/app/about/styles/about.module.scss";

const About = () => {
    return (
        <section className={styles.about_container}>
            <div className={styles.breadcrumb}>
                Գլխավոր / Մեր նախագծի մասին
            </div>

            <div className={styles.header}>
                <span className={styles.tag}>ՄԵՐ ՆՊԱՏԱԿԸ</span>
                <h1>Մեր նախագծի մասին</h1>
                <p>
                    Մաթեմատիկական դարձնել հավանականության, կիրառելի և հետաքրքիր՝
                    յուրաքանչյուր սովորողի համար։
                </p>
            </div>

            <div className={styles.intro_section}>
                <div className={styles.intro_card}>
                    <h2>Թվերից՝ դեպի գիտակցված որոշումներ</h2>

                    <p>
                        «Հավանականությունների տեսությունն ու վիճակագրությունը մարդու կյանքում»
                        նախագիծը կապում է մաթեմատիկական գաղափարները առօրյա իրավիճակների հետ։
                    </p>

                    <p>
                        Մեր նպատակն է ոչ միայն բանաձևեր սովորեցնել, այլ նաև ցույց տալ,
                        տվյալներ հասկանալու և հիմնավորված եզրակացություններ անելու
                        կարևորությունը։
                    </p>
                </div>

                <div className={styles.stats_card}>
                    <div className={styles.stat_item}>
                        <strong className={styles.green}>7</strong>
                        <span>Ուսումնասիրության բաժին</span>
                    </div>

                    <div className={styles.stat_item}>
                        <strong className={styles.blue}>2</strong>
                        <span>Հիմնական գիտական ուղղություն</span>
                    </div>

                    <div className={styles.stat_item}>
                        <strong className={styles.cyan}>1</strong>
                        <span>Նպատակ՝ հավանականությունը իրական աշխարհում</span>
                    </div>
                </div>
            </div>

            <div className={styles.learning_section}>
                <h2>Ինչպե՞ս ենք առաջարկում սովորել</h2>

                <div className={styles.cards_container}>
                    <div className={styles.learning_card}>
                        <span className={styles.number}>01</span>
                        <h3>Հարց տուր</h3>
                        <p>
                            Սկսի՛ր իրական իրավիճակից․ ի՞նչ է տեղի ունենում, և ո՞րն է դրա
                            հավանականությունը։
                        </p>
                    </div>

                    <div className={styles.learning_card}>
                        <span className={styles.number}>02</span>
                        <h3>Փորձարկիր</h3>
                        <p>
                            Փորձի՛ր պայմանները, փոփոխի՛ր արդյունքները և համեմատի՛ր դրանք
                            սպասումների հետ։
                        </p>
                    </div>

                    <div className={styles.learning_card}>
                        <span className={styles.number}>03</span>
                        <h3>Եզրակացրու</h3>
                        <p>
                            Բացահայտի՛ր արդյունքը քո բառերով՝ նշելով նաև դրա
                            սահմանափակումները։
                        </p>
                    </div>
                </div>
            </div>

            <p className={styles.note}>
                Նախագիծը կրթական է։ Օրինակների թվերը ուսումնական են և նախատեսված չեն
                բժշկական կամ ֆինանսական որոշումներ կայացնելու համար։
            </p>
        </section>
    );
};

export default About;
