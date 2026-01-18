/** Стоиомость подачи объявления */
export const NEWS_POST_COST = 300

export const NEWS_CATEGORY = [
    ["other", "Sonstiges"],
    ["veh", "Autos"],
    ["house", "Immobilien"],
    ["business", "Business"],
    ["job", "Arbeit"],
    ["news", "Nachrichten"],
]

export const getCategoryName = (cat: string) => {
    return NEWS_CATEGORY.find(q => q[0] === cat)[1]
}