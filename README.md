# Personal IA — guia de publicação

Este site tem duas partes:
- `index.html` — a página que o usuário vê (o chat)
- `api/chat.js` — o "servidor" escondido que fala com a IA usando sua chave em segredo

Siga os passos abaixo com calma. Nenhum deles exige saber programar.

## Passo 1 — Criar sua chave da Anthropic

1. Acesse **platform.claude.com**
2. Crie uma conta (e-mail ou Google)
3. No menu, vá em **Billing** e adicione um cartão / coloque um crédito pequeno (ex: US$ 5)
4. Vá em **API Keys** → **Create Key**
5. Copie a chave gerada (começa com `sk-ant-...`) e guarde em um lugar seguro — ela só aparece uma vez

**Nunca cole essa chave dentro de nenhum arquivo deste projeto.** Ela vai ser configurada direto no site de hospedagem (passo 3).

## Passo 2 — Colocar os arquivos no GitHub

1. Acesse **github.com** e crie uma conta gratuita, se ainda não tiver
2. Clique em **New repository**, dê um nome (ex: `personal-ia`) e crie
3. Na página do repositório, clique em **Add file → Upload files**
4. Arraste todos os arquivos desta pasta (`index.html`, `package.json`, a pasta `api` inteira) para dentro da janela
5. Clique em **Commit changes** para salvar

## Passo 3 — Publicar no Vercel

1. Acesse **vercel.com** e crie uma conta usando o login do GitHub
2. Clique em **Add New → Project**
3. Escolha o repositório `personal-ia` que você acabou de criar e clique em **Import**
4. Antes de clicar em Deploy, abra a seção **Environment Variables**:
   - Nome: `ANTHROPIC_API_KEY`
   - Valor: cole a chave que você copiou no Passo 1
   - Clique em **Add**
5. Clique em **Deploy** e aguarde alguns segundos
6. Pronto! O Vercel vai te dar um link tipo `personal-ia-seunome.vercel.app` — esse é o seu site publicado

## Passo 4 — Testar

Abra o link gerado, converse com o personal virtual e confira se ele monta o treino no final.

## Domínio próprio (opcional)

Dentro do projeto no Vercel, vá em **Settings → Domains** e siga as instruções para ligar um domínio que você já tenha comprado (ex: `meupersonal.com.br`).

## Se algo der errado

- **"A chave da API não está configurada no servidor"** → confira se você adicionou `ANTHROPIC_API_KEY` corretamente no Passo 3.4, depois vá em Settings → Environment Variables no Vercel, confirme o valor, e clique em **Redeploy**.
- **Erro de billing/pagamento** → volte no platform.claude.com e confirme que tem crédito disponível na conta.
