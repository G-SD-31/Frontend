# Typescript - Intro

Der Code besteht nur aus Snippets um Typisierung von primitiven Datentypen und referenzierten Datentypen zu veranschaulichen.

Hier nochmal die Begriffe die während der Lecture gefallen sind + Zusatz:

### TypeScript-Grundlagen

- **Superset** – TypeScript enthält die JavaScript Syntax und ergänzt sie um Typen.
- **Primitive Types** – zum Beispiel `string`, `number` und `boolean`.
- **Reference Types** – Objekte, Arrays und Funktionen.
- **Type Annotation** – explizite Typangabe wie `: string`.
- **Type Inference** – TypeScript leitet bei `let quantity = 2` den Typ `number` ab.

### Funktionen

- **Parametertyp** – welcher Wert hineingegeben werden darf (in die Funktion), etwa `total: number`.
- **Rückgabetyp** – der Typ hinter `)`, zum Beispiel `: number`. Der **Rückgabewert** ist die konkrete Zahl, die der Aufruf liefert. Das was wir mit `return` besprochen hatten.
- **`void`** – der Aufruf liefert keinen Wert zur Weiterverarbeitung. `console.log()` zeigt Werte an aber gibt sie nicht zurück.

### Arrays und Objekte

- **Arraytyp** – `number[]` und `Array<number>` beschreiben denselben Elementtyp. Bei der generischen Schreibweise ist `T` in `Array<T>` ein **Typparameter**.
- **Tupeltyp** – `[string, number]` legt den Typ pro Position fest.
- **Inline-Objekttyp** – die Properties stehen direkt in der Typannotation. `readonly` schützt eine Property bei der Typprüfung. `?` macht eine Property optional.
- **Type Alias** – ein benannter Typ wie `type Drink`. Mit `import type` kannst du ihn aus einer anderen Datei verwenden.

### Typprüfung und Laufzeit

- **Statische Typprüfung** – VS Code zeigt Typfehler im Editor. `npx tsc --noEmit` prüft das Projekt separat im Terminal.
- **Transpilierung** – tsc kann TypeScript zu JavaScript übersetzen, wenn die Dateiausgabe aktiviert ist. In unserem Projekt übernimmt Vite die Übersetzung. Zur Laufzeit führt der Browser das erzeugte JavaScript aus.
