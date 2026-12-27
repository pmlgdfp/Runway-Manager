# Runway Manager

The timeline of the runway.

**English** · [Português](README.pt.md) · [Download](download) · [Manual in PDF](manual/Runway-Manager-Manual-EN.pdf)

![Runway Manager](images/cover.png)

## Install and use, in short

1. Download [`Runway-Manager.exe`](download/Runway-Manager.exe?raw=true) and open it. It does not need installation.
2. To make it follow the airport where you are connected, copy [`Runway-Manager.dll`](download/Runway-Manager.dll?raw=true) to the **Plugins** folder of your vACC and load it in **OTHER SET** > **Plug-ins...** > **Load**.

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

Everything is on the project page, in the folder [`download`](download). Choose **one** of these files:

| File | What it is for |
|---|---|
| [`Runway-Manager-Setup.exe`](download/Runway-Manager-Setup.exe?raw=true) | Installer. This is the easiest way. |
| [`Runway-Manager.zip`](download/Runway-Manager.zip?raw=true) | Everything in a folder, with this manual and the licences. |
| [`Runway-Manager.exe`](download/Runway-Manager.exe?raw=true) | The program. It opens in an Edge or Chrome window. |
| [`Runway-Manager.html`](download/Runway-Manager.html?raw=true) | The same page, to open in the browser. |
| [`Runway-Manager.dll`](download/Runway-Manager.dll?raw=true) | Small plug-in that tells at which airport you are. |

### Step by step

1. Open **Runway-Manager-Setup.exe** and press **Install**, or download only **Runway-Manager.exe** to wherever you want.
2. If Windows says “Windows protected your PC”, click **More info** and then **Run anyway**: the program does not have a paid signature.
3. To make it follow your airport, copy **Runway-Manager.dll** to the **Plugins** folder of your vACC and load it in **OTHER SET** > **Plug-ins...** > **Load**.

### Removing

Delete the folder of the program, or use **Uninstall** in the Windows apps. It does not touch the EuroScope files.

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

## Licence

GPL-3.0: [LICENSE](LICENSE). The work of other people is in [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md). For flight simulation only.
