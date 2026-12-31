# Kollegiespillet
Et nytårs-brætspil til flere telefoner. Hele spillet ligger i `index.html`.

Telefonerne taler sammen gennem to gratis, offentlige MQTT-servere (EMQX og HiveMQ). En spiller laver et spil og får en kode på fire bogstaver, som de andre bruger til at komme med. Beskederne er krypteret, men koden er kort og kan gættes, så skriv kun fornavne. De udløber efter et døgn.

`mqtt.min.js` er [MQTT.js](https://github.com/mqttjs/MQTT.js) (MIT). QR-koden laves med [qrcode-generator](https://github.com/kazuhikoarase/qrcode-generator) (MIT).
