// Flux-Convert Test Suite
// Custom test runner with comprehensive test cases

// Import logic functions (for Node.js environment)
const logic = require('./logic.js');

// Simple custom test runner
class TestRunner {
  constructor() {
    this.tests = [];
    this.passed = 0;
    this.failed = 0;
  }

  test(description, testFn) {
    this.tests.push({ description, testFn });
  }

  async run() {
    console.log('🧪 Running Flux-Convert Test Suite...\n');
    
    for (const { description, testFn } of this.tests) {
      try {
        await testFn();
        this.passed++;
        console.log(`✅ ${description}`);
      } catch (error) {
        this.failed++;
        console.log(`❌ ${description}`);
        console.log(`   Error: ${error.message}\n`);
      }
    }

    console.log('\n📊 Test Results:');
    console.log(`   Passed: ${this.passed}`);
    console.log(`   Failed: ${this.failed}`);
    console.log(`   Total:  ${this.passed + this.failed}`);
    
    if (this.failed === 0) {
      console.log('\n🎉 All tests passed!');
    } else {
      console.log(`\n💥 ${this.failed} test(s) failed!`);
    }
  }
}

// Assertion helpers
function assertEqual(actual, expected, message = '') {
  if (actual !== expected) {
    throw new Error(`${message} Expected ${expected}, got ${actual}`);
  }
}

function assertApproxEqual(actual, expected, tolerance = 0.0001, message = '') {
  if (Math.abs(actual - expected) > tolerance) {
    throw new Error(`${message} Expected approximately ${expected}, got ${actual} (difference: ${Math.abs(actual - expected)})`);
  }
}

function assertThrows(fn, expectedError, message = '') {
  try {
    const result = fn();
    throw new Error(`${message} Expected function to throw, but it returned ${result}`);
  } catch (error) {
    if (expectedError && !error.message.includes(expectedError)) {
      throw new Error(`${message} Expected error containing "${expectedError}", got "${error.message}"`);
    }
  }
}

function assertDeepEqual(actual, expected, message = '') {
  if (JSON.stringify(actual) !== JSON.stringify(expected)) {
    throw new Error(`${message} Expected ${JSON.stringify(expected)}, got ${JSON.stringify(actual)}`);
  }
}

// Create test runner instance
const runner = new TestRunner();

// Fix Precision Tests
runner.test('fixPrecision handles floating point errors', () => {
  assertEqual(logic.fixPrecision(0.1 + 0.2), 0.3);
  assertEqual(logic.fixPrecision(0.3 - 0.1), 0.2);
});

runner.test('fixPrecision with custom precision', () => {
  assertEqual(logic.fixPrecision(0.123456789, 2), 0.12);
  assertEqual(logic.fixPrecision(0.123456789, 4), 0.1235);
});

runner.test('fixPrecision throws on invalid input', () => {
  assertThrows(() => logic.fixPrecision('not a number'), 'Invalid number');
  assertThrows(() => logic.fixPrecision(Infinity), 'Invalid number');
  assertThrows(() => logic.fixPrecision(NaN), 'Invalid number');
});

// Temperature Conversion Tests
runner.test('celsiusToFahrenheit basic conversions', () => {
  assertEqual(logic.celsiusToFahrenheit(0), 32);
  assertEqual(logic.celsiusToFahrenheit(100), 212);
  assertApproxEqual(logic.celsiusToFahrenheit(-40), -40);
});

runner.test('fahrenheitToCelsius basic conversions', () => {
  assertEqual(logic.fahrenheitToCelsius(32), 0);
  assertEqual(logic.fahrenheitToCelsius(212), 100);
  assertApproxEqual(logic.fahrenheitToCelsius(-40), -40);
});

runner.test('celsiusToKelvin conversions', () => {
  assertEqual(logic.celsiusToKelvin(0), 273.15);
  assertEqual(logic.celsiusToKelvin(-273.15), 0);
});

runner.test('kelvinToCelsius conversions', () => {
  assertEqual(logic.kelvinToCelsius(273.15), 0);
  assertEqual(logic.kelvinToCelsius(0), -273.15);
});

runner.test('cross temperature conversions', () => {
  assertApproxEqual(logic.fahrenheitToKelvin(32), 273.15);
  assertApproxEqual(logic.kelvinToFahrenheit(273.15), 32);
});

runner.test('negative temperature conversions', () => {
  assertApproxEqual(logic.celsiusToFahrenheit(-273.15), -459.67);
  assertApproxEqual(logic.fahrenheitToCelsius(-459.67), -273.15);
});

// Length Conversion Tests
runner.test('convertLength basic conversions', () => {
  assertEqual(logic.convertLength(1, 'meter', 'centimeter'), 100);
  assertEqual(logic.convertLength(100, 'centimeter', 'meter'), 1);
  assertEqual(logic.convertLength(1, 'kilometer', 'meter'), 1000);
});

runner.test('convertLength imperial units', () => {
  assertApproxEqual(logic.convertLength(1, 'mile', 'kilometer'), 1.6093);
  assertApproxEqual(logic.convertLength(1, 'foot', 'meter'), 0.3048);
  assertApproxEqual(logic.convertLength(1, 'inch', 'centimeter'), 2.54);
});

runner.test('convertLength zero and negative values', () => {
  assertEqual(logic.convertLength(0, 'meter', 'foot'), 0);
  assertEqual(logic.convertLength(-100, 'meter', 'foot'), -328.084);
});

runner.test('convertLength throws on invalid units', () => {
  assertThrows(() => logic.convertLength(1, 'invalid', 'meter'), 'Invalid unit conversion');
  assertThrows(() => logic.convertLength(1, 'meter', 'invalid'), 'Invalid unit conversion');
});

runner.test('convertLength throws on invalid values', () => {
  assertThrows(() => logic.convertLength('not a number', 'meter', 'foot'), 'Invalid value');
  assertThrows(() => logic.convertLength(Infinity, 'meter', 'foot'), 'Invalid value');
});

// Weight Conversion Tests
runner.test('convertWeight basic conversions', () => {
  assertEqual(logic.convertWeight(1, 'kilogram', 'gram'), 1000);
  assertEqual(logic.convertWeight(1000, 'gram', 'kilogram'), 1);
  assertEqual(logic.convertWeight(1, 'tonne', 'kilogram'), 1000);
});

runner.test('convertWeight imperial units', () => {
  assertApproxEqual(logic.convertWeight(1, 'pound', 'kilogram'), 0.4536);
  assertApproxEqual(logic.convertWeight(1, 'kilogram', 'pound'), 2.2046);
  assertApproxEqual(logic.convertWeight(1, 'ounce', 'gram'), 28.3495);
});

runner.test('convertWeight zero and negative values', () => {
  assertEqual(logic.convertWeight(0, 'kilogram', 'pound'), 0);
  assertEqual(logic.convertWeight(-5, 'kilogram', 'pound'), -11.0231);
});

// Volume Conversion Tests
runner.test('convertVolume basic conversions', () => {
  assertEqual(logic.convertVolume(1, 'liter', 'milliliter'), 1000);
  assertEqual(logic.convertVolume(1000, 'milliliter', 'liter'), 1);
  assertEqual(logic.convertVolume(1, 'kiloliter', 'liter'), 1000);
});

runner.test('convertVolume cooking units', () => {
  assertApproxEqual(logic.convertVolume(1, 'gallon', 'liter'), 3.7854);
  assertApproxEqual(logic.convertVolume(1, 'liter', 'gallon'), 0.2642);
  assertApproxEqual(logic.convertVolume(1, 'cup', 'milliliter'), 236.5882);
});

runner.test('convertVolume zero and negative values', () => {
  assertEqual(logic.convertVolume(0, 'liter', 'cup'), 0);
  assertEqual(logic.convertVolume(-2, 'liter', 'cup'), -8.4535);
});

// Data Conversion Tests
runner.test('convertData basic conversions', () => {
  assertEqual(logic.convertData(1, 'kilobyte', 'byte'), 1024);
  assertEqual(logic.convertData(1024, 'byte', 'kilobyte'), 1);
  assertEqual(logic.convertData(1, 'megabyte', 'kilobyte'), 1024);
});

runner.test('convertData large units', () => {
  assertEqual(logic.convertData(1, 'gigabyte', 'megabyte'), 1024);
  assertEqual(logic.convertData(1, 'terabyte', 'gigabyte'), 1024);
});

runner.test('convertData bits to bytes', () => {
  assertEqual(logic.convertData(8, 'bit', 'byte'), 1);
  assertEqual(logic.convertData(1, 'byte', 'bit'), 8);
  assertEqual(logic.convertData(1, 'kilobit', 'byte'), 128);
});

// Speed Conversion Tests
runner.test('convertSpeed basic conversions', () => {
  assertApproxEqual(logic.convertSpeed(100, 'kilometerPerHour', 'meterPerSecond'), 27.7778);
  assertApproxEqual(logic.convertSpeed(1, 'milePerHour', 'kilometerPerHour'), 1.6093);
  assertApproxEqual(logic.convertSpeed(1, 'knot', 'kilometerPerHour'), 1.852);
});

runner.test('convertSpeed extreme values', () => {
  assertApproxEqual(logic.convertSpeed(1, 'mach', 'kilometerPerHour'), 1234.8);
  assertEqual(logic.convertSpeed(0, 'meterPerSecond', 'milePerHour'), 0);
  assertEqual(logic.convertSpeed(-50, 'kilometerPerHour', 'meterPerSecond'), -13.8889);
});

// Pressure Conversion Tests
runner.test('convertPressure basic conversions', () => {
  assertEqual(logic.convertPressure(1, 'kilopascal', 'pascal'), 1000);
  assertEqual(logic.convertPressure(1000, 'pascal', 'kilopascal'), 1);
  assertApproxEqual(logic.convertPressure(1, 'atmosphere', 'pascal'), 101325);
});

runner.test('convertPressure imperial units', () => {
  assertApproxEqual(logic.convertPressure(1, 'psi', 'kilopascal'), 6.8948);
  assertApproxEqual(logic.convertPressure(1, 'bar', 'atmosphere'), 0.9869);
  assertApproxEqual(logic.convertPressure(1, 'inchOfMercury', 'kilopascal'), 3.3864);
});

// Generic Convert Function Tests
runner.test('convert function routes to correct category', () => {
  assertEqual(logic.convert(1000, 'data', 'byte', 'kilobyte'), 0.9766);
  assertEqual(logic.convert(1, 'length', 'meter', 'centimeter'), 100);
  assertEqual(logic.convert(1, 'weight', 'kilogram', 'gram'), 1000);
});

runner.test('convert function throws on invalid category', () => {
  assertThrows(() => logic.convert(1, 'invalid', 'unit1', 'unit2'), 'Unknown conversion category');
});

// Utility Function Tests
runner.test('getAvailableUnits returns correct units', () => {
  const lengthUnits = logic.getAvailableUnits('length');
  assertDeepEqual(lengthUnits, ['millimeter', 'centimeter', 'meter', 'kilometer', 'inch', 'foot', 'yard', 'mile', 'nauticalMile']);
});

runner.test('isValidUnit validates units correctly', () => {
  assertEqual(logic.isValidUnit('length', 'meter'), true);
  assertEqual(logic.isValidUnit('length', 'invalid'), false);
  assertEqual(logic.isValidUnit('invalid', 'meter'), false);
});

// Edge Case Tests
runner.test('very small floating point numbers', () => {
  assertApproxEqual(logic.convertLength(0.001, 'meter', 'millimeter'), 1);
  assertApproxEqual(logic.convertWeight(0.001, 'kilogram', 'gram'), 1);
  assertApproxEqual(logic.convertVolume(0.001, 'liter', 'milliliter'), 1);
});

runner.test('very large numbers', () => {
  assertApproxEqual(logic.convertData(1, 'petabyte', 'terabyte'), 1024);
  assertApproxEqual(logic.convertLength(1000, 'mile', 'kilometer'), 1609.344);
});

runner.test('rounding edge cases', () => {
  assertEqual(logic.fixPrecision(2.5), 2.5);
  assertEqual(logic.fixPrecision(2.5000000001), 2.5);
  assertEqual(logic.fixPrecision(2.4999999999), 2.5);
});

runner.test('zero division edge cases', () => {
  assertEqual(logic.convert(0, 'length', 'meter', 'foot'), 0);
  assertEqual(logic.convert(0, 'weight', 'kilogram', 'pound'), 0);
  assertEqual(logic.convert(0, 'volume', 'liter', 'gallon'), 0);
});

runner.test('maximum precision handling', () => {
  const precise = logic.convertVolume(1/3, 'liter', 'milliliter');
  assertApproxEqual(precise, 333.3333333, 0.0001);
});

// Performance Tests (simple timing)
runner.test('performance test - bulk conversions', () => {
  const start = Date.now();
  for (let i = 0; i < 1000; i++) {
    logic.convertLength(i, 'meter', 'foot');
    logic.celsiusToFahrenheit(i);
    logic.convertData(i, 'megabyte', 'kilobyte');
  }
  const duration = Date.now() - start;
  console.log(`    ⏱️  Bulk conversions took ${duration}ms`);
  
  // Should complete quickly (under 1 second)
  if (duration > 1000) {
    throw new Error(`Performance test failed: took ${duration}ms (expected < 1000ms)`);
  }
});

// Run all tests
if (require.main === module) {
  runner.run().catch(console.error);
}

module.exports = { TestRunner, runner, assertEqual, assertApproxEqual, assertThrows, assertDeepEqual };