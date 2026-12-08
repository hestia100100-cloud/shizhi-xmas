/* 彈幕設定：投影頁（index.html）和手機頁（send.html）共用
   - topic：ntfy.sh 上的頻道名稱，取一個別人猜不到的，兩頁一定要一樣
   - emojis：手機上能按的 emoji，也是投影頁唯一會顯示的 emoji（其他一律忽略）
     也可以放圖片貼圖：{ id: '英文代號', img: 'img/檔名.png', label: '說明' }，傳送時用 :代號:
   之後要換成 Firebase，只要改這個檔和兩頁裡的 send/listen 兩個小函式。 */
window.DANMAKU = {
  server: 'https://ntfy.sh',
  topic: 'shizhi-xmas-2026-ehAUelx9Hy0',
  emojis: ['🎁', '😂', '🔥', '👏', '❤️', '🤯', '🎄', '🥹',
    { id: 'ybsg', img: 'img/emoji-ybsg.png', label: 'やばすぎ YBSG' },
    { id: 'bjf', img: 'img/emoji-bjf.png', label: 'ㄅ級分' },
    { id: '67', img: 'img/emoji-67.png', label: '67' },
    { id: 'xmas', img: 'img/emoji-xmas.png', label: 'Merry Christmas' }
  ]
};
