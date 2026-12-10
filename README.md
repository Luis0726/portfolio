# Portafolio — Luis Castro

Portafolio personal construido con Next.js (App Router), React, TypeScript y
Tailwind CSS.

## Stack

- [Next.js 16](https://nextjs.org) con App Router y Turbopack
- [React 19](https://react.dev)
- [TypeScript](https://www.typescriptlang.org)
- [Tailwind CSS 4](https://tailwindcss.com)
- [Motion](https://motion.dev) para las animaciones
- [Resend](https://resend.com) para el formulario de contacto
- pnpm

## Desarrollo

```bash
pnpm install
pnpm dev
```

La aplicación queda disponible en [http://localhost:3000](http://localhost:3000).

## Scripts

| Script       | Descripción                          |
| ------------ | ------------------------------------ |
| `pnpm dev`   | Servidor de desarrollo               |
| `pnpm build` | Build de producción                  |
| `pnpm start` | Sirve el build de producción         |
| `pnpm lint`  | Ejecuta ESLint                       |

## Estructura

```text
src/
├── app/                 # Layout, página principal y estilos globales
├── components/
│   └── sections/        # Secciones de la página
└── lib/
    └── site.ts          # Datos del sitio y enlaces sociales
```

Los datos personales y los enlaces sociales se editan en `src/lib/site.ts`.

## Formulario de contacto

El formulario usa un Server Action (`src/lib/actions/contact.ts`) que envía los
mensajes con Resend. El correo de destino nunca se expone en el cliente.

1. Crea una cuenta en [Resend](https://resend.com) y genera una API key.
2. Verifica el dominio o remitente que usarás en `CONTACT_FROM_EMAIL`.
3. Copia `.env.example` a `.env.local` y completa las variables:

```bash
cp .env.example .env.local
```

| Variable             | Descripción                                      |
| -------------------- | ------------------------------------------------ |
| `RESEND_API_KEY`     | API key de Resend                                |
| `CONTACT_TO_EMAIL`   | Correo que recibe los mensajes                   |
| `CONTACT_FROM_EMAIL` | Remitente verificado en Resend                   |

Sin estas variables el formulario muestra un aviso de que no está disponible.
