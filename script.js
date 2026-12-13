/* =========================================================
   script.js
   サイト内で共通して使用するJavaScript。

   このファイルでは、次の2つの機能を扱う。
   1. 左上のボタンで開閉するサイドメニュー
   2. 作品画像・ロゴ画像をクリックしたときの拡大表示

   ページによって必要なHTML要素が存在しない場合があるため、
   対象の要素が存在するときだけ、その機能を設定する。
========================================================= */


/* =========================================================
   1. サイドメニューの機能
========================================================= */

// メニューボタン（☰）を取得する。
// HTML内の id="menu_button" が付いた要素を探す。
const menuButton = document.getElementById('menu_button');

// 開閉するサイドメニューを取得する。
// HTML内の id="side_menu" が付いた要素を探す。
const sideMenu = document.getElementById('side_menu');

// メニューボタンとサイドメニューの両方が存在する場合だけ、
// メニューのイベント（クリック時の処理）を登録する。
// これにより、メニューを設置していないページでもエラーにならない。
if (menuButton && sideMenu) {

  // -------------------------------------------------------
  // メニューボタンをクリックしたときの処理
  // -------------------------------------------------------
  function toggleMenu() {
    // sideMenuにopenクラスがなければ追加し、あれば削除する。
    // CSSの .side_menu.open が適用されることでメニューが開閉する。
    sideMenu.classList.toggle('open');
  }

  // -------------------------------------------------------
  // メニューの外側をクリックしたときに閉じる処理
  // -------------------------------------------------------
  function closeMenu(e) {
    // e.target は、クリックされた実際の要素を表す。
    // クリックされた場所がメニューの内側でもボタンの内側でもない場合、
    // メニューを閉じる。
    if (!sideMenu.contains(e.target) && !menuButton.contains(e.target)) {
      sideMenu.classList.remove('open');
    }
  }

  // メニューボタンがクリックされたらtoggleMenuを実行する。
  menuButton.addEventListener('click', toggleMenu);

  // ページ上のどこかがクリックされたらcloseMenuを実行する。
  // メニューやボタンの内側をクリックした場合は、closeMenu内の条件で閉じない。
  document.addEventListener('click', closeMenu);

}


/* =========================================================
   2. 画像の拡大表示機能
========================================================= */

// 画像拡大表示の背景領域を取得する。
// HTML内の id="kakudai" が付いた要素。
const kakudai = document.getElementById('kakudai');

// 拡大画像を表示するimg要素を取得する。
// HTML内の id="kakudai-img" が付いた要素。
const kakudaiImg = document.getElementById('kakudai-img');

// 拡大表示を閉じる「×」ボタンを取得する。
// class="close" が付いた要素。
const closeBtn = document.querySelector('.close');

// 画像拡大表示に必要な3つの要素がすべて存在する場合だけ、
// 画像クリックや閉じる操作を設定する。
// 404ページなど、画像拡大機能を使わないページでは何もしない。
if (kakudai && kakudaiImg && closeBtn) {

  // -------------------------------------------------------
  // 拡大対象の画像にクリックイベントを設定する
  // -------------------------------------------------------

  // img要素のうち、class="sakuhin" または class="sologo" の画像を取得する。
  // img. を付けることで、同じclassを持つdivなどは対象から除外する。
  document.querySelectorAll('img.sakuhin, img.sologo').forEach(img => {

    // それぞれの画像がクリックされたときに実行する処理。
    img.addEventListener('click', function (e) {

      // クリックイベントが親要素へ伝わるのを防ぐ。
      e.stopPropagation();

      // 拡大表示の背景領域にopenクラスを付け、画面上に表示する。
      // CSSの .kakudai.open が適用される。
      kakudai.classList.add('open');

      // クリックされた画像のURLを、拡大表示用img要素のsrcに設定する。
      // this.src は、クリックされた画像自身のファイルURL。
      kakudaiImg.src = this.src;

    });

  });

  // -------------------------------------------------------
  // 「×」ボタンをクリックしたときの処理
  // -------------------------------------------------------
  closeBtn.addEventListener('click', function () {

    // openクラスを削除して拡大表示を閉じる。
    kakudai.classList.remove('open');

  });

  // -------------------------------------------------------
  // 画像の外側（暗い背景部分）をクリックしたときの処理
  // -------------------------------------------------------
  kakudai.addEventListener('click', function (e) {

    // クリックされた場所が背景領域そのものの場合だけ閉じる。
    // 拡大画像の上をクリックした場合は閉じない。
    if (e.target === kakudai) {
      kakudai.classList.remove('open');
    }

  });

}
