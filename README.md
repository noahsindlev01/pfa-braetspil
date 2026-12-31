# Kollegiespillet
Et nytårs-brætspil til flere telefoner. Hele spillet ligger i `index.html`.

Telefonerne taler sammen gennem to gratis, offentlige MQTT-servere (EMQX og HiveMQ). Beskederne er krypteret med en nøgle, der kun findes i spillets link, og udløber efter et døgn.

`mqtt.min.js` er [MQTT.js](https://github.com/mqttjs/MQTT.js) (MIT). QR-koden laves med [qrcode-generator](https://github.com/kazuhikoarase/qrcode-generator) (MIT).
