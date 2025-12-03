# app.py - inicializa a aplicação Dash (compartilhada com módulos de páginas)
from dash import Dash
import dash_bootstrap_components as dbc

app = Dash(__name__,
           suppress_callback_exceptions=True,
           external_stylesheets=[dbc.themes.FLATLY, './assets/style.css'])

server = app.server  # Expose WSGI server for gunicorn / Cloud Run
