import React from 'react'
import styles from "@/app/home_page/style/first_componet.module.scss"
import Image from 'next/image'
import diagram from "@/public/imges/diagram_img.jpg"

const First_componet = () => {
    return (
        <div className={styles.div_container}>
            <div className={styles.text_continer}>
                <p className={styles.about_title}>ՄԱԹԵՄԱՏԻԿԱՆ՝ ԻՐԱԿԱՆ ԿՅԱՆՔՈՒՄ</p>
                <h2 className={styles.title}>ՀԱՎԱՆԱԿԱՆՈՒԹՅԱՆ ՏԵՍՈՒԹՅՈՒՆՆ ՈՒ ՎԻՃԱԿԱԳՐՈՒԹՅՈՒՆԸ ՄԱՐԴՈՒ ԿՅԱՆՔՈՒՄ</h2>
                <h4 className={styles.about}>Մաթեմատիկան մեր առօրյայի անբաժան մասն է։Հավանականությունների տեսությունն ու վիճակագրությունը օգնում են հատկապես պատահական երևույթները, վերլուծել տվյալները և ճիշտ որոշումներ կյացնել։</h4>
            </div>
            <div className={styles.img_container}>
                <Image
                    src={diagram}
                    alt="Մաթեմատիկա"
                    width={500}
                    height={500}
                    priority
                    className={styles.img}
                />
            </div>
        </div>
    )
}

export default First_componet