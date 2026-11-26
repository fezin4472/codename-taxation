export const FormatWithMask = (value, mask) => {
    if (!value) return "";
    let numericValue = value.replace(/[\D]/g, "");
    let maskedValue = "";
    let valueIndex = 0;
    for (let i = 0; i < mask.length; i++) {
        if (mask[i] === "#") {
            maskedValue += numericValue[valueIndex] || "";
            valueIndex++;
        } else {
            maskedValue += mask[i];
        }
        if (value >= numericValue.length) break;
    }
    return maskedValue;
};

export const CPF_MASK = "###.###.###-##";