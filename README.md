# Workvivo HQ Agent Prompt Builder

A lightweight web application designed for internal teams to build, preview, and export JSON configurations for the Workvivo HQ Agent widget. 

This tool provides a high-fidelity "Live Preview" of the Workvivo AI Agent widget, allowing users to build custom prompts and visualize exactly how buttons will appear before implementing the code.

## Key Features

- **Live Preview:** Real-time visualization of menu items in the official Workvivo "pill" style.
- **Bi-directional Sync:** Add items via a form, reorder them via Drag & Drop, or edit the raw JSON directly.
- **Grouping Logic:** Automatically groups 5 or more items into a "More" dropdown menu, mirroring Workvivo's native behavior.
- **Language Templates:** Quick-start templates for English, Portuguese (BR), Spanish (LATAM), and French.
- **Professional Code Output:** Built-in syntax highlighting for easy code reading.
- **Clipboard Integration:** One-click copy of the JSON output.

## Tech Stack

- **HTML5 / CSS3:** Custom styles mimicking the Workvivo UI.
- **JavaScript:** Pure logic without the weight of external frameworks.
- **Prism.js:** For high-performance JSON syntax highlighting.
- **GitHub Pages:** Optimized for zero-config deployment.

## How to Use

1. **Select a Template:** Choose a language or "Create from scratch".
2. **Add Items:** Enter a Button Title and an AI Prompt. Select the appropriate platform/icon.
3. **Reorder:** Click and drag items in the "Manage Order" list to sort them.
4. **Preview:** Check the top panel to see how the menu looks. If you have more than 4 items, hover over the "More" button.
5. **Manual Tweaks:** Click **Edit JSON** to modify the code manually. Click **Save** to update the visual list.
6. **Export:** Click **Copy JSON** and paste the result into the environment configuration system.

---
*Internal Tool - Created for Workvivo HQ Agent setup.*
