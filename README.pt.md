# Runway Manager

A linha do tempo da pista.

[English](README.md) · **Português** · [Descarregar](download) · [Manual em PDF](manual/Runway-Manager-Manual-PT.pdf)

![Runway Manager](images/cover.png)

## Instalar e usar, em resumo

1. Descarrega [`Runway-Manager.exe`](download/Runway-Manager.exe?raw=true) e abre-o. Não precisa de instalação.
2. Para ele seguir o aeroporto em que estás ligado, copia [`Runway-Manager.dll`](download/Runway-Manager.dll?raw=true) para a pasta **Plugins** da tua vACC e liga-o em **OTHER SET** > **Plug-ins...** > **Load**.

## Introdução

### O que é

O **Runway Manager** põe as chegadas e as partidas numa linha do tempo, com as listas ao lado.

### Para que serve

- Ver os espaços livres na pista.
- Ter as listas num segundo ecrã.

### O que é preciso

- Windows 10 ou 11 e ligação à internet.
- O EuroScope 3.2 só é preciso para seguir o teu aeroporto sozinho.

## Instalar

### O que há para descarregar

Está tudo na página do projeto, na pasta [`download`](download). Escolhe **um** destes ficheiros:

| Ficheiro | Para que serve |
|---|---|
| [`Runway-Manager-Setup.exe`](download/Runway-Manager-Setup.exe?raw=true) | Instalador. É a maneira mais fácil. |
| [`Runway-Manager.zip`](download/Runway-Manager.zip?raw=true) | Tudo numa pasta, com este manual e as licenças. |
| [`Runway-Manager.exe`](download/Runway-Manager.exe?raw=true) | O programa. Abre numa janela do Edge ou do Chrome. |
| [`Runway-Manager.html`](download/Runway-Manager.html?raw=true) | A mesma página, para abrir no browser. |
| [`Runway-Manager.dll`](download/Runway-Manager.dll?raw=true) | Plugin pequeno que diz em que aeroporto estás. |

### Passo a passo

1. Abre **Runway-Manager-Setup.exe** e carrega em **Install**, ou descarrega só o **Runway-Manager.exe** para onde quiseres.
2. Se o Windows disser «O Windows protegeu o PC», clica em **Mais informações** e depois em **Executar mesmo assim**: o programa não tem uma assinatura paga.
3. Para ele seguir o teu aeroporto, copia **Runway-Manager.dll** para a pasta **Plugins** da tua vACC e liga-o em **OTHER SET** > **Plug-ins...** > **Load**.

### Tirar

Apaga a pasta do programa, ou usa **Desinstalar** nas aplicações do Windows. Não mexe nos ficheiros do EuroScope.

## A janela

### O Runway Manager

![O Runway Manager](images/runway-manager-numbered.png)

| N.º | O que é |
|---|---|
| **1** | Barra de cima: aeroporto, estado e vista. **DFLT** mostra tudo; **MNG** só a linha do tempo. |
| **2** | Chegadas, à hora de aterragem. |
| **3** | Partidas, à hora de descolagem. |
| **4** | Listas de partidas e de chegadas. |

## Passo a passo

### Usar

1. Abre o **Runway-Manager.exe**.
2. Clica no nome do aeroporto para escolher outro. **Automatic** volta ao do teu indicativo.
3. <kbd>F11</kbd> põe em ecrã inteiro.

## Se algo correr mal

| Problema | O que fazer |
|---|---|
| O Windows não deixa abrir o ficheiro. | Botão direito no ficheiro > **Propriedades** > visto em **Desbloquear** > **OK**. |
| Mostra outro aeroporto. | Clica no nome do aeroporto e escolhe **Automatic**, ou o que quiseres. |

Se nada disto resolver, abre um **Issue** na página do projeto (https://github.com/pmlgdfp/Runway-Manager/issues).

## Código

O programa está em [`src`](src) (`python3 build.py` faz o `.exe` e o `.html`, com `pip install ziglang`) e o plugin pequeno em [`plugin`](plugin).

## Licença

GPL-3.0: [LICENSE](LICENSE). O trabalho de outras pessoas está em [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md). Só para simulação de voo.
