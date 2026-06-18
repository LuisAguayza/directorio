const assert = require('node:assert/strict');
const test = require('node:test');

const {
  validarCedula,
  validarRucPersona,
  validarRucEmpresa,
  validarIdentificacion,
} = require('../validators/ecuadorIdentification');

test('validarCedula accepts valid Ecuadorian identification numbers', () => {
  assert.equal(validarCedula('1712345675'), true);
  assert.equal(validarCedula('1700102039'), true);
});

test('validarCedula rejects invalid Ecuadorian identification numbers', () => {
  assert.equal(validarCedula('1712345670'), false);
  assert.equal(validarCedula('2512345675'), false);
  assert.equal(validarCedula('1762345675'), false);
  assert.equal(validarCedula('17123456X5'), false);
});

test('validarRucEmpresa follows the Oracle company RUC examples', () => {
  assert.equal(validarRucEmpresa('1790085783001'), true);
  assert.equal(validarRucEmpresa('1760001040001'), true);
  assert.equal(validarRucEmpresa('AR1234567'), false);
  assert.equal(validarRucEmpresa('5790185783001'), false);
  assert.equal(validarRucEmpresa('4750185783001'), false);
});

test('validarRucPersona validates natural person RUC numbers', () => {
  assert.equal(validarRucPersona('1712345675001'), true);
  assert.equal(validarRucPersona('1700102039001'), true);
  assert.equal(validarRucPersona('1712345675000'), false);
  assert.equal(validarRucPersona('1712345670'), false);
});

test('validarIdentificacion applies the rule for each contact type', () => {
  assert.equal(validarIdentificacion('person', '1712345675'), true);
  assert.equal(validarIdentificacion('person', '1712345675001'), true);
  assert.equal(validarIdentificacion('company', '1790085783001'), true);
  assert.equal(validarIdentificacion('company', '1712345675'), false);
});
