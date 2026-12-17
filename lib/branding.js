'use strict';

const BENSON TECHY MD_BRANDS = Object.freeze([
    '𝐁𝐄𝐍𝐒𝐎𝐍 𝐓𝐄𝐂𝐇𝐘 𝐌𝐃',
    '𝑩𝑬𝑵𝑺𝑶𝑵 𝑻𝑬𝑪𝑯𝒀 𝑴𝑫',
    '𝘽𝙀𝙉𝙎𝙊𝙉 𝙏𝙀𝘾𝙃𝙔 𝙈𝘿',
    '𝙱𝙴𝙽𝚂𝙾𝙽 𝚃𝙴𝙲𝙷𝚈 𝙼𝙳',
    'ＢＥＮＳＯＮ ＴＥＣＨＹ ＭＤ',
    '꧁༺ BENSON TECHY MD ༻꧂',
    '『BENSON TECHY MD』',
    '◈ B E N S O N  T E C H Y  M D ◈',
    '⚡ BENSON TECHY MD ⚡',
    '𓆩 BENSON TECHY MD 𓆪',
    '乂 BENSON TECHY MD 乂',
    '✦ 𝑩𝑬𝑵𝑺𝑶𝑵 𝑻𝑬𝑪𝑯𝒀 𝑴𝑫 ✦'
]);

function getBenson Techy MDMdBrand() {
    return BENSON TECHY MD_BRANDS[Math.floor(Math.random() * BENSON TECHY MD_BRANDS.length)];
}

module.exports = {
    BENSON TECHY MD_BRANDS,
    getBenson Techy MDMdBrand
};
