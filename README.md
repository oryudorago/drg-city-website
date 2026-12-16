# DRG City 公式ガイド

Node.js 24 と npm を使用。初回復元時は npm ci、通常は npm run dev で起動。
http://127.0.0.1:5173/ を開き、停止は Ctrl+C。UTF-8 で保存。

## 記事を編集する

- docs/rules の各 Markdown がルール、docs/guide がプレイヤーガイド。docs/support は運営。犯罪ルールは準備中。
- docs/rules/basic.md をコピーし、英数字のファイル名で保存。先頭の title はページ名、label は任意の短縮表示名、group は左メニューの分類、folder は任意の下位分類、order は並び順（重複しない数値）。summary を空文字にするとトップのカードから除外。icon は BookOpen など既存値を利用。
- 同じページ内への子リンクは shortcut に表示名、anchor に移動先の見出しIDを指定（docs/rules/rp.md 参照）。
- 大見出しは自動表示。本文に ## 見出し を付けると目次に反映。検索はタイトル、分類、概要、Markdown本文を対象とする。公開用の情報だけを書く。
- docs/updates.md の先頭に ## 日付 と次の段落に1行の要約を追加。最新の1件がトップに出る。

## GitHub Pages

GitHub Pages の公開元に GitHub Actions を指定する。main への push で .github/workflows/pages.yml がサイトをビルドし、docs/.vitepress/dist のみを配信する。リポジトリ内のソースと履歴も公開されるため、個人情報・非公開の原稿・認証情報を含めない。

公開パスは /drg-city-website/。PowerShell で公開用ビルドを確認する場合は次を実行する。

```powershell
$env:PAGES_BUILD = 'true'
npm run build
npm run preview
```

終了後は Ctrl+C で停止し、$env:PAGES_BUILD = $null で通常の開発設定に戻す。
