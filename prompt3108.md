Estoy migrando una web de WordPress (2016) a HTML estático, como sabes, lee el [CONTEXT.md](http://CONTEXT.md) para capturar el contexto. El sitio en general está bien, pero varias imágenes se ven mal representadas: deformadas, pixeladas o recortadas de forma incorrecta.

Tengo las fotos ORIGINALES (sin comprimir, resolución completa) en esta ruta fuera del proyecto: Y:\\WEB  
Esa carpeta puede tener subcarpetas.

Los nombres de archivo de las originales A VECES coinciden con los usados en  
el HTML (o son muy parecidos) y A VECES no tienen relación evidente de nombre  
— en ese caso habrá que emparejarlas por contenido/contexto, no solo por texto.

Quiero que trabajes PASO A PASO, mostrándome el resultado de cada paso antes  
de continuar al siguiente. No apliques cambios sin que yo confirme el Paso 3\.

PASO 1 — Inventario  
\- Lista todas las imágenes referenciadas en los .html del proyecto (ruta,  
  nombre de archivo, carpeta).  
\- Lista todas las imágenes disponibles en Y:\\WEB 
  (recursivamente), con su nombre, ruta y dimensiones reales (verifícalas,  
  no las asumas — usa una herramienta o comando para leerlas).

PASO 2 — Emparejamiento  
\- Para cada imagen usada en el HTML, intenta encontrar su original en  
  Y:\\WEB:  
  a) Primero por coincidencia exacta o parcial de nombre de archivo  
     (ignorando sufijos de WordPress como \-1024x791, \-150x150, etc.)  
  b) Si no hay coincidencia de nombre, dime que no la encontraste — NO  
     asignes una imagen "parecida" por tu cuenta sin decírmelo explícitamente.  
\- Dame el resultado en una tabla markdown con columnas:  
  img en HTML | ruta actual del src | original encontrado | ruta original |  
  dimensiones originales | nivel de confianza (alta/media/sin coincidencia)  
\- Separa aparte los "sin coincidencia" y los de confianza "media" para que  
  yo los revise y te confirme el emparejamiento correcto antes de seguir.

PASO 3 — Propuesta de corrección (solo para los emparejamientos confirmados)  
\- Para cada imagen confirmada, propón: nueva ruta de src (copiando o  
  referenciando el original), width/height reales a fijar en el HTML, y si  
  conviene generar variantes con srcset para responsive.  
\- No muevas ni sobrescribas ningún archivo todavía en este paso, solo  
  proponlo.

PASO 4 — Aplicación  
\- Solo tras mi confirmación: copia las imágenes originales confirmadas a la  
  carpeta de assets del proyecto (dime primero qué convención de carpeta  
  vas a usar, ej. /assets/img/), actualiza los \<img src\> correspondientes,  
  añade width/height reales y srcset donde tenga sentido.

PASO 5 — CSS de refuerzo  
\- Comprueba si existe \`img { max-width: 100%; height: auto; }\` en el CSS;  
  si no, propónmelo.  
\- Para imágenes en contenedores de tamaño fijo, propón \`object-fit: cover\`  
  y dime en qué selectores aplicarlo.

Reglas importantes:  
\- No inventes ni asumas dimensiones de ninguna imagen: verifícalas siempre.  
\- No emparejes automáticamente una foto "por contexto visual" y la des por  
  buena sin marcarla como confianza media/baja para que yo la revise.  
\- No toques contenido, texto ni estructura HTML ajena a las imágenes.

Empieza por el Paso 1\.  
