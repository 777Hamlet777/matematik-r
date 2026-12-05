import Link from "next/link";
import styles from "@/app/home_page/style/card.module.scss";

const steps = [
    {
        number: "01",
        title: "Հավանականություն",
        description:
            "Օգնում է գնահատել որևէ իրադարձության տեղի ունենալու հնարավորությունը։",
        link: "Բացահայտել տեսությունը",
        href: "/probability",
    },
    {
        number: "02",
        title: "Վիճակագրություն",
        description:
            "Օգնում է հավաքել, ներկայացնել և վերլուծել մեզ շրջապատող տվյալները։",
        link: "Ուսումնասիրել տվյալները",
        href: "/statistics",
    },
    {
        number: "03",
        title: "Կյանքում կիրառությունը",
        description:
            "Ցույց է տալիս՝ ինչպես են թվերը օգնում առօրյա որոշումներ կայացնել։",
        link: "Դիտել օրինակները",
        href: "/experiments",
    },
];

const statistics = [
    {
        value: "70%",
        title: "Եռանդի կանխատեսում",
        description:
            "Անորոշ հավանականությունը օգնում է նախապես պլանավորել օրը։",
    },
    {
        value: "24 / 30",
        title: "Մակարդակային արդյունքներ",
        description:
            "Նախորդ հանդիպումների տվյալները ցույց են տալիս ավելի հաջողության միտումները։",
    },
    {
        value: "8,5",
        title: "Ուսման արդյունավետություն",
        description:
            "Միջին գնահատականը ամփոփում է արդյունքները մեկ հասկանալի թվով։",
    },
];

export default function Card() {
    return (
        <section className={styles.cardSection}>
            <div className={styles.sectionBlock}>
                <h2>Երեք քայլ դեպի ավելի հստակ պատկեր</h2>

                <p className={styles.subtitle}>
                    Իմացի՛ր հիմքերը, ուսումնասիրի՛ր տվյալները և փորձի՛ր ինքդ։
                </p>

                <div className={styles.stepsGrid}>
                    {steps.map((item) => (
                        <div className={styles.stepCard} key={item.number}>
                            <span className={styles.number}>{item.number}</span>
                            <h3>{item.title}</h3>
                            <p>{item.description}</p>
                            <Link href={item.href}>{item.link}</Link>
                        </div>
                    ))}
                </div>
            </div>

            <div className={styles.sectionBlock}>
                <h2>Պատահականություն կամ ամենուր</h2>

                <p className={styles.subtitle}>
                    Բայց դրա հետևում հաճախ թաքնված է չափելի օրինաչափություն։
                </p>

                <div className={styles.statsGrid}>
                    {statistics.map((item, index) => (
                        <div className={styles.statsCard} key={index}>
                            <span className={styles.statValue}>{item.value}</span>
                            <h3>{item.title}</h3>
                            <p>{item.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}