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

const translationText = (item) => {
  if (!item || typeof item !== "object") return "";
  return item.value || item.name || "";
};

const fillBlankSlots = (primaryList, fallbackList) =>
  (primaryList || []).map((slot) => {
    if (slot?.value) return slot;
    const found = (fallbackList || []).find((item) => item && item.locale === slot.locale);
    return found?.value ? { ...slot, value: found.value } : slot;
  });

const rowsFromLocaleKeyed = (names, existingLocale, languages) => {
  if (!existingLocale || Array.isArray(existingLocale) || typeof existingLocale !== "object") return null;
  const keyed = Object.keys(existingLocale).some(
    (key) =>
      Array.isArray(existingLocale[key]) &&
      existingLocale[key].some(
        (item) => item && (item.code === key || item.locale === key) && translationText(item)
      )
  );
  if (!keyed) return null;
  return names.map((name, idx) => ({
    [name]: buildLanguageSlots(languages).map((slot) => {
      const bucket = existingLocale[slot.locale];
      const item = Array.isArray(bucket) ? bucket[idx] : undefined;
      return { ...slot, value: translationText(item) };
    }),
  }));
};

const optionTranslationSource = (opt) => {
  if (!opt || typeof opt !== "object") return [];
  const languages = Array.isArray(opt.languages) ? opt.languages : [];
  const translations = Array.isArray(opt.translations) ? opt.translations : [];
  return [...languages, ...translations];
};

export const localeRowsFromCheckboxChildren = (names, childOptions) => {
  const children = Array.isArray(childOptions) ? childOptions : [];
  return (names || []).map((name, idx) => {
    const child =
      children.find((opt) => opt && (opt.name === name || opt.code === name || opt.orignalname === name)) ||
      children[idx];
    return { [name]: optionTranslationSource(child) };
  });
};

export const mergeCheckboxOptionLocales = (names, optionvaluesLocale, childOptions, languages) => {
  const optionNames = (names || []).map(toOptionName);
  const saved = buildOptionLocaleArray(optionNames, optionvaluesLocale, languages);
  const legacy = rowsFromLocaleKeyed(optionNames, optionvaluesLocale, languages);
  const fromChildren = buildOptionLocaleArray(
    optionNames,
    localeRowsFromCheckboxChildren(optionNames, childOptions),
    languages
  );
  return saved.map((row, idx) => {
    const name = optionNames[idx];
    let list = row[name] || [];
    if (legacy) list = fillBlankSlots(list, legacy[idx]?.[name]);
    list = fillBlankSlots(list, fromChildren[idx]?.[name]);
    return { [name]: list };
  });
};

export const languagesFromOptionRow = (existingLanguages, localeRow, optionName) => {
  const incoming = (getRowTranslations(localeRow, optionName) || []).filter(
    (item) => item && item.locale && item.locale !== "en"
  );
  const base = Array.isArray(existingLanguages) ? existingLanguages.map((item) => ({ ...item })) : [];
  incoming.forEach((item) => {
    const matchIndex = base.findIndex(
      (el) => el && el.locale === item.locale && (!el.property || el.property === "NAME")
    );
    if (!item.value) {
      if (matchIndex !== -1) base.splice(matchIndex, 1);
      return;
    }
    const next = { locale: item.locale, property: "NAME", value: item.value };
    if (matchIndex === -1) base.push(next);
    else base[matchIndex] = { ...base[matchIndex], ...next };
  });
  return base;
};

export const applyCheckboxOptionLanguages = (dataelements, parentIndex, optionNames, localeRows, parentOptions) => {
  const names = optionNames || [];
  const languageKey = (list) =>
    (list || [])
      .filter((item) => item && item.value)
      .map((item) => `${item.locale}:${item.value}`)
      .sort()
      .join("|");
  const options = (parentOptions || []).map((opt, idx) => {
    const name = names[idx] || opt?.name || "";
    const languages = languagesFromOptionRow(opt?.languages, localeRows?.[idx], name);
    const changed = languageKey(languages) !== languageKey(opt?.languages);
    return {
      ...(opt || {}),
      name,
      languages,
      ...(changed ? { isupdate: true } : {}),
    };
  });
  const nextElements = (dataelements || []).map((el, index) => {
    if (index === parentIndex) return el;
    const match = options.find((opt) => {
      if (!opt || !el) return false;
      if (opt.dataElementId && el.dataElementId && opt.dataElementId === el.dataElementId) return true;
      if (opt.id && el.id && opt.id === el.id) return true;
      return false;
    });
    if (!match) return el;
    const changed = languageKey(match.languages) !== languageKey(el.languages);
    if (!changed) return el;
    return { ...el, languages: match.languages, isupdate: true };
  });
  return { dataelements: nextElements, options };
};

export const compactOptionLocaleArray = (localeArray) =>
  (localeArray || []).map((row) => {
    const next = {};
    Object.keys(row || {}).forEach((key) => {
      if (!Array.isArray(row[key])) {
        next[key] = row[key];
        return;
      }
      next[key] = row[key].filter(
        (item) =>
          item &&
          item.locale &&
          item.locale !== "en" &&
          String(item.value || "").trim() !== ""
      );
    });
    return next;
  });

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
