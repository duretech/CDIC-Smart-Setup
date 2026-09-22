import { useTranslation } from "react-i18next";

const useCaseInsensitiveTranslation = () => {
    const { i18n, t: i18nextT } = useTranslation();

    const t = (key) => {
        if (!key) return "";

        const resources =
            i18n.getResourceBundle(
                i18n.language,
                "translation"
            ) || {};

        const lookupKeys = [key];
        if (key === "Select...") lookupKeys.push("Select");
        if (key === "Select") lookupKeys.push("Select...");

        const foundKey = Object.keys(resources).find(
            item => lookupKeys.some(lookupKey => item.toLowerCase() === lookupKey.toLowerCase())
        );

        return foundKey
            ? i18nextT(foundKey)
            : key;
    };

    return { t, i18n };
};

export default useCaseInsensitiveTranslation;