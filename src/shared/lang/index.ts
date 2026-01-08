import de from "./de.json";
import en from "./en.json";
import es from "./es.json";
import pl from "./pl.json";
import kr from "./kr.json";
import rs from "./rs.json";
import ru from "./ru.json";
import tr from "./tr.json";

import shared from "./shared.json";
import { DEFAULT_SELECTED_LANG } from "./default";

// Определяем типы без циклических зависимостей
export type LangIdName = "ru" | "en" | "es" | "pl" | "kr" | "de" | "rs" | "tr";

export const langSharedData = {
    ...shared,
};

export const langs: Record<LangIdName, Record<string, any>> = {
    ["ru"]: { // russian localization
        ...langSharedData,
        ...ru,
    },
    ["en"]: { // english localization
        ...langSharedData,
         ...en, 
    },
    ["es"]: { // spanish localization
        ...langSharedData,
         ...es, 
    },
    ["pl"]: { // polish localization
        ...langSharedData,
         ...pl, 
    },
    ["kr"]: { // korean localization
        ...langSharedData,
         ...kr, 
    },
    ["de"]: { // german localization
        ...langSharedData,
        ...de,
    },
    ["rs"]: { // serbian localization
        ...langSharedData,
        ...rs,
    },
    ["tr"]: { // turkish localization
        ...langSharedData,
        ...tr,
    },
};

export type langData = keyof (typeof langs)[keyof typeof langs];

export type langType = keyof typeof langs;

export const langString = (
    lang: keyof typeof langs,
    id: langData,
    ...args: (number | string | boolean)[]
) => {
    if (!lang) {
        lang = DEFAULT_SELECTED_LANG;
    }
    return langStringSystem(lang, id, true, ...args);
};

export const langStringDefault = (
    id: langData,
    ...args: (number | string | boolean)[]
) => {
    if (!id) {
        return '';
    }
    const result = langString(DEFAULT_SELECTED_LANG, id, ...args);
    return result;
};

export const langStringExist = (key: string) => {
    return !!(langs[getAllLangs()[0]] as any)[key as any];
};

const langStringSystem = (
    lang: keyof typeof langs,
    id: langData,
    deep: boolean,
    ...args: (number | string | boolean)[]
) => {
    if (!getAllLangs().includes(lang)) {
        lang = DEFAULT_SELECTED_LANG;
    }
    let string = langs[lang][id] as string;
    if (!string) {
        return '';
    }
    args.map((q, ii) => {
        const i = ii + 1;
        const reg = new RegExp(`%${i}%`, "gi");
        string = string.replace(reg, String(q));
    });
    if (deep) {
        const test = string.match(new RegExp("%[a-zA-Z-_0-9]+%", "gi"));
        test?.forEach((value, i) => {
            const res = langStringSystem(
                lang,
                value.replace(new RegExp("%", "gi"), "") as any,
                false,
                ...args,
            );
            if (res) {
                string = string.replace(value, res);
            }
        });
    }
    return string;
};

export const allLangStrings = (id: langData, ...args: (number | string | boolean)[]) => {
    const res: string[] = [];

    Object.values(langs).forEach((data) => {
        let string = data[id] as string;

        if (!string) {
            return "";
        }

        args.map((q, ii) => {
            const i = ii + 1;
            const reg = new RegExp(`%${i}%`, "gi");

            string = string.replace(reg, String(q));
        });

        res.push(string);
    });

    return res;
};

export const getAllLangsKeys = () => {
    const res: langData[] = [];

    Object.values(langs).forEach((data) => {
        (Object.keys(data) as any).forEach((key: langData) => {
            if (!res.includes(key)) {
                res.push(key);
            }
        });
    });

    return res;
};

export const getAllLangs = () => {
    return Object.keys(langs) as langType[];
};

export const getAllLangData = (): Record<LangIdName, Record<string, any>> => {
    return langs;
};

export { DEFAULT_SELECTED_LANG };

// Добавляем импорт автосалонной локализации
import "./autosalon_localization";
