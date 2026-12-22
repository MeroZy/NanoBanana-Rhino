<div align="center">

<p align="center">
  <img src="assets/logo.png" alt="Gemini Studio Logo" width="120" />
</p>

# Gemini Studio

<p align="center">
  <strong>Dockable AI rendering studio for Rhino 3D powered by Google Gemini.</strong><br />
  <em>(Formerly NanoBanana / Ai Render Gemini)</em>
</p>

<p align="center">
  <a href="https://github.com/MeroZy/Gemini-Studio/releases/latest"><img src="https://img.shields.io/github/v/release/MeroZy/Gemini-Studio?style=flat-square&color=3b82f6&label=Release" alt="Release" height="20" /></a>
  <a href="https://www.rhino3d.com/"><img src="https://img.shields.io/badge/Rhino-8-1f2937?style=flat-square&logo=rhinoceros&logoColor=white" alt="Rhino 8" height="20" /></a>
  <a href="#requirements"><img src="https://img.shields.io/badge/Platform-Windows-0078D6?style=flat-square&logo=windows&logoColor=white" alt="Platform Windows" height="20" /></a>
  <a href="https://github.com/MeroZy/Gemini-Studio"><img src="https://hitscounter.dev/api/hit?url=https%3A%2F%2Fgithub.com%2FMeroZy%2FNanoBanana-Rhino&label=Visits&icon=github&color=%23198754&message=&style=flat-square&tz=UTC" alt="Visits" height="20" /></a>
</p>

<p align="center">
  <a href="https://github.com/MeroZy/Gemini-Studio/raw/main/Gemini_Studio_v1.3.3.rhi">
    <img src="https://img.shields.io/badge/Download_Installer-.RHI_(v1.3.3)-2563EB?style=for-the-badge&logo=googlegemini&logoColor=white" alt="Download Gemini Studio .RHI Installer" height="42" />
  </a>
  &nbsp;&nbsp;
  <a href="https://merozy.github.io/Gemini-Studio/#install">
    <img src="https://img.shields.io/badge/Package_Manager-gemini--studio-111827?style=for-the-badge&logo=rhinoceros&logoColor=white" alt="Install Gemini Studio from the Rhino Package Manager" height="42" />
  </a>
</p>

<p align="center">
  <sub>
    <a href="https://github.com/MeroZy/Gemini-Studio/releases">All Releases</a> &nbsp;·&nbsp;
    <a href="#installation">Installation</a> &nbsp;·&nbsp;
    <a href="#features">Features</a> &nbsp;·&nbsp;
    <a href="#whats-new-in-v133">Changelog</a> &nbsp;·&nbsp;
    <a href="https://github.com/MeroZy/Gemini-Studio/issues">Report an Issue</a>
  </sub>
</p>

</div>

---

## Overview

**Gemini Studio** embeds Google Gemini directly inside a sleek, dockable **Rhino 8** panel. Capture your active viewport or snip any region, apply architectural style presets, attach reference moodboards, and bring generated renders straight back into Rhino — all without leaving your model.

## What's New in v1.3.3

- **Opens by itself** — The panel opens every time Rhino starts.
- **Older Rhino 8 support** — Works from Rhino 8.0 (tested on 8.21).
- **Automatic cleanup** — Old versions from the `.rhi` installer are removed for you.
- **Duplicate warning** — Tells you if the plugin is installed twice.
- **Package Manager updates** — Package Manager users now update from there.

## What's New in v1.3.0

- **Rebrand & Obsidian UI** — Renamed to **Gemini Studio** with a custom faceted Rhino + Gemini logo and an Obsidian Glassmorphic interface that blends seamlessly with Gemini.
- **Style Presets Bar** — Built-in presets (`Image Only`, `Exterior`, `Interior`, `Golden Hour`, `Night`, `Studio`, `Clay`, `Sketch`) plus your own custom prompts, with quick horizontal scroll arrows.
- **Inline Studio Drawer** — Manage **Settings**, **Prompts**, and **Downloads & History** right inside the panel with no page reload.
- **Reference Image Attachment (`+`)** — Paste local moodboards or reference images straight into your Gemini prompt.
- **Downloads & Renders Panel** — Browse plugin-generated Gemini renders and insert them directly into Rhino as `PictureFrame`s (or copy to clipboard).
- **Workflow Automation** — Added **Auto-Save Named View** and **Auto-Send Prompt** toggles.
- **Live Visits & Auto-Update** — Integrated live visit count and one-click update checking inside the panel header and Settings drawer.
- **Stability & First-Run Polish** — Auto-loads and docks on first install; fixed memory/bitmap leaks, display mode restore, Settings drawer thumbnail handling, and snip boundary crashes.

## Features

| Feature | Description |
| :--- | :--- |
| **Viewport Capture & Region Snip** | Capture the full active viewport or drag to snip an exact region with high-DPI coordinate accuracy. |
| **Style Presets & Custom Prompts** | Switch between architectural rendering styles in one click or save your own reusable custom prompts. |
| **Smart Display Mode Switching** | Automatically switch to *Rendered* (or any custom display mode) during capture and restore afterward. |
| **Resolution Presets** | Choose between *Standard*, *Square AI*, *High-Res*, and *Viewport Native* capture quality. |
| **Reference Image (`+`)** | Attach local moodboards, materials, or style references directly alongside your viewport capture. |
| **Downloads & Renders Manager** | Filter and preview your Gemini renders inside the panel, show them in Explorer, or insert them into Rhino. |
| **Local Archiving** | Optionally save every capture and render to `Documents\Gemini_Rhino_Captures` for easy project organization. |
| **Built-In Auto-Updater** | Check for new versions directly from the Settings drawer without manually hunting for downloads. |

## Installation

Use **one** of these options, not both.

### Option 1: Direct link to the Package Manager *(Recommended)*

1. Open the **[install page](https://merozy.github.io/Gemini-Studio/#install)** and click **Open Package Manager**.
2. Allow your browser to open **Rhino**. The Package Manager opens.
3. Select **`gemini-studio`** and click **Install**.
4. Restart Rhino — the **Gemini Studio** panel opens by itself.

You can also copy this link into your browser's address bar and press Enter:

```text
rhino8://package/search?name=gemini-studio
```

The link needs **Rhino 8 for Windows** on your computer. GitHub does not make `rhino8://` links clickable, so use the install page or copy the link.

**If the link does not open Rhino:** run the **`PackageManager`** command in Rhino 8, search for **`gemini-studio`** and click **Install**.

Rhino checks for package updates when it starts.

### Option 2: `.rhi` Installer

1. Download **`Gemini_Studio_v1.3.3.rhi`** from the button above.
2. Close any running instances of **Rhino 8**.
3. Double-click the downloaded `.rhi` file to run the Rhino Installer Engine and follow the prompts.
4. Open **Rhino 8** — the **Gemini Studio** panel opens by itself.

## Quick Start

1. Open **Rhino 8**.
2. If the panel isn't visible, type **`GeminiStudio`** *(legacy alias: `Ai_Render`)* in the Rhino command bar.
3. Dock or pin the panel anywhere in your Rhino workspace.
4. Sign in with your **Google account** inside the panel.
5. Pick a style preset, capture your viewport or snip a region, and generate your render.

## Requirements

- **Rhino 8** for Windows, version 8.0 or later
- A **Google / Gemini account**
- Active internet connection

> **Note:** Your captures stay local unless you send them to Gemini. Optional local archiving saves files to `Documents\Gemini_Rhino_Captures`.

## Author

Developed by **Amr Khaled (MeroZy)**  
*Computational Architect & AEC Developer*

<div align="center">
  <sub>If you find Gemini Studio useful, consider giving this repository a ⭐</sub>
</div>
