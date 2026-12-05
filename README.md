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
  - チャットは Ray を動かす Mac に残ります（`~/.ray/chats`）。机の Ray と iPhone 用の Ray が同じ場所を読むので、Mac で始めたチャットの続きを iPhone で書けます
- 「〜しますか？」と聞かれたら、「はい」「いいえ」を押して返せます
- 画面は Cmd の `Design/Workstation の型.md`（MD Workstation と同じ見た目）を守ります。くわしくは Cmd の `Design/アプリ/RayChat.md`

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
| `GET /api/chats`・`GET /api/chats/<id>` | チャットの一覧・中身（`messages`：`role` you / ray、`text`、`by`、`note`、`at`、`date`） |
| `POST /api/chats`・`/api/chats/<id>/rename`・`/api/chats/<id>/delete` | チャットを作る・名前を変える・消す。頼むときは `/api/ask` に `"thread": "<id>"` |
| `GET /api/log?after=番号` | その日の会話（`you`・`ray`・`notice`・`warn`・`info`・`answer`）。Ray は1文ずつ足すので、続いた `ray` は1つの吹き出しにまとめ、`answer`（書き方を残した全文と、答えたモデル `by`・選んだモデルで答えなかった理由 `note`）が届いたら置きかえる |
| `GET /events` | 状態（待機・考え中・答えている・確認待ち）。変わったらすぐ会話を読み直す |
| `POST /api/image` / `POST /api/stop` | 画像をつける・止める |

### チャットのときだけの振り分け（声の Ray は変わらない）

- 無料枠（Groq・Gemini・Mistral・Cloudflare・OpenRouter）を、ぜんぶ試してから Claude に回す。1段で返事が始まるまで 10秒待つ（声は2段まで・4秒。`[free] chat_timeout` で変えられる）
- 話し方の決まりを、読み上げ用（3文まで・記号なし）からチャット用（長さは自由・箇条書き可・画面の指示なし）に切りかえる。Claude には頼みの頭に添える
- 持ち主のデータを外に渡さない決まりは、声の Ray と同じ

どれも決まったヘッダー `X-Ray: 1` をつけます（ほかのサイトから勝手に使われないため。サーバーの Ray では、ログインの cookie も要ります）。

## 画面だけ確かめる

`index.html` を、Ray の外（ファイルとしてや、`?demo` をつけて）開くと、見本の会話で動きます。`?empty` で、会話が無いときの画面になります。

```sh
open index.html          # 見本の会話
open "index.html?empty"  # 何もないとき
```
