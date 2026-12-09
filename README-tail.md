# Quedada · maqueta

Maqueta estática de **Quedada**, una web para jugar con amigos: creas una sala, compartes el código y esperáis a que entren todos.

Está hecha **solo con HTML y Tailwind CSS**, sin JavaScript propio. Para verla, abre [index.html](index.html) en el navegador: enlaza todas las pantallas y todos sus estados.

- Tailwind se carga por CDN, en la versión **3.4.17**.
- La configuración está en [js/tailwind.config.js](js/tailwind.config.js). Ahí están los colores, las fuentes, los tamaños y los componentes de la guía de estilos.

Este documento explica **todas las clases** que aparecen en los HTML del proyecto. Son 167 clases, agrupadas por tipo.

> Las clases marcadas con ★ **no existen en Tailwind**: son propias del proyecto y están definidas en `tailwind.config.js`.

---

## 1. Componentes propios ★

Están definidos en el plugin de `tailwind.config.js`. Se crearon para no repetir en cada página la misma lista larga de utilidades.

| Clase | Qué hace | Dónde se usa |
| --- | --- | --- |
| `btn-primario` ★ | Botón principal: fondo lima, texto oscuro y esquinas de 14px. Se aclara al pasar el ratón y se encoge un poco al pulsarlo. **Solo uno por pantalla.** | Entrar, Registrarme, Crear sala, Crear, Empezar partida |
| `btn-secundario` ★ | Botón secundario: fondo `superficie-alta` con borde `texto-suave`. | Unirse, Copiar código, Cancelar, Quedarme, Cambiar contraseña |
| `btn-peligro` ★ | Acción destructiva: texto rojo sin fondo y siempre con icono. Al pasar el ratón le sale un fondo rojo muy suave. | Salir de la sala, Cerrar sesión |
| `btn-peligro-lleno` ★ | Botón rojo con fondo. Solo se usa para confirmar dentro de un modal. | "Sí, salir", "Eliminar sala", "Eliminar usuario" |
| `btn-icono` ★ | Botón cuadrado de 40×40 px que solo lleva un icono. Siempre lleva `aria-label`. | Expulsar, eliminar amigo, agregar, ver y eliminar en el admin |
| `campo` ★ | Inputs y selects: ancho completo, fondo `superficie-alta` y borde `texto-suave`. Con el foco, el borde se pone lima; con `aria-invalid="true"`, rojo. | Todos los formularios |
| `etiqueta` ★ | Texto de 12px en mayúsculas, con letras separadas y color `texto-suave`. | `<label>` de formularios, cabeceras de tabla, "Código de sala" |
| `avatar` ★ | Círculo de 40px con las iniciales en el centro. El color de fondo se añade aparte (`bg-lima`, `bg-coral`…). | Jugadores, amigos, perfil |
| `alerta` ★ | Caja de mensaje: icono más texto, con borde y esquinas redondeadas. | Páginas de estado |
| `alerta-error` ★ | Le da a `alerta` el borde y el texto en rojo (`peligro`). | Errores de formulario |
| `alerta-ok` ★ | Le da a `alerta` el borde y el texto en lima. | `login-ok.html` |
| `alerta-info` ★ | Le da a `alerta` el borde y el texto en azul (`cielo`). | `usuario-correo-enviado.html` |

---

## 2. Colores ★

Los colores son tokens de la guía de estilos. Se usan con los prefijos `bg-` (fondo), `text-` (texto), `border-` (borde) y `ring-` (anillo).

| Token | Hex | Para qué |
| --- | --- | --- |
| `fondo` | #14121C | Fondo de toda la app |
| `superficie` | #1E1B29 | Tarjetas, paneles y barra inferior |
| `superficie-alta` | #2A2638 | Inputs, modales y botón secundario |
| `linea` | #4A4460 | Separadores (`<hr>` y filas de tabla) |
| `texto` | #F4F1EA | Texto principal |
| `texto-suave` | #A8A2B8 | Texto secundario y borde de los inputs |
| `lima` | #C6F432 | Acción principal y pestaña activa |
| `coral` | #FF6B4A | Anfitrión de la sala |
| `cielo` | #5CC8FF | Enlaces e información |
| `peligro` | #FF5C7A | Errores y borrar |

### Fondos

| Clase | Qué hace |
| --- | --- |
| `bg-fondo` | Fondo del `<body>`. |
| `bg-superficie` | Fondo de las tarjetas y de la barra inferior. |
| `bg-superficie-alta` | Fondo de los modales. |
| `bg-lima` · `bg-coral` · `bg-cielo` · `bg-texto` | Color de los avatares, para distinguir a cada persona. |
| `bg-black/70` | Negro al 70 % de opacidad: la capa oscura que queda detrás de un modal. El `/70` es la opacidad. |
| `hover:bg-peligro/10` | Al pasar el ratón, fondo rojo al 10 %. Se usa en los botones de expulsar y eliminar. |

### Texto

| Clase | Qué hace |
| --- | --- |
| `text-texto` | Texto principal (blanco roto). |
| `text-texto-suave` | Texto secundario (gris lila). |
| `text-lima` | Logo "Quedada", pestaña activa y "Añadido". |
| `text-coral` | Insignia de "Anfitrión". |
| `text-cielo` | Enlaces ("Regístrate", "Inicia sesión"). |
| `text-peligro` | Iconos de expulsar y eliminar. |
| `hover:text-texto` | Al pasar el ratón, el texto pasa de suave a principal (barra inferior, pestañas). |
| `hover:text-lima` | Al pasar el ratón, el texto se pone lima (enlaces del índice). |

### Bordes

| Clase | Qué hace |
| --- | --- |
| `border` | Borde de 1px por los cuatro lados. |
| `border-2` | Borde de 2px por los cuatro lados. |
| `border-t` | Borde de 1px solo arriba (barra inferior y filas de tabla). |
| `border-b-2` | Borde de 2px solo abajo (subrayado de las pestañas del admin). |
| `border-linea` | El borde usa el color `linea`. |
| `border-coral` | Borde coral (insignia de Anfitrión). |
| `border-lima` | Borde lima (pestaña activa). |
| `border-texto-suave` | Borde gris (hueco de "Esperando jugadores…"). |
| `border-transparent` | Borde invisible. Hace que la pestaña inactiva ocupe lo mismo que la activa y no "salte". |
| `border-dashed` | Borde discontinuo (hueco libre en la sala). |

### Anillos (`ring`)

Un *ring* es un contorno que se dibuja fuera del elemento, sin ocupar espacio.

| Clase | Qué hace |
| --- | --- |
| `ring-2` | Anillo de 2px. |
| `ring-coral` | Anillo coral: marca al anfitrión en la lista de jugadores. |
| `ring-superficie` | Anillo del color de la tarjeta. Separa los avatares que se solapan en las salas públicas. |
| `ring-offset-2` | Deja 2px de hueco entre el elemento y el anillo. |
| `ring-offset-superficie` | Ese hueco se pinta del color `superficie`. |

---

## 3. Tipografía

### Familias ★

| Clase | Fuente | Uso |
| --- | --- | --- |
| `font-display` | Bricolage Grotesque | Títulos y nombres de sala |
| `font-sans` | Rubik | Todo lo demás (va en el `<body>`) |
| `font-mono` | JetBrains Mono | Solo el código de sala (`K7PQ2M`) |

### Tamaños ★

Cada tamaño ya trae su interlineado. Algunos traen también su grosor.

| Clase | Tamaño | Uso |
| --- | --- | --- |
| `text-titulo-1` | 32px, negrita | Título principal de cada pantalla |
| `text-titulo-2` | 22px, negrita | Subtítulos, títulos de modal y logo pequeño |
| `text-cuerpo` | 16px | Texto normal (va en el `<body>`) |
| `text-cuerpo-sm` | 14px | Textos de ayuda, contadores y enlaces pequeños |
| `text-etiqueta` | 12px, seminegrita, letras separadas | Textos de la barra inferior y de la insignia de anfitrión |
| `text-codigo-sala` | 28px, negrita, letras muy separadas | El código de la sala |
| `text-[12px]` | 12px | Valor arbitrario (entre corchetes): las iniciales de los avatares pequeños de las salas públicas |

### Grosor, estilo y alineación

| Clase | Qué hace |
| --- | --- |
| `font-medium` | Grosor 500 (nombres en las listas). |
| `font-semibold` | Grosor 600 (enlaces y contadores). |
| `font-bold` | Grosor 700 (código de las salas públicas). |
| `uppercase` | Pasa el texto a MAYÚSCULAS. |
| `tracking-[0.2em]` | Separa las letras 0,2 em (los códigos de sala, para leerlos mejor). |
| `tabular-nums` | Todos los números ocupan lo mismo, así quedan alineados en columna (tabla del admin). |
| `text-left` · `text-center` · `text-right` | Alinea el texto a la izquierda, al centro o a la derecha. |
| `underline` | Subraya el texto. |
| `hover:underline` | Subraya solo al pasar el ratón. |
| `underline-offset-4` | Separa el subrayado 4px del texto. |
| `truncate` | Si el texto no cabe, lo corta con "…" en una sola línea. |
| `break-all` | Permite partir una palabra larga en cualquier punto (emails). |
| `antialiased` | Suaviza las letras en pantalla (va en el `<body>`). |
| `select-all` | Con un clic se selecciona todo el texto (el código de sala, para copiarlo). |

---

## 4. Maquetación (layout)

### Display

| Clase | Qué hace |
| --- | --- |
| `block` | Ocupa todo el ancho de la línea. |
| `flex` | Coloca los hijos en fila (o en columna, con `flex-col`). |
| `inline-flex` | Como `flex`, pero el elemento va en línea con el texto (botones, insignias). |
| `grid` | Activa CSS Grid. |
| `hidden` | Oculta el elemento (`display: none`). |
| `sr-only` | Oculta el elemento a la vista pero lo deja para los lectores de pantalla (label del buscador). |

### Flexbox y grid

| Clase | Qué hace |
| --- | --- |
| `flex-col` | Los hijos se colocan en columna. |
| `flex-wrap` | Si no caben, los hijos pasan a la línea siguiente. |
| `flex-1` | El elemento ocupa todo el espacio libre (el nombre en cada fila de la lista). |
| `shrink-0` | El elemento no se encoge aunque falte espacio (iconos y botones). |
| `items-center` | Centra los hijos en vertical. |
| `items-start` | Alinea los hijos arriba. |
| `justify-center` | Centra los hijos en horizontal. |
| `justify-between` | Pone un hijo en cada extremo y reparte el espacio entre ellos. |
| `justify-around` | Reparte el espacio alrededor de cada hijo (barra inferior). |
| `justify-end` | Lleva los hijos a la derecha (acciones de la tabla). |
| `self-center` | Solo ese hijo se centra ("Cancelar" en crear sala). |
| `self-start` | Solo ese hijo se alinea arriba (lápiz de editar perfil). |
| `grid-cols-2` | Grid de 2 columnas iguales (Nombre y Apellidos en el registro). |
| `gap-1` · `gap-2` · `gap-4` · `gap-6` | Espacio entre hijos: 4, 8, 16 y 24 px. |
| `gap-x-4` | Espacio horizontal de 16px entre hijos. |
| `gap-y-2` | Espacio vertical de 8px entre hijos. |
| `-space-x-2` | Margen negativo de 8px: los avatares de las salas públicas se solapan. |

### Posición

| Clase | Qué hace |
| --- | --- |
| `relative` | El elemento sirve de referencia para los `absolute` que tenga dentro. |
| `absolute` | Se coloca respecto al padre `relative` más cercano (el `#` del input de código y la flecha del select). |
| `fixed` | Se queda fijo en la pantalla aunque hagas scroll (barra inferior y modales). |
| `inset-0` | `top`, `right`, `bottom` y `left` a 0: ocupa toda la pantalla (fondo del modal). |
| `inset-x-0` | `left` y `right` a 0: ocupa todo el ancho (barra inferior). |
| `bottom-0` | Pegado abajo (barra inferior). |
| `top-1/2` | Su borde de arriba queda a la mitad de la altura del padre. |
| `-translate-y-1/2` | Se sube la mitad de su propia altura. Junto con `top-1/2`, lo centra en vertical. |
| `left-4` | A 16px de la izquierda (el `#` del input de código). |
| `right-3` | A 12px de la derecha (la flecha del select). |

### Tamaño

| Clase | Qué hace |
| --- | --- |
| `w-4 h-4` | 16×16 px (iconos de las alertas y botones pequeños). |
| `w-5 h-5` | 20×20 px (iconos normales). |
| `w-6 h-6` | 24×24 px (iconos de la barra inferior). |
| `w-8 h-8` | 32×32 px (avatares pequeños de las salas públicas). |
| `w-10 h-10` | 40×40 px (botón "+" de amigos). |
| `w-12 h-12` | 48×48 px (botón de buscar, a la altura del input). |
| `w-20 h-20` | 80×80 px (avatar grande del perfil). |
| `w-full` | Ancho 100 %. |
| `min-w-0` | Deja que un hijo de un flex se encoja. Sin esto, `truncate` no funciona. |
| `min-h-screen` | Como mínimo, la altura de la pantalla. |
| `max-w-sm` | Ancho máximo de 384px (modales). |
| `max-w-md` | Ancho máximo de 448px (contenido de todas las pantallas, pensadas para móvil). |
| `max-w-3xl` | Ancho máximo de 768px (panel de admin, para que quepa la tabla). |

### Desbordamiento

| Clase | Qué hace |
| --- | --- |
| `overflow-x-auto` | Si la tabla no cabe, aparece una barra de scroll horizontal en vez de romper la página. |

---

## 5. Espaciado

La guía usa una escala de **8px**: `2` = 8px, `4` = 16px, `6` = 24px, `8` = 32px. Cada unidad de Tailwind vale 4px.

- `p` es *padding*, el espacio de dentro. `m` es *margin*, el espacio de fuera.
- Las letras que siguen dicen el lado:

| Letra | Lado |
| --- | --- |
| `t` | arriba |
| `b` | abajo |
| `l` | izquierda |
| `r` | derecha |
| `x` | izquierda y derecha |
| `y` | arriba y abajo |

| Clase | Valor | Dónde |
| --- | --- | --- |
| `p-0` | 0 | Quita el padding de los botones solo icono |
| `p-6` | 24px | Interior de tarjetas y modales |
| `px-2` · `px-4` · `px-6` | 8 · 16 · 24 px a los lados | Celdas, botones y contenido de página |
| `py-1` · `py-2` · `py-8` | 4 · 8 · 32 px arriba y abajo | Insignia, filas y página |
| `pt-4` · `pt-8` | 16 · 32 px arriba | Pestañas y página |
| `pb-2` | 8px abajo | Pestañas y cabecera de tabla |
| `pb-32` | 128px abajo | Páginas con barra inferior, para que no tape el contenido |
| `pl-9` | 36px a la izquierda | Hueco para el `#` del input de código |
| `pr-10` | 40px a la derecha | Hueco para la flecha del select |
| `mx-auto` | margen automático a los lados | Centra el contenido en la pantalla |
| `my-6` | 24px arriba y abajo | Separador `<hr>` |
| `mt-0.5` · `mt-1` · `mt-2` · `mt-4` · `mt-6` · `mt-8` | 2 · 4 · 8 · 16 · 24 · 32 px arriba | Separación entre bloques |
| `mb-2` · `mb-4` · `mb-6` · `mb-8` | 8 · 16 · 24 · 32 px abajo | Separación entre bloques |
| `ml-2` | 8px a la izquierda | El "+3" junto a los avatares |

---

## 6. Formas

| Clase | Qué hace |
| --- | --- |
| `rounded-sm` ★ | Esquinas de 6px (inputs). |
| `rounded-md` ★ | Esquinas de 14px (tarjetas, modales y botones). |
| `rounded-pill` ★ | Esquinas totalmente redondas (avatares, insignias y botones en forma de píldora). |
| `appearance-none` | Quita el aspecto por defecto del `<select>` para poner la flecha propia. |

---

## 7. Animación ★

| Clase | Qué hace |
| --- | --- |
| `animate-pop` | Al aparecer, el elemento crece de 95 % a 100 % y pasa de invisible a visible en 180 ms. Se usa en las alertas, los modales, "Añadido" y "sin resultados". |

---

## 8. Interacción solo con CSS

Como no hay JavaScript, lo interactivo se hace con **variantes** de Tailwind. Una variante es un prefijo que aplica la clase solo cuando se cumple algo.

| Clase | Cuándo se aplica | Para qué |
| --- | --- | --- |
| `target:flex` | Cuando la URL termina en `#` + el id del elemento (pseudoclase `:target`) | Abrir los modales: el botón es `<a href="#modal-salir">` y el modal pasa de `hidden` a `flex`. Se cierra con `href="#"`. |
| `target:hidden` | Igual | Ocultar la fila de un jugador expulsado o de un amigo eliminado. |
| `group` | No hace nada por sí sola | Marca al padre para que los hijos reaccionen a su estado con `group-…`. |
| `group-target:hidden` | Cuando el padre `group` es el `:target` | Esconde el botón "+" al añadir un amigo. |
| `group-target:inline` | Igual | Muestra "Añadido" en su lugar. |
| `group-focus:hidden` | Cuando el padre `group` tiene el foco | Esconde "Copiar código" al pulsarlo. |
| `group-focus:inline` | Igual | Muestra "¡Copiado!" mientras el botón tiene el foco. |
| `hover:…` | Al pasar el ratón | Ver los `hover:` de las secciones de colores y tipografía. |
| `pointer-events-none` | Siempre | El elemento no recibe clics; los deja pasar al de debajo (el `#` y la flecha encima de los inputs). |