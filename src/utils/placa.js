const MENSAJE_PLACA = 'La placa solo puede tener letras, números, espacios o guiones';
const PLACA_MAX = 20;

// Mayúsculas y un solo espacio. "cl  123456" queda "CL 123456".
// Devuelve null si está vacía, pasa de 20 caracteres o trae otros símbolos.
function normalizarPlaca(value) {
    if (value == null) return null;
    const placa = String(value).trim().toUpperCase().replace(/\s+/g, ' ');
    if (!placa || placa.length > PLACA_MAX) return null;
    if (!/^[A-Z0-9]+(?:[ -][A-Z0-9]+)*$/.test(placa)) return null;
    return placa;
}

// Identidad de la placa: "CL 123456" y "CL-123456" coinciden con "CL123456".
function clavePlaca(placa) {
    return String(placa || '').toUpperCase().replace(/[ -]/g, '');
}

function prepararPlaca(value) {
    const raw = value == null ? '' : String(value).trim();
    if (!raw) return { ok: false, message: 'Placa es obligatoria' };
    const placa = normalizarPlaca(raw);
    if (!placa) return { ok: false, message: MENSAJE_PLACA };
    return { ok: true, placa, clave: clavePlaca(placa) };
}

// Columna fija del código (nunca input del usuario). Compara sin espacios ni guiones.
function sqlClavePlaca(columna) {
    return `REPLACE(REPLACE(UPPER(${columna}), ' ', ''), '-', '')`;
}

module.exports = {
    MENSAJE_PLACA,
    PLACA_MAX,
    normalizarPlaca,
    clavePlaca,
    prepararPlaca,
    sqlClavePlaca
};
