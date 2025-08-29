# main.py - monta a navegação e inicia o servidor
from dash import dcc, html
from dash.dependencies import Input, Output
import dash_bootstrap_components as dbc
import paginas
from app import app

navegacao = dbc.NavbarSimple(
    children=[
        dbc.NavItem(dbc.NavLink('Gráficos', href='/graficos')),
        dbc.NavItem(dbc.NavLink('Formulário', href='/formulario')),
    ],
    brand='Dashboard - Unoesc',
    brand_href='/',
    color='primary',
    dark=True
)

app.layout = html.Div([
    dcc.Location(id='url', refresh=False),
    navegacao,
    html.Div(id='conteudo')
])


@app.callback(
    Output('conteudo', 'children'),
    [Input('url', 'pathname')]
)
def mostrar_pagina(pathname):
    if pathname == '/formulario':
        return paginas.formulario.layout
    elif pathname == '/graficos':
        return paginas.graficos.layout
    else:
        return html.Div([
            html.H1('Página inicial', className='text-center mt-4'),
            html.P('Bem-vinda(o)! Use o menu para navegar entre Gráficos e Formulário.',
                   className='text-center')
        ])


if __name__ == '__main__':
    # Running with debug=False and host/port for Cloud Run compatibility
    app.run(debug=False, port=8080, host='0.0.0.0')
