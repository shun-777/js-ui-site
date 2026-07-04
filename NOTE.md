# JavaScript UI Portfolio

Vanilla JavaScriptでWebサイトによく使用されるUIをスクラッチ実装したデモサイトです。

## Demo

https://shun-777.github.io/js-ui-site/

## GitHub

https://github.com/shun-777/js-ui-site

---

# 使用技術

- HTML
- SCSS
- Vanilla JavaScript

---

# 実装一覧

- ハンバーガーメニュー
- スライダー
- フィルター
- モーダル
- タブ切り替え
- アコーディオン
- スムーススクロール
- ページトップ
- フォームバリデーション

---

# 1. ハンバーガーメニュー

## 実装内容

SPサイズでナビゲーションを表示・非表示に切り替えるUIを実装。

## 使用した技術

- classList.toggle()
- addEventListener()
- querySelector()

## ポイント

クリック時に

- ナビゲーション
- ハンバーガーアイコン

それぞれへactiveクラスを付与・削除しています。

また、ナビゲーションリンククリック時には自動でメニューが閉じるようにしています。

---

# 2. スライダー

## 実装内容

一定時間ごとにHeroエリアのテキストを切り替えています。

## 使用した技術

- setInterval()
- NodeList
- classList

## 仕組み

現在表示中のスライド番号を保持し、

```

current++;

```

で次のスライドへ進めています。

最後まで表示したら

```

current = 0;

```

として先頭へ戻しています。

CSSではopacityを変更しフェード切り替えを実現しています。

---

# 3. フィルター

## 実装内容

カテゴリーごとに表示・非表示を切り替えるフィルターです。

## 使用した技術

- data-category
- data-filter
- dataset

## 仕組み

ボタンの

```

data-filter

```

と

アイテムの

```

data-category

```

を比較しています。

一致する要素だけ

```

display:block

```

にしています。

---

# 4. モーダル

## 実装内容

クリックしたカードの内容をモーダルへ表示します。

## 使用した技術

- querySelector()
- this
- classList.add()

## 仕組み

クリックした要素から

- 画像
- タイトル
- 説明

を取得し、

モーダル内へコピーしています。

```

this.querySelector('img').src

```

のようにクリックした要素を基準にDOMを取得しています。

---

# 5. タブ

## 実装内容

ボタンによって表示コンテンツを切り替えています。

## 使用した技術

- data-target
- getElementById()

## 仕組み

全てのactiveを一度削除し、

クリックしたボタンだけactiveを付与しています。

---

# 6. アコーディオン

## 実装内容

クリックするとスライドして開閉するFAQです。

## 使用した技術

- nextElementSibling
- classList.toggle()

## 仕組み

クリックされたdtから

```

nextElementSibling

```

で対応するddを取得しています。

CSSの

```

max-height

```

を変更してスライドアニメーションを実現しています。

---

# 7. ページトップ

## 実装内容

ページ上部へスムーズスクロールします。

## 使用した技術

```

window.scrollTo()

```

```

behavior:"smooth"

```

---

# 8. フォームバリデーション

## 実装内容

JavaScriptのみで入力チェックを実装しています。

## チェック内容

- 名前必須
- メール必須
- メール形式
- お問い合わせ必須
- 10文字以上

## 使用した技術

- blurイベント
- submitイベント
- 正規表現

## ポイント

submit時だけではなく

```

blur

```

イベントでも入力チェックを行い、

リアルタイムでエラーを表示しています。

---

# 学習ポイント

今回の制作ではライブラリを使用せず、

Vanilla JavaScriptのみでDOM操作やイベント処理を実装しました。

単にUIを動かすだけでなく、

- DOMの取得方法
- イベント処理
- classの切り替え
- data属性の利用
- フォームバリデーション
- 再利用しやすいコード構成

を意識して制作しました。