# Dashboard Interativo de ML (roteiro aplicado)

Projeto gerado seguindo o roteiro 'Dashboard interativo de ML'.
Arquivos principais:
- app.py: instancia o Dash (suppress_callback_exceptions=True)
- main.py: roteador e inicialização do servidor
- paginas/graficos.py: gráficos com Plotly Express (usa ucimlrepo id=45)
- paginas/formulario.py: formulário com callbacks, carrega modelo em models/
- treina_modelo.py: script para treinar e gerar models/modelo_xgboost.pkl e models/medianas.pkl
- assets/style.css: estilos customizados
- requirements.txt: dependências (conforme roteiro)
- Dockerfile: imagem para deploy no Google Cloud Run (Gunicorn)

## Como executar localmente
1. Criar e ativar ambiente (recomenda-se conda/venv)
2. pip install -r requirements.txt
3. python treina_modelo.py   # gera models/
4. python main.py
Abra http://localhost:8080

## Deploy no Google Cloud Run
Siga o roteiro do PDF: habilitar APIs, gcloud builds submit, gcloud run deploy.
