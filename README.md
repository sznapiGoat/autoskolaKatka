# Autoškola Katka

Web autoškoly Kateřiny Krajníkové, Chotějovice u Bíliny. Next.js 16 (App Router, Cache Components), Tailwind 4, vše staticky generované.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
```

## Struktura

- `src/lib/site.ts`: kontakty, adresa (podle ARES), navigace
- `src/lib/cenik.ts`: ceník platný od 1. 3. 2026, ze kterého čerpají všechny stránky
- `src/lib/reference.ts`: hodnocení z vsechny-autoskoly.cz
- `src/lib/seo.tsx`: JSON-LD (DrivingSchool, FAQPage, BreadcrumbList, Service s nabídkami)
- `src/app/*/page.tsx`: jedenáct rout, každá s vlastním title, description a canonical
- `src/app/sitemap.ts`, `src/app/robots.ts`: generují `/sitemap.xml` a `/robots.txt`

Formulář „zavolejte mi“ odesílá na Formspree (`site.formspree`).

## K ověření u klientky

- kdo učí skupiny A, C, C+E a T (dosavadní web uváděl Katku jen u B a kondičních jízd)
- nové fotky učebny (současné jsou z roku 2011) a portrét Katky; auta jsou nafocená 12/2026
- věkové hranice a údaje o zkoušce na stránkách B a motorka (obecná pravidla ze zákona, ne z podkladů)
- adresa: ARES uvádí Smetanova 18, Chotějovice, 418 04 Světec; musí sedět s Google profilem firmy
