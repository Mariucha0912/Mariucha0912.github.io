# Mariucha de Paula Rocha — Portfólio SRE, DevOps & Cloud

Site pessoal e portfólio técnico publicado em **[https://mariucha0912.github.io](https://mariucha0912.github.io)** via **GitHub Pages** com deploy automatizado por **GitHub Actions**.

---

## Decisões de Arquitetura

* **Zero build complexo / Zero custo:** HTML5 semântico + CSS moderno + JavaScript puro (`vanilla`), sem dependências npm em runtime. Resultado: carregamento instantâneo, manutenção simples e superfície de ataque mínima.
* **Conteúdo desacoplado (`assets/js/content.js`):** todos os textos em **Português (PT)** e **Inglês (EN)** ficam centralizados em um único arquivo para facilitar atualizações de projetos, certificações e experiência.
* **Tema Dark & Light:** abre no modo Dark técnico por padrão, com alternância instantânea e persistência em `localStorage` sem flash de tema (`FOUC`).
* **Privacidade & Segurança:** nenhum telefone pessoal ou endereço residencial é publicado no repositório; os links dos cases apontam para o repositório de arquitetura sanitizado ([cloud-sre-automation-portfolio](https://github.com/Mariucha0912/cloud-sre-automation-portfolio)).

---

## Estrutura de Pastas

```text
Mariucha0912.github.io/
├── .github/
│   └── workflows/
│       └── deploy.yml          # CI/CD: valida arquivos/JS e publica no GitHub Pages
├── assets/
│   ├── css/
│   │   └── styles.css          # Design system Dark/Light e responsividade
│   ├── img/
│   │   └── profile.jpg         # Foto de perfil (com fallback automático "MR")
│   ├── cv/                     # (Opcional) PDFs públicos do CV sem telefone pessoal
│   └── js/
│       ├── content.js          # Conteúdo bilíngue (PT/EN) — principal arquivo de edição
│       └── main.js             # Renderização, filtros, idioma, tema e cópia de e-mail
├── .nojekyll                   # Desativa processamento Jekyll no GitHub Pages
├── index.html                  # Estrutura semântica e SEO/OpenGraph
└── README.md                   # Esta documentação
```

---

## Como Rodar Localmente (Preview antes de publicar)

Dentro da pasta do projeto, suba um servidor HTTP local com Python:

```bash
cd /home/mari/Workstation/Mariucha0912.github.io
python3 -m http.server 8080
```

Abra no navegador: `http://localhost:8080`

---

## Como Atualizar o Site no Dia a Dia

### 1. Atualizar textos, projetos, experiência ou certificações
Edite **`assets/js/content.js`** (tanto o bloco `pt` quanto o bloco `en`) e faça commit + push:

```bash
git add .
git commit -m "chore: atualiza certificacoes e projetos"
git push origin main
```

O **GitHub Actions** valida automaticamente a sintaxe dos arquivos JS e atualiza o site em ~30 segundos.

### 2. Adicionar ou trocar a foto de perfil
Salve a imagem como **`assets/img/profile.jpg`** (de preferência quadrada ou vertical com o rosto centralizado no topo, ~500×500px, abaixo de 300 KB). Se o arquivo não existir, o site exibe automaticamente um badge com as iniciais `MR`.

### 3. Habilitar botão de Download de CV (opcional)
1. Gere versões **públicas** dos currículos **sem número de telefone pessoal** (mantendo apenas cidade/estado, e-mail, LinkedIn e GitHub).
2. Salve em:
   * `assets/cv/Curriculo_Mariucha_Rocha_Publico_PT.pdf`
   * `assets/cv/Resume_Mariucha_Rocha_Public_EN.pdf`
3. Em `assets/js/content.js`, altere `enableCvDownload: false` para `enableCvDownload: true`.

---

## Primeira Publicação no GitHub Pages (Passo a Passo)

1. No GitHub, crie um repositório **público** chamado exatamente:
   **`Mariucha0912.github.io`** *(não precisa marcar README/.gitignore na criação)*.
2. No terminal local, conecte este projeto ao repositório criado e envie a branch `main`:
   ```bash
   cd /home/mari/Workstation/Mariucha0912.github.io
   git init -b main
   git add .
   git commit -m "feat: lanca portfolio pessoal SRE/DevOps PT/EN"
   git remote add origin git@github.com:Mariucha0912/Mariucha0912.github.io.git
   git push -u origin main
   ```
3. No GitHub, abra o repositório **`Mariucha0912.github.io`** → **Settings** → **Pages** → em **Build and deployment / Source**, selecione **GitHub Actions**.
4. Vá na aba **Actions** → aguarde o workflow `Deploy Portfolio to GitHub Pages` ficar verde → acesse **`https://mariucha0912.github.io`**.

---

## Domínio Próprio (Futuro — Opcional)

Caso queira usar um domínio próprio (ex.: `mariucharocha.dev`), basta configurar o DNS (registros `A` ou `CNAME` na Cloudflare ou registrador) apontando para `Mariucha0912.github.io` e informar o domínio em **Settings → Pages → Custom domain** com **Enforce HTTPS** ativado.
