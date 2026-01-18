import { DEFAULT_SELECTED_LANG } from "../../shared/lang/default";
import { getAllLangs, langData, langString, langType } from "../../shared/lang";
import { CustomEvent } from "./custom.event";

export let currentLang: langType = DEFAULT_SELECTED_LANG;

console.log('[LANG] Initialized with default language:', currentLang);

// Функция установки языка с триггером события для перерисовки компонентов
export const SetLang = (lang: langType) => {
  console.log('[LANG] SetLang called with:', lang, 'current:', currentLang);
  
  if (!getAllLangs().includes(lang)) {
    console.error('[LANG] Invalid language:', lang);
    return;
  }
  
  currentLang = lang;
  localStorage.setItem('admin:selectedLang', lang);
  console.log('[LANG] Language changed to:', lang);
  
  // Триггерим событие для обновления всех компонентов, использующих локализацию
  CustomEvent.trigger("lang:changed", lang);
}

// Функция для получения текущего языка
export const GetCurrentLang = (): langType => {
  return currentLang;
}

export const LangString = (key: langData, ...args: (number | string | boolean)[]) => {
  return langString(currentLang, key, ...args);
};
