# Kollegiespillet
Et nytårs-brætspil til flere telefoner. Hele spillet ligger i `index.html`.

Telefonerne taler sammen gennem to gratis, offentlige MQTT-servere (EMQX og HiveMQ). Alle, der åbner siden, er i samme spil. Beskederne er krypteret, men nøglen kan udledes af koden, så skriv kun fornavne. De udløber efter et døgn.

`mqtt.min.js` er [MQTT.js](https://github.com/mqttjs/MQTT.js) (MIT). QR-koden laves med [qrcode-generator](https://github.com/kazuhikoarase/qrcode-generator) (MIT).
