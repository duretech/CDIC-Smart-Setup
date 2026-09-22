import i18n from "i18next";
import { initReactI18next } from "react-i18next";

const commonUi = {
    en: {
        "Select...": "Select...",
        "Select": "Select",
        "Please fill out this field": "Please fill out this field"
    },
    es: {
        "Select...": "Seleccionar...",
        "Select": "Seleccionar",
        "Please fill out this field": "Por favor complete este campo"
    },
    fr: {
        "Select...": "Sélectionner...",
        "Select": "Sélectionner",
        "Please fill out this field": "Veuillez remplir ce champ"
    },
    hi: {
        "Select...": "चुनें...",
        "Select": "चुनें",
        "Please fill out this field": "कृपया इस फ़ील्ड को भरें"
    },
    ar: {
        "Select...": "اختر...",
        "Select": "اختر",
        "Please fill out this field": "يرجى ملء هذا الحقل"
    },
    zh: {
        "Select...": "请选择...",
        "Select": "请选择",
        "Please fill out this field": "请填写此字段"
    },
    ru: {
        "Select...": "Выбрать...",
        "Select": "Выбрать",
        "Please fill out this field": "Пожалуйста, заполните это поле"
    }
};

i18n.use(initReactI18next).init({
    lng: localStorage.getItem("locale") || "en",
    fallbackLng: "en",
    resources: Object.keys(commonUi).reduce((acc, locale) => {
        acc[locale] = { translation: commonUi[locale] };
        return acc;
    }, {}),
    interpolation: {
        escapeValue: false
    }
});

export default i18n;