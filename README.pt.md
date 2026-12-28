# Runway Manager

A linha do tempo da pista.

[English](README.md) · **Português** · [Descarregar](https://github.com/pmlgdfp/Runway-Manager/releases/latest) · [Manual em PDF](manual/Runway-Manager-Manual-PT.pdf)

![Downloads](https://img.shields.io/github/downloads/pmlgdfp/Runway-Manager/total?label=downloads)

![Runway Manager](images/cover.png)

## Instalar e usar, em resumo

1. Descarrega [`Runway-Manager-Quick.exe`](https://github.com/pmlgdfp/Runway-Manager/releases/latest/download/Runway-Manager-Quick.exe), fecha o EuroScope e dá-lhe dois cliques. Ele instala tudo sozinho.
2. O programa abre e fica no ambiente de trabalho. Segue sozinho o aeroporto em que estás ligado no EuroScope.
3. Sem instalar nada: descarrega só o [`Runway-Manager.exe`](https://github.com/pmlgdfp/Runway-Manager/releases/latest/download/Runway-Manager.exe) e abre-o.

Também há o instalador normal, o `.zip` e os ficheiros soltos: está tudo em [Instalar](#instalar).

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

Está tudo na página do projeto, nos [Releases](https://github.com/pmlgdfp/Runway-Manager/releases/latest). Escolhe **um** destes ficheiros:

| Ficheiro | Para que serve |
|---|---|
| [`Runway-Manager-Quick.exe`](https://github.com/pmlgdfp/Runway-Manager/releases/latest/download/Runway-Manager-Quick.exe) | Rápido. Dois cliques e fica pronto: encontra o EuroScope, instala e liga. Com mais dois cliques, tira. |
| [`Runway-Manager-Setup.exe`](https://github.com/pmlgdfp/Runway-Manager/releases/latest/download/Runway-Manager-Setup.exe) | Normal. Instalador em que escolhes a pasta. |
| [`Runway-Manager.zip`](https://github.com/pmlgdfp/Runway-Manager/releases/latest/download/Runway-Manager.zip) | Tudo numa pasta, com este manual e as licenças. |
| [`Runway-Manager.exe`](https://github.com/pmlgdfp/Runway-Manager/releases/latest/download/Runway-Manager.exe) | O programa. Abre numa janela do Edge ou do Chrome. |
| [`Runway-Manager.html`](https://github.com/pmlgdfp/Runway-Manager/releases/latest/download/Runway-Manager.html) | A mesma página, para abrir no browser. |
| [`Runway-Manager.dll`](https://github.com/pmlgdfp/Runway-Manager/releases/latest/download/Runway-Manager.dll) | Plugin pequeno que diz em que aeroporto estás. |

### Rápido

1. Fecha o EuroScope.
2. Dá dois cliques em **Runway-Manager-Quick.exe** e aceita o pedido de permissão do Windows. Se o Windows disser «O Windows protegeu o PC», clica em **Mais informações** e depois em **Executar mesmo assim**: o programa não tem uma assinatura paga.
3. Quando disser **Feito**, o programa abre. Fica no ambiente de trabalho e no menu Iniciar, e segue o aeroporto em que estás ligado no EuroScope.

> [!TIP]
> Para tirar, abre outra vez o **Runway-Manager-Quick.exe** e responde **Sim**. Se a vACC mandar um pacote novo e a ferramenta deixar de aparecer, abre-o também: volta a ligá-la.

### Normal e à mão

1. Abre **Runway-Manager-Setup.exe** e carrega em **Install**, ou descarrega só o **Runway-Manager.exe** para onde quiseres.
2. Para ele seguir o teu aeroporto, copia **Runway-Manager.dll** para a pasta **Plugins** da tua vACC e liga-o em **OTHER SET** > **Plug-ins...** > **Load**.

### Tirar

Abre outra vez o **Runway-Manager-Quick.exe** e responde **Sim**, ou usa **Desinstalar** nas aplicações do Windows.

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

Os instaladores estão em [`installer`](installer) (NSIS). O [`plugon.cpp`](installer/plugon.cpp) é o que liga os plugins nos perfis do EuroScope.

## Licença

GPL-3.0: [LICENSE](LICENSE). O trabalho de outras pessoas está em [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md). Só para simulação de voo.
