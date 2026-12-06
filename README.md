# Lume + The If Machine

Página de links oficiais dos canais **Lume** (mistérios, PT) e **The If Machine** (what-if science, EN).

Criado via Grok Bot/Cursor. Repositório previsto: `manofox/gbc_lume-ifmachine` (**público**, só com estes arquivos estáticos — separado de qualquer projeto privado).

Nada nesta pasta coleta dados, usa cookies de rastreamento, formulários, loja ou scripts de terceiros.

URL prevista, depois que o GitHub Pages estiver no ar (ainda **não** habilitado):

https://manofox.github.io/gbc_lume-ifmachine/

O seletor de idioma usa o idioma do navegador (`navigator.language`), com fallback em português. Dá para forçar com `?lang=en` ou `?lang=es`.

## Como editar os links

Tudo fica em **`links.js`**, na raiz.

1. Abra `links.js`.
2. Em `lume.links` ou `ifmachine.links`, cole a URL completa. Exemplo:

```js
lume: {
  links: {
    youtube: "https://www.youtube.com/@lumemisterios",
    tiktok: "https://www.tiktok.com/@lumemisterios",
    instagram: "https://www.instagram.com/lumemisterios"
  }
}
```

3. Enquanto a URL for uma string vazia (`""`), o botão aparece no estado **em breve / coming soon / próximamente** e não é clicável.
4. Salve e faça o commit. Não há passo de build.

Handles planejados (contas ainda não criadas): Lume `@lumemisterios`, The If Machine `@theifmachine`.

## Como colocar no ar (GitHub Pages)

Só depois de aprovar a prévia.

1. Crie o repositório **público** `gbc_lume-ifmachine` na conta `manofox` (sem misturar com repos privados).
2. Envie a branch `main`.
3. Settings → Pages → Deploy from a branch → **main**, pasta **/ (root)**.

O arquivo `.nojekyll` evita que o Jekyll mexa nos arquivos. No plano Free do GitHub, o Pages funciona neste formato precisamente porque o repositório é público.

## Prévia local

```bash
python3 -m http.server 8080
```

Abra http://127.0.0.1:8080/
