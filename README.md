# 雨後臺北 1930

[進入 3D 街景](https://garfieldhuang.github.io/Taipei1930/) · [下載 4K 影片和 Blender 檔案](https://github.com/GarfieldHuang/Taipei1930/releases/tag/v1.0) · [考證與五輪修改紀錄](https://garfieldhuang.github.io/Taipei1930/notes.html)

![列車經過臺北驛](assets/cover.jpg)

在瀏覽器拖動畫面轉向，按 W A S D 或方向鍵行走。手機用左下角的方向鍵移動。地點選單可以切換臺北驛、鐵軌旁、表町通、永樂町市場與霞海城隍廟。網頁採用精簡幾何和即時光影，4K 影片及 Blender 場景保留離線渲染的材質細節。

## 列車版

影片長 60 秒，第 50 秒起先沿雙軌跟拍，再切換到低機位觀察動輪與連桿。下載 Blender 檔後在時間軸播放第 1201 至 1440 格，或選擇任意視角查看列車。

[國家文化記憶庫的 CT152 資料](https://tcmb.culture.tw/zh-tw/detail?id=331629&indexCode=Culture_Object)記錄這批蒸汽機車引進和服務縱貫線的年代。[鐵道之路](https://www.kurogane-rail.jp/kurogane-doc/trasl/ctrasl-500.html)記述日治時期 500 形的編號沿革。[交通博物館](https://transport-museum.nat.gov.tw/museum/home.jsp?class_serno=&dataserno=201602050141&id=56&mcustomize=cultural_relic_view.jsp)記載 2-6-0 軸配置。模型以 [8620 形](https://www.kurogane-rail.jp/kurogane-doc/sl/cloco8620.html)的 1.6 公尺動輪為比例基準。軌距 1,067 毫米，場景行車速度約每小時 14.3 公里。車號、編組、煤水車與蒸汽外觀、當時班次皆為情境推演，並無證據指向特定某日某班車。

站南商街綜合多條街道，永樂町另設一區，省略兩地間的路程。尺寸按歷史影像及街道資料推估。建築主要供外觀漫遊，無完整室內。

## 在本機開啟

將此儲存庫下載後，在根目錄執行 `python -m http.server 8000`，再前往 http://localhost:8000/ 。瀏覽器需支援 WebGL 2 及 DecompressionStream。

網頁使用 Three.js（MIT，見 vendor/LICENSE）。環境與表面材質來自 [Poly Haven](https://polyhaven.com/license)（CC0），來源詳見考證頁面。
