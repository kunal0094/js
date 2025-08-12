const countryName = new URLSearchParams(location.search).get("name");
const nativeName = document.querySelector(".native-name");
let population = document.querySelector(".population");
let region = document.querySelector(".region");
let subRegion = document.querySelector(".sub-region");
let capital = document.querySelector(".capital");
let topDomain = document.querySelector(".top-domain");
let currencien = document.querySelector(".currencien");
let languages = document.querySelector(".languages");
let boderCountrys = document.querySelector(".boder-country");

const flagImg = document.querySelector(".country-deatails img");
const countryNameH1 = document.querySelector(".details-text-container h1");
fetch(`https://restcountries.com/v3.1/name/${countryName}?fullText=true`).then(
  (res) => {
    res.json().then(([country]) => {
      // console.log(country);

      population.innerText = country.population.toLocaleString("en-IN");
      region.innerText = country.region;

      if (country.subregion) {
        subRegion.innerText = country.subregion;
      }
      if (country.capital) {
        capital.innerText = country.capital?.[0];
      }

      topDomain.innerText = country.tld;
      flagImg.src = country.flags.svg;
      countryNameH1.innerText = country.name.common;

      if (country.borders) {
        country.borders.forEach((border) => {
          fetch(`https://restcountries.com/v3.1/alpha/${border}`).then((e) => {
            e.json().then(([borderCountry]) => {
              console.log(borderCountry);
              const borderCountryTag = document.createElement("a");
              borderCountryTag.innerText = borderCountry.name.common;
              // console.log(borderCountryTag);
              borderCountryTag.href = `/country.html?name=${borderCountry.name.common}`
              boderCountrys.append(borderCountryTag);
            });
          });
        });
      }
    });
  }
);
