import i18n from "i18next";
import { initReactI18next } from "react-i18next";

const commonUi = {
    en: {
        "Select...": "Select...",
        "Select": "Select",
        "Please fill out this field": "Please fill out this field",
        "Please select an item": "Please select an item"
    },
    es: {
        "Select...": "Seleccionar...",
        "Select": "Seleccionar",
        "Please fill out this field": "Por favor complete este campo",
        "Please select an item": "Por favor seleccione un elemento"
    },
    fr: {
        "Select...": "Sélectionner...",
        "Select": "Sélectionner",
        "Please fill out this field": "Veuillez remplir ce champ",
        "Please select an item": "Veuillez sélectionner un élément"
    },
    hi: {
        "Select...": "चुनें...",
        "Select": "चुनें",
        "Please fill out this field": "कृपया इस फ़ील्ड को भरें",
        "Please select an item": "कृपया एक आइटम चुनें"
    },
    ar: {
        "Select...": "اختر...",
        "Select": "اختر",
        "Please fill out this field": "يرجى ملء هذا الحقل",
        "Please select an item": "يرجى تحديد عنصر"
    },
    zh: {
        "Select...": "请选择...",
        "Select": "请选择",
        "Please fill out this field": "请填写此字段",
        "Please select an item": "请选择一项"
    },
    ru: {
        "Select...": "Выбрать...",
        "Select": "Выбрать",
        "Please fill out this field": "Пожалуйста, заполните это поле",
        "Please select an item": "Пожалуйста, выберите элемент"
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