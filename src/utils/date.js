export function parseRuDateToISO(ru) {

    const m = /^(\d{2})\.(\d{2})\.(\d{4})$/.exec(String(ru).trim());
    if (!m) return null;

    const dd = Number(m[1]);
    const mm = Number(m[2]);
    const yyyy = Number(m[3]);

    if (yyyy < 1900 || yyyy > 2100) return null;
    if (mm < 1 || mm > 12) return null;
    if (dd < 1 || dd > 31) return null;

    const d = new Date(yyyy, mm - 1, dd);
    if (
        d.getFullYear() !== yyyy ||
        d.getMonth() !== mm - 1 ||
        d.getDate() !== dd
    ) {
        return null;
    }

    const iso = `${String(yyyy).padStart(4, '0')}-${String(mm).padStart(2, '0')}-${String(dd).padStart(2, '0')}`;
    return iso;
}

export function isoToRu(iso) {
    // YYYY-MM-DD -> DD.MM.YYYY
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(iso));
    if (!m) return '';
    return `${m[3]}.${m[2]}.${m[1]}`;
}

export function compareIsoDesc(a, b) {

    if (a === b) return 0;
    return a > b ? -1 : 1;
}

export function formatKm(value) {

    const n = Number(value);
    if (!Number.isFinite(n)) return '0';
    const fixed = Math.round(n * 10) / 10; // шаг 0.1
    return Number.isInteger(fixed) ? String(fixed) : fixed.toFixed(1).replace(/\.0$/, '');
}