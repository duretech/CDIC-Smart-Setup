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

        const foundKey = Object.keys(resources).find(
            item => item.toLowerCase() === key.toLowerCase()
        );

        return foundKey
            ? i18nextT(foundKey)
            : key;
    };

    return { t };
};

export default useCaseInsensitiveTranslation;