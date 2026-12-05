
"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./navigation.module.scss";

const Nav_menu = () => {
    const pathname = usePathname();
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className={styles.nav_container}>
            <div className={styles.nav_content}>

                <div className={styles.logo}>
                    <Link href="/" onClick={() => setIsOpen(false)}>
                        <span>∑</span>
                    </Link>
                </div>

                <button
                    className={`${styles.burger} ${isOpen ? styles.open : ""}`}
                    onClick={() => setIsOpen(!isOpen)}
                    aria-label="Բացել մենյուն"
                    aria-expanded={isOpen}
                >
                    <span></span>
                    <span></span>
                    <span></span>
                </button>

                <div className={`${styles.nav_menu} ${isOpen ? styles.show : ""}`}>
                    <Link href="/" className={`${styles.nav_item} ${pathname === "/" ? styles.active : ""}`} onClick={() => setIsOpen(false)}>Գլխավոր</Link>

                    <Link href="/probability" className={`${styles.nav_item} ${pathname === "/probability" ? styles.active : ""}`} onClick={() => setIsOpen(false)}>Հավանականություն</Link>

                    <Link href="/statistics" className={`${styles.nav_item} ${pathname === "/statistics" ? styles.active : ""}`} onClick={() => setIsOpen(false)}>Վիճակագրություն</Link>

                    <Link href="/applications" className={`${styles.nav_item} ${pathname === "/applications" ? styles.active : ""}`} onClick={() => setIsOpen(false)}>Կյանքում կիրառությունը</Link>

                    <Link href="/experiments" className={`${styles.nav_item} ${pathname === "/experiments" ? styles.active : ""}`} onClick={() => setIsOpen(false)}>Փորձեր</Link>

                    <Link href="/tests" className={`${styles.nav_item} ${pathname === "/tests" ? styles.active : ""}`} onClick={() => setIsOpen(false)}>Թեստ</Link>

                    <Link href="/about" className={`${styles.nav_item} ${pathname === "/about" ? styles.active : ""}`} onClick={() => setIsOpen(false)}>Մեր նախագծի մասին</Link>
                </div>

            </div>
        </nav>
    );
};

export default Nav_menu;
