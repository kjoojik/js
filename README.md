# WhatsApp AI auto-reply agent

Ten projekt uruchamia maly serwer Node.js, ktory moze odbierac webhooki z
oficjalnego WhatsApp Business Platform / Meta Cloud API i odpisywac przez AI w
Twoim imieniu.

Projekt nie korzysta z nieoficjalnego logowania do prywatnego WhatsAppa. Do
dzialania potrzebny jest numer skonfigurowany w WhatsApp Business Platform.

## Funkcje

- weryfikacja webhooka Meta (`GET /webhook`),
- odbieranie wiadomosci tekstowych (`POST /webhook`),
- generowanie odpowiedzi przez OpenAI,
- wysylanie odpowiedzi przez WhatsApp Cloud API,
- allowlista numerow, ktorym agent moze automatycznie odpisywac,
- blokada tematow wrazliwych, np. bank, hasla, BLIK, sprawy prawne/medyczne,
- opcjonalna weryfikacja podpisu `X-Hub-Signature-256`,
- tryb `DRY_RUN` do testow bez wysylania wiadomosci.

## Start lokalny

```bash
npm install
cp .env.example .env
npm start
```

Serwer domyslnie startuje na porcie `3000`.

## Konfiguracja

Wypelnij `.env`:

```bash
WHATSAPP_VERIFY_TOKEN=losowy-token-do-weryfikacji-webhooka
WHATSAPP_ACCESS_TOKEN=token-z-meta
WHATSAPP_PHONE_NUMBER_ID=id-numeru-z-meta
WHATSAPP_APP_SECRET=sekret-aplikacji-meta
OPENAI_API_KEY=klucz-openai
OWNER_NAME=Twoje imie
AUTO_REPLY_ALLOWLIST=48123456789,48987654321
```

Jesli `AUTO_REPLY_ALLOWLIST` jest puste, agent moze odpowiadac kazdemu
nadawcy. Bezpieczniej jest zaczac od allowlisty.

## Podpiecie WhatsApp Cloud API

1. Utworz aplikacje w Meta for Developers i wlacz WhatsApp.
2. Skonfiguruj numer w WhatsApp Business Platform.
3. Wystaw lokalny serwer publicznie, np. przez reverse proxy, ngrok albo
   hosting.
4. W Meta ustaw webhook:
   - callback URL: `https://twoja-domena.example/webhook`
   - verify token: wartosc `WHATSAPP_VERIFY_TOKEN`
5. Zasubskrybuj zdarzenia `messages`.
6. Ustaw `WHATSAPP_ACCESS_TOKEN` oraz `WHATSAPP_PHONE_NUMBER_ID`.

## Bezpieczenstwo

Agent ma wbudowane podstawowe ograniczenia, ale przed realnym uzyciem warto:

- ustawic `AUTO_REPLY_ALLOWLIST` na zaufane numery,
- zostawic lub rozszerzyc `BLOCKED_KEYWORDS`,
- wlaczyc `WHATSAPP_APP_SECRET`, aby sprawdzac podpis webhookow,
- uruchomic najpierw z `DRY_RUN=true`,
- monitorowac logi i odpowiedzi.

Agent nie powinien automatycznie zalatwiac platnosci, spraw prawnych,
medycznych, decyzji finansowych ani udostepniac danych prywatnych.

## Endpointy

- `GET /health` - prosty healthcheck.
- `GET /webhook` - weryfikacja webhooka Meta.
- `POST /webhook` - odbior wiadomosci z WhatsApp.

## Testy

```bash
npm test
```
