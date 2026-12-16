# Garage Tracker

Evidencia tankovania, nákladov a servisu áut. Webová aplikácia vytvorená ako semestrálny projekt z predmetu Frontendové technológie.

**Živá ukážka:** https://patreskonee.github.io/garage_tracker/

## Čo aplikácia robí

- **Vozidlá:** pridávanie a odstraňovanie áut aj s fotkou, vyhľadávanie, zoradenie a filter podľa paliva.
- **Tankovanie:** záznamy tankovania s automatickým výpočtom spotreby (l/100 km) a nákladov.
- **Servis:** pripomienky (STK, poistenie, výmena oleja) podľa dátumu alebo kilometrov, s farebným stavom (v poriadku, blíži sa, po termíne).
- **Náklady:** graf výdavkov na palivo po mesiacoch.
- **Prehľad:** súhrnné štatistiky, najbližšie termíny a zoznam áut.
- **Ukladanie dát:** stav sa ukladá do localStorage, takže po obnovení stránky zostane.

## Použité technológie

- Vue 3 (Composition API, `<script setup>`)
- Vue Router (hash história kvôli GitHub Pages)
- Pinia (stores `cars`, `fuel`, `service`)
- Vite, HTML5, CSS3
- GitHub Actions a GitHub Pages na nasadenie

## Štruktúra projektu

```
src/
  components/    znovupoužiteľné komponenty (CarCard, CarForm, FuelForm,
                 FuelTable, ServiceItem, StatBox, CostChart)
  composables/   usePersistentRef (ref uložený v localStorage)
  router/        definícia ciest
  stores/        Pinia stores
  views/         podstránky aplikácie
```

## Spustenie lokálne

```bash
npm install
npm run dev
```

Aplikácia sa otvorí na adrese, ktorú vypíše terminál (zvyčajne `http://localhost:5173/garage_tracker/`).

Produkčný build:

```bash
npm run build
```