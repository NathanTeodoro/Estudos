# Bot Bíblia - Telegram

Bot do Telegram que envia um versículo aleatório da Bíblia a cada hora para todos os usuários que se inscreveram com o comando `/start`.

O banco de dados é SQLite (arquivo local `biblia_bot.db`) e os versículos podem ser atualizados a qualquer momento enviando um arquivo JSON pelo próprio Telegram.

---

## O que o bot faz

1. **Inscrição de seguidores**: qualquer pessoa manda `/start` e passa a receber os versículos automáticos.
2. **Envio automático**: a cada 1 hora, o bot escolhe um versículo aleatório do banco e dispara para todos os inscritos.
3. **Atualização do banco**: o administrador (ID definido em `ID_DONO`) pode enviar um arquivo `.json` com novos versículos para substituir o conteúdo do banco.

---

## Pré-requisitos

- Python 3.8 ou superior
- Biblioteca `python-telegram-bot` (versão 20+)
- SQLite (já vem integrado ao Python, não precisa instalar nada extra)

### Instalando a dependência

No terminal, dentro da pasta do projeto:

```bash
pip install python-telegram-bot[job-queue]
```

> O extra `[job-queue]` é necessário para o sistema de agendamento que envia os versículos de hora em hora.

---

## Configuração

Abra o arquivo `bot.py` e edite as duas constantes no início do arquivo:

```python
TOKEN_BOT = "SEU_TOKEN_AQUI"   # Token que você recebe do @BotFather
ID_DONO = 123456789            # O seu ID de usuário no Telegram
```

### Como obter o token

1. Abra o Telegram e procure o usuário **@BotFather**.
2. Mande o comando `/newbot` e siga as instruções.
3. No final, o BotFather te envia um token (exemplo: `123456789:ABCdefGHIjklMNOpqrsTUVwxyz`).
4. Cole esse token no lugar de `SEU_TOKEN_AQUI`.

### Como obter o seu ID (ID_DONO)

1. Procure o usuário **@userinfobot** no Telegram.
2. Mande qualquer mensagem para ele.
3. Ele responderá com o seu `id`. Use esse número no lugar de `123456789`.

---

## Banco de dados e versículos

O bot usa um arquivo `biblia_bot.db` criado automaticamente na primeira execução. Ele contém duas tabelas:

- `versiculos`: armazena livro, capítulo, versículo e texto.
- `seguidores`: armazena os `chat_id` de quem enviou `/start`.

### Formato do JSON para atualizar os versículos

O arquivo JSON enviado pelo administrador deve seguir esta estrutura:

```json
[
  {
    "book": "Gênesis",
    "chapters": {
      "1": {
        "1": "No princípio criou Deus os céus e a terra.",
        "2": "E a terra era sem forma e vazia..."
      },
      "2": {
        "1": "Assim foram acabados os céus e a terra..."
      }
    }
  },
  {
    "book": "Êxodo",
    "chapters": {
      "1": {
        "1": "Estes são os nomes dos filhos de Israel..."
      }
    }
  }
]
```

- Chave raiz: uma lista de livros.
- Cada livro tem `"book"` (nome) e `"chapters"` (objeto).
- Dentro de `"chapters"`, a chave é o número do capítulo (como string `"1"`, `"2"`, etc.).
- Dentro de cada capítulo, a chave é o número do versículo e o valor é o texto.

### Como enviar o JSON para o bot

1. Inicie o bot e mande `/start` com a sua conta (para estar na lista de seguidores).
2. Mande o arquivo `.json` diretamente no chat com o bot.
3. Apenas o `ID_DONO` configurado consegue fazer essa atualização. Qualquer outra pessoa recebe uma mensagem de "sem permissão".

---

## Como rodar

No terminal, dentro da pasta `bot biblia`:

```bash
python bot.py
```

Você deve ver a mensagem:

```
🤖 Bot iniciado e aguardando interações...
```

Deixe o terminal aberto (ou execute em segundo plano com `nohup`, `screen`, `tmux`, etc.) para que o envio automático continue funcionando.

---

## Comandos disponíveis

| Comando / Ação | Descrição |
|---|---|
| `/start` | Inscreve o usuário para receber versículos a cada hora. |
| Envio de arquivo `.json` | Atualiza o banco de versículos (apenas o dono). |

Não há comando para cancelar a inscrição atualmente. Se precisar remover alguém, delete o `chat_id` diretamente da tabela `seguidores` no banco SQLite.

---

## Estrutura de pastas

```
bot biblia/
├── bot.py               # Código principal do bot
├── biblia_bot.db        # Banco de dados SQLite (criado automaticamente)
├── biblia_recebida.json # Arquivo temporário ao atualizar versículos (criado automaticamente)
└── README.md            # Este arquivo
```

---

## Solução de problemas

### "O bot não envia versículos"

Verifique na seguinte ordem:

1. **O processo está rodando?**  
   O bot só envia mensagens enquanto `python bot.py` está executando. Se você fechou o terminal, ele parou.

2. **O token está correto?**  
   Se `TOKEN_BOT` estiver com valor de exemplo (`***` ou colchetes), o bot não consegue se conectar ao Telegram. Substitua pelo token real do @BotFather.

3. **Existem versículos no banco?**  
   Se a tabela `versiculos` estiver vazia, a rotina roda, mas não encontra nada para enviar. Verifique se você enviou o arquivo JSON com sucesso.

4. **Existem seguidores inscritos?**  
   Se ninguém enviou `/start`, a tabela `seguidores` está vazia e não há destinatários para a mensagem.

5. **Erros de envio são silenciados**  
   Se alguém bloqueou o bot, o erro vai apenas para o log do console (`logging.error`). Certifique-se de que você está acompanhando a saída do terminal.

### "Recebo erro ao processar o JSON"

- Verifique se a extensão do arquivo é `.json`.
- Verifique se a estrutura segue o exemplo acima (lista de livros com `book` e `chapters`).
- O arquivo não pode conter comentários ou textos fora do padrão JSON.

### "Não recebo o versículo após o /start"

- Confirme que o seu `chat_id` foi inserido na tabela `seguidores`.
- Espere o próximo ciclo de 1 hora (o primeiro envio acontece 10 segundos após o bot iniciar, mas depois respeita o intervalo de 1 hora).

---

## Observações

- O bot roda localmente na sua máquina. Se desligar o computador ou encerrar o terminal, o envio automático para.
- Para mantê-lo online 24 horas, considere hospedar em um servidor (VPS, Raspberry Pi, etc.) e configurar o script para iniciar junto com o sistema.
- O envio usa `parse_mode="Markdown"`. Se algum versículo contiver caracteres especiais de Markdown não escapados, o envio para esse usuário pode falhar silenciosamente.

---

## Licença

Este projeto é de uso livre para estudo e automação pessoal. Não é destinado a envio em massa ou spam.