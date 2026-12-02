# BerekET — ikki do'kon, bitta landing page

İstanbuldagi ikkita BerekET do'koni uchun bir sahifali sayt.
Sahifa ochilganda **brend tanlash ekrani** chiqadi; tanlangan do'konga qarab
ranglar, logo, menyular va mahsulotlar almashadi. Build kerak emas — sof HTML + CSS + JS.

| Do'kon | Rang | Ish vaqti | Xususiyati |
|---|---|---|---|
| **Bereket Et Dünyası** | lacivert + qizil | 09:00–22:00 | Bayramtepe · halol go'sht, 43 kategoriyali katalog |
| **Bereket Mavera** | to'q yashil + oltin | 09:00–23:00 | Park Mavera 1, Başakşehir · kafe, uy mahsulotlari, Turkiya bo'ylab yetkazish |

## Fayllar

| Fayl | Nima uchun |
|---|---|
| `index.html` | Ikkala brendning butun strukturasi |
| `styles.css` | Dizayn tizimi, brend mavzulari, gate va responsive |
| `script.js` | Brend almashtirish, 3 til, karusel, savat, forma |
| `assets/logo.png` · `assets/logo-mavera.jpg` | Ikki logotip |
| `assets/hero-et.jpg` · `assets/hero-mavera.jpg` | Hero fon suratlari |
| `assets/hero.webp` | Mijozning banneri (og:image) |
| `assets/products/` | 58 ta mahsulot surati (`m-*` — Mavera) |

## Ishga tushirish

```powershell
npx -y serve bereket-et-dunyasi -l 5178
```

To'g'ridan-to'g'ri ochish: `?b=et` yoki `?b=mavera` (tanlov `localStorage`da saqlanadi).

## Ma'lumot manbasi

Barcha matn, narx va surat mijozning o'z kanallaridan olingan.

**Bereket Et Dünyası** — [@Bereket_eet](https://t.me/Bereket_eet) ·
katalog [@BerekEt_Katalog](https://t.me/BerekEt_Katalog) ·
bot [@Bereket_Et_Dunyasi_bot](https://t.me/Bereket_Et_Dunyasi_bot) ·
aloqa [@Bereket_ett1](https://t.me/Bereket_ett1)

**Bereket Mavera** — [@BereketMavera](https://t.me/BereketMavera) ·
aloqa [@BerekET_Maver](https://t.me/BerekET_Maver)

Umumiy: Instagram [@barakat_ett](https://www.instagram.com/barakat_ett) ·
[xarita](https://maps.app.goo.gl/77jJx6G7wtduV41P7)

## Ikki brend qanday ishlaydi

1. `<html data-brand="et|mavera">` — `<head>` dagi kichik skript uni
   `localStorage` yoki `?b=` dan o'qiydi (sahifa chizilishidan oldin, shuning
   uchun "yaltirash" bo'lmaydi). Atribut bo'lmasa — gate ko'rinadi.
2. `[data-only="et"]` / `[data-only="mavera"]` — blok qaysi brendga tegishli.
   Ko'rsatish/yashirish **faqat CSS orqali**, JS kutilmaydi.
3. Ranglar: `html[data-brand="mavera"]` ichida `:root` o'zgaruvchilari
   qayta belgilanadi (`--navy` → yashil, `--red` → oltin).
4. Matnlar: `I18N[til]` — asosiy lug'at (Bereket Et qiymatlari),
   `I18N[til]._mavera` — faqat farq qiladigan kalitlar (58 ta).
   `t(d, key)` funksiyasi brendga qarab tanlaydi.

## Hero

To'liq ekranli (`100svh`) surat-fon. Tuzilishi: `.hero__bg` (ikki brendga ikki
surat) → `.hero__scrim` (gradient, brendga qarab ko'k yoki yashil tusda) →
`.hero__in` (matn + pastda statistika va scroll indikatori).

Topbar va header surat ustida **shaffof** turadi; sahifa 60px suriltirilganda
header `.is-top` klassini yo'qotadi va shisha fonli holatga o'tadi. Mantiq ataylab
teskari: sukut bo'yicha header **to'q**, shaffoflik faqat `.is-top` bilan qo'shiladi —
shunda JS ishlamay qolsa ham header oq fonda ko'rinmay qolmaydi.

Hero surat kadrlarini `object-position` bilan sozlang. Mavera suratining pastida
"Hayirli tong" suv belgisi bor — tor ekranlarda `height:124%` bilan kesib tashlangan.

## Nimalar bor

- **Uch til** — UZ / RU / TR, gate ekranida ham ishlaydi.
- **Mahsulot karusellari** — har brendda 6 ta kategoriya, gorizontal scroll
  (strelka, sichqoncha bilan sudrash, telefonda swipe).
  Bereket Et — 35 mahsulot, Mavera — 23 mahsulot.
- **Kategoriya kartalari** har biri o'z qatoriga olib boradi
  (`#r-*` — Bereket Et, `#m-*` — Mavera).
- **Savat** — "+" tugmasi mahsulotni buyurtma formasiga qo'shadi.
- **Buyurtma formasi** — ro'yxatni clipboardga nusxalaydi va brendga mos
  Telegram manzilini ochadi.
- To'liq responsive: 360px telefondan 1440px+ monitorgacha.

## Mahsulot qo'shish

Har bir mahsulot — bitta `<article class="card">`. Suratni
`assets/products/` ga qo'ying (kvadratga kesiladi, 800px yetarli),
kartani kerakli `.rail` ichiga joylang va `script.js` dagi `I18N` ga
nom/tavsif kalitlarini uchala tilda qo'shing.

- Bereket Et mahsulot kalitlari: `q1…q35` / `d1…d35`
- Mavera mahsulot kalitlari: `v1…v23` / `e1…e23`
- Narx birliklari: `uDona`, `uKg`, `u300`, `u500`, `u800`, `u1l`, `u5l`, `uBox`
- Narx noma'lum: `<span class="price price--ask" data-i18n="askPrice">`

Yangi karusel: `.railgrp` (id bilan) → `.railhd` → `.rail`. JS avtomatik ulanadi.
Mavera bloki bo'lsa `data-only="mavera"` qo'shishni unutmang.

## Scroll haqida

- `html { scroll-padding-top: 94px }` — anchor sticky header ostida qolmasligi uchun.
- `.railgrp.reveal` da `transform` o'chirilgan: anchor nuqtasi qimirlamasligi uchun.
- `.rail` da `scroll-snap` va CSS `scroll-behavior:smooth` **yo'q** — swipe erkin
  bo'lsin uchun; strelkalar JS'da `scrollBy({behavior:'smooth'})` ishlatadi.
- `backdrop-filter` faqat header va mobil menyu pardasida qoldirilgan.

## Diqqat

- Kanallarda telefon raqami e'lon qilinmagan — aloqa Telegram, Instagram va
  xarita orqali. Raqam paydo bo'lsa qo'shish mumkin.
- Narxi e'lon qilinmagan mahsulotlarda "Narxi do'konda" yozuvi turadi.
- Narxlar 2026-yil dekabr holatiga ko'ra.

## Rang tizimi

```css
/* Bereket Et */            /* Bereket Mavera */
--navy:#0a2472;             --navy:#0e4a33;
--red:#e01e2b;              --red:#a4801f;
--gold:#d6a243;             --gold:#d4ad57;
```
