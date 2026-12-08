const celcius = 100;
const tempConvert = {
  reamur: (celcius * 4) / 5,
  fahrenheit: (celcius * 9) / 5 + 32,
  kelvin: celcius + 273.15,
};

console.log("Suhu saat ini: %d °C", celcius);
if (celcius === 100) {
  console.log("Air mendidih:");
  console.log("Celcius:", celcius + "°C");
  console.log("Reamur:", tempConvert.reamur);
  console.log("Fahrenheit:", tempConvert.fahrenheit);
  console.log("Kelvin:", tempConvert.kelvin);
} else if (celcius === 0) {
  console.log("Air membeku:");
  console.log("Celcius:", celcius + "°C");
  console.log("Reamur:", tempConvert.reamur);
  console.log("Fahrenheit:", tempConvert.fahrenheit);
  console.log("Kelvin:", tempConvert.kelvin);
} else if (celcius === 37) {
  console.log("Suhu tubuh manusia:");
  console.log("Celcius:", celcius + "°C");
  console.log("Reamur:", tempConvert.reamur);
  console.log("Fahrenheit:", tempConvert.fahrenheit);
  console.log("Kelvin:", tempConvert.kelvin);
} else if (celcius >= 20 && celcius <= 25) {
  console.log("Suhu ruangan:");
  console.log("Celcius:", celcius + "°C");
  console.log("Reamur:", tempConvert.reamur);
  console.log("Fahrenheit:", tempConvert.fahrenheit);
  console.log("Kelvin:", tempConvert.kelvin);
} else {
  console.log("Celcius:", celcius + "°C");
  console.log("Reamur:", tempConvert.reamur);
  console.log("Fahrenheit:", tempConvert.fahrenheit);
  console.log("Kelvin:", tempConvert.kelvin);
}
