
import styles from "@/app/applications/styles/applications.module.scss";

const applications = [
    {
        value: "70%",
        title: "Եղանակային կանխատեսում",
        description:
            "Եթե անձրևի հավանականությունը 70% է, դա վստահություն չէ, այլ անորոշության գնահատում։",
        note: "Որոշում կայացնելիս՝ անորոշության պայմաններում։",
        color: "cyan",
    },
    {
        value: "80%",
        title: "Սպորտ",
        description:
            "Պայմանական օրինակ՝ 30 նետումից 24-ը դիպուկ է։ Հաջողության հաճախությունը 24 / 30 = 80% է։",
        note: "Նախորդ արդյունքները օգնում են գնահատել։",
        color: "blue",
    },
    {
        value: "Միտում",
        title: "Առողջապահություն",
        description:
            "Բժիշկները ուսումնասիրում են տվյալները՝ բուժման արդյունքները գնահատելու համար։",
        note: "Վիճակագրությունը չի փոխարինում բժշկին։",
        color: "cyan",
    },
    {
        value: "Ռիսկ",
        title: "Ֆինանսներ",
        description:
            "Համեմատելով եկամուտներն ու ծախսերը՝ կարող ենք կատարել ավելի մտածված որոշումներ։",
        note: "Բազմաթիվ հաշվարկներ օգնում են գնահատել ռիսկը։",
        color: "blue",
    },
    {
        value: "Ընտրանք",
        title: "Հարցումներ",
        description:
            "Հարցմանը մասնակցել է 11 աշակերտ։ Նրանցից 7-ը նախընտրել է լեզուները, 3-ը՝ մաթեմատիկան, 1-ը՝ արվեստը, իսկ այլ առարկա ոչ ոք չի ընտրել։",
        note: "Ամենից շատ ընտրվել են լեզուները՝ 7 աշակերտ։",
        color: "cyan",
    },
    {
        value: "18 րոպե",
        title: "Տրանսպորտ",
        description:
            "Պայմանական օրինակ՝ 15, 18 և 21 րոպե տևած երեք ուղևորության միջինը 18 րոպե է։",
        note: "Միջինը օգնում է պլանավորել ժամանակը։",
        color: "blue",
    },
];

const questions = [
    {
        number: "01",
        title: "Որտե՞ղ են տվյալները",
        description:
            "Սովորի՛ր տարբերել փաստը և կանխատեսման հավանականությունը։",
    },
    {
        number: "02",
        title: "Ո՞րն է ենթադրությունը",
        description:
            "Փորձի՛ր հասկանալ՝ ինչ պայմաններում կարող է արդյունքը փոխվել։",
    },
    {
        number: "03",
        title: "Ի՞նչ է ասում թվի հետևում",
        description:
            "Հաշվի՛ր հնարավորություններն ու անորոշությունը։",
    },
];

export default function LifeApplication() {
    return (
        <section className={styles.lifeSection}>
            <div className={styles.container}>

                <div className={styles.breadcrumb}>
                    Գլխավոր / Կյանքում կիրառությունը
                </div>

                <header className={styles.header}>
                    <span className={styles.eyebrow}>
                        ԹՎԵՐԸ ՄԵՐ ԿՈՂՄԻՑ
                    </span>

                    <h1>Կյանքում կիրառությունը</h1>

                    <p>
                        Կանխատեսումներից մինչև առօրյա ընտրություններ՝
                        մաթեմատիկան օգնում է տեսնել ավելին։
                    </p>
                </header>

                <div className={styles.cardsGrid}>
                    {applications.map((item, index) => (
                        <article
                            className={styles.card}
                            key={index}
                        >
                            <span
                                className={`${styles.cardValue} ${item.color === "cyan"
                                    ? styles.cyan
                                    : styles.blue
                                    }`}
                            >
                                {item.value}
                            </span>

                            <h2>{item.title}</h2>

                            <p className={styles.description}>
                                {item.description}
                            </p>

                            <div className={styles.cardFooter}>
                                {item.note}
                            </div>
                        </article>
                    ))}
                </div>

                <div className={styles.questionsSection}>
                    <h2>
                        Թվին վստահելուց առաջ՝ երեք հարց
                    </h2>

                    <div className={styles.questionsGrid}>
                        {questions.map((item) => (
                            <article
                                className={styles.question}
                                key={item.number}
                            >
                                <span className={styles.questionNumber}>
                                    {item.number}
                                </span>

                                <h3>{item.title}</h3>

                                <p>{item.description}</p>
                            </article>
                        ))}
                    </div>
                </div>

            </div>
        </section>
    );
}
