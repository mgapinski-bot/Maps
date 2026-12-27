# Maps
Portal aplikacji mapowych. Pierwsza aplikacja: apps/3-vallees/.

## Publikacja
Settings → Pages → Deploy from a branch → main / root → Save.

## 3 Vallées Explorer
Statyczna aplikacja ES modules + Leaflet, bez serwera i bez przesyłania pozycji GPS przez aplikację. Dostawcy map otrzymują standardowe żądania kafelków. GPS wymaga HTTPS. Dane sektorów i połączeń są orientacyjne, nie stanowią nawigacji. Brak danych o aktualnych otwarciach, dokładnej geometrii tras i pomiarach tłoku. Mapa panoramiczna jest wybierana lokalnie z pliku obrazu, aby nie publikować mapy bez potwierdzonych praw. Service worker zapisuje tylko powłokę aplikacji, nie kafelki ani Leaflet CDN. W razie braku internetu lista sektorów i planer działają po pierwszym poprawnym załadowaniu. Instalacja zależy od przeglądarki.

Źródła: https://www.les3vallees.com/ ; https://www.openstreetmap.org/ ; https://www.opensnowmap.org/ .
