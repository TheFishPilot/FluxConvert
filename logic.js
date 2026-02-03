// Flux-Convert: Multi-Unit Logic Engine
// Pure functions for unit conversions with floating-point precision handling

/**
 * Utility function to handle floating-point precision errors
 * Uses decimal rounding to avoid issues like 0.1 + 0.2 = 0.30000000000000004
 * @param {number} num - The number to round
 * @param {number} precision - Number of decimal places (default: 10)
 * @returns {number} - Rounded number
 */
function fixPrecision(num, precision = 10) {
  if (typeof num !== 'number' || !isFinite(num)) {
    throw new Error(`Invalid number: ${num}`);
  }
  return Math.round(num * Math.pow(10, precision)) / Math.pow(10, precision);
}

/**
 * Temperature conversions
 */

/**
 * Convert Celsius to Fahrenheit
 * @param {number} celsius - Temperature in Celsius
 * @returns {number} - Temperature in Fahrenheit
 */
function celsiusToFahrenheit(celsius) {
  const result = (celsius * 9/5) + 32;
  return fixPrecision(result);
}

/**
 * Convert Fahrenheit to Celsius
 * @param {number} fahrenheit - Temperature in Fahrenheit
 * @returns {number} - Temperature in Celsius
 */
function fahrenheitToCelsius(fahrenheit) {
  const result = (fahrenheit - 32) * 5/9;
  return fixPrecision(result);
}

/**
 * Convert Celsius to Kelvin
 * @param {number} celsius - Temperature in Celsius
 * @returns {number} - Temperature in Kelvin
 */
function celsiusToKelvin(celsius) {
  const result = celsius + 273.15;
  return fixPrecision(result);
}

/**
 * Convert Kelvin to Celsius
 * @param {number} kelvin - Temperature in Kelvin
 * @returns {number} - Temperature in Celsius
 */
function kelvinToCelsius(kelvin) {
  const result = kelvin - 273.15;
  return fixPrecision(result);
}

/**
 * Convert Fahrenheit to Kelvin
 * @param {number} fahrenheit - Temperature in Fahrenheit
 * @returns {number} - Temperature in Kelvin
 */
function fahrenheitToKelvin(fahrenheit) {
  const celsius = fahrenheitToCelsius(fahrenheit);
  return celsiusToKelvin(celsius);
}

/**
 * Convert Kelvin to Fahrenheit
 * @param {number} kelvin - Temperature in Kelvin
 * @returns {number} - Temperature in Fahrenheit
 */
function kelvinToFahrenheit(kelvin) {
  const celsius = kelvinToCelsius(kelvin);
  return celsiusToFahrenheit(celsius);
}

/**
 * Length conversions (base unit: meters)
 */

const LENGTH_CONVERSIONS = {
  millimeter: 0.001,
  centimeter: 0.01,
  meter: 1,
  kilometer: 1000,
  inch: 0.0254,
  foot: 0.3048,
  yard: 0.9144,
  mile: 1609.344,
  nauticalMile: 1852
};

/**
 * Convert between length units
 * @param {number} value - The value to convert
 * @param {string} fromUnit - Source unit
 * @param {string} toUnit - Target unit
 * @returns {number} - Converted value
 */
function convertLength(value, fromUnit, toUnit) {
  if (typeof value !== 'number' || !isFinite(value)) {
    throw new Error(`Invalid value: ${value}`);
  }
  
  const fromFactor = LENGTH_CONVERSIONS[fromUnit];
  const toFactor = LENGTH_CONVERSIONS[toUnit];
  
  if (fromFactor === undefined || toFactor === undefined) {
    throw new Error(`Invalid unit conversion: ${fromUnit} to ${toUnit}`);
  }
  
  // Convert to meters first, then to target unit
  const meters = value * fromFactor;
  const result = meters / toFactor;
  
  return fixPrecision(result);
}

/**
 * Weight conversions (base unit: kilograms)
 */

const WEIGHT_CONVERSIONS = {
  milligram: 0.000001,
  gram: 0.001,
  kilogram: 1,
  tonne: 1000,
  ounce: 0.028349523125,
  pound: 0.45359237,
  stone: 6.35029318
};

/**
 * Convert between weight units
 * @param {number} value - The value to convert
 * @param {string} fromUnit - Source unit
 * @param {string} toUnit - Target unit
 * @returns {number} - Converted value
 */
function convertWeight(value, fromUnit, toUnit) {
  if (typeof value !== 'number' || !isFinite(value)) {
    throw new Error(`Invalid value: ${value}`);
  }
  
  const fromFactor = WEIGHT_CONVERSIONS[fromUnit];
  const toFactor = WEIGHT_CONVERSIONS[toUnit];
  
  if (fromFactor === undefined || toFactor === undefined) {
    throw new Error(`Invalid unit conversion: ${fromUnit} to ${toUnit}`);
  }
  
  // Convert to kilograms first, then to target unit
  const kilograms = value * fromFactor;
  const result = kilograms / toFactor;
  
  return fixPrecision(result);
}

/**
 * Volume conversions (base unit: liters)
 */

const VOLUME_CONVERSIONS = {
  milliliter: 0.001,
  centiliter: 0.01,
  deciliter: 0.1,
  liter: 1,
  kiloliter: 1000,
  teaspoon: 0.00492892159375,
  tablespoon: 0.01478676478125,
  fluidOunce: 0.0295735295625,
  cup: 0.2365882365,
  pint: 0.473176473,
  quart: 0.946352946,
  gallon: 3.785411784
};

/**
 * Convert between volume units
 * @param {number} value - The value to convert
 * @param {string} fromUnit - Source unit
 * @param {string} toUnit - Target unit
 * @returns {number} - Converted value
 */
function convertVolume(value, fromUnit, toUnit) {
  if (typeof value !== 'number' || !isFinite(value)) {
    throw new Error(`Invalid value: ${value}`);
  }
  
  const fromFactor = VOLUME_CONVERSIONS[fromUnit];
  const toFactor = VOLUME_CONVERSIONS[toUnit];
  
  if (fromFactor === undefined || toFactor === undefined) {
    throw new Error(`Invalid unit conversion: ${fromUnit} to ${toUnit}`);
  }
  
  // Convert to liters first, then to target unit
  const liters = value * fromFactor;
  const result = liters / toFactor;
  
  return fixPrecision(result);
}

/**
 * Data storage conversions (base unit: bytes)
 */

const DATA_CONVERSIONS = {
  bit: 0.125,
  byte: 1,
  kilobyte: 1024,
  megabyte: 1048576,
  gigabyte: 1073741824,
  terabyte: 1099511627776,
  petabyte: 1125899906842624,
  kilobit: 128,
  megabit: 131072,
  gigabit: 134217728,
  terabit: 137438953472
};

/**
 * Convert between data storage units
 * @param {number} value - The value to convert
 * @param {string} fromUnit - Source unit
 * @param {string} toUnit - Target unit
 * @returns {number} - Converted value
 */
function convertData(value, fromUnit, toUnit) {
  if (typeof value !== 'number' || !isFinite(value)) {
    throw new Error(`Invalid value: ${value}`);
  }
  
  const fromFactor = DATA_CONVERSIONS[fromUnit];
  const toFactor = DATA_CONVERSIONS[toUnit];
  
  if (fromFactor === undefined || toFactor === undefined) {
    throw new Error(`Invalid unit conversion: ${fromUnit} to ${toUnit}`);
  }
  
  // Convert to bytes first, then to target unit
  const bytes = value * fromFactor;
  const result = bytes / toFactor;
  
  return fixPrecision(result);
}

/**
 * Speed conversions (base unit: meters per second)
 */

const SPEED_CONVERSIONS = {
  meterPerSecond: 1,
  kilometerPerHour: 0.27777777777778,
  milePerHour: 0.44704,
  footPerSecond: 0.3048,
  knot: 0.51444444444444,
  mach: 343 // Mach 1 at sea level
};

/**
 * Convert between speed units
 * @param {number} value - The value to convert
 * @param {string} fromUnit - Source unit
 * @param {string} toUnit - Target unit
 * @returns {number} - Converted value
 */
function convertSpeed(value, fromUnit, toUnit) {
  if (typeof value !== 'number' || !isFinite(value)) {
    throw new Error(`Invalid value: ${value}`);
  }
  
  const fromFactor = SPEED_CONVERSIONS[fromUnit];
  const toFactor = SPEED_CONVERSIONS[toUnit];
  
  if (fromFactor === undefined || toFactor === undefined) {
    throw new Error(`Invalid unit conversion: ${fromUnit} to ${toUnit}`);
  }
  
  // Convert to m/s first, then to target unit
  const metersPerSecond = value * fromFactor;
  const result = metersPerSecond / toFactor;
  
  return fixPrecision(result);
}

/**
 * Pressure conversions (base unit: pascals)
 */

const PRESSURE_CONVERSIONS = {
  pascal: 1,
  kilopascal: 1000,
  megapascal: 1000000,
  bar: 100000,
  psi: 6894.757293168361,
  atmosphere: 101325,
  torr: 133.32236842105263,
  inchOfMercury: 3386.389
};

/**
 * Convert between pressure units
 * @param {number} value - The value to convert
 * @param {string} fromUnit - Source unit
 * @param {string} toUnit - Target unit
 * @returns {number} - Converted value
 */
function convertPressure(value, fromUnit, toUnit) {
  if (typeof value !== 'number' || !isFinite(value)) {
    throw new Error(`Invalid value: ${value}`);
  }
  
  const fromFactor = PRESSURE_CONVERSIONS[fromUnit];
  const toFactor = PRESSURE_CONVERSIONS[toUnit];
  
  if (fromFactor === undefined || toFactor === undefined) {
    throw new Error(`Invalid unit conversion: ${fromUnit} to ${toUnit}`);
  }
  
  // Convert to pascals first, then to target unit
  const pascals = value * fromFactor;
  const result = pascals / toFactor;
  
  return fixPrecision(result);
}

/**
 * Generic conversion function that can handle any unit type
 * @param {number} value - The value to convert
 * @param {string} category - Category of conversion (length, weight, volume, data, speed, pressure)
 * @param {string} fromUnit - Source unit
 * @param {string} toUnit - Target unit
 * @returns {number} - Converted value
 */
function convert(value, category, fromUnit, toUnit) {
  switch (category.toLowerCase()) {
    case 'length':
      return convertLength(value, fromUnit, toUnit);
    case 'weight':
      return convertWeight(value, fromUnit, toUnit);
    case 'volume':
      return convertVolume(value, fromUnit, toUnit);
    case 'data':
      return convertData(value, fromUnit, toUnit);
    case 'speed':
      return convertSpeed(value, fromUnit, toUnit);
    case 'pressure':
      return convertPressure(value, fromUnit, toUnit);
    default:
      throw new Error(`Unknown conversion category: ${category}`);
  }
}

/**
 * Get available units for a category
 * @param {string} category - Category of conversion
 * @returns {string[]} - Array of available units
 */
function getAvailableUnits(category) {
  switch (category.toLowerCase()) {
    case 'length':
      return Object.keys(LENGTH_CONVERSIONS);
    case 'weight':
      return Object.keys(WEIGHT_CONVERSIONS);
    case 'volume':
      return Object.keys(VOLUME_CONVERSIONS);
    case 'data':
      return Object.keys(DATA_CONVERSIONS);
    case 'speed':
      return Object.keys(SPEED_CONVERSIONS);
    case 'pressure':
      return Object.keys(PRESSURE_CONVERSIONS);
    default:
      throw new Error(`Unknown conversion category: ${category}`);
  }
}

/**
 * Validate if a unit exists in a category
 * @param {string} category - Category of conversion
 * @param {string} unit - Unit to validate
 * @returns {boolean} - True if unit exists
 */
function isValidUnit(category, unit) {
  try {
    const units = getAvailableUnits(category);
    return units.includes(unit);
  } catch {
    return false;
  }
}

// Export all functions (for Node.js module system)
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    fixPrecision,
    // Temperature conversions
    celsiusToFahrenheit,
    fahrenheitToCelsius,
    celsiusToKelvin,
    kelvinToCelsius,
    fahrenheitToKelvin,
    kelvinToFahrenheit,
    // General conversions
    convertLength,
    convertWeight,
    convertVolume,
    convertData,
    convertSpeed,
    convertPressure,
    convert,
    // Utility functions
    getAvailableUnits,
    isValidUnit,
    // Conversion constants
    LENGTH_CONVERSIONS,
    WEIGHT_CONVERSIONS,
    VOLUME_CONVERSIONS,
    DATA_CONVERSIONS,
    SPEED_CONVERSIONS,
    PRESSURE_CONVERSIONS
  };
}