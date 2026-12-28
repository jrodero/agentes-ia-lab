# agentes-ia-lab

Guay Life combina una landing de asesoría migratoria con un asistente conversacional y una beta web de comunidad/rutas para migrantes y backpackers.

## Arranque rápido

```bash
npm install
npm start
```

El servidor queda disponible en `http://localhost:4000` por defecto.

### Cuenta de administrador

La contraseña se define en la variable de entorno `ADMIN_PASSWORD` (mínimo 12 caracteres), en `.env` o en el panel del hosting. Nunca se guarda en el código.

- Si no está definida, no se crea ni se modifica la cuenta de administrador.
- Si cambia, al reiniciar se actualiza la contraseña y se cierran las sesiones abiertas de esa cuenta.

`data/users.json` se genera al arrancar y no se versiona.

La recuperación de contraseña está desactivada hasta que el código se pueda enviar por correo al dueño de la cuenta.

## Rutas principales

- `/` landing principal con asistente y reserva
- `/rutas/` beta web con login local, comunidad, rutas, checklist y bitácora

## Pruebas

```bash
npm test
```

La prueba levanta el servidor con archivos temporales aislados y valida salud, autenticación, comunidad, favoritos, checklist, bitácora y que la recuperación de contraseña siga desactivada.
