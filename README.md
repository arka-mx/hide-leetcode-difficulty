# Hide LeetCode Difficulty

A Chrome extension that hides difficulty labels on LeetCode, so you pick problems without judging them first.

## Features

- Hides Easy, Medium and Hard labels on the problem list and problem pages.
- Optionally hides acceptance rates.
- Switch each option on or off from the toolbar icon. Changes apply without a reload.

## Install

1. Click **Code > Download ZIP** on this page and unzip it.
2. Open `chrome://extensions` in Chrome.
3. Turn on **Developer mode** (top right).
4. Click **Load unpacked** and pick the folder that contains `manifest.json`.
5. Refresh LeetCode.

## Update

Download the ZIP again, replace the old folder, click the reload icon on the extension in `chrome://extensions`, then refresh LeetCode.

## Limitations

- It hides any text that is exactly "Easy", "Medium", "Med." or "Hard", including in the difficulty filter.
- With acceptance rates hidden, any percentage with one decimal place (such as `54.3%`) is hidden.
