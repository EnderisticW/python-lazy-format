<a id="zh"></a>

# Python 懒人格式调整器 (｡•̀ᴗ-)✧

[简体中文](#zh) · [English](#en) · [日本語](#ja) · [ภาษาไทย](#th)

我写 Python 的时候，总是苦于想要好看的码风，就必须要敲一堆空格。所以敲着敲着，就懒得打了 `_(:з」∠)_`

但一看到……

```python
a=[1+2,3,4,5]
```

**强迫症又犯了！**

于是有了这个 VS Code 小插件。你只要照常按 **回车**，它就会自动把上一行的空格补好，同时把光标留在下一行。

```python
a = [1 + 2, 3, 4, 5]
```

嗯，这下舒服了，接着写。

送给和我一样的懒人强迫症朋友们 o(￣ヘ￣o＃)

**[下载安装包 · v1.0.0 (.vsix)](https://raw.githubusercontent.com/EnderisticW/python-lazy-format/v1.0.0/downloads/python-lazy-format-1.0.0.vsix)**

### 安装与使用

1. 使用 VS Code 1.85 或更高版本。打开扩展面板，点击右上角的 **…**，选择 **从 VSIX 安装…**（Install from VSIX…）。
2. 选择 `python-lazy-format-1.0.0.vsix`。如果 VS Code 提示重新加载窗口，按提示操作。
3. 打开一个 `.py` 文件，确认右下角语言模式为 **Python**。写完一行，把光标放在行末，按回车。

安装后默认启用。扩展在本地解析代码，无需另装 Python、Black 或 Ruff，无需打开 VS Code 的“键入时格式化”。它不会运行、上传或保存你的代码，也不会更改默认格式化程序。

### 这行我就想自己排，行吗？

- 在 VS Code 的设置中搜索 `pythonLazyFormat.enabled`，取消勾选即可关闭。也可以仅在当前工作区关闭。
- 在某一行末尾写上 `# fmt: skip` 可以保留这一行的排版。
- 在普通的单光标回车后，按一次 **Ctrl+Z**（macOS 用 **⌘Z**）即可一起撤销换行和空格调整。

### 处理范围

插件会整理赋值、运算符、逗号、括号和字典冒号等位置的空格，保留行首缩进、字符串和注释文字。它不重排行序、不拆分长行，也不修复 Python 语法或类型错误。

为保护正在编辑的内容，插件会跳过多光标编辑、选区替换、从代码中间断行、多行粘贴、跨行字符串、紧跟反斜杠续行符的行及一些无法确定语法的行。超过 10,000 个字符的单行或超过 1,000,000 个字符的文件会跳过。

插件通过编辑器的换行事件工作。仅粘贴一个换行符也可能触发整理。如果编辑器在计算完成前已经收到其他输入，插件会放弃过期的修改，以免覆盖新内容。

### 要是它把你的代码排丑了……

欢迎来[提 Issue](https://github.com/EnderisticW/python-lazy-format/issues)！贴一下**按回车前的那行代码**、**它改成了什么**和**你想让它长什么样**就好。要是跟上下文有关，带上前后两行就更好了。记得把密钥和私人信息删掉哦。

### 从源码构建

开发时建议使用 Node.js 22 或 24。在源码目录执行以下命令。

```sh
npm ci
npm test
npm run package
```

也可以在 VS Code 打开源码目录，执行 `npm ci` 后按 **F5**，在扩展开发宿主窗口中试用。

本扩展使用 MIT 许可证。内置的 Lezer Python 解析器及其依赖的许可证见 `THIRD_PARTY_NOTICES.txt`。

---

<a id="en"></a>

## Lazy Python Formatter (｡•̀ᴗ-)✧

[简体中文](#zh) · [English](#en) · [日本語](#ja) · [ภาษาไทย](#th)

I like my Python nicely spaced. I also get tired of hitting the space bar about three commas in. `_(:з」∠)_`

Then I look up and see this…

```python
a=[1+2,3,4,5]
```

**Oh no. I can’t leave it like that.**

So I made a tiny VS Code extension. Hit **Enter** as usual. It tidies up the line you just finished and leaves your cursor on the next one.

```python
a = [1 + 2, 3, 4, 5]
```

Ahh. Much better. Where was I?

For everyone else who’s picky about spaces and too lazy to type them. o(￣ヘ￣o＃)

**[Download · v1.0.0 (.vsix)](https://raw.githubusercontent.com/EnderisticW/python-lazy-format/v1.0.0/downloads/python-lazy-format-1.0.0.vsix)**

### Give it a try

In VS Code 1.85 or later, open **Extensions → … → Install from VSIX…**, select the downloaded file, then open a `.py` file. Press Enter at the end of a line. It works offline, with no extra tools or setup.

It keeps your indentation, strings and comment text intact. It skips multi-cursor edits, multiline pastes and lines it can’t safely interpret. Add `# fmt: skip` to leave one line alone, or turn off `pythonLazyFormat.enabled` in Settings.

---

<a id="ja"></a>

## めんどくさがりのための Python 整形ツール (｡•̀ᴗ-)✧

[简体中文](#zh) · [English](#en) · [日本語](#ja) · [ภาษาไทย](#th)

Python のコードは見やすく書きたい。でも、いちいちスペースを入れるのが面倒で、気づけばこんなことに。_(:3 」∠)_

```python
a=[1+2,3,4,5]
```

**あああ、やっぱり気になる……！**

そんなわけで、VS Code の拡張機能を作りました。いつもどおり行末で **Enter** を押すと、今書いた行のスペースが整います。カーソルはちゃんと次の行に。

```python
a = [1 + 2, 3, 4, 5]
```

ふぅ、すっきり。🍵 さて、続きを書こう。

スペースを打つのは面倒。でも、ないと気になる。そんな仲間に捧げます (っ˘ω˘ς )

**[ダウンロード · v1.0.0 (.vsix)](https://raw.githubusercontent.com/EnderisticW/python-lazy-format/v1.0.0/downloads/python-lazy-format-1.0.0.vsix)**

### 使い方

VS Code 1.85 以降の「拡張機能」で **… → VSIX からのインストール…** を選び、ダウンロードしたファイルを開きます。あとは `.py` ファイルの行末で Enter を押すだけ。追加の設定は不要で、オフラインでも使えます。

インデントや文字列、コメントの中身はそのまま。複数カーソルでの編集や複数行の貼り付け、構文の判断が難しい行はスキップします。特定の行だけ残したいときは行末に `# fmt: skip` を。お休みさせたいときは設定で `pythonLazyFormat.enabled` をオフにしてください。

---

<a id="th"></a>

## ตัวช่วยจัดโค้ด Python ฉบับคนขี้เกียจ (｡•̀ᴗ-)✧

[简体中文](#zh) · [English](#en) · [日本語](#ja) · [ภาษาไทย](#th)

เวลาเขียน Python ก็อยากให้โค้ดดูสวย อ่านง่ายแหละ แต่พอต้องเคาะเว้นวรรคบ่อย ๆ เข้าก็เริ่มขี้เกียจ 555 😅

แล้วพอเหลือบไปเห็นบรรทัดนี้…

```python
a=[1+2,3,4,5]
```

**โอ๊ยยย ขัดตาอีกแล้ว!**

ก็เลยทำส่วนขยายเล็ก ๆ สำหรับ VS Code ขึ้นมา แค่กด **Enter** ตอนจบบรรทัดตามปกติ มันจะจัดช่องไฟในบรรทัดที่เพิ่งเขียนให้เอง ส่วนเคอร์เซอร์ก็อยู่บรรทัดถัดไปพร้อมให้พิมพ์ต่อเลย

```python
a = [1 + 2, 3, 4, 5]
```

ค่อยสบายตาหน่อย จิบชาไทยสักอึกแล้วเขียนต่อ 🧋

ฝากไว้ให้เพื่อน ๆ ที่ขี้เกียจเคาะเว้นวรรค แต่ก็ทนเห็นโค้ดติดกันไม่ได้เหมือนกันนะ 🫶

**[ดาวน์โหลด · v1.0.0 (.vsix)](https://raw.githubusercontent.com/EnderisticW/python-lazy-format/v1.0.0/downloads/python-lazy-format-1.0.0.vsix)**

### วิธีใช้

เปิด **Extensions → … → Install from VSIX…** ใน VS Code รุ่น 1.85 ขึ้นไป เลือกไฟล์ที่ดาวน์โหลดมา แล้วลองกด Enter ท้ายบรรทัดในไฟล์ `.py` ได้เลย ใช้งานออฟไลน์ได้ ไม่ต้องตั้งค่าเพิ่ม

ส่วนขยายจะคงระยะเยื้อง ข้อความในสตริง และเนื้อหาคอมเมนต์ไว้ตามเดิม โดยจะข้ามการแก้ไขด้วยหลายเคอร์เซอร์ การวางโค้ดหลายบรรทัด และบรรทัดที่ตีความได้ไม่ชัดเจน ถ้าอยากจัดบรรทัดไหนเอง ให้เติม `# fmt: skip` ไว้ท้ายบรรทัดนั้น หรือปิด `pythonLazyFormat.enabled` ใน Settings เพื่อหยุดใช้งาน
