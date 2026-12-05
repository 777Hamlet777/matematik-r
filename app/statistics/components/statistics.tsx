
import React from "react";
import styles from "@/app/statistics/styles/statistics.module.scss";

const cards = [
    {
        number: "01",
        title: "Միջին թվաբանական",
        description: "Բոլոր արժեքների գումարը բաժանվում է դրանց քանակին։",
    },
    {
        number: "02",
        title: "Միջնարժեք",
        description: "Դասավորված տվյալների կենտրոնում գտնվող արժեքը։",
    },
    {
        number: "03",
        title: "Մոդա",
        description: "Տվյալների շարքում ամենից հաճախ հանդիպող արժեքը։",
    },
];

const values = [
    { value: 6, height: 46 },
    { value: 7, height: 46 },
    { value: 8, height: 92 },
    { value: 9, height: 46 },
];

const calculations = [
    {
        title: "Միջին",
        description: "(6 + 7 + 8 + 8 + 9) / 5 = 7,6",
    },
    {
        title: "Միջնարժեք",
        description: "Դասավորված շարքի 3-րդ արժեքը՝ 8",
    },
    {
        title: "Մոդա",
        description: "Ամենից հաճախ հանդիպող արժեքը՝ 8",
    },
];

const Statistics = () => {
    return (
        <section className={styles.statistics}>
            <div className={styles.container}>
                <div className={styles.breadcrumb}>
                    Գլխավոր / Վիճակագրություն
                </div>

                <div className={styles.header}>
                    <span className={styles.label}>ԴԱՍ 02 · ՀԱՎԱՆԱԿԱՆՈՒԹՅՈՒՆ</span>
                    <h1>Վիճակագրություն</h1>
                    <p>
                        Տվյալները պատմում են մեզ իրականությունը։ Սովորի՛ր հավաքել,
                        համակարգել և մեկնաբանել դրանք։
                    </p>
                </div>

                <div className={styles.cards}>
                    {cards.map((card) => (
                        <div className={styles.card} key={card.number}>
                            <span>{card.number}</span>
                            <h3>{card.title}</h3>
                            <p>{card.description}</p>
                        </div>
                    ))}
                </div>

                <div className={styles.content}>
                    <div className={styles.chartCard}>
                        <h2>Գնահատականների բաշխում</h2>
                        <p className={styles.subtitle}>
                            Ուսումնական օրինակի՝ 5 սովորողի գնահատական
                        </p>

                        <div className={styles.chart}>
                            <div className={styles.chartGrid}>
                                <div className={styles.gridLine}>
                                    <span>2</span>
                                    <div />
                                </div>
                                <div className={styles.gridLine}>
                                    <span>1</span>
                                    <div />
                                </div>
                                <div className={styles.gridLine}>
                                    <span>0</span>
                                    <div />
                                </div>
                            </div>

                            <div className={styles.bars}>
                                {values.map((item) => (
                                    <div className={styles.barWrapper} key={item.value}>
                                        <div
                                            className={`${styles.bar} ${item.value === 8 ? styles.activeBar : ""
                                                }`}
                                            style={{ height: `${item.height}px` }}
                                        />
                                        <span>{item.value}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className={styles.chartFooter}>
                            Գնահատական
                        </div>
                    </div>

                    <div className={styles.calculationCard}>
                        <h2>Տվյալները՝ 6, 7, 8, 8, 9</h2>

                        <div className={styles.calculations}>
                            {calculations.map((item) => (
                                <div className={styles.calculation} key={item.title}>
                                    <h4>{item.title}</h4>
                                    <p>{item.description}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <div className={styles.infoCard}>
                    <h2>Թիվը միշտ մեկնաբանելի է համատեքստում</h2>
                    <p>
                        Միջինը կարող է գեղեցիկ ձևով ամփոփել տվյալների ամբողջ պատկերը։
                        Ուսումնասիրի՛ր նաև միջնարժեքը, տվյալների քանակը և նվազագույնն ու
                        առավելագույնը։ Այս օրինակին փոքրիկ խմբով չի ներկայացնում բոլոր
                        հնարավորությունները։
                    </p>
                </div>
            </div>
        </section>
    );
};

export default Statistics;
