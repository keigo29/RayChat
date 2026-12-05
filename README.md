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

## Ray とのやり取り（Ray の側に用意してある口）

| 口 | 中身 |
|---|---|
| `POST /api/ask` `{"text", "chat": true, "quiet": true, "pick": "auto"}` | 頼む。`chat` でチャット用の書き方・振り分け（下）。`quiet` なら声・効果音・あとで聞くのをやめる。`pick` は選んだモデル |
| `GET /api/brains` | 選べるモデル（`id`・`name`・`ready`） |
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
