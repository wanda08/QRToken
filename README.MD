# Implementación de Autenticación Multifactor (MFA) con TOTP

## Descripción

Este proyecto implementa un sistema básico de autenticación multifactor (MFA) utilizando códigos TOTP (Time-based One-Time Password). El sistema genera un secreto único, crea un código QR compatible con aplicaciones autenticadoras como Google Authenticator y valida los códigos temporales ingresados por el usuario.

La práctica tiene como objetivo comprender el funcionamiento de la autenticación de dos factores (2FA), utilizada actualmente en numerosos servicios para mejorar la seguridad de acceso.

---

## Objetivo General

Implementar un sistema de autenticación multifactor utilizando códigos temporales TOTP, generados y validados mediante Google Authenticator o Microsoft Authenticator, integrando un backend en Node.js y un frontend básico para la validación de tokens.

---

## Tecnologías Utilizadas

* Node.js
* Express
* Speakeasy
* QRCode
* CORS
* HTML5
* JavaScript
* Google Authenticator / Microsoft Authenticator

---

## Dependencias

Instalar las dependencias necesarias con:

```bash
npm install express speakeasy qrcode cors
```

### Descripción de las dependencias

| Dependencia | Función                                  |
| ----------- | ---------------------------------------- |
| express     | Framework para crear el servidor backend |
| speakeasy   | Generación y validación de códigos TOTP  |
| qrcode      | Generación de códigos QR                 |
| cors        | Permite peticiones desde el frontend     |

---

## Estructura del Proyecto

```text
mfa-practica/
│
├── node_modules/
├── package.json
├── package-lock.json
├── server.js
└── index.html
```

---

## Funcionamiento del Sistema

### 1. Generación del Secreto

El servidor genera un secreto único utilizando Speakeasy.

### 2. Generación del Código QR

Se crea un código QR asociado al secreto generado.

### 3. Registro en Authenticator

El usuario escanea el QR utilizando Google Authenticator o Microsoft Authenticator.

### 4. Generación del Token

La aplicación autenticadora genera automáticamente códigos temporales de 6 dígitos cada 30 segundos.

### 5. Validación

El usuario introduce el token en el frontend y el backend verifica si es válido.

---

## Ejecución del Proyecto

### Clonar repositorio

```bash
git clone https://github.com/USUARIO/mfa-practica.git
```

### Entrar al proyecto

```bash
cd mfa-practica
```

### Instalar dependencias

```bash
npm install
```

### Ejecutar servidor

```bash
node server.js
```

Salida esperada:

```text
Servidor MFA ejecutándose en http://localhost:4000
```

---

## Endpoints Disponibles

### Generar Secreto y QR

**GET**

```http
http://localhost:4000/generate
```

Respuesta:

```json
{
  "secret": "ABCDEF123456",
  "qr": "data:image/png;base64,..."
}
```

---

### Validar Token

**POST**

```http
http://localhost:4000/validate
```

Body:

```json
{
  "token": "123456"
}
```

Respuesta:

```json
{
  "valid": true
}
```

---

## Flujo de Uso

1. Ejecutar el servidor.
2. Abrir el frontend.
3. Generar el código QR.
4. Escanear el QR con Google Authenticator.
5. Obtener el código temporal.
6. Ingresar el token en el formulario.
7. Validar el token.
8. Visualizar el resultado.

---

## Evidencias de Funcionamiento

### Generación del QR

Agregar captura de pantalla donde se visualiza el código QR generado.

### Escaneo con Authenticator

Agregar captura de pantalla de la aplicación autenticadora mostrando el código.

### Validación Exitosa

Agregar captura de pantalla mostrando:

```text
✅ Token válido
```

### Validación Incorrecta

Agregar captura de pantalla mostrando:

```text
❌ Token inválido
```

---

## Resultados Obtenidos

Se logró implementar correctamente un sistema MFA basado en TOTP, permitiendo generar secretos seguros, registrarlos mediante códigos QR y validar tokens temporales generados por aplicaciones autenticadoras. El sistema demostró el funcionamiento de la autenticación de dos factores y la importancia de agregar una capa adicional de seguridad a los procesos de inicio de sesión.

---

## Conclusión

Durante esta práctica se desarrolló un sistema de autenticación multifactor utilizando códigos TOTP, integrando tecnologías de backend y frontend para simular un proceso real de verificación de identidad. Se comprendió cómo los códigos temporales son generados a partir de un secreto compartido y cómo pueden validarse de manera segura en el servidor.

Además, se observó la importancia de la autenticación de dos factores como medida de protección frente a accesos no autorizados, ya que incluso si una contraseña es comprometida, el usuario sigue necesitando un segundo factor para autenticarse. Esta experiencia permitió reforzar conocimientos sobre seguridad informática, servicios web y mecanismos modernos de autenticación utilizados en aplicaciones empresariales y plataformas digitales.
