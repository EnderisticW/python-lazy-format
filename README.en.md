[简体中文](./README.md) &nbsp; · &nbsp; **English** &nbsp; · &nbsp; [日本語](./README.ja.md) &nbsp; · &nbsp; [ภาษาไทย](./README.th.md)

# Lazy Python Formatter (｡•̀ᴗ-)✧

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

## Give it a try

In VS Code 1.85 or later, open **Extensions → … → Install from VSIX…**, select the downloaded file, then open a `.py` file. Press Enter at the end of a line. It works offline, with no extra tools or setup.

It keeps your indentation, strings and comment text intact. It skips multi-cursor edits, multiline pastes and lines it can’t safely interpret. Add `# fmt: skip` to leave one line alone, or turn off `pythonLazyFormat.enabled` in Settings.
