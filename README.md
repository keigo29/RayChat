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
| `POST /api/ask` `{"text", "quiet": true}` | 頼む。`quiet` なら、声・効果音・「続きを話しましょうか？」のあとに聞くのをやめて、文字だけで答える |
| `GET /api/log?after=番号` | その日の会話（`you`・`ray`・`notice`・`warn`・`info`）。Ray は1文ずつ足すので、続いた `ray` は1つの吹き出しにまとめる |
| `GET /events` | 状態（待機・考え中・答えている・確認待ち）。変わったらすぐ会話を読み直す |
| `POST /api/image` / `POST /api/stop` | 画像をつける・止める |

どれも決まったヘッダー `X-Ray: 1` をつけます（ほかのサイトから勝手に使われないため。サーバーの Ray では、ログインの cookie も要ります）。

## 画面だけ確かめる

`index.html` を、Ray の外（ファイルとしてや、`?demo` をつけて）開くと、見本の会話で動きます。`?empty` で、会話が無いときの画面になります。

```sh
open index.html          # 見本の会話
open "index.html?empty"  # 何もないとき
```
