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
npm run setup
npm run doctor
npm start
```

Serwer domyslnie startuje na porcie `3000`.

## Konfiguracja

Komenda `npm run setup` tworzy lokalny plik `.env`, generuje losowy
`WHATSAPP_VERIFY_TOKEN` i ustawia `DRY_RUN=true`, zeby przypadkiem nie wyslac
wiadomosci podczas pierwszego uruchomienia.

Potem uzupelnij `.env`:

```bash
WHATSAPP_VERIFY_TOKEN=losowy-token-do-weryfikacji-webhooka # generowany przez npm run setup
WHATSAPP_ACCESS_TOKEN=token-z-meta
WHATSAPP_PHONE_NUMBER_ID=id-numeru-z-meta
WHATSAPP_APP_SECRET=sekret-aplikacji-meta
OPENAI_API_KEY=klucz-openai
OWNER_NAME=Twoje imie
AUTO_REPLY_ALLOWLIST=48123456789,48987654321
```

Jesli `AUTO_REPLY_ALLOWLIST` jest puste, agent moze odpowiadac kazdemu
nadawcy. Bezpieczniej jest zaczac od allowlisty.

Sprawdz konfiguracje:

```bash
npm run doctor
```

`doctor` wypisze brakujace wartosci, placeholdery i ostrzezenia
bezpieczenstwa.

### Skad wziac wartosci

- `WHATSAPP_ACCESS_TOKEN` - Meta for Developers -> Twoja aplikacja -> WhatsApp
  -> API Setup. Na start moze byc tymczasowy access token; produkcyjnie uzyj
  stalego tokenu system usera z odpowiednimi uprawnieniami.
- `WHATSAPP_PHONE_NUMBER_ID` - Meta for Developers -> WhatsApp -> API Setup,
  pole Phone number ID przy skonfigurowanym numerze.
- `WHATSAPP_APP_SECRET` - Meta for Developers -> App settings -> Basic -> App
  secret. Ta wartosc pozwala sprawdzac podpis webhookow.
- `OPENAI_API_KEY` - panel OpenAI -> API keys.
- `AUTO_REPLY_ALLOWLIST` - numery w formacie miedzynarodowym bez plusa,
  oddzielone przecinkami, np. `48123456789,48987654321`.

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
7. Po testach ustaw `DRY_RUN=false` i uruchom ponownie serwer.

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
