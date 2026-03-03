Dev Mentor – Frontend

Frontend aplikacji Dev Mentor zbudowany w oparciu o React + Vite.
Aplikacja działa jako SPA (Single Page Application) i będzie komunikować się z backendem Django przez REST API.

Wymagania

Projekt używa Bun jako package managera.

Instrukcja instalacji dostępna jest na oficjalnej stronie:
https://bun.sh

Odpalenie projektu

Po sklonowaniu repo:

```bash
  cd frontend
```

Zainstaluj paczki:

```bash
    bun install
```

Uruchom dev server:

```bash
bun run dev
```

W przegladarce otwórz adres:

```bash
http://localhost:5173
```

Build

Zbudowanie aplikacji:

```bash
bun run build
```

Podgląd wersji produkcyjnej:

```bash
bun run preview
```

Tech stack:

- React 19

- TypeScript

- Vite (z SWC)

- React Router

- Tailwind CSS

- Bun

Struktura projektu

```
├── bun.lock
├── eslint.config.js
├── index.html
├── package.json
├── README.md
├── src
│   ├── index.css
│   ├── main.tsx
│   └── router.tsx
├── tsconfig.app.json
├── tsconfig.json
├── tsconfig.node.json
└── vite.config.ts
```

Co jest czym?

main.tsx - inicjalizuje aplikację React i renderuje router.

router.tsx - definiuje ścieżki (routing) aplikacji.

index.css - zawiera inicjalizacje Tailwind CSS.

vite.config.ts - konfiguracja bundlera Vite.

tsconfig.json - konfiguracja TypeScript.

package.json - paczki i skrypty projektu.

eslint.config.js - konfiguracja ESLing.

index.html - glowny plik HTML apki.

bun.lock - plik z info i wersjami zainstalowanych paczek.
