# 雨後臺北 1930

[進入 3D 街景](https://garfieldhuang.github.io/Taipei1930/) · [下載 4K 影片和 Blender 檔案](https://github.com/GarfieldHuang/Taipei1930/releases) · [考證與五輪修改紀錄](https://garfieldhuang.github.io/Taipei1930/notes.html)

![列車經過臺北驛](assets/cover.jpg)

在瀏覽器拖動畫面轉向，按 W A S D 或方向鍵行走。手機用左下角的方向鍵移動。地點選單可以切換臺北驛、鐵軌旁、表町通、永樂町市場與霞海城隍廟。網頁採用精簡幾何和即時光影，4K 影片及 Blender 場景保留離線渲染的材質細節。

## 位置校正 · v1.1

1930 年的第二代臺北驛正對表町通（今館前路）。永樂町市場和霞海城隍廟在大稻埕，從站前往西北約一公里。選「查看兩區位置」可對照方位。兩區之間用地點跳轉，沿途街廓未重建。進入市場後，選「沿街朝北」，沿街向前走約 125 公尺，廟在右手邊。

| 地標 | 以站前為原點的東西、南北偏移 | 距站前的直線估距 |
| --- | --- | --- |
| 永樂町市場街廓 | 西約 507 公尺、北約 786 公尺 | 約 940 公尺 |
| 霞海城隍廟門 | 西約 525 公尺、北約 910 公尺 | 約 1,050 公尺 |

[臺北市役所 1930 年一萬分一臺北市地圖](https://tcmb.culture.tw/zh-tw/detail?id=11000009216&indexCode=MOCCOLLECTIONS)與[中研院臺北百年歷史地圖](https://gis.sinica.edu.tw/taipei/)的 1930 年圖層顯示[臺北驛與表町通](https://gis.sinica.edu.tw/taipei/file-exists.php?img=Taipei_1930-png-17-109778-56111)及[永樂町市場](https://gis.sinica.edu.tw/taipei/file-exists.php?img=Taipei_1930-png-17-109776-56108)。另以[1937 年地形圖](https://gis.sinica.edu.tw/taipei/file-exists.php?img=Taipei_3K_1937-png-17-109776-56108)核對市場在街道東側的配置。後期地圖只能輔助推估，不能證明 1930 年的屋棟細節。

站前參考點約北緯 25.0474°、東經 121.51535°，依[國立科學工藝博物館](https://exhibition.nstm.gov.tw/dreamtransport/taipei.html)關於站門朝向的記載及圖上街道中線估算。另比對[臺北市市場處的沿革與地址](https://www.tcma.gov.taipei/News_Content.aspx?n=1A4C7120ABFD0F9F&s=C58B40D5621B5A00&sms=26C5BF03E7963F4E)、[市府市場座標](https://www-ws.gov.taipei/Download.ashx?icon=..pdf&n=MS7pmLLnqbrnlo%2FmlaPpgb%2Fpm6PoqK3mlr3lu7rmqpTos4fmlpkt5aSn5ZCM5YiG5bGALnBkZg%3D%3D&u=LzAwMS9VcGxvYWQvNDY4L3JlbGZpbGUvNTU2OTIvODMzNDU5OC82NzVmM2E3ZC1kYTZiLTQ2MzgtOGQ0OC0yMmU3NThjODllM2MucGRm#page=25)和[內政部廟址座標](https://taiwangods.moi.gov.tw/html/cultural/3_0011.aspx?i=58)。現今市場曾經改建，故以街廓而非特定出入口估距。圖上定位可能有數十公尺誤差。商號排序、街道轉折、補建店屋、攤位及市場棚架均為推演。


## 列車版

影片長 60 秒，第 50 秒起先沿雙軌跟拍，再切換到低機位觀察動輪與連桿。下載 Blender 檔後在時間軸播放第 1201 至 1440 格，或選擇任意視角查看列車。

[國家文化記憶庫的 CT152 資料](https://tcmb.culture.tw/zh-tw/detail?id=331629&indexCode=Culture_Object)記錄這批蒸汽機車引進和服務縱貫線的年代。[鐵道之路](https://www.kurogane-rail.jp/kurogane-doc/trasl/ctrasl-500.html)記述日治時期 500 形的編號沿革。[交通博物館](https://transport-museum.nat.gov.tw/museum/home.jsp?class_serno=&dataserno=201602050141&id=56&mcustomize=cultural_relic_view.jsp)記載 2-6-0 軸配置。模型以 [8620 形](https://www.kurogane-rail.jp/kurogane-doc/sl/cloco8620.html)的 1.6 公尺動輪為比例基準。軌距 1,067 毫米，場景行車速度約每小時 14.3 公里。車號、編組、煤水車與蒸汽外觀、當時班次皆為情境推演，並無證據指向特定某日某班車。

站南商街綜合多條街道，永樂町另設一區，省略兩地間的路程。尺寸按歷史影像及街道資料推估。建築主要供外觀漫遊，無完整室內。

## 在本機開啟

將此儲存庫下載後，在根目錄執行 `python -m http.server 8000`，再前往 http://localhost:8000/ 。瀏覽器需支援 WebGL 2 及 DecompressionStream。

網頁使用 Three.js（MIT，見 vendor/LICENSE）。環境與表面材質來自 [Poly Haven](https://polyhaven.com/license)（CC0），來源詳見考證頁面。
