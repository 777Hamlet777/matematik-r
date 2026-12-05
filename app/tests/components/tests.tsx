
"use client";

import { useState } from "react";
import styles from "@/app/tests/styles/tests.module.scss";

const questions = [
    {
        question: "Մեկ մետաղադրամ նետելիս որքա՞ն է դիմերես ստանալու հավանականությունը։",
        options: ["25%", "50%", "100%"],
        correct: 1,
        explanation: "Երկու հավասարահավանական ելքերից մեկը դիմերեսն է՝ 1 / 2 = 50%։",
    },
    {
        question: "Որքա՞ն է 2, 4 և 6 թվերի միջին թվաբանականը։",
        options: ["4", "2", "6"],
        correct: 0,
        explanation: "(2 + 4 + 6) / 3 = 12 / 3 = 4։",
    },
    {
        question: "Զառը մեկ նետման դեպքում որքա՞ն է 4-ից մեծ թիվ ստանալու հավանականությունը։",
        options: ["1 / 6", "1 / 2", "1 / 3"],
        correct: 2,
        explanation: "4-ից մեծ են 5 և 6 թվերը։ Հավանականությունը՝ 2 / 6 = 1 / 3։",
    },
    {
        question: "Զառը մեկ անգամ նետելիս որքա՞ն է զույգ թիվ ստանալու հավանականությունը։",
        options: ["1 / 2", "1 / 3", "2 / 3"],
        correct: 0,
        explanation: "Զույգ թվերն են 2, 4 և 6։ Հավանականությունը՝ 3 / 6 = 1 / 2։",
    },
    {
        question: "Ո՞րն է 3, 5, 7 թվերի մեդիանը։",
        options: ["3", "5", "7"],
        correct: 1,
        explanation: "Մեդիանը դասավորված թվերի մեջտեղում գտնվող թիվն է՝ 5։",
    },
    {
        question: "Տուփում կա 3 կարմիր և 2 կապույտ գնդակ։ Որքա՞ն է կապույտ գնդակ հանելու հավանականությունը։",
        options: ["1 / 5", "1 / 2", "2 / 5"],
        correct: 2,
        explanation: "Ընդամենը կա 5 գնդակ, որոնցից 2-ը կապույտ են։ Հավանականությունը՝ 2 / 5։",
    },
    {
        question: "Որքա՞ն է 10, 20 և 30 թվերի միջին թվաբանականը։",
        options: ["20", "15", "30"],
        correct: 0,
        explanation: "(10 + 20 + 30) / 3 = 60 / 3 = 20։",
    },
    {
        question: "Որքա՞ն է հաստատ իրադարձության հավանականությունը։",
        options: ["0", "1 / 2", "1"],
        correct: 2,
        explanation: "Հաստատ իրադարձության հավանականությունը հավասար է 1-ի կամ 100%-ի։",
    },
    {
        question: "Մետաղադրամը երկու անգամ նետելիս որքա՞ն է երկու անգամ դիմերես ստանալու հավանականությունը։",
        options: ["1 / 2", "1 / 4", "3 / 4"],
        correct: 1,
        explanation: "Հնարավոր են 4 հավասարահավանական ելքեր։ Դրանցից միայն մեկն է երկու անգամ դիմերես՝ 1 / 4։",
    },
    {
        question: "Որքա՞ն է 5, 10, 15 և 20 թվերի տատանման լայնությունը։",
        options: ["15", "10", "20"],
        correct: 0,
        explanation: "Տատանման լայնությունը առավելագույն և նվազագույն արժեքների տարբերությունն է՝ 20 - 5 = 15։",
    },
];

export default function Test() {
    const [answers, setAnswers] = useState<(number | null)[]>(
        Array(questions.length).fill(null)
    );

    const [finished, setFinished] = useState(false);

    const answeredCount = answers.filter(
        (answer) => answer !== null
    ).length;

    const totalScore = answers.reduce<number>((total, answer, index) => {
        if (answer !== null && answer === questions[index].correct) {
            return total + 1;
        }

        return total;
    }, 0);

    const selectAnswer = (questionIndex: number, optionIndex: number) => {
        if (finished || answers[questionIndex] !== null) return;

        const updatedAnswers = [...answers];
        updatedAnswers[questionIndex] = optionIndex;

        setAnswers(updatedAnswers);

        if (updatedAnswers.every((answer) => answer !== null)) {
            setFinished(true);
        }
    };

    const resetTest = () => {
        setAnswers(Array(questions.length).fill(null));
        setFinished(false);
    };

    const getResult = () => {
        if (totalScore >= 8) return "Ուսուցիչը գոհ է";
        if (totalScore >= 6) return "Լավ է";
        if (totalScore >= 4) return "Բավարար";
        return "Վատ";
    };

    const getMessage = () => {
        if (totalScore >= 8) {
            return "Գերազանց աշխատանք։ Դու շատ լավ ես յուրացրել նյութը։ Ուսուցիչը գոհ է քո արդյունքից։";
        }

        if (totalScore >= 6) {
            return "Լավ աշխատանք։ Դու լավ գիտելիքներ ունես, բայց դեռ կատարելագործվելու տեղ կա։";
        }

        if (totalScore >= 4) {
            return "Բավարար արդյունք։ Կրկնիր թեմաները և փորձիր բարելավել գիտելիքներդ։";
        }

        return "Անհրաժեշտ է կրկնել նյութը և ավելի շատ վարժություններ կատարել։ Մի՛ հանձնվիր։";
    };

    return (
        <section className={styles.test_page}>
            <div className={styles.breadcrumb}>
                Գլխավոր / Թեստ
            </div>

            <div className={styles.page_header}>
                <span>ԻՆՔՆԱՍՏՈՒԳՈՒՄ</span>
                <h1>Թեստ</h1>
                <p>
                    Ստուգի՛ր քո գիտելիքները հավանականության և վիճակագրության վերաբերյալ։
                </p>
            </div>

            <div className={styles.test_layout}>
                <div className={styles.questions}>
                    {questions.map((item, questionIndex) => (
                        <div className={styles.question_card} key={questionIndex}>
                            <span className={styles.question_number}>
                                ՀԱՐՑ {questionIndex + 1}
                            </span>

                            <h3>{item.question}</h3>

                            <div className={styles.options}>
                                {item.options.map((option, optionIndex) => {
                                    const selected = answers[questionIndex] === optionIndex;
                                    const correct = item.correct === optionIndex;

                                    const optionClass = [
                                        styles.option,
                                        selected ? styles.selected : "",
                                        finished && correct ? styles.correct : "",
                                        finished && selected && !correct
                                            ? styles.incorrect
                                            : "",
                                    ]
                                        .filter(Boolean)
                                        .join(" ");

                                    return (
                                        <button
                                            type="button"
                                            key={optionIndex}
                                            className={optionClass}
                                            onClick={() =>
                                                selectAnswer(questionIndex, optionIndex)
                                            }
                                            disabled={
                                                answers[questionIndex] !== null || finished
                                            }
                                            aria-pressed={selected}
                                        >
                                            <span className={styles.radio_circle}>
                                                {selected && <span />}
                                            </span>

                                            <span>{option}</span>

                                            {finished && correct && (
                                                <span className={styles.answer_mark}>✓</span>
                                            )}

                                            {finished && selected && !correct && (
                                                <span className={styles.answer_mark}>✕</span>
                                            )}
                                        </button>
                                    );
                                })}
                            </div>

                            {finished && (
                                <div className={styles.explanation}>
                                    {item.explanation}
                                </div>
                            )}

                            {!finished && answers[questionIndex] !== null && (
                                <div className={styles.locked_text}>
                                    Պատասխանը գրանցված է։
                                </div>
                            )}
                        </div>
                    ))}
                </div>

                <aside className={styles.result_card}>
                    <h2>Արդյունք</h2>

                    {finished ? (
                        <>
                            <div className={styles.score}>
                                {totalScore} <span>/ 10</span>
                            </div>

                            <h3>{getResult()}</h3>

                            <p className={styles.result_message}>
                                {getMessage()}
                            </p>

                            <div className={styles.progress_bar}>
                                <span style={{ width: `${totalScore * 10}%` }} />
                            </div>

                            <div className={styles.progress_text}>
                                Ճիշտ պատասխաններ՝ {totalScore} / 10
                            </div>

                            <button
                                type="button"
                                className={styles.reset_button}
                                onClick={resetTest}
                            >
                                Կրկին փորձել
                            </button>
                        </>
                    ) : (
                        <>
                            <div className={styles.score}>
                                {answeredCount} <span>/ 10</span>
                            </div>

                            <h3>Ընթացքի մեջ է</h3>

                            <p className={styles.result_message}>
                                Պատասխանի՛ր բոլոր հարցերին՝ քո վերջնական արդյունքը տեսնելու համար։
                            </p>

                            <div className={styles.progress_bar}>
                                <span
                                    style={{
                                        width: `${answeredCount * 10}%`,
                                    }}
                                />
                            </div>

                            <div className={styles.progress_text}>
                                Պատասխանված հարցեր՝ {answeredCount} / 10
                            </div>

                            <div className={styles.waiting_text}>
                                Մնացել է {questions.length - answeredCount} հարց
                            </div>
                        </>
                    )}
                </aside>
            </div>
        </section>
    );
}
