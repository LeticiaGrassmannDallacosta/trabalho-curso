import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, LogOut } from "lucide-react";
import { getLoginUrl } from "@/const";
import { useLocation } from "wouter";

export default function Home() {
  const { user, isAuthenticated, logout } = useAuth();
  const [, navigate] = useLocation();

  const handleLogout = async () => {
    await logout();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Navigation */}
      <nav className="bg-white shadow-sm">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Users className="h-6 w-6 text-blue-600" />
            <h1 className="text-xl font-bold text-gray-900">CRM Clientes</h1>
          </div>
          <div className="flex items-center gap-4">
            {isAuthenticated ? (
              <>
                <span className="text-sm text-gray-600 hidden sm:inline">
                  Bem-vindo, <strong>{user?.name || "Usuário"}</strong>
                </span>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleLogout}
                  className="gap-2"
                >
                  <LogOut className="h-4 w-4" />
                  <span className="hidden sm:inline">Sair</span>
                </Button>
              </>
            ) : (
              <Button size="sm" onClick={() => (window.location.href = getLoginUrl())}>
                Entrar
              </Button>
            )}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 py-12 md:py-20">
        {isAuthenticated ? (
          <div className="space-y-8">
            {/* Welcome Section */}
            <div className="text-center md:text-left">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Bem-vindo ao Sistema de Cadastro de Clientes
              </h2>
              <p className="text-lg text-gray-600 mb-8">
                Gerencie seus clientes de forma simples e eficiente
              </p>
            </div>

            {/* Features Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <Card className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Users className="h-5 w-5 text-blue-600" />
                    Gerenciar Clientes
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="mb-4">
                    Cadastre, edite e delete clientes com facilidade
                  </CardDescription>
                  <Button
                    className="w-full"
                    onClick={() => navigate("/clientes")}
                  >
                    Acessar Clientes
                  </Button>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle>Responsivo</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>
                    Acesse de qualquer dispositivo - desktop, tablet ou mobile
                  </CardDescription>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle>Seguro</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>
                    Seus dados estão protegidos com autenticação segura
                  </CardDescription>
                </CardContent>
              </Card>
            </div>

            {/* Quick Stats */}
            <div className="bg-white rounded-lg shadow p-6 md:p-8">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Recursos Disponíveis
              </h3>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 text-gray-700">
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 font-bold">✓</span>
                  <span>Cadastro completo de clientes</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 font-bold">✓</span>
                  <span>Busca e filtro por nome/email</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 font-bold">✓</span>
                  <span>Edição de dados de clientes</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 font-bold">✓</span>
                  <span>Exclusão segura de registros</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 font-bold">✓</span>
                  <span>Interface responsiva e mobile-first</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 font-bold">✓</span>
                  <span>API REST para integração</span>
                </li>
              </ul>
            </div>
          </div>
        ) : (
          <div className="text-center">
            <Card className="max-w-md mx-auto">
              <CardHeader>
                <CardTitle className="text-2xl">Bem-vindo</CardTitle>
                <CardDescription>
                  Sistema de Cadastro de Clientes
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-gray-600">
                  Faça login para acessar o sistema e gerenciar seus clientes
                </p>
                <Button
                  className="w-full"
                  size="lg"
                  onClick={() => (window.location.href = getLoginUrl())}
                >
                  Fazer Login
                </Button>
              </CardContent>
            </Card>
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="bg-white border-t mt-12 md:mt-20">
        <div className="max-w-6xl mx-auto px-4 py-6 text-center text-gray-600 text-sm">
          <p>Sistema de Cadastro de Clientes © 2025 - Prática Extensionista IV</p>
        </div>
      </footer>
    </div>
  );
}
