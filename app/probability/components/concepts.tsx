
import React from "react";
import styles from "@/app/probability/styles/concepts.module.scss";

const concepts = [
    {
        number: "01",
        title: "Պատահական փորձ",
        description:
            "Փորձ, որի արդյունքը նախապես կանխատեսել հնարավոր չէ։ Օրինակ՝ զառի մեկ նետումը։",
    },
    {
        number: "02",
        title: "Հնարավոր ելքեր",
        description:
            "Փորձի բոլոր հնարավոր արդյունքները։ Զառի համար դրանք 1, 2, 3, 4, 5, 6 թվերն են։",
    },
    {
        number: "03",
        title: "Իրադարձություն",
        description:
            "Ելքերի խումբ, որը մեզ հետաքրքրում է։ Օրինակ՝ զառի վրա զույգ թիվ ստանալը։",
    },
];

const diceNumbers = [1, 2, 3, 4, 5, 6];

export default function Probability() {
    return (
        <main className={styles.container}>
            <div className={styles.top_line}></div>

            <div className={styles.breadcrumb}>
                Գլխավոր / Հավանականություն
            </div>

            <section className={styles.header}>
                <span className={styles.eyebrow}>
                    ԴԱՍ 01 / ՀԻՄՆԱԿԱՆ ՍԿԶԲՈՒՆՔՆԵՐ
                </span>

                <h1>Հավանականություն</h1>

                <p>
                    Ինչպե՞ս չափել պատահական իրադարձության տեղի ունենալու
                    հնարավորությունը։
                </p>
            </section>

            <section className={styles.concepts}>
                {concepts.map((item) => (
                    <div className={styles.concept_card} key={item.number}>
                        <span className={styles.number}>{item.number}</span>

                        <h3>{item.title}</h3>

                        <p>{item.description}</p>
                    </div>
                ))}
            </section>

            <section className={styles.examples}>
                <div className={styles.definition_card}>
                    <h2>Դասական հավանականություն</h2>

                    <p className={styles.card_description}>
                        Երբ բոլոր ելքերը հավասարահավանական են
                    </p>

                    <div className={styles.formula}>
                        Հավանականություն =
                    </div>

                    <p className={styles.formula_text}>
                        բարենպաստ ելքերի քանակ /
                        <br />
                        բոլոր հնարավոր ելքերի քանակ
                    </p>

                    <p className={styles.note}>
                        Արժեքը միշտ 0-ից 1-ի միջակայքում է։
                        <br />
                        0՝ անհնար իրադարձություն, 1՝ հաստատելի իրադարձություն։
                    </p>
                </div>

                <div className={styles.dice_card}>
                    <h2>Օրինակ․ զույգ թիվ զառի վրա</h2>

                    <p className={styles.card_description}>
                        Բարենպաստ ելքերն են՝ 2, 4, 6։
                    </p>

                    <div className={styles.dice_numbers}>
                        {diceNumbers.map((number) => (
                            <div
                                key={number}
                                className={`${styles.dice_number} ${number % 2 === 0 ? styles.active : ""
                                    }`}
                            >
                                {number}
                            </div>
                        ))}
                    </div>

                    <div className={styles.result}>
                        3 / 6 = 1 / 2 = 50%
                    </div>

                    <p className={styles.note}>
                        Վեց հավասարահավանական ելքերից երեքը զույգ են։
                    </p>
                </div>
            </section>

            <section className={styles.exercise}>
                <h2>Փորձիր մտածել</h2>

                <p>
                    Տոպրակում կա 3 կարմիր և 7 կապույտ գնդակ։ Որքա՞ն է պատահական
                    ընտրված գնդակի կարմիր լինելու հավանականությունը։
                </p>

                <div className={styles.answer}>
                    Պատասխան՝ 3 / 10 = 30%։ Բոլոր 10 գնդակները ընտրության հավասար
                    հավանականություն ունեն։
                </div>
            </section>
        </main>
    );
}
