import { useEffect, useState } from 'react';

import { guardarSesion, leerSesion } from './core/services/session';
import { buscarUsuarioPorCorreo } from './core/services/usuarios.service';
import { useRuta } from './core/routes/useRuta';
import type { Vista } from './core/routes/useRuta';

import Navigation from './design-system/organisms/Navigation';
import type { NavigationItem } from './design-system/organisms/Navigation';
import DashboardLayout from './design-system/templates/DashboardLayout';
import DesignSystemPage from './design-system/pages/DesignSystemPage';

import LoginPage from './modules/auth/pages/LoginPage';
import RegisterPage from './modules/auth/pages/RegisterPage';
import RecoverPasswordPage from './modules/auth/pages/RecoverPasswordPage';
import VacasPage from './modules/vacas/pages/VacasPage';
import VacaDetailsPage from './modules/vacas/pages/VacaDetailsPage';
import AportesPage from './modules/aportes/pages/AportesPage';
import FriendsPage from './modules/friends/pages/FriendsPage';
import NotificationsPage from './modules/notifications/pages/NotificationsPage';
import ReportsPage from './modules/reports/pages/ReportsPage';
import PerfilPage from './modules/perfil/pages/PerfilPage';
import AdministrationPage from './modules/administration/pages/AdministrationPage';

import type { AuthUser } from './modules/auth/types/auth.types';

type PantallaAcceso = 'login' | 'registro' | 'recuperar';

function App() {
  const [user, setUser] = useState<AuthUser | null>(leerSesion);
  const [acceso, setAcceso] = useState<PantallaAcceso>('login');
  const { vista, id, navegar } = useRuta();

  const cambiarUsuario = (nuevo: AuthUser | null) => {
    guardarSesion(nuevo);
    setUser(nuevo);
  };

  const iniciarSesion = (authenticatedUser: AuthUser) => {
    cambiarUsuario(authenticatedUser);
    navegar('vacas');
  };

  const cerrarSesion = () => {
    cambiarUsuario(null);
    setAcceso('login');
  };

  const email = user?.email;
  const userId = user?.id;

  // La API guarda los datos en memoria: si se reinició, el usuario guardado
  // ya no existe y hay que volver a entrar.
  useEffect(() => {
    if (!email) return;

    let vigente = true;

    buscarUsuarioPorCorreo(email)
      .then((actual) => {
        if (vigente && (!actual || actual.id !== userId || actual.blocked)) {
          guardarSesion(null);
          setUser(null);
          setAcceso('login');
        }
      })
      .catch(() => {
        // API apagada: cada pantalla muestra su propio error.
      });

    return () => {
      vigente = false;
    };
  }, [email, userId]);

  if (!user) {
    if (acceso === 'registro') {
      return (
        <RegisterPage
          onRegister={iniciarSesion}
          onBackToLogin={() => setAcceso('login')}
        />
      );
    }

    if (acceso === 'recuperar') {
      return <RecoverPasswordPage onBackToLogin={() => setAcceso('login')} />;
    }

    return (
      <LoginPage
        onLogin={iniciarSesion}
        onGoToRegister={() => setAcceso('registro')}
        onForgotPassword={() => setAcceso('recuperar')}
      />
    );
  }

  const usuarioId = String(user.id);
  const esAdministrador = user.role === 'administrador';

  const items: NavigationItem<Vista>[] = [
    { id: 'vacas', label: 'Mis vacas' },
    { id: 'aportes', label: 'Aportaciones' },
    { id: 'amigos', label: 'Mis amigos' },
    { id: 'notificaciones', label: 'Notificaciones' },
    { id: 'reportes', label: 'Reportes' },
    { id: 'perfil', label: 'Mi perfil' },
  ];

  if (esAdministrador) {
    items.push({ id: 'administracion', label: 'Administración' });
  }

  if (import.meta.env.DEV) {
    items.push({ id: 'componentes', label: 'Componentes' });
  }

  return (
    <DashboardLayout
      navigation={
        <Navigation
          items={items}
          activeId={vista}
          userName={`${user.name} ${user.lastName}`}
          onNavigate={navegar}
          onLogout={cerrarSesion}
        />
      }
    >
      {vista === 'vacas' &&
        (id ? (
          <VacaDetailsPage
            key={id}
            vacaId={id}
            usuarioId={usuarioId}
            onBack={() => navegar('vacas')}
          />
        ) : (
          <VacasPage
            usuarioId={usuarioId}
            onGoToAportes={() => navegar('aportes')}
            onViewVaca={(vacaId) => navegar('vacas', vacaId)}
          />
        ))}

      {vista === 'aportes' && (
        <AportesPage
          usuarioId={usuarioId}
          onGoToVacas={() => navegar('vacas')}
        />
      )}

      {vista === 'amigos' && (
        <FriendsPage usuarioId={usuarioId} onBack={() => navegar('vacas')} />
      )}

      {vista === 'notificaciones' && (
        <NotificationsPage usuarioId={usuarioId} />
      )}

      {vista === 'reportes' && <ReportsPage />}

      {vista === 'perfil' && (
        <PerfilPage user={user} onUpdate={cambiarUsuario} />
      )}

      {vista === 'administracion' &&
        (esAdministrador ? (
          <AdministrationPage />
        ) : (
          <p role="alert">No tienes permiso para ver esta sección.</p>
        ))}

      {vista === 'componentes' && import.meta.env.DEV && <DesignSystemPage />}
    </DashboardLayout>
  );
}

export default App;
