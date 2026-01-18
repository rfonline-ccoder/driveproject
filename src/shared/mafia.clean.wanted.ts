export const MAFIA_CLEAN_WANTED_CONFIG: {
    /** Имя */
    name: string,
    /** Модель НПЦ */
    model: string,
    /** Местоположение НПЦ */
    pos: {x: number, y: number, z: number},
    /** Угол поворота НПЦ */
    heading: number,
    /** Стоимость за 1 уровень розыска */
    costPerStar: number,
}[] = [
        {
            name: "Reira",
            model: "a_f_y_femaleagent",
            pos: {x: 705.81, y: -966.68, z: 30.41},
            heading: 300,
            costPerStar: 5000,
        },
        {
            name: "Eduard",
            model: "s_m_y_devinsec_01",
            pos: {x: -749.69, y: 5589.60, z: 38.03},
            heading: 231,
            costPerStar: 5000,
        },
        {
            name: "Ivan",
            model: "csb_reporter",
            pos: {x: 1702.38, y: 3290.27, z: 48.92},
            heading: 286,
            costPerStar: 5000,
        }
    ]