# Runway Manager

The timeline of the runway.

**English** · [Português](README.pt.md) · [Download](https://github.com/pmlgdfp/Runway-Manager/releases/latest) · [Manual in PDF](manual/Runway-Manager-Manual-EN.pdf)

![Downloads](https://img.shields.io/github/downloads/pmlgdfp/Runway-Manager/total?label=downloads)

![Runway Manager](images/cover.png)

## Install and use, in short

1. Download [`Runway-Manager-Quick.exe`](https://github.com/pmlgdfp/Runway-Manager/releases/latest/download/Runway-Manager-Quick.exe), close EuroScope and double-click it. It installs everything by itself.
2. The program opens and stays on the desktop. It follows by itself the airport where you are connected in EuroScope.
3. Without installing: download only [`Runway-Manager.exe`](https://github.com/pmlgdfp/Runway-Manager/releases/latest/download/Runway-Manager.exe) and open it.

There is also the normal installer, the `.zip` and the single files: see [Installation](#installation).

## Introduction

### What it is

The **Runway Manager** puts arrivals and departures on a timeline, with the lists beside it.

### What it is for

- See the free gaps on the runway.
- Have the lists on a second screen.

### What you need

- Windows 10 or 11 and an internet connection.
- EuroScope 3.2 is only needed to follow your airport by itself.

## Installation

### What there is to download

Everything is on the project page, in [Releases](https://github.com/pmlgdfp/Runway-Manager/releases/latest). Choose **one** of these files:

| File | What it is for |
|---|---|
| [`Runway-Manager-Quick.exe`](https://github.com/pmlgdfp/Runway-Manager/releases/latest/download/Runway-Manager-Quick.exe) | Quick. Double-click it and it is done: it finds EuroScope, installs the tool and switches it on. Double-click it again to take it out. |
| [`Runway-Manager-Setup.exe`](https://github.com/pmlgdfp/Runway-Manager/releases/latest/download/Runway-Manager-Setup.exe) | Normal. Installer where you choose the folder. |
| [`Runway-Manager.zip`](https://github.com/pmlgdfp/Runway-Manager/releases/latest/download/Runway-Manager.zip) | Everything in a folder, with this manual and the licences. |
| [`Runway-Manager.exe`](https://github.com/pmlgdfp/Runway-Manager/releases/latest/download/Runway-Manager.exe) | The program. It opens in an Edge or Chrome window. |
| [`Runway-Manager.html`](https://github.com/pmlgdfp/Runway-Manager/releases/latest/download/Runway-Manager.html) | The same page, to open in the browser. |
| [`Runway-Manager.dll`](https://github.com/pmlgdfp/Runway-Manager/releases/latest/download/Runway-Manager.dll) | Small plug-in that tells at which airport you are. |

### The quick way

1. Close EuroScope.
2. Double-click **Runway-Manager-Quick.exe** and accept the permission request of Windows. If Windows says “Windows protected your PC”, click **More info** and then **Run anyway**: the program does not have a paid signature.
3. When it says **Done**, the program opens. It stays on the desktop and in the Start menu, and follows the airport where you are connected in EuroScope.

> [!TIP]
> To take it out, open **Runway-Manager-Quick.exe** again and answer **Yes**. If the vACC sends a new package and the tool no longer appears, open it too: it switches the tool on again.

### The normal way and by hand

1. Open **Runway-Manager-Setup.exe** and press **Install**, or download only **Runway-Manager.exe** to wherever you want.
2. To make it follow your airport, copy **Runway-Manager.dll** to the **Plugins** folder of your vACC and load it in **OTHER SET** > **Plug-ins...** > **Load**.

### Removing

Open **Runway-Manager-Quick.exe** again and answer **Yes**, or use **Uninstall** in the Windows apps.

## The window

### The Runway Manager

![The Runway Manager](images/runway-manager-numbered.png)

| No. | What it is |
|---|---|
| **1** | Top bar: airport, state and view. **DFLT** shows everything; **MNG** only the timeline. |
| **2** | Arrivals, at the landing time. |
| **3** | Departures, at the take-off time. |
| **4** | Lists of departures and arrivals. |

## Step by step

### Using it

1. Open **Runway-Manager.exe**.
2. Click the name of the airport to choose another one. **Automatic** goes back to the one of your callsign.
3. <kbd>F11</kbd> changes to full screen.

## If something goes wrong

| Problem | What to do |
|---|---|
| Windows does not let you open the file. | Right-click the file > **Properties** > tick **Unblock** > **OK**. |
| It shows another airport. | Click the name of the airport and choose **Automatic**, or the one you want. |

If none of this helps, open an **Issue** on the project page (https://github.com/pmlgdfp/Runway-Manager/issues).

## Source code

The program is in [`src`](src) (`python3 build.py` makes the `.exe` and the `.html`, with `pip install ziglang`) and the small plug-in in [`plugin`](plugin).

The installers are in [`installer`](installer) (NSIS). [`plugon.cpp`](installer/plugon.cpp) is what switches the plug-ins on in the EuroScope profiles.

## Licence

GPL-3.0: [LICENSE](LICENSE). The work of other people is in [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md). For flight simulation only.
