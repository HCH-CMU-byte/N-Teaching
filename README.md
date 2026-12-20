# HCH Neurology Learning with AI（N-Teaching）

神經科教學網頁：每個主題是一個獨立的 HTML 頁面，首頁索引與全站共用的頁首由程式自動產生。
網站以 GitHub Pages 發佈（分支 `main`、根目錄）。僅供醫療自學教育用途，不做為個別病人的診療依據。

## 你平常只需要做的事

**上傳一個新頁面（或更新舊頁面）→ 等 1–3 分鐘 → 首頁自動多一張卡片。**

1. 新頁面 `<head>` 裡放幾行 `nt:` meta（見下方）。**不需要自己做導覽列**。
2. 到 GitHub：Add file → Upload files，拖入 HTML，Commit。
3. GitHub Actions 會自動執行 `scripts/build_index.py`，更新首頁、導覽列、統一頁首，並自動存回 repo。

程式只會改首頁被標記圈起來的區塊（`NT:NAV`、`NT:SECTIONS`、`NT:COUNT`）與 `assets/site-header.js`；首頁的版面、CSS、Hero 文字與頁尾不會被動到。

## 資料夾說明

| 路徑 | 說明 |
|---|---|
| `index.html` | 首頁。標記之間的內容由程式重寫，請勿手動改 |
| `*.html` | 各教學頁面（放在 repo 根目錄） |
| `assets/site-header.js` | 全站統一頁首，**自動產生，請勿手動改** |
| `scripts/build_index.py` | 首頁／頁首產生程式（只用 Python 內建功能） |
| `scripts/site-header.template.js` | 統一頁首的樣板（要改頁首外觀改這裡） |
| `scripts/check_links.py` | 站內連結檢查工具（見下方） |
| `index-data/categories.json` | 分類清單：順序、名稱、顏色、導覽列短名、別名 |
| `index-data/overrides.json` | 沒有 `nt:` meta 的舊頁面，用這裡的資料（以檔名當鍵） |
| `index-data/planned.json` | 「即將上線」清單（目前設定為不顯示） |
| `.github/workflows/update-index.yml` | 自動執行設定；上傳後自動更新首頁 |

## 新頁面的 meta

貼在 `<head>` 內（`<title>` 前面），改成該頁內容：

```html
<meta name="nt:category" content="dementia">
<meta name="nt:label" content="BPSD">
<meta name="nt:icon" content="💊">
<meta name="nt:summary" content="一兩句話的摘要，會顯示在卡片上。">
<meta name="nt:tags" content="BPSD, 藥物治療, 非藥物介入">
<meta name="nt:order" content="5">
<meta name="nt:updated" content="2026-12-20">
```

| 欄位 | 必填？ | 說明 |
|---|---|---|
| `nt:category` | 建議 | 分類代號，見下表；沒填會依**檔名後綴**判斷，再沒有就放「未分類」 |
| `nt:summary` | 建議 | 卡片說明；沒填會自動擷取頁面第一段 |
| `nt:label` | 選填 | 卡片上方的英文小標（例如 `DLB`） |
| `nt:icon` | 選填 | 卡片圖示 emoji，預設 📄 |
| `nt:tags` | 選填 | 關鍵字（逗號分隔），卡片最多顯示 4 個，也供搜尋使用 |
| `nt:order` | 選填 | 同一分類內的順序，數字小的在前，預設 100 |
| `nt:title` | 選填 | 卡片標題；沒填用網頁 `<title>`（會自動去掉「｜HCH Neurology Learning with AI」或舊的「｜HCH-FYH…」後綴） |
| `nt:status` | 選填 | 卡片左下角文字，預設「已上線」 |
| `nt:updated` | 選填 | 最後更新日期 `YYYY-MM-DD`；30 天內會顯示 NEW |
| `nt:hide` | 選填 | `true`＝不放進首頁，也不補統一頁首（例如純工具頁） |
| `nt:header` | 選填 | `false`＝這頁不要統一頁首 |

### 分類代號與檔名後綴

分類代號不分大小寫，別名也可以用。**檔名以「底線＋代號」結尾時會自動歸類**，例如 `bpsd-nonpharm_dementia.html` → 失智症。

| 分類 | 代號 | 別名／可用的檔名後綴 | 顏色 |
|---|---|---|---|
| 電生理 | `electro` | `emg`、`ncs` | 藍 |
| 血管・神經超音波 | `ultrasound` | `us` | 青 |
| 頭痛 | `headache` | — | 紫 |
| 失智症 | `dementia` | `dem` | 琥珀 |
| 癲癇症 | `epilepsy` | — | 橘 |
| 腦血管疾病 | `cerebrovascular` | `stroke`、`cvd` | 紅 |
| 動作障礙疾病 | `movement` | `pd`、`parkinson` | 粉紅 |
| 神經肌肉疾病 | `neuromuscular` | `nm`、`mg` | 綠 |
| 其他教材 | `other` | — | 藍 |

**注意：** 分類代號與後綴若打錯，頁面會掉到最下方的「未分類」。Actions 的紀錄會寫出原因。

## 首頁的樣子

- **導覽列**：每個分類一個下拉選單，只列**你最常點的前 3 個**頁面（依這台瀏覽器的造訪紀錄；還沒有紀錄時依 `order`；不足 3 個就全部列出）。點分類名稱會捲動到下方該分類的區段。
- **分類區段**：標題前有該分類的圖示（程式內自繪的線條向量圖，無版權問題）、分類顏色與頁數；卡片頂端有同色色條。
- **搜尋框**：搜標題、摘要、標籤。
- **Hero 的「主題模組」數字**：自動計算。「互動病例」數字與「指引最新更新」年份仍是手動。

## 統一頁首

每個教學頁面 `<body>` 開頭只放這一行（新頁面上傳後 Actions 會自動補上）：

```html
<script src="assets/site-header.js"></script>
```

內容與首頁導覽列一致（logo「HCH Neurology Learning with AI」連回首頁、各分類下拉選單、目前所在分類亮起），捲動離開頁首後左下角會出現「⌂ 首頁」浮動按鈕。頁首會跟著頁面捲走（不固定在視窗上方），以免與頁面自己的頁內導覽互相蓋住。

頁面可以有自己的「頁內章節導覽」，但**不要**再自己做一條全站導覽列，以免與統一頁首重複。

## 常見操作

- **新增分類**：打開 `index-data/categories.json`，複製一段，改 `key`（英文小寫）、`label`、`color`（`blue`／`teal`／`purple`／`amber`／`pink`／`red`／`green`／`orange`）、`nav`（導覽列短名）、`aliases`。分類出現的順序＝json 裡的順序。新分類的圖示預設用書本；想換圖示，在 `scripts/build_index.py` 的 `CAT_SVG` 加一個同名 key。
- **修改舊頁面的卡片文字**：改 `overrides.json` 裡該檔名的欄位，或在該頁加 `nt:` meta（meta 優先）。
- **頁面改檔名**：`overrides.json` 與其他頁面裡指向舊檔名的連結要一起改，否則會變成壞連結（見下節的檢查工具）。
- **顯示「即將上線」項目**：把 `build_index.py` 的 `SHOW_PLANNED` 改成 `True`，並在 `planned.json` 編輯。
- **隱藏某頁**：該頁加 `nt:hide`，或在 `overrides.json` 設定。

## 檢查站內連結

在 repo 資料夾執行（也可以在 Actions 裡加一步）：

```
python scripts/check_links.py
```

會檢查每個頁面的站內連結：檔案存在嗎？`#錨點` 在目標頁有對應的 id 嗎？「整理中」的灰色項目（`class="disabled"`）會略過。外部網址不檢查。

常見壞連結原因：頁面改了檔名但連結沒改（例如加上 `_PD`、`_nm` 後綴）、連到還沒做的頁面、錨點拼錯。

## 本機先檢查（選用）

```
python scripts/build_index.py --dry-run   # 只列出每頁缺什麼資料，不改檔案
python scripts/build_index.py             # 直接更新 index.html 與 assets/site-header.js
```

## 出問題時看哪裡

- **首頁沒更新**：Actions 頁籤看有沒有紅色叉叉；權限要設成 Settings → Actions → General → Workflow permissions → **Read and write permissions**。
- **新頁面跑到「未分類」**：分類代號或檔名後綴打錯，或沒有 `nt:category`；紀錄裡「更新首頁索引」那一步會寫原因。
- **頁面上傳後網址 404**：確認檔案放在 repo 根目錄、檔名與連結完全一致（區分大小寫），且 front matter 裡**沒有** `permalink:`（會把頁面搬到子資料夾）。
- **頁面沒有頁首**：Actions 紀錄會寫「已補上統一頁首」或「找不到 <body> 標籤」。
- **「標籤可能不對稱」提醒**：該頁 `<div>` 等標籤開關數量不一致，建議檢查；只是提醒，不會擋住更新。
- **`index-data` 的 json 改壞**：Actions 會指出哪個檔案格式有誤（常是少了逗號或引號）。
- 主分支若叫 `master`，把設定檔裡的 `main` 改成 `master`。
- 頁面若放在子資料夾，把 `build_index.py` 的 `SCAN_DIRS = ["."]` 改成 `[".", "pages"]`。
