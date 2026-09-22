const toOptionName = (opt) => (typeof opt === "string" ? opt : opt?.name || "");

export const buildLanguageSlots = (languages) =>
  (languages || []).map((lang) => ({
    locale: lang.value,
    property: "NAME",
    value: "",
  }));

export const mergeLanguageTranslations = (languages, savedLanguages) => {
  const slots = buildLanguageSlots(languages);
  if (!Array.isArray(savedLanguages) || savedLanguages.length === 0) return slots;
  return slots.map((slot) => {
    const found = savedLanguages.find((lang) => lang && lang.locale === slot.locale);
    return found ? { ...slot, value: found.value || "" } : slot;
  });
};

const getRowTranslations = (row, optionName) => {
  if (!row || typeof row !== "object") return undefined;
  if (optionName !== undefined && row[optionName] !== undefined) return row[optionName];
  const keys = Object.keys(row);
  return keys.length ? row[keys[0]] : undefined;
};

export const normalizeTranslationList = (raw, languages) => {
  const slots = buildLanguageSlots(languages);
  const list = Array.isArray(raw)
    ? raw
    : raw && typeof raw === "object"
      ? Object.values(raw).filter((item) => item && item.locale)
      : [];
  return slots.map((slot) => {
    const found = list.find((item) => item && item.locale === slot.locale);
    return found ? { ...slot, value: found.value || "" } : slot;
  });
};

export const buildOptionLocaleArray = (optionNames, existingLocale, languages) => {
  const names = (optionNames || []).map(toOptionName);
  const existingRows = Array.isArray(existingLocale) ? existingLocale : [];
  return names.map((name, idx) => {
    let raw = getRowTranslations(existingRows[idx], name);
    if (raw === undefined && existingLocale && !Array.isArray(existingLocale) && existingLocale[name]) {
      raw = existingLocale[name];
    }
    return { [name]: normalizeTranslationList(raw, languages) };
  });
};

export const getOptionLocaleValue = (localeArray, optionIndex, optionName, locale) => {
  const translations = getRowTranslations(localeArray?.[optionIndex], optionName);
  if (!Array.isArray(translations)) return "";
  const found = translations.find((item) => item && item.locale === locale);
  return found?.value || "";
};

export const upsertOptionLocaleValue = (
  localeArray,
  optionIndex,
  optionName,
  locale,
  value,
  languages
) => {
  const next = (localeArray || []).map((row) => ({ ...(row || {}) }));
  while (next.length <= optionIndex) next.push({});
  const translations = normalizeTranslationList(
    getRowTranslations(next[optionIndex], optionName),
    languages
  ).map((item) => (item.locale === locale ? { ...item, value } : item));
  next[optionIndex] = { [optionName || ""]: translations };
  return next;
};

export const renameOptionLocaleKey = (localeArray, optionIndex, optionName, languages) => {
  const next = (localeArray || []).map((row) => ({ ...(row || {}) }));
  while (next.length <= optionIndex) next.push({});
  const translations = normalizeTranslationList(
    getRowTranslations(next[optionIndex], optionName),
    languages
  );
  next[optionIndex] = { [optionName || ""]: translations };
  return next;
};
