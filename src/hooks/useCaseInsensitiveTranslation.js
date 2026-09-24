import { useMemo, useCallback } from "react";
import { useTranslation } from "react-i18next";
import { useSelector } from "react-redux";

const useCaseInsensitiveTranslation = () => {
    // const { i18n, t: i18nextT } = useTranslation();
    // const translations = useSelector((state) => state?.translation?.translations);

    // const lookupMap = useMemo(() => {
    //     const resources =
    //         i18n.getResourceBundle(i18n.language, "translation") || {};
    //     const map = new Map();
    //     Object.keys(resources).forEach((item) => {
    //         map.set(item.toLowerCase(), item);
    //     });
    //     return map;
    // }, [i18n, i18n.language, translations]);

    // const t = useCallback((key) => {
    //     if (!key) return "";

    //     const lookupKeys = [key];
    //     if (key === "Select...") lookupKeys.push("Select");
    //     if (key === "Select") lookupKeys.push("Select...");

    //     const foundKey = lookupKeys
    //         .map((lookupKey) => lookupMap.get(String(lookupKey).toLowerCase()))
    //         .find(Boolean);

    //     return foundKey ? i18nextT(foundKey) : key;
    // }, [lookupMap, i18nextT]);

    // return { t, i18n };
     const { i18n, t: i18nextT } = useTranslation();

    const t = useCallback(
        (key) => {
            if (!key) return "";

            // Exact case-sensitive key lookup
            const translated = i18nextT(key, { defaultValue: key });

            return translated;
        },
        [i18nextT]
    );

    return { t, i18n };
};

export default useCaseInsensitiveTranslation;
