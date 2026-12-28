# Atoll privacy policy

Atoll collects no personal data and has no telemetry or ads. Everything it keeps stays on your computer:
settings and notes in `%APPDATA%\DynamicIsland`, chat logins and the error log in `%LOCALAPPDATA%\DynamicIsland`.
The Gemini key for the voice assistant is stored encrypted for your Windows user (DPAPI) and never written to the log.

Atoll connects to the internet only for features you can see, and sends only what that feature needs:

| Feature | Service | What is sent |
|---|---|---|
| Weather | open-meteo.com (forecast, air quality, place search) | the city name or coordinates you set |
| Weather, finding a small town Open-Meteo doesn't know | nominatim.openstreetmap.org | the city name you typed, and the interface language |
| Weather, when Open-Meteo doesn't answer | api.met.no | the coordinates of your city (rounded to 4 digits) |
| Song lyrics | lrclib.net | track title and artist |
| "Translate" in the screenshot editor and in the text tools | translate.googleapis.com | the recognised or typed text, only when you click |
| Voice assistant (Gemini Live), only while it is switched on and listening | generativelanguage.googleapis.com | sound from your microphone and your own Gemini key, under Google's privacy policy |
| AI chat | the chat site you pick (Gemini, Claude, DeepSeek…) | what you type there, under that site's own privacy policy |
| Music played in Atoll, only the service you open in the Music tab: YouTube Music, YouTube, Spotify, SoundCloud, Deezer, Apple Music | the service's own site inside the island (music.youtube.com, youtube.com, open.spotify.com, soundcloud.com, deezer.com, music.apple.com), its sign-in pages and whatever hosts that site uses | your search, and what you do on the site, under that site's own privacy policy; Atoll doesn't read your sign-in, its cookies stay in `%LOCALAPPDATA%\DynamicIsland\WebView2Music` |
| Internet radio, only when you open it | radio-browser.info (station directory) and the station you pick | your search and which station you started; the station sees your IP address |
| Calendar | the ICS link you add | nothing |
| Theme catalogue | raw.githubusercontent.com | nothing personal |
| Update check (GitHub version only) | api.github.com | nothing personal |

Screenshots, text recognition (OCR), QR codes, screen recordings and the clipboard are processed locally and are never uploaded.
Uninstalling Atoll removes the app; you can delete the folders above to remove your settings too.

## Atoll Lite

This part is about Atoll Lite, the small version of Atoll (in Microsoft Store: Atoll Island).

Atoll Lite does not collect data about you, has no telemetry or ads, and sends nothing to its author. Settings, the tray and
the log are stored only on your computer. It goes online for three things, and only if you set them up:

| Feature | Service | What is sent |
|---|---|---|
| Calendar | the ICS link you add | nothing; the link is stored on your computer |
| Song lyrics, only if you agreed to look for them, while they are open | lrclib.net | the song's title, artist and length |
| Weather, only if you entered a city | open-meteo.com | the city name you typed, then that city's coordinates; Atoll Lite does not detect where the computer is |

Like any website, these services see your IP address. Both lyrics and weather can be turned off in the settings.
Weather data by Open-Meteo.com, CC BY 4.0.

- **Messages** (off until you turn them on and allow access in Windows). Atoll Lite reads notifications from messengers
  (Telegram, WhatsApp, Discord, Viber, Signal, Slack, Teams, VK Messenger, MAX, Element and the like) to show them on the
  island. Windows grants access to all notifications at once, but Atoll Lite skips those of other apps without reading their
  text. Senders, texts and login codes are kept only in memory while they are shown; they are not written to disk or sent
  anywhere. An answer you write on the island is handed to the messenger on the same computer, and the messenger sends it.
  A login code reaches the clipboard only when you press the button. You can withdraw access at any time in
  Settings → Privacy & security → Notifications.
- **Screenshots.** Atoll Lite notices new files in Pictures → Screenshots to show a fresh shot on the island. The small copy
  is kept only in memory while its card is on screen. This can be turned off in the settings.
- **Opening the song's player.** When you click a song, Atoll Lite looks at the titles of open windows and browser tabs to
  find the one that plays it. They are not stored or sent.
- **Camera and microphone.** Which app is using them is shown on screen and passed to no one.
- **Axel Keys.** If this program is running, it tells Atoll Lite only that something happened ("a typo was corrected",
  "paused"). Atoll Lite never receives what you type.
- **Plugins** are separate programs that you install yourself; their authors are responsible for what they do.

Questions: open an issue at https://github.com/Fuwni/dynamic-island-windows/issues

## Политика конфиденциальности (по-русски)

Atoll не собирает личные данные, в нём нет телеметрии и рекламы. Всё, что он хранит, остаётся на вашем компьютере:
настройки и заметки — в `%APPDATA%\DynamicIsland`, входы в чаты и журнал ошибок — в `%LOCALAPPDATA%\DynamicIsland`.
Ключ Gemini для голосового ассистента хранится зашифрованным для вашего пользователя Windows (DPAPI) и никогда не пишется в журнал.

Atoll выходит в интернет только для функций, которые вы видите, и отправляет только то, что нужно этой функции:

| Функция | Сервис | Что отправляется |
|---|---|---|
| Погода | open-meteo.com (прогноз, качество воздуха, поиск места) | название города или координаты, которые вы указали |
| Погода: поиск небольшого города, которого не знает Open-Meteo | nominatim.openstreetmap.org | введённое название города и язык интерфейса |
| Погода, когда Open-Meteo не отвечает | api.met.no | координаты вашего города (округлённые до 4 знаков) |
| Тексты песен | lrclib.net | название трека и исполнитель |
| «Перевести» в редакторе скриншотов и в инструментах текста | translate.googleapis.com | распознанный или набранный текст, только по нажатию |
| Голосовой ассистент (Gemini Live), только пока он включён и слушает | generativelanguage.googleapis.com | звук с микрофона и ваш собственный ключ Gemini, по политике конфиденциальности Google |
| ИИ-чат | выбранный вами сайт чата (Gemini, Claude, DeepSeek…) | то, что вы там пишете, по политике этого сайта |
| Музыка в самом Atoll, только сервис, который вы открыли во вкладке «Музыка»: YouTube Music, YouTube, Spotify, SoundCloud, Deezer, Apple Music | собственный сайт сервиса внутри островка (music.youtube.com, youtube.com, open.spotify.com, soundcloud.com, deezer.com, music.apple.com), его страницы входа и адреса, которыми пользуется сам сайт | ваш поиск и то, что вы делаете на сайте, по политике этого сайта; Atoll не читает ваш вход, куки лежат в `%LOCALAPPDATA%\DynamicIsland\WebView2Music` |
| Интернет-радио, только когда вы его открыли | radio-browser.info (каталог станций) и выбранная станция | ваш поиск и какую станцию вы включили; станция видит ваш IP-адрес |
| Календарь | добавленная вами ссылка ICS | ничего |
| Каталог тем | raw.githubusercontent.com | ничего личного |
| Проверка обновлений (только версия с GitHub) | api.github.com | ничего личного |

Скриншоты, распознавание текста (OCR), QR-коды, запись экрана и буфер обмена обрабатываются на компьютере и никуда не отправляются.
Удаление Atoll удаляет программу; чтобы удалить и настройки, удалите папки выше.

## Atoll Lite (по-русски)

Этот раздел про Atoll Lite, маленькую версию Atoll (в Microsoft Store: Atoll Island).

Atoll Lite не собирает данные о вас, в нём нет телеметрии и рекламы, и он ничего не отправляет своему автору. Настройки, лоток
и журнал хранятся только на вашем компьютере. В интернет он обращается за тремя вещами, и только если вы их настроили:

| Функция | Сервис | Что отправляется |
|---|---|---|
| Календарь | добавленная вами ссылка ICS | ничего; ссылка хранится на вашем компьютере |
| Слова песен, только если вы согласились их искать, и пока они открыты | lrclib.net | название песни, исполнитель и длина |
| Погода, только если вы указали город | open-meteo.com | введённое название города, затем координаты этого города; местоположение компьютера Atoll Lite не определяет |

Как и любой сайт, эти службы видят ваш IP-адрес. Слова и погоду можно выключить в настройках.
Данные о погоде: Open-Meteo.com, CC BY 4.0.

- **Сообщения** (выключены, пока вы сами их не включите и не разрешите доступ в Windows). Atoll Lite читает уведомления
  мессенджеров (Telegram, WhatsApp, Discord, Viber, Signal, Slack, Teams, VK Мессенджер, MAX, Element и подобных), чтобы
  показать их на острове. Windows даёт доступ сразу ко всем уведомлениям, но уведомления остальных программ Atoll Lite
  пропускает, не читая их текста. Отправители, тексты и коды входа хранятся только в памяти, пока они показаны: на диск они не
  записываются и никуда не отправляются. Ответ, который вы пишете на острове, передаётся самому мессенджеру на этом же
  компьютере, и отправляет его мессенджер. Код входа попадает в буфер обмена, только когда вы нажали кнопку. Доступ можно
  отозвать в любой момент: «Параметры → Конфиденциальность и безопасность → Уведомления».
- **Снимки экрана.** Atoll Lite замечает новые файлы в папке «Изображения → Снимки экрана», чтобы показать свежий снимок на
  острове. Уменьшенная копия хранится только в памяти, пока видна карточка. Это можно выключить в настройках.
- **Открыть плеер по клику на песню.** Atoll Lite смотрит на заголовки открытых окон и вкладок браузера, чтобы найти, где она
  играет. Они нигде не сохраняются и никуда не отправляются.
- **Камера и микрофон.** Какая программа ими пользуется, показывается на экране и никому не передаётся.
- **Axel Keys.** Если эта программа запущена, она сообщает Atoll Lite только о самом событии («исправлена опечатка»,
  «на паузе»). Набранный текст Atoll Lite не получает.
- **Плагины** — отдельные программы, которые вы ставите сами; за их работу отвечают их авторы.

Вопросы: создайте issue на https://github.com/Fuwni/dynamic-island-windows/issues
