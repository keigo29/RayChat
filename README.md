# RayChat（Ray のチャット版）

音声アシスタント **Ray**（[actionwithvoice](https://github.com/keigo29/actionwithvoice) の `desk/`）を、文字で使うチャットアプリです。

Siri と Siri アプリのような関係です。

| | 声の Ray | RayChat |
|---|---|---|
| 頼み方 | 話す（キー・ウェイクワード・iPhone の話すボタン） | 書く（画像もつけられる） |
| 答え方 | 声と、光る円・場面の画面 | 文字の吹き出し（「声でも答える」を入れると声も） |
| 頭・会話 | 同じ | 同じ |

- 頭（Groq・Gemini・Claude などの振り分け）も、会話の続きも、記録（Cmd の `Data/ray/`）も、声の Ray とまったく同じです。声で聞いた話の続きを、チャットで書いて聞けます。その逆もできます
- 声で話した分も、知らせ（n8n など）も、チャットに出ます（その日の分）
- 答え方は、ふだんは文字だけ。机の Ray では、右上の「声でも答える」（Lucide `volume-2`）を入れると、Mac のスピーカーでも話します
- 答えたモデル（Groq・Gemini・Claude・Codex など）を、吹き出しの下に出します
- 下の「答える」で、答えるモデルを選べます（おまかせ・Groq・Gemini・Claude）。使えないもの（鍵が無い・今日の枠を使い切った）は押せません
  - お金・予定・体調・メモなど持ち主の記録が要る話と、調べもの・画像は、Groq や Gemini を選んでも外には渡さず、いつもの振り分けで答えます。そのときは理由を吹き出しの下に出します
  - Claude を選ぶと、ほかを試さずに Claude が答えます
- **チャットを分けられます**（ChatGPT のように）。左の「新しいチャット」（Lucide `square-pen`）で始めた話は、そのチャットの中だけで続きます。一覧は、今日・昨日・7日以内・それより前に分けて出し、名前を変える（`pencil`）・消す（`trash-2`）ができます。スマホでは左上（`panel-left`）で一覧を開きます
  - いちばん上の「声の Ray と共有」は、声の Ray と同じ会話です（声で話した分も出る）
  - チャットは Cmd の `Data/ray/chats/` に残ります（2026-12-12 から。書くたびにコミット）。Mac が壊れても消えません。机の Ray と iPhone 用の Ray が同じ場所を読むので、Mac で始めたチャットの続きを iPhone で書けます
- 「〜しますか？」と聞かれたら、「はい」「いいえ」を押して返せます
- **答えを少しずつ出します**：チャットの中では、Ray が書いた文から順に出して、答え終わったら書き方を整えた全文に置きかえます
- **答えの書き方**：箇条書き・番号つきの手順・表・太字・コードの囲み（写すボタンつき）・リンクを、そのまま読みやすく出します
- **吹き出しの下のボタン**：写す（Lucide `copy`）。チャットの最後の答えは「作り直す」（`refresh-cw`）、最後の頼みは「直して送る」（`pencil`）。どちらも前の答えを消して、話の続きを頼む前に戻してから頼み直します
- **次に聞くことの候補**：答えの下に、次に聞きそうなことのボタンを2〜3個出します（Ray が答えの最後に「候補：…」と書いたとき）
- **チャットを探す**：一覧の上の欄で、題とやり取りの中から探せます
- **答えができたら知らせる**（Lucide `bell`）：画面を閉じている間に答えができたら、端末に知らせます。iPhone はホーム画面に置いたアプリで、右上のベルを押してオンにします（iOS 16.4 から）。画面を見ている間は知らせません。押すと、そのチャットが開きます
- **覚えておく**：「〜を覚えて」と頼むと、Claude が Cmd の `Notes/Rayの覚え書き.md` に書き足し、関わる話のときに読みます。予定・やることの話は、今日のデイリーと Inbox を読んでから答えます
- **タブ**（Mac は左、スマホは下）：チャット・予定・やること・記録（お金・筋トレ）。どれも Ray を動かす Mac の Cmd を読みます（MD Workstation と同じ書き方。AI は呼ばない）
  - 予定：月のカレンダー。予定（時刻つき・終日）・期限（📅）・節目（`#節目`）を色の帯で分けて、押した日の「予定」「やること」を下に出す（スマホは小さいマスに帯、Mac は時刻つきのチップ）
  - やること：期限切れ・今日・7日以内・それより先・期限なしに分けて出す。丸を押すと終わり（`[x]`）にでき、もう一度押すと戻せる。上の欄から Inbox に足せる（期限もつけられる）。「プロジェクト」で、プロジェクトごと（色つき）に分けて見られる
  - 記録 → お金：`Data/kakei.json` の月の収入・出費・のこり（先月からの増減と小さな線）、1日ごとの出費の推移、口座と合計（口座の最初の残高＋記録した出入り）、カテゴリ（押すと記録をしぼる）、6か月の出費、記録
  - 記録 → 筋トレ：`Data/kintore/sets.csv` の前にやった日・今週・この30日・前回の総挙上量、種目ごとの推定1RM の流れ、週ごとの総挙上量（8週）、最近のトレーニング、`Notes/筋トレメニュー.md` のメニュー
  - 書くのは、やることを終わりにする（戻す）と、Inbox に足すことだけ。書いたら Ray が Cmd にコミットします
- 画面は Cmd の `Design/Workstation の型.md`（MD Workstation と同じ見た目）を守ります。くわしくは Cmd の `Design/アプリ/RayChat.md`
  - タブ（予定・やること・記録）の中身は、MD Workstation（[keigo29/DataStore](https://github.com/keigo29/DataStore)）の部品をそのまま使っています（月のカレンダー `.cm`・やることの行 `.trow`・予定の行 `.plan`・お金とヘルスのカード `.fin`）。クラス名も同じなので、DataStore の `app/style.css` を変えたら、`app.css` の「タブの中身」の CSS も合わせます

## 使い方

RayChat は、Ray が `/chat` で出します。Ray の中で開くので、合言葉や鍵を RayChat に入れる必要はありません。

1. Ray を動かす Mac（またはサーバー）に、このリポジトリをクローンする

   ```sh
   git clone https://github.com/keigo29/RayChat.git ~/RayChat
   ```

2. 別の場所に置いたときは、Ray の `desk/config.toml` に書く

   ```toml
   [ui]
   chat_dir = "~/RayChat"   # 既定もこの場所
   ```

3. Ray を起動し直して、開く
   - 机の Ray：http://localhost:8765/chat
   - iPhone（サーバーの Ray）：いつもの `https://…ts.net/chat`。合言葉でログインしたあと、共有 →「ホーム画面に追加」で「Ray チャット」として置けます

右上の Lucide `audio-lines` を押すと、声の Ray の画面に移ります。

## 日記（記録タブ）

記録タブのいちばん左。1日ずつ「その日の流れ」（行った場所の写真・予定・筋トレ）と、デイリーに書いたこと（思いついたこと・メモ・観察・悩み・振り返り・やったこと・その日のノート）、使ったお金を、日記のように並べます。上の書き出しは AI を使わず、決まった形で書きます。

- 行った場所：iPhone の Overland（無料のアプリ）が、裏で位置を Ray に送ります。Ray が「同じ所に10分以上いた」所を拾い、Google の場所の名前をつけます。はじめ方は、日記のタブの「位置の記録をはじめる」に出ます（Ray の README の「RayChat の日記」も）
- 写真：Google の場所の写真を、開くたびに取りに行って出すだけです（保存しない）
- 位置そのものは Ray を動かす Mac の中（`~/.ray/location`、30日で消す）。終わった日の行った場所だけ Cmd の `Data/places/YYYY-MM-DD.json` に残ります

## スマホのホーム画面に置く（PWA）

1. Mac を iPhone 用のサーバーにする（actionwithvoice の `desk/server/mac.md`。`setup-mac.sh` が RayChat もクローンします）
2. iPhone（Tailscale をつないだ状態）の Safari で `https://〜.ts.net/chat` を開き、合言葉でログインする
3. 共有 → ホーム画面に追加。吹き出しの「Ray」のアイコンで、「Ray チャット」として置かれます（声の Ray とは別のアイコン）

- 画面の上の帯は、ライトとダークに合わせます。Ray につながらないときも、前に開いた画面は出ます（`sw.js`。会話はつながってから読みます）
- 画面を新しくしたら、ホーム画面のアプリを一度完全に閉じて開き直します

## アイコン（CP Mono）

アイコンの字「Ray」は、声の Ray の画面と同じ **CP Mono**（CPMono_v07 Plain）です。`icon.svg` が元で、PNG は Mac で作ります。

```sh
~/actionwithvoice/desk/.venv/bin/python ~/RayChat/make-icons.py
```

- Mac に入っている CP Mono か、Ray の `desk/ray/ui/fonts/CPMono_v07_Plain.otf` を使います。どちらも無いときは、ほかの字で作らずに止まります
- 作り直したら、ホーム画面のアイコンを一度消して、追加し直します

## Ray とのやり取り（Ray の側に用意してある口）

| 口 | 中身 |
|---|---|
| `POST /api/ask` `{"text", "chat": true, "quiet": true, "pick": "auto"}` | 頼む。`chat` でチャット用の書き方・振り分け（下）。`quiet` なら声・効果音・あとで聞くのをやめる。`pick` は選んだモデル |
| `GET /api/brains` | 選べるモデル（`id`・`name`・`ready`） |
| `GET /api/chats`・`GET /api/chats/<id>` | チャットの一覧・中身（`messages`：`role` you / ray、`text`、`by`、`note`、`suggest`、`at`、`date`）。`?q=言葉` で探す（`snippet` つき） |
| `POST /api/chats`・`/api/chats/<id>/rename`・`/api/chats/<id>/delete` | チャットを作る・名前を変える・消す。頼むときは `/api/ask` に `"thread": "<id>"`。`"redo": true` で最後の頼みと答えを消して頼み直す |
| `GET /api/view/calendar?month=YYYY-MM`・`/todos`・`/money?month=`・`/workout` | タブの中身（Cmd を読んだもの） |
| `GET /api/view/diary?date=YYYY-MM-DD` | 日記（行った場所・その日の流れ・デイリー・お金と筋トレ・決まった形の書き出し） |
| `GET /api/view/diary-photo?place=<Google の場所 ID>` | 行った場所の写真の URL（Google のもの）。写真は Ray も RayChat も保存しない |
| `GET /api/view/diary-setup` | Overland に書く受け口（`/api/location?token=…`）の合言葉 |
| `POST /api/view/todo` `{"source","line","raw","done"}`・`/api/view/todo/add` `{"text","due"}` | やることを終わりにする（戻す）・Inbox に足す。読んだ時から行が変わっていたら書かない（409） |
| `GET /api/push`・`POST /api/push/subscribe` `{"sub"}`・`unsubscribe`・`seen` `{"endpoint","visible"}`・`test` | 知らせ（Web Push）。鍵と送り先は Mac の `~/.ray/` |
| `GET /api/log?after=番号` | その日の会話（`you`・`ray`・`notice`・`warn`・`info`・`answer`）。Ray は1文ずつ足すので、続いた `ray` は1つの吹き出しにまとめ、`answer`（書き方を残した全文と、答えたモデル `by`・選んだモデルで答えなかった理由 `note`）が届いたら置きかえる |
| `GET /events` | 状態（待機・考え中・答えている・確認待ち）と、答えている途中の文（`partial`）。変わったらすぐ会話を読み直す |
| `POST /api/image` / `POST /api/stop` | 画像をつける・止める |

### チャットのときだけの振り分け（声の Ray は変わらない）

- 無料枠（Groq・Gemini・Mistral・Cloudflare・OpenRouter）を、ぜんぶ試してから Claude に回す。1段で返事が始まるまで 10秒待つ（声は2段まで・4秒。`[free] chat_timeout` で変えられる）
- 話し方の決まりを、読み上げ用（3文まで・記号なし）からチャット用（長さは自由・Markdown 可・画面の指示なし・最後に「候補：…」）に切りかえる。Claude には頼みの頭に添える（今日のデイリーと覚え書きの場所も）
- 持ち主のデータを外に渡さない決まりは、声の Ray と同じ

どれも決まったヘッダー `X-Ray: 1` をつけます（ほかのサイトから勝手に使われないため。サーバーの Ray では、ログインの cookie も要ります）。

## 画面だけ確かめる

ファイルは3つです：`index.html`（画面の骨組み）・`app.css`（見た目）・`app.js`（動き）。2026-12-12 に `index.html` 1枚から分けました。Ray は `/chat/app.css`・`/chat/app.js` で出します（画面が `/chat` なので、`index.html` からは `chat/app.css` と書き、Ray の外で開いたときは同じフォルダのものを読みます）

`index.html` を、Ray の外（ファイルとしてや、`?demo` をつけて）開くと、見本の会話で動きます。`?empty` で、会話が無いときの画面になります。

```sh
open index.html          # 見本の会話
open "index.html?empty"  # 何もないとき
```

タブの見本は `?demo&tab=calendar`（`todos`・`records`。日記の「位置の記録をはじめる」は `&nolocation`）、チャットの見本は `?demo&chat` です。
