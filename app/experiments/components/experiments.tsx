
"use client";

import { useEffect, useState } from "react";
import styles from "@/app/experiments/style/experiments.module.scss";

type ExperimentType = "coin" | "dice" | "roulette" | "cards";

type Outcome = {
    name: string;
    count: number;
    color: string;
};

const experiments = [
    { id: "coin", label: "Մետաղադրամ", icon: "◉" },
    { id: "dice", label: "Զառ", icon: "⚄" },
    { id: "roulette", label: "Ռուլետկա", icon: "◈" },
    { id: "cards", label: "Քարտեր", icon: "♠" },
] as const;

const outcomes: Record<ExperimentType, string[]> = {
    coin: ["Դիմերես", "Դարձերես"],
    dice: ["1", "2", "3", "4", "5", "6"],
    roulette: ["Կապույտ", "Դեղին", "Կարմիր", "Նարնջագույն"],
    cards: ["Կարմիր", "Սև"],
};

const colors: Record<ExperimentType, string[]> = {
    coin: ["#53e2ce", "#78baff"],
    dice: [
        "#53e2ce",
        "#78baff",
        "#a78bfa",
        "#f5bd65",
        "#f58b9c",
        "#70d6a9",
    ],
    roulette: ["#3B82F6", "#FACC15", "#EF4444", "#F97316"],
    cards: ["#EF4444", "#000000"],
};

export default function Experiments() {
    const [active, setActive] = useState<ExperimentType>("coin");
    const [amount, setAmount] = useState("");
    const [results, setResults] = useState<Outcome[] | null>(null);
    const [lastResult, setLastResult] = useState("");
    const [hasPlayed, setHasPlayed] = useState(false);
    const [rouletteRotation, setRouletteRotation] = useState(0);

    const minAmount =
        active === "dice" ? 6 :
            active === "roulette" ? 4 :
                2;

    const total = Number(amount);

    const validAmount =
        /^\d+$/.test(amount) &&
        total >= minAmount &&
        total <= 1000000;

    const resetExperiment = () => {
        setResults(null);
        setLastResult("");
        setHasPlayed(false);
        setAmount("");
        setRouletteRotation(0);
    };

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            const target = e.target as HTMLElement;

            const isTyping =
                target.tagName === "INPUT" ||
                target.tagName === "TEXTAREA" ||
                target.isContentEditable;

            if (isTyping) return;

            if (e.key === "Backspace" || e.key === "Delete") {
                e.preventDefault();
                resetExperiment();
            }
        };

        window.addEventListener("keydown", handleKeyDown);

        return () => {
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, []);

    const changeExperiment = (type: ExperimentType) => {
        setActive(type);
        resetExperiment();
    };

    const runExperiment = (e?: React.FormEvent<HTMLFormElement>) => {
        e?.preventDefault();

        if (!validAmount) return;

        const names = outcomes[active];
        const counts = Array(names.length).fill(0);

        let last = "";
        let lastIndex = 0;

        for (let i = 0; i < total; i++) {
            const randomIndex = Math.floor(Math.random() * names.length);
            counts[randomIndex]++;
            last = names[randomIndex];
            lastIndex = randomIndex;
        }

        const calculated: Outcome[] = names.map((name, index) => ({
            name,
            count: counts[index],
            color: colors[active][index],
        }));

        setResults(calculated);
        setLastResult(last);
        setHasPlayed(true);

        if (active === "roulette") {
            const targetRotation = 315 - lastIndex * 90;
            setRouletteRotation(
                previous => previous + 2160 + targetRotation
            );
        }
    };

    const theoreticalProbability = 100 / outcomes[active].length;

    const averageDifference = results
        ? results.reduce((sum, item) => {
            const percentage = (item.count / total) * 100;
            return sum + Math.abs(percentage - theoreticalProbability);
        }, 0) / results.length
        : 0;

    return (
        <main className={styles.experiments}>
            <div className={styles.breadcrumb}>
                Գլխավոր / Փորձեր
            </div>

            <header className={styles.header}>
                <span className={styles.eyebrow}>
                    ՊԱՏԱՀԱԿԱՆՈՒԹՅՈՒՆ ԵՎ ՀԱՎԱՆԱԿԱՆՈՒԹՅՈՒՆ
                </span>

                <h1>Փորձեր</h1>

                <p>
                    Կատարի՛ր պատահական փորձեր և համեմատի՛ր տեսական
                    հավանականությունը ստացված արդյունքների հետ։
                </p>
            </header>

            <nav className={styles.tabs}>
                {experiments.map((item) => (
                    <button
                        key={item.id}
                        type="button"
                        className={`${styles.tab} ${active === item.id ? styles.activeTab : ""}`}
                        onClick={() => changeExperiment(item.id)}
                    >
                        <span>{item.icon}</span>
                        {item.label}
                    </button>
                ))}
            </nav>

            <section className={styles.content}>
                <div className={styles.controlCard}>
                    <h2>
                        {experiments.find((item) => item.id === active)?.label}
                    </h2>

                    <p className={styles.description}>
                        {active === "coin" && "Երկու հավասար հավանական ելք"}
                        {active === "dice" && "Վեց հավասար հավանական ելք"}
                        {active === "roulette" && "Չորս հավասար հավանական ելք"}
                        {active === "cards" && "Երկու հավասար հավանական ելք"}
                    </p>

                    <div className={styles.visual}>
                        {active === "coin" && (
                            <div className={styles.coin}>
                                {hasPlayed ? lastResult : "Մետաղադրամ"}
                            </div>
                        )}

                        {active === "dice" && (
                            <div className={styles.dice}>
                                <span>{hasPlayed ? lastResult : "⚄"}</span>
                            </div>
                        )}

                        {active === "roulette" && (
                            <div className={styles.rouletteContainer}>
                                <div className={styles.roulettePointer}></div>

                                <div
                                    className={styles.roulette}
                                    style={{
                                        transform: `rotate(${rouletteRotation}deg)`,
                                    }}
                                >
                                    <div className={styles.rouletteCenter}>
                                        <span>◈</span>
                                    </div>
                                </div>

                                {hasPlayed && (
                                    <div className={styles.rouletteResult}>
                                        {lastResult}
                                    </div>
                                )}
                            </div>
                        )}

                        {active === "cards" && (
                            <div
                                className={styles.playingCard}
                                style={{
                                    color: hasPlayed
                                        ? lastResult === "Սև"
                                            ? "#000000"
                                            : "#EF4444"
                                        : "#EF4444",
                                }}
                            >
                                <span>{hasPlayed ? lastResult : "A"}</span>
                                <strong>
                                    {hasPlayed
                                        ? lastResult === "Սև" ? "♠" : "♥"
                                        : "♠"}
                                </strong>
                            </div>
                        )}
                    </div>

                    <form
                        className={styles.inputForm}
                        onSubmit={runExperiment}
                    >
                        <div className={styles.inputGroup}>
                            <label htmlFor="experimentAmount">
                                {active === "dice"
                                    ? "Նետումների քանակը"
                                    : "Փորձերի քանակը"}
                            </label>

                            <input
                                id="experimentAmount"
                                type="text"
                                inputMode="numeric"
                                autoComplete="off"
                                value={amount}
                                onChange={(e) => {
                                    const value = e.target.value;

                                    if (/^\d*$/.test(value) && value.length <= 7) {
                                        setAmount(value);
                                        setResults(null);
                                        setHasPlayed(false);
                                        setLastResult("");
                                    }
                                }}
                                placeholder={`Մուտքագրիր ${minAmount}-ից սկսած`}
                            />

                            {amount !== "" && !validAmount && (
                                <span className={styles.error}>
                                    Մուտքագրի՛ր {minAmount}-ից մինչև 1 000 000 ամբողջ թիվ։
                                </span>
                            )}
                        </div>

                        <div className={styles.actions}>
                            <button
                                type="submit"
                                className={styles.runButton}
                                disabled={!validAmount}
                            >
                                Կատարել փորձը
                            </button>

                            <button
                                type="button"
                                className={styles.resetButton}
                                onClick={resetExperiment}
                            >
                                Զրոյացնել
                            </button>
                        </div>
                    </form>
                </div>

                <div className={styles.resultsCard}>
                    <div className={styles.resultsHeader}>
                        <div>
                            <h2>Արդյունքների դիտարկում</h2>
                            <p>
                                {hasPlayed
                                    ? `Ստացված արդյունքներ՝ ${total} փորձից`
                                    : "Սպասիր փորձի արդյունքներին"}
                            </p>
                        </div>

                        {hasPlayed && (
                            <span className={styles.resultBadge}>
                                Ավարտված
                            </span>
                        )}
                    </div>

                    <div className={styles.chart}>
                        {(results ??
                            outcomes[active].map((name, index) => ({
                                name,
                                count: 0,
                                color: colors[active][index],
                            }))
                        ).map((item) => {
                            const percentage = results
                                ? (item.count / total) * 100
                                : 0;

                            return (
                                <div className={styles.chartItem} key={item.name}>
                                    <div className={styles.chartInfo}>
                                        <span>{item.name}</span>

                                        <span style={{ color: item.color }}>
                                            {percentage.toFixed(1)}%
                                        </span>
                                    </div>

                                    <div className={styles.progress}>
                                        <div
                                            className={styles.progressFill}
                                            style={{
                                                width: `${percentage}%`,
                                                backgroundColor: item.color,
                                            }}
                                        />
                                    </div>

                                    {hasPlayed && (
                                        <span className={styles.count}>
                                            Քանակ՝ {item.count}
                                        </span>
                                    )}
                                </div>
                            );
                        })}
                    </div>

                    <div className={styles.summary}>
                        <h3>
                            {hasPlayed
                                ? `Տեսական հավանականություն՝ ${theoreticalProbability.toFixed(1)}%`
                                : "Տեսական հավանականություն"}
                        </h3>

                        <p>
                            {hasPlayed
                                ? `Կատարվել է ${total} փորձ։ Փորձնական արդյունքները համեմատվում են տեսական հավանականության հետ։`
                                : `Յուրաքանչյուր արդյունքի տեսական հավանականությունը ${theoreticalProbability.toFixed(1)}% է։ Կատարի՛ր փորձը՝ արդյունքները տեսնելու համար։`}
                        </p>
                    </div>

                    {hasPlayed && (
                        <div className={styles.statistics}>
                            <div className={styles.statItem}>
                                <span>Փորձերի քանակ</span>
                                <strong>{total.toLocaleString("hy-AM")}</strong>
                            </div>

                            <div className={styles.statItem}>
                                <span>Միջին շեղում</span>
                                <strong>{averageDifference.toFixed(2)}%</strong>
                            </div>

                            <div className={styles.statItem}>
                                <span>Վերջին արդյունք</span>
                                <strong>{lastResult}</strong>
                            </div>
                        </div>
                    )}
                </div>
            </section>
        </main>
    );
}
