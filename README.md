![Lazy Python Formatter — Press Enter to tidy Python spacing](./media/intro.svg)

**简体中文** &nbsp; · &nbsp; [English](./README.en.md) &nbsp; · &nbsp; [日本語](./README.ja.md) &nbsp; · &nbsp; [ภาษาไทย](./README.th.md)

# Python 懒人格式调整器 (｡•̀ᴗ-)✧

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

## 安装与使用

1. 使用 VS Code 1.85 或更高版本。打开扩展面板，点击右上角的 **…**，选择 **从 VSIX 安装…**（Install from VSIX…）。
2. 选择 `python-lazy-format-1.0.0.vsix`。如果 VS Code 提示重新加载窗口，按提示操作。
3. 打开一个 `.py` 文件，确认右下角语言模式为 **Python**。写完一行，把光标放在行末，按回车。

安装后默认启用。扩展在本地解析代码，无需另装 Python、Black 或 Ruff，无需打开 VS Code 的“键入时格式化”。它不会运行、上传或保存你的代码，也不会更改默认格式化程序。

## 这行我就想自己排，行吗？

- 在 VS Code 的设置中搜索 `pythonLazyFormat.enabled`，取消勾选即可关闭。也可以仅在当前工作区关闭。
- 在某一行末尾写上 `# fmt: skip` 可以保留这一行的排版。
- 在普通的单光标回车后，按一次 **Ctrl+Z**（macOS 用 **⌘Z**）即可一起撤销换行和空格调整。

<details>
<summary>哪些情况会跳过格式调整？</summary>

插件会整理赋值、运算符、逗号、括号和字典冒号等位置的空格，保留行首缩进、字符串和注释文字。它不调整代码行的顺序、不拆分长行，也不修复 Python 语法或类型错误。

为保护正在编辑的内容，插件会跳过多光标编辑、选区替换、从代码中间断行、多行粘贴、跨行字符串、紧跟反斜杠续行符的行及一些无法确定语法的行。超过 10,000 个字符的单行或超过 1,000,000 个字符的文件会跳过。

插件通过编辑器的换行事件工作。仅粘贴一个换行符也可能触发整理。如果编辑器在计算完成前已经收到其他输入，插件会放弃过期的修改，以免覆盖新内容。

</details>

## 要是它把你的代码排丑了……

欢迎来[提 Issue](https://github.com/EnderisticW/python-lazy-format/issues)！贴一下**按回车前的那行代码**、**它改成了什么**和**你想让它长什么样**就好。要是跟上下文有关，带上前后两行就更好了。记得把密钥和私人信息删掉哦。

<details>
<summary>从源码构建</summary>


开发时建议使用 Node.js 22 或 24。在源码目录执行以下命令。

```sh
npm ci
npm test
npm run package
```

也可以在 VS Code 打开源码目录，执行 `npm ci` 后按 **F5**，在扩展开发宿主窗口中试用。

</details>

本扩展使用 MIT 许可证。内置的 Lezer Python 解析器及其依赖的许可证见 `THIRD_PARTY_NOTICES.txt`。
