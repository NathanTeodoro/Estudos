import os
import json
import sqlite3
import logging
from telegram import Update
from telegram.ext import (
    Application,
    CommandHandler,
    ContextTypes,
    MessageHandler,
    filters,
)

# Configuração de logs para monitoramento
logging.basicConfig(
    format="%(asctime)s - %(name)s - %(levelname)s - %(message)s",
    level=logging.INFO,
)

# ==========================================
# CONFIGURAÇÕES IDEAIS (Substitua aqui)
# ==========================================
TOKEN_BOT = "6378218111:AAEHba5TX_-4ay13E5Biu4LeY3f3vNqHkZ4"
ID_DONO = 999999

DB_NAME = "biblia_bot.db"


# ==========================================
# GESTÃO DO BANCO DE DADOS (SQLite)
# ==========================================
def inicializar_banco():
    """Cria as tabelas de versículos e de seguidores."""
    conn = sqlite3.connect(DB_NAME)
    cursor = conn.cursor()
    # Tabela de versículos com índices do JSON preservados
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS versiculos (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        idx_livro INTEGER, 
        idx_capitulo INTEGER, 
        idx_versiculo INTEGER,
        nome_livro TEXT, 
        num_capitulo INTEGER, 
        num_versiculo INTEGER, 
        texto TEXT
    )
    """)
    # Tabela para salvar o ID dos seguidores (quem deu /start)
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS seguidores (
        chat_id INTEGER PRIMARY KEY
    )
    """)
    conn.commit()
    conn.close()


def alimentar_banco_via_json(caminho_json):
    """Limpa o banco e alimenta com o novo JSON recebido."""
    with open(caminho_json, "r", encoding="utf-8") as file:
        dados_json = json.load(file)

        conn = sqlite3.connect(DB_NAME)
        cursor = conn.cursor()
        cursor.execute("DELETE FROM versiculos")
        
        for idx_livro, livro in enumerate(dados_json):
            nome_livro = livro["book"]
            chapters = livro["chapters"]
            
            for num_capitulo_str, versiculos in chapters.items():
                num_capitulo = int(num_capitulo_str)
                
                for num_versiculo_str, texto in versiculos.items():
                    num_versiculo = int(num_versiculo_str)
                    
                    cursor.execute(
                        """
                        INSERT INTO versiculos 
                        (idx_livro, idx_capitulo, idx_versiculo, nome_livro, num_capitulo, num_versiculo, texto)
                        VALUES (?, ?, ?, ?, ?, ?, ?)
                        """,
                        (
                            idx_livro,
                            num_capitulo - 1,  # idx_capitulo (0-based)
                            num_versiculo - 1,  # idx_versiculo (0-based)
                            nome_livro,
                            num_capitulo,
                            num_versiculo,
                            texto,
                        ),
                    )
# ==========================================
# COMANDOS DO TELEGRAM
# ==========================================
async def start(update: Update, context: ContextTypes.DEFAULT_TYPE):
    """Comando /start para novos seguidores se inscreverem."""
    chat_id = update.effective_chat.id

    conn = sqlite3.connect(DB_NAME)
    cursor = conn.cursor()
    try:
        cursor.execute(
            "INSERT INTO seguidores (chat_id) VALUES (?)", (chat_id,)
        )
        conn.commit()
        await update.message.reply_text(
            "📖 Olá! Você se inscreveu com sucesso. Agora você receberá um versículo de hora em hora!"
        )
    except sqlite3.IntegrityError:
        await update.message.reply_text("Você já está inscrito na nossa lista!")
    finally:
        conn.close()


async def receber_documento(update: Update, context: ContextTypes.DEFAULT_TYPE):
    """Recebe o arquivo JSON enviado pelo Administrador e atualiza o banco."""
    chat_id = update.effective_chat.id

    # Segurança: Apenas o dono pode alimentar o banco
    if chat_id != ID_DONO:
        await update.message.reply_text(
            "❌ Você não tem permissão para atualizar o banco de dados."
        )
        return

    documento = update.message.document
    if not documento.file_name.endswith(".json"):
        await update.message.reply_text(
            "⚠️ Por favor, envie um arquivo com a extensão .json"
        )
        return

    msg_status = await update.message.reply_text(
        "⏳ Baixando e processando o arquivo..."
    )

    # Baixa o arquivo do ambiente do Telegram
    arquivo_telegram = await context.bot.get_file(documento.file_id)
    caminho_local = "biblia_recebida.json"
    await arquivo_telegram.download_to_drive(caminho_local)

    # Processa e alimenta o banco com os índices
    try:
        alimentar_banco_via_json(caminho_local)
        await msg_status.edit_text(
            "✅ Sucesso! O banco de dados foi atualizado com a nova estrutura e índices."
        )
    except Exception as e:
        await msg_status.edit_text(
            f"❌ Erro ao processar o JSON: {str(e)} Verifique se a estrutura está correta."
        )


# ==========================================
# ROTINA AUTOMÁTICA DE HORA EM HORA
# ==========================================
async def rotina_enviar_versiculo(context: ContextTypes.DEFAULT_TYPE):
    """Busca um versículo aleatório e envia para todos os seguidores salvos."""
    conn = sqlite3.connect(DB_NAME)
    cursor = conn.cursor()

    # 1. Pega um versículo aleatório
    cursor.execute(
        "SELECT nome_livro, num_capitulo, num_versiculo, texto FROM versiculos ORDER BY RANDOM() LIMIT 1"
    )
    versiculo = cursor.fetchone()

    # 2. Pega a lista de todos os seguidores inscritos
    cursor.execute("SELECT chat_id FROM seguidores")
    seguidores = cursor.fetchall()
    conn.close()

    if not versiculo:
        logging.warning(
            "A rotina rodou, mas o banco de versículos está vazio."
        )
        return

    nome, cap, ver, texto = versiculo
    mensagem_formatada = f"📖 *{nome} {cap}:{ver}*\n\n_{texto}_"

    # 3. Dispara a mensagem para cada seguidor
    for seguidor in seguidores:
        chat_id = seguidor[0]
        try:
            await context.bot.send_message(
                chat_id=chat_id, text=mensagem_formatada, parse_mode="Markdown"
            )
        except Exception as e:
            # Ignora erros caso algum usuário tenha bloqueado o bot
            logging.error(f"Não foi possível enviar para {chat_id}: {e}")


# ==========================================
# EXECUÇÃO DO BOT
# ==========================================
def main():
    inicializar_banco()

    # Inicializa a aplicação do Bot
    app = Application.builder().token(TOKEN_BOT).build()

    # Handlers (Gatilhadores de eventos)
    app.add_handler(CommandHandler("start", start))
    app.add_handler(
        MessageHandler(filters.Document.ALL, receber_documento)
    )

    # Configura o Job Queue para rodar a rotina a cada 1 hora (3600 segundos)
    job_queue = app.job_queue
    job_queue.run_repeating(rotina_enviar_versiculo, interval=3600, first=10)

    print("🤖 Bot iniciado e aguardando interações...")
    app.run_polling()


if __name__ == "__main__":
    main()
