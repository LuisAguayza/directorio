const CONTACT_TYPES = new Set(['person', 'company']);
const VALID_PROVINCES = new Set([
  '01', '02', '03', '04', '05', '06', '07', '08', '09', '10',
  '11', '12', '13', '14', '15', '16', '17', '18', '19', '20',
  '21', '22', '23', '24', '30',
]);

function isNumeric(value) {
  return /^\d+$/.test(value);
}

function hasValidProvince(number) {
  return VALID_PROVINCES.has(number.slice(0, 2));
}

function hasValidEstablishment(number) {
  return number.slice(10, 13) !== '000';
}

function checkModulo10(number) {
  const coefficients = [2, 1, 2, 1, 2, 1, 2, 1, 2];
  const total = coefficients.reduce((sum, coefficient, index) => {
    const product = Number(number[index]) * coefficient;
    return sum + (product > 9 ? product - 9 : product);
  }, 0);

  return (10 - (total % 10)) % 10;
}

function checkModulo11(number, coefficients) {
  const total = coefficients.reduce((sum, coefficient, index) => (
    sum + Number(number[index]) * coefficient
  ), 0);
  const remainder = total % 11;

  return remainder === 0 ? 0 : 11 - remainder;
}

function validarCedula(number) {
  if (typeof number !== 'string') return false;
  const value = number.trim();

  if (value.length !== 10 || !isNumeric(value) || !hasValidProvince(value)) {
    return false;
  }

  const thirdDigit = Number(value[2]);
  if (thirdDigit > 5) return false;

  return checkModulo10(value) === Number(value[9]);
}

function validarRucPersona(number) {
  if (typeof number !== 'string') return false;
  const value = number.trim();

  return value.length === 13
    && isNumeric(value)
    && validarCedula(value.slice(0, 10))
    && hasValidEstablishment(value);
}

function validarRucEmpresa(number) {
  if (typeof number !== 'string') return false;
  const value = number.trim();

  if (value.length !== 13 || !isNumeric(value) || !hasValidProvince(value) || !hasValidEstablishment(value)) {
    return false;
  }

  const thirdDigit = value[2];

  if (thirdDigit === '9') {
    const checkDigit = checkModulo11(value, [4, 3, 2, 7, 6, 5, 4, 3, 2]);
    return checkDigit === Number(value[9]);
  }

  if (thirdDigit === '6') {
    const checkDigit = checkModulo11(value, [3, 2, 7, 6, 5, 4, 3, 2]);
    return checkDigit === Number(value[8]);
  }

  return false;
}

function validarIdentificacion(contactType, number) {
  if (!CONTACT_TYPES.has(contactType)) return false;

  if (contactType === 'company') {
    return validarRucEmpresa(number);
  }

  return validarCedula(number) || validarRucPersona(number);
}

module.exports = {
  validarCedula,
  validarRucPersona,
  validarRucEmpresa,
  validarIdentificacion,
};
