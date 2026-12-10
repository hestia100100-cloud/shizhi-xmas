/* emoji 設定：投影頁（index.html）和手機頁（send.html）共用
   - firebase：Firebase Realtime Database 的網址（https://xxx.firebasedatabase.app）
     有填就走 Firebase（不怕塞車）；留空就退回 ntfy.sh
   - topic：ntfy.sh 上的頻道名稱（備用），取一個別人猜不到的
   - emojis：手機上能按的 emoji，也是投影頁唯一會顯示的 emoji（其他一律忽略）
     也可以放圖片貼圖：{ id: '英文代號', img: 'img/檔名.png', label: '說明' }，傳送時用 :代號:
     手機上寬的貼圖佔兩格、方的佔一格；想強制用一格就加 sq: true
*/
window.DANMAKU = {
  firebase: 'https://wvs-christmas-gift-exchange-default-rtdb.asia-southeast1.firebasedatabase.app',
  server: 'https://ntfy.sh',
  topic: 'shizhi-xmas-2026-ehAUelx9Hy0',
  emojis: ['🎁', '😂', '🔥', '👏', '❤️', '🤯', '🎄', '🥹',
    '💪', '🙌', '👀', '🤡', '👍', '🌝', '🎉', '🎅',
    { id: 'ybsg', img: 'img/emoji-ybsg.png', label: 'やばすぎ YBSG' },
    { id: 'bjf', img: 'img/emoji-bjf.png', label: 'ㄅ級分' },
    { id: '67', img: 'img/emoji-67.png', label: '67' },
    { id: 'xmas', img: 'img/emoji-xmas.png', label: 'Merry Christmas' },
    { id: 'want', img: 'img/emoji-want.png', label: '我想要' },
    { id: 'xiaosi', img: 'img/emoji-xiaosi.png', label: '笑死' },
    { id: 'shei', img: 'img/emoji-shei.png', label: '誰送的啦' },
    { id: 'hao', img: 'img/emoji-hao.png', label: '好', sq: true },
    { id: 'buhao', img: 'img/emoji-buhao.png', label: '不好' },
    { id: 'haozan', img: 'img/emoji-haozan.png', label: '好讚' },
    { id: 'aishizhi', img: 'img/emoji-aishizhi.png', label: '愛世志' },
    { id: 'mingnian', img: 'img/emoji-mingnian.png', label: '明年再來' },
    { id: 'biang', img: 'img/emoji-biang.png', label: '太ㄅㄧㄤˋ了吧' },
    { id: 'snow', img: 'img/emoji-snow.png', label: '雪花' },
    { id: 'ginger', img: 'img/emoji-ginger.png', label: '薑餅人' },
    { id: 'doll', img: 'img/emoji-doll.png', label: '傻眼娃娃' },
    { id: 'ding', img: 'img/emoji-ding.png', label: '頂' },
    { id: 'taiding', img: 'img/emoji-taiding.png', label: '太頂了' },
    { id: 'liuyou', img: 'img/emoji-liuyou.png', label: '留友看' },
    { id: 'youliao', img: 'img/emoji-youliao.png', label: '有料', sq: true },
    { id: 'doll2', img: 'img/emoji-doll2.png', label: '鬥雞眼娃娃' },
    { id: 'muzhong', img: 'img/emoji-muzhong.png', label: '目中無人', sq: true },
    { id: 'tango', img: 'img/emoji-tango.png', label: '請看這邊', sq: true },
    { id: 'think', img: 'img/emoji-think.png', label: '思考中', sq: true }
  ]
};
