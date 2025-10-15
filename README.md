# Egyszerű Express szerver

Ez a projekt egy egyszerű Node.js/Express szerver, amely egy GET kérést kezel a gyökér (`/`) útvonalon.

## Használat

1. Telepítsd a függőségeket:
    ```sh
    npm install express
    ```

2. Indítsd el a szervert:
    ```sh
    node server.js
    ```

3. Nyisd meg a böngészőben vagy küldj GET kérést az alábbi címre:
    ```
    http://localhost:3000/
    ```

4. Válaszként a következőt kapod:
    ```json
    {
      "message": "Hello, World!"
    }
    ```

## Fájlok

- [server.js](server.js): A szerver kódja.

## Szükséges Node.js verzió

Ajánlott: Node.js 14 vagy újabb.