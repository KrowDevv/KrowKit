![KrowKit — ferramentas da KrowLabs para Roblox](app/src/main/assets/capa.webp)

# KrowKit

Crie botões, gere scripts em Luau e planeje a economia do seu jogo no celular. As seis ferramentas funcionam offline, sem conta e sem anúncios.

### [Baixar o KrowKit 0.2.2 para Android](https://github.com/KrowDevv/KrowKit/raw/refs/heads/main/downloads/KrowKit-0.2.2.apk)

Versão de teste · Android 8 ou superior · 282 KB · Android System WebView atualizado

Abra o APK baixado para instalar. Se você já usa a versão 0.2.2, não precisa reinstalar. As versões 0.2 e 0.2.1 usaram assinaturas diferentes. Nesse caso, guarde seu trabalho antes de desinstalar a versão antiga.

## Primeiro botão em Luau

1. Abra **Botões**, digite o texto e ajuste a cor e o tamanho na prévia.
2. Toque em **Copiar**. No Roblox Studio, crie um **LocalScript** em `StarterPlayer → StarterPlayerScripts`.
3. Cole o código e clique em **Play**. Para ligar o botão ao jogo, substitua o `print` no final pela ação desejada.

Em cada ferramenta, **Como usar** explica onde colocar o código ou como interpretar o resultado.

## Ferramentas

| Aba | O que você pode fazer |
| --- | --- |
| Botões | Ajustar texto, cor, dimensões, cantos e relevo |
| Cores | Converter HEX e RGB em Color3 |
| Economia | Calcular quantas ações e quanto tempo uma compra exige |
| Scripts | Configurar corrida, checkpoint, moeda e teletransporte |
| Interfaces | Montar um menu, uma vitrine ou uma barra de vida |
| Efeitos | Configurar faíscas, aura e iluminação |

A vitrine é visual. As moedas do exemplo duram uma sessão. Teste o código gerado no Roblox Studio antes de publicar seu jogo.

## Código e compilação

A interface fica em [app/src/main/assets](app/src/main/assets). Abra o arquivo index.html localmente para testar no navegador. O aplicativo Android usa uma WebView e recursos locais.

Para compilar, use JDK 17, Android SDK 35 e Gradle 8.9. Na raiz do projeto, execute `gradle :app:assembleDebug`. O instalador de teste fica em `app/build/outputs/apk/debug/app-debug.apk`. Compilações locais usam sua própria chave de teste e podem exigir a remoção da versão instalada.

O [APK para download](downloads/KrowKit-0.2.2.apk) foi empacotado separadamente. Confira a integridade com [SHA256SUMS](downloads/SHA256SUMS).

Encontrou um erro? [Abra uma issue](https://github.com/KrowDevv/KrowKit/issues/new) com a versão do Android, a ferramenta e os passos para reproduzir.

**KrowLabs** · [KrowDevv](https://github.com/KrowDevv)
