import { gui } from "./gui";
import { CustomEvent } from "./custom.event";

/**
 * Lightweight bridge used by client-side modules (e.g. boombox) to interact
 * with the main CEF UI. We purposefully avoid importing the heavy
 * implementation in `src/cef/modules/CEF.ts` because it relies on `import.meta`
 * and other browser-only features that break the RageMP client bundling.
 */
export const CEF = {
    /** Отобразить/скрыть указанный GUI */
    setGui(guiName: string | null) {
        // Используем существующую функцию из gui.ts
        // fromCef = true, чтобы предотвратить рекурсивные события.
        // (если guiName === null -> скрываем GUI)
        // gui.setGui уже содержит проверку на повторные вызовы.
        // eslint-disable-next-line @typescript-eslint/ban-ts-comment
        // @ts-ignore – тип guiNames импортирован в gui.ts, но здесь не критично.
        gui.setGui(guiName as any, true);
    },

    /** Проксируем события в браузерную часть CEF */
    emit(eventName: string, ...args: any[]) {
        CustomEvent.triggerCef(eventName, ...args);
    },
};

export default CEF; 