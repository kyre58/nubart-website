// ---- Nubart TRANSLATE Cost Calculator ----
const CALC_BASE = 349;
const CALC_EXTRA = 39;
const CALC_INCLUDED = 2;    // stream-hours included in base rate per event day

// LWAC non-transferable access cards (step 4)
const CALC_PYO_SETUP    = 79;     // Print-Your-Own one-off setup fee
const CALC_PYO_PER_CODE = 1.50;   // per non-transferable code
const CALC_PYO_MIN      = 50;     // minimum codes for Print-Your-Own

let calcState = {
    days: 0,
    hoursPerDay: 0,
    multiroom: false,
    rooms: [],              // [{hours}] per room
    lwac: null,             // null | 'no' | 'pyo', set in step 4
    lwacQty: 0              // number of PYO cards, only when lwac === 'pyo'
};

// Format a money amount, showing cents only when the value is fractional
// (PYO totals can land on a half-euro because of the €1.50 per-code price).
// Per-page options in window.CALC_I18N: `locale` (number format, default 'de-DE' as before) and
// `money(formatted)` (where the euro sign goes, default prefix: €1.234).
function calcLocale() {
    return (window.CALC_I18N && window.CALC_I18N.locale) || 'de-DE';
}
function calcMoney(formatted) {
    const fn = window.CALC_I18N && window.CALC_I18N.money;
    return fn ? fn(formatted) : '€' + formatted;
}
function calcFmt(n) {
    return n.toLocaleString(calcLocale(), {
        minimumFractionDigits: n % 1 === 0 ? 0 : 2,
        maximumFractionDigits: 2
    });
}

function calcGoToStep(n) {
    [1,2,3,4,5].forEach(i => {
        const el = document.getElementById('calc-step-' + i);
        if (el) el.hidden = true;
    });
    const target = document.getElementById('calc-step-' + n);
    if (target) target.hidden = false;
}

// ---- Whole-number validation (days, rooms, cards) ----
// We bill one base fee per event day and per stream: half days / half rooms don't exist.
// Returns an integer, or null (and shows an inline error) if the field isn't a whole number.
function calcWholeNumberError(el, show) {
    let fb = document.getElementById(el.id + '-whole-error');
    if (!fb) {
        fb = document.createElement('div');
        fb.id = el.id + '-whole-error';
        fb.className = 'nb-field-error';
        el.insertAdjacentElement('afterend', fb);
    }
    if (show) {
        const i18n = Object.assign({}, CALC_I18N_DEFAULT, window.CALC_I18N || {});
        fb.textContent = i18n.wholeNumberError;
        el.classList.add('nb-field--invalid');
        el.setAttribute('aria-describedby', fb.id);
    } else {
        fb.textContent = '';
        el.removeAttribute('aria-describedby');
    }
}

function calcReadWhole(el) {
    const raw = String(el.value).trim();
    // badInput: browser couldn't parse what was typed (e.g. "1,5" in some locales)
    if (el.validity && el.validity.badInput) { calcWholeNumberError(el, true); return null; }
    if (raw === '') { calcWholeNumberError(el, false); return NaN; }   // empty: handled by caller
    if (!/^\d+$/.test(raw)) { calcWholeNumberError(el, true); return null; }
    calcWholeNumberError(el, false);
    return parseInt(raw, 10);
}

function calcAttachWholeNumberGuard(id, onChange) {
    const el = document.getElementById(id);
    if (!el) return;
    el.setAttribute('step', '1');
    el.setAttribute('inputmode', 'numeric');
    // Block decimal separators (and exponent/sign characters) while typing
    el.addEventListener('keydown', function (e) {
        if (['.', ',', 'e', 'E', '+', '-'].includes(e.key)) {
            e.preventDefault();
            calcWholeNumberError(el, true);
        }
    });
    // Catches paste, drag-and-drop and mobile keyboards
    el.addEventListener('input', function () {
        const v = calcReadWhole(el);
        if (v === null) { el.classList.add('nb-field--invalid'); }
        else { el.classList.remove('nb-field--invalid'); }
        if (onChange) onChange();
    });
}

document.addEventListener('DOMContentLoaded', function () {
    calcAttachWholeNumberGuard('calc-days');
    calcAttachWholeNumberGuard('calc-room-count');
    calcAttachWholeNumberGuard('calc-lwac-qty');
});

function calcStep1Next() {
    const dEl = document.getElementById('calc-days');
    const days = calcReadWhole(dEl);
    const hours = parseFloat(document.getElementById('calc-hours').value);
    const hEl = document.getElementById('calc-hours');
    let ok = true;
    if (!days || days < 1) { dEl.classList.add('nb-field--invalid'); ok = false; } else { dEl.classList.remove('nb-field--invalid'); }
    if (!hours || hours <= 0) { hEl.classList.add('nb-field--invalid'); ok = false; } else { hEl.classList.remove('nb-field--invalid'); }
    if (!ok) return;
    calcState.days = days;
    calcState.hoursPerDay = hours;
    calcGoToStep(2);
}

function calcSetMultiroom(isMulti) {
    calcState.multiroom = isMulti;
    document.getElementById('btn-multiroom-no').classList.toggle('nb-button--outline', isMulti);
    document.getElementById('btn-multiroom-yes').classList.toggle('nb-button--outline', !isMulti);
    const form = document.getElementById('calc-multiroom-form');
    form.hidden = !isMulti;
}

function calcRenderRoomTable() {
    const n = calcReadWhole(document.getElementById('calc-room-count'));
    const wrap = document.getElementById('calc-room-table-wrap');
    if (!n || n < 2) { wrap.innerHTML = ''; return; }
    const i18n = Object.assign({}, CALC_I18N_DEFAULT, window.CALC_I18N || {});
    let html = `<table class="nb-translate__room-table"><thead><tr><th>${i18n.tableRoom}</th><th>${i18n.tableHours}</th></tr></thead><tbody>`;
    for (let i = 1; i <= n; i++) {
        const prev = calcState.rooms[i-1] ? calcState.rooms[i-1].hours : calcState.hoursPerDay;
        html += `<tr><td class="nb-translate__room-label">${i18n.roomLabel(i)}</td><td><input type="number" class="nb-field nb-translate__field-compact" id="calc-room-${i}" min="0.5" step="0.5" max="24" value="${prev || ''}"></td></tr>`;
    }
    html += '</tbody></table>';
    wrap.innerHTML = html;
}

function calcStep2Next() {
    if (calcState.multiroom) {
        const n = calcReadWhole(document.getElementById('calc-room-count'));
        if (!n || n < 2) {
            document.getElementById('calc-room-count').classList.add('nb-field--invalid');
            return;
        }
        document.getElementById('calc-room-count').classList.remove('nb-field--invalid');
        calcState.rooms = [];
        let ok = true;
        for (let i = 1; i <= n; i++) {
            const el = document.getElementById('calc-room-' + i);
            const h = parseFloat(el ? el.value : '');
            if (!h || h <= 0) {
                if (el) el.classList.add('nb-field--invalid');
                ok = false;
            } else {
                if (el) el.classList.remove('nb-field--invalid');
                calcState.rooms.push({ hours: h });
            }
        }
        if (!ok) return;
    }
    // Step IDs keep their old numbers: the former step 3 (free trial deduction)
    // was removed, so step 2 leads to step 4.
    calcGoToStep(4);
}

function calcSetLwac(choice) {
    calcState.lwac = choice;
    ['no','pyo'].forEach(c => {
        const btn = document.getElementById('btn-lwac-' + c);
        if (btn) {
            btn.classList.toggle('nb-button--outline', c !== choice);
        }
    });
    const pyoForm = document.getElementById('calc-lwac-pyo-form');
    if (pyoForm) pyoForm.hidden = choice !== 'pyo';
    const warn = document.getElementById('calc-lwac-warning');
    if (warn) warn.hidden = true;
}

function calcStep4Next() {
    const choice = calcState.lwac;
    if (choice === null) {
        document.getElementById('calc-lwac-warning').hidden = false;
        return;
    }
    document.getElementById('calc-lwac-warning').hidden = true;

    if (choice === 'pyo') {
        const el = document.getElementById('calc-lwac-qty');
        const qty = calcReadWhole(el);
        if (!qty || qty < CALC_PYO_MIN) {
            el.classList.add('nb-field--invalid');
            return;
        }
        el.classList.remove('nb-field--invalid');
        calcState.lwacQty = qty;
    } else {
        calcState.lwacQty = 0;
    }

    calcCompute();
    calcGoToStep(5);
}

function calcCompute() {
    const { days, hoursPerDay, multiroom, rooms } = calcState;
    const i18n = Object.assign({}, CALC_I18N_DEFAULT, window.CALC_I18N || {});
    const ui   = Object.assign({}, CALC_I18N_DEFAULT.ui, ((window.CALC_I18N || {}).ui) || {});

    // Base fee is FLAT per event day regardless of number of rooms/streams.
    // It includes 2 combined stream-hours per day in total (not per room).
    // Extra hours = all stream-hours above 2 per day, summed across all rooms.

    const baseFee = CALC_BASE * days;

    let totalBillableHours = 0;
    let totalExtraHours = 0;

    if (!multiroom) {
        const h = Math.ceil(hoursPerDay);
        totalBillableHours = h * days;
        totalExtraHours = Math.max(0, h - CALC_INCLUDED) * days;
    } else {
        rooms.forEach(r => {
            totalBillableHours += Math.ceil(r.hours) * days;
        });
        const streamHoursPerDay = rooms.reduce((sum, r) => sum + Math.ceil(r.hours), 0);
        totalExtraHours = Math.max(0, streamHoursPerDay - CALC_INCLUDED) * days;
    }

    const extraFee = totalExtraHours * CALC_EXTRA;

    // LWAC non-transferable access cards
    let lwacCost = 0;
    let lwacLabel = '';
    if (calcState.lwac === 'pyo') {
        lwacCost = CALC_PYO_SETUP + (calcState.lwacQty * CALC_PYO_PER_CODE);
        lwacLabel = ui.lwacPyoLabel(calcState.lwacQty);
    }

    const total = baseFee + extraFee + lwacCost;

    // Render total
    document.getElementById('calc-result-total').textContent = calcMoney(calcFmt(total));

    // Render breakdown
    const bd = document.getElementById('calc-result-breakdown');
    const lwacRow = calcState.lwac === 'pyo' ? `
        <li class="nb-translate__breakdown-row">
            <span class="nb-muted">${lwacLabel}</span>
            <strong>${calcMoney(calcFmt(lwacCost))}</strong>
        </li>` : '';

    bd.innerHTML = `
        <li class="nb-translate__breakdown-row">
            <span class="nb-muted">${ui.baseFee(days)}</span>
            <strong>${calcMoney(baseFee.toLocaleString(calcLocale()))}</strong>
        </li>
        <li class="nb-translate__breakdown-row">
            <span class="nb-muted">${ui.extraHours(totalExtraHours)}</span>
            <strong>${totalExtraHours > 0 ? calcMoney((totalExtraHours * CALC_EXTRA).toLocaleString(calcLocale())) : i18n.emptyValue}</strong>
        </li>
        ${lwacRow}
        <li class="nb-translate__breakdown-total">
            <span class="nb-muted">${ui.totalHours}</span>
            <strong>${totalBillableHours} h</strong>
        </li>`;

    // Render summary chips
    const chips = document.getElementById('calc-summary-chips');
    const chip = text => `<span class="nb-translate__summary-chip">${text}</span>`;
    chips.innerHTML = `
        ${chip(ui.chipDays(days))}
        ${!multiroom
            ? chip(ui.chipRoom(hoursPerDay))
            : rooms.map((r,idx) => chip(`${i18n.roomLabel(idx+1)}: ${i18n.perDay(r.hours)}`)).join('')
        }
        ${calcState.lwac === 'pyo' ? chip(ui.lwacPyoChip(calcState.lwacQty)) : ''}`;
}

// Default English strings — override per page via window.CALC_I18N
const CALC_I18N_DEFAULT = {
    email:        'info@nubart.eu',
    emptyValue:   '—',
    subject:      (days, total) => `Quote request – Nubart TRANSLATE event (${days} day${days>1?'s':''}, est. ${total})`,
    roomLabel:    (i)           => `Room ${i}`,
    roomSuffix:   (n)           => `${n} simultaneous rooms`,
    eventDays:    (days)        => `${days} day${days>1?'s':''}`,
    perDay:       (h)           => `${h} h/day`,
    oneRoom:      '1 room',
    listSep:      ', ',
    tableRoom:    'Room',
    wholeNumberError: 'Only whole numbers can be entered (no decimals).',
    tableHours:   'Hours of active use per day',
    lwacNo:       'No (standard QR code)',
    lwacPyo:      (qty) => `Print-Your-Own non-transferable cards (${qty} codes)`,
    body:         (eventDetails, total, accessControl) =>
`Hello,

I used the cost calculator for Nubart TRANSLATE on your website and would like to receive an official quote for the following event:

Event details: ${eventDetails}
Access control: ${accessControl}
Estimated total (calculator): ${total} excl. VAT

Please send me an official quote addressed to my company.

[Please add your name, company name, and VAT number here]

Thank you`,
    ui: {
        baseFee:        (days) => `Base fee (${days} day${days>1?'s':''}, incl. 2 h/day)`,
        extraHours:     (h)    => `Extra hours (${h} h × €${CALC_EXTRA})`,
        totalHours:     'Total stream-hours billed',
        chipDays:       (days) => `${days} event day${days>1?'s':''}`,
        chipRoom:       (h)    => `${h} h/day · 1 room`,
        lwacPyoLabel:   (qty) => `Print-Your-Own cards (${qty} codes)`,
        lwacPyoChip:    (qty) => `${qty} PYO cards`
    }
};

function calcRequestQuote() {
    const { days, hoursPerDay, multiroom, rooms } = calcState;
    const i18n = Object.assign({}, CALC_I18N_DEFAULT, window.CALC_I18N || {});

    const totalEl = document.getElementById('calc-result-total');
    const total = totalEl ? totalEl.textContent : i18n.emptyValue;

    let eventDetails;
    if (!multiroom) {
        eventDetails = [i18n.eventDays(days), i18n.perDay(hoursPerDay), i18n.oneRoom].join(i18n.listSep);
    } else {
        const roomList = rooms.map((r,i) => `${i18n.roomLabel(i+1)}: ${i18n.perDay(r.hours)}`).join(' | ');
        eventDetails = `${i18n.eventDays(days)}${i18n.listSep}${i18n.roomSuffix(rooms.length)} (${roomList})`;
    }

    const accessControl = calcState.lwac === 'pyo'
        ? i18n.lwacPyo(calcState.lwacQty)
        : i18n.lwacNo;

    const subject = i18n.subject(days, total);
    const body    = i18n.body(eventDetails, total, accessControl);

    const mailtoLink = `mailto:${i18n.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    // Populate the fallback panel
    document.getElementById('calc-quote-subject').textContent = subject;
    document.getElementById('calc-quote-body').textContent = body;
    document.getElementById('calc-quote-mailto').href = mailtoLink;
    const toEl = document.getElementById('calc-quote-to');
    if (toEl) toEl.textContent = i18n.email;

    // Clipboard copy — reads feedback text from data-copied-text attribute (language-agnostic)
    const copyBtn = document.getElementById('calc-quote-copy');
    copyBtn.onclick = function() {
        const fullText = `To: ${i18n.email}\nSubject: ${subject}\n\n${body}`;
        navigator.clipboard.writeText(fullText).then(() => {
            const btn = document.getElementById('calc-quote-copy');
            const original = btn.textContent;
            const copiedText = btn.getAttribute('data-copied-text') || '✓ Copied!';
            btn.textContent = copiedText;
            btn.classList.add('nb-button--success');
            btn.classList.remove('nb-button--outline');
            setTimeout(() => {
                btn.textContent = original;
                btn.classList.remove('nb-button--success');
                btn.classList.add('nb-button--outline');
            }, 2500);
        });
    };

    // Show the panel
    const panel = document.getElementById('calc-quote-panel');
    panel.hidden = false;
    panel.scrollIntoView({ behavior: panel.hasAttribute('data-calc-instant-scroll') ? 'instant' : 'smooth', block: 'nearest' });
}

function calcCloseQuotePanel() {
    document.getElementById('calc-quote-panel').hidden = true;
}