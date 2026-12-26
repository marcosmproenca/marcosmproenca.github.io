# Marcos Proença — Portfólio (`marcosmproenca.github.io`)

Portfólio bilíngue (**PT-BR / EN**), tema **Dark / Light**, zero dependências e pronto para publicar de graça no **GitHub Pages**.

## Como colocar no ar em 2 minutos (sem precisar mandar nenhuma chave no chat)

1. No GitHub (`https://github.com/marcosmproenca`), crie um repositório público com o **nome exato**:
   ```text
   marcosmproenca.github.io
   ```
2. Suba os arquivos desta pasta para o repositório:
   - **Jeito mais fácil (pelo navegador):** clique em **uploading an existing file**, arraste `index.html`, `styles.css`, `app.js` e `.nojekyll`, e clique em **Commit changes**.
   - **Ou via terminal (se tiver Git instalado):**
     ```powershell
     git init
     git add index.html styles.css app.js .nojekyll README.md
     git commit -m "feat: publish AIOps & Automation Engineer portfolio"
     git branch -M main
     git remote add origin https://github.com/marcosmproenca/marcosmproenca.github.io.git
     git push -u origin main
     ```
3. Vá em **Settings → Pages → Build and deployment** e confirme **Branch: `main` / `(root)`**.
4. Em ~1 minuto seu site estará no ar em:
   ```text
   https://marcosmproenca.github.io
   ```

## Bônus: deixar o perfil do GitHub com visual profissional
1. Crie um repositório público com o nome **`marcosmproenca`** (igual ao seu usuário).
2. Copie o conteúdo de `GITHUB_PROFILE_README.md` para o arquivo `README.md` desse repositório.
3. Ele aparecerá automaticamente no topo da sua página `https://github.com/marcosmproenca`.

> **Dica de segurança:** nunca cole senhas ou tokens privados (PAT) em chats. Use sempre o login oficial do GitHub no navegador, `gh auth login`, ou o plugin oficial do GitHub.
