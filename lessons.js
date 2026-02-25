// Contenido de todas las lecciones
const lessonsData = {
    0: {
        title: "Lección 0: Configuración Básica",
        subtitle: "Aprende a crear la ventana de juego y el bucle principal",
        time: "10 minutos",
        difficulty: "Principiante",
        explanation: `
            <p>En esta lección aprenderás los fundamentos básicos para crear un juego con Pygame. Comenzaremos desde cero configurando todo lo necesario.</p>
            
            <h3>¿Qué aprenderás?</h3>
            <ul>
                <li><span class="keyword">import pygame</span> - Importar la librería Pygame</li>
                <li><span class="keyword">pygame.init()</span> - Inicializar Pygame</li>
                <li><span class="keyword">pygame.display.set_mode()</span> - Crear la ventana del juego</li>
                <li><span class="keyword">pygame.display.set_caption()</span> - Establecer el título de la ventana</li>
                <li><span class="keyword">pygame.display.set_icon()</span> - Configurar el icono</li>
                <li><span class="keyword">while running:</span> - Crear el bucle principal del juego</li>
                <li><span class="keyword">pygame.event.get()</span> - Manejar eventos del usuario</li>
            </ul>

            <h3>El Bucle Principal</h3>
            <p>El bucle principal es el corazón de cualquier juego. Es un ciclo infinito que:</p>
            <ul>
                <li>Maneja eventos (teclas, clicks, etc.)</li>
                <li>Actualiza la lógica del juego</li>
                <li>Dibuja todo en pantalla</li>
                <li>Mantiene el juego corriendo</li>
            </ul>

            <div class="code-preview">
                <code>
<span class="keyword">running</span> = <span class="keyword">True</span><br>
<span class="keyword">while</span> running:<br>
    &nbsp;&nbsp;<span class="comment"># Manejar eventos</span><br>
    &nbsp;&nbsp;<span class="keyword">for</span> event <span class="keyword">in</span> pygame.event.get():<br>
    &nbsp;&nbsp;&nbsp;&nbsp;<span class="keyword">if</span> event.type == pygame.QUIT:<br>
    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;running = <span class="keyword">False</span><br>
    <br>
    &nbsp;&nbsp;<span class="comment"># Actualizar pantalla</span><br>
    &nbsp;&nbsp;pygame.display.update()
                </code>
            </div>

            <h3>Próximos pasos</h3>
            <p>Una vez tengas la ventana funcionando, en la próxima lección añadiremos al jugador y su movimiento.</p>
        `,
        code: `"""
╔══════════════════════════════════════════════════════════════╗
║  🎮 LECCIÓN 0: CONFIGURACIÓN BÁSICA                          ║
║  ==========================================================  ║
║  En esta lección aprenderás:                                 ║
║  ✅ Crear una ventana de juego con Pygame                    ║
║  ✅ Configurar el título y el icono                           ║
║  ✅ Crear el bucle principal del juego                       ║
║  ✅ Entender el ciclo de eventos de Pygame                   ║
╚══════════════════════════════════════════════════════════════╝

➡️  SIGUIENTE: leccion_1_jugador.py
"""

import pygame

# Inicializar Pygame
pygame.init()

# Crear la pantalla (800x600 píxeles)
screen = pygame.display.set_mode((800, 600))

# Configurar título de la ventana
pygame.display.set_caption("Bekenrey - Lección 0")

# Icono del juego (descomenta si tienes el archivo icon.png)
# icon = pygame.image.load('assets/icon.png')
# pygame.display.set_icon(icon)

# Colores para usar en esta lección
WHITE = (255, 255, 255)
BLACK = (0, 0, 0)
BLUE = (0, 100, 255)

# Fuente para texto
font = pygame.font.Font(None, 48)
small_font = pygame.font.Font(None, 24)

# Textos a mostrar
title_text = font.render("Bekenrey - Tutorial", True, BLUE)
lesson_text = small_font.render("Lección 0: Configuración Básica", True, WHITE)
next_text = small_font.render("➡️ Siguiente: leccion_1_jugador.py", True, WHITE)

# Bucle principal del juego
running = True
while running:
    # Manejar eventos
    for event in pygame.event.get():
        # Si el usuario cierra la ventana
        if event.type == pygame.QUIT:
            running = False
        
        # Si se presiona ESC, salir
        if event.type == pygame.KEYDOWN:
            if event.key == pygame.K_ESCAPE:
                running = False
    
    # Rellenar la pantalla con color negro
    screen.fill(BLACK)
    
    # Dibujar texto en pantalla
    screen.blit(title_text, (200, 200))
    screen.blit(lesson_text, (280, 280))
    screen.blit(next_text, (220, 350))
    
    # Actualizar la pantalla
    pygame.display.update()

# Salir de Pygame cuando termina el bucle
pygame.quit()`,
        filename: "leccion_0_setup.py",
        tips: [
            "Asegúrate de tener Pygame instalado: <code>pip install pygame</code>",
            "El tamaño de la ventana es 800x600 píxeles",
            "Presiona ESC para cerrar el juego",
            "Experimenta cambiando el color de fondo"
        ]
    },
    
    1: {
        title: "Lección 1: Movimiento del Jugador",
        subtitle: "Crea y controla al jugador usando las teclas de flecha",
        time: "15 minutos",
        difficulty: "Principiante",
        explanation: `
            <p>Ahora vamos a añadir al jugador y permitir que se mueva usando las teclas de flecha.</p>
            
            <h3>Conceptos clave:</h3>
            <ul>
                <li><span class="keyword">pygame.image.load()</span> - Cargar imágenes</li>
                <li><span class="keyword">screen.blit()</span> - Dibujar en pantalla</li>
                <li><span class="keyword">pygame.KEYDOWN</span> - Detectar teclas presionadas</li>
                <li><span class="keyword">pygame.K_LEFT / pygame.K_RIGHT</span> - Teclas específicas</li>
                <li>Límites de pantalla para evitar que el jugador salga</li>
            </ul>

            <h3>Función del Jugador</h3>
            <p>La función <code>player(x, y)</code> se encarga de dibujar al jugador en la posición especificada:</p>
            
            <div class="code-preview">
                <code>
<span class="keyword">def</span> <span class="function">player</span>(x, y):<br>
    &nbsp;&nbsp;screen.blit(playerImg, (x, y))
                </code>
            </div>

            <h3>Control del Movimiento</h3>
            <p>Usamos <code>playerX_change</code> para controlar la velocidad y dirección del movimiento:</p>
            <ul>
                <li><code>-5</code> = Mover a la izquierda</li>
                <li><code>5</code> = Mover a la derecha</li>
                <li><code>0</code> = Detenerse</li>
            </ul>
        `,
        code: `"""
╔══════════════════════════════════════════════════════════════╗
║  🎮 LECCIÓN 1: MOVIMIENTO DEL JUGADOR                        ║
║  ==========================================================  ║
║  En esta lección aprenderás:                                 ║
║  ✅ Cargar una imagen del jugador                            ║
║  ✅ Mostrar el jugador en pantalla                           ║
║  ✅ Mover el jugador con teclas (flechas izq/der)            ║
║  ✅ Mantener al jugador dentro de los límites                ║
╚══════════════════════════════════════════════════════════════╝

➡️  ANTERIOR: leccion_0_setup.py
➡️  SIGUIENTE: leccion_2_disparo.py
"""

import pygame

pygame.init()

# Configuración de pantalla
screen = pygame.display.set_mode((800, 600))
pygame.display.set_caption("Bekenrey - Lección 1")

# Cargar imagen del jugador
# ⚠️ Si no tienes la imagen, usa un cuadrado de color
try:
    playerImg = pygame.image.load('assets/player.png')
except:
    # Crear superficie de jugador si no hay imagen
    playerImg = pygame.Surface((64, 64))
    playerImg.fill((0, 255, 0))  # Verde

# Posición inicial del jugador
playerX = 370  # Centrado horizontalmente
playerY = 520  # Cerca de la parte inferior
playerX_change = 0  # Velocidad de movimiento

# Colores
WHITE = (255, 255, 255)
BLACK = (0, 0, 0)
GRAY = (100, 100, 100)

# Fuente
font = pygame.font.Font(None, 24)
instructions = [
    "Lección 1: Movimiento del Jugador",
    "Usa ← y → para moverte",
    "Presiona ESC para salir",
    "",
    "➡️ Siguiente: leccion_2_disparo.py"
]

def player(x, y):
    """Función para dibujar al jugador en pantalla"""
    screen.blit(playerImg, (x, y))

# Bucle principal
running = True
while running:
    # Manejar eventos
    for event in pygame.event.get():
        if event.type == pygame.QUIT:
            running = False
        
        # Detectar teclas presionadas
        if event.type == pygame.KEYDOWN:
            if event.key == pygame.K_LEFT:
                playerX_change = -5  # Mover a la izquierda
            if event.key == pygame.K_RIGHT:
                playerX_change = 5   # Mover a la derecha
            if event.key == pygame.K_ESCAPE:
                running = False
        
        # Detectar cuando se suelta la tecla
        if event.type == pygame.KEYUP:
            if event.key == pygame.K_LEFT or event.key == pygame.K_RIGHT:
                playerX_change = 0  # Detener el movimiento
    
    # Actualizar posición del jugador
    playerX += playerX_change
    
    # Mantener al jugador dentro de los límites
    if playerX <= 0:
        playerX = 0
    elif playerX >= 736:  # 800 - 64 (ancho del jugador)
        playerX = 736
    
    # Dibujar en pantalla
    screen.fill(BLACK)
    
    # Dibujar cuadrícula de referencia (opcional)
    for i in range(0, 801, 80):
        pygame.draw.line(screen, GRAY, (i, 0), (i, 600), 1)
    for i in range(0, 601, 60):
        pygame.draw.line(screen, GRAY, (0, i), (800, i), 1)
    
    # Dibujar jugador
    player(playerX, playerY)
    
    # Mostrar instrucciones
    for i, text in enumerate(instructions):
        text_surface = font.render(text, True, WHITE)
        screen.blit(text_surface, (20, 20 + i * 30))
    
    # Actualizar pantalla
    pygame.display.update()

pygame.quit()`,
        filename: "leccion_1_jugador.py",
        tips: [
            "La posición X=370 centra al jugador en pantalla",
            "El ancho del jugador es 64px, por eso el límite es 736 (800-64)",
            "Prueba cambiar playerX_change a diferentes valores para ajustar la velocidad"
        ]
    },
    
    // Lecciones 2-8 seguirían el mismo patrón
    // Por brevedad, mostraré solo las estructuras básicas
    
    2: {
    title: "Lección 2: Sistema de Disparo",
    subtitle: "Implementa el sistema de disparo del jugador",
    time: "15 minutos",
    difficulty: "Principiante",
    explanation: `
        <p>¡Bienvenido a la lección sobre el sistema de disparo! En esta lección aprenderás a implementar un sistema de disparo funcional para tu nave espacial.</p>
        
        <h3>🎯 ¿Qué es un Sistema de Disparo?</h3>
        <p>Un sistema de disparo permite al jugador lanzar proyectiles para eliminar enemigos. Es uno de los elementos más importantes en juegos de acción como Space Invaders.</p>
        
        <h3>🔑 Conceptos Clave:</h3>
        
        <h4>1. Estados de la Bala</h4>
        <p>Las balas tienen dos estados principales:</p>
        <ul>
            <li><strong>"ready"</strong> - La bala está lista para ser disparada (invisible)</li>
            <li><strong>"fire"</strong> - La bala está en movimiento (visible en pantalla)</li>
        </ul>
        
        <div class="code-preview">
            <code>
<span class="keyword">bullet_state</span> = <span class="string">"ready"</span>  <span class="comment"># Estado inicial</span><br>
<br>
<span class="keyword">if</span> bullet_state == <span class="string">"ready"</span>:<br>
    &nbsp;&nbsp;fire_bullet(bulletX, bulletY)  <span class="comment"># Disparar</span><br>
    &nbsp;&nbsp;bullet_state = <span class="string">"fire"</span>  <span class="comment"># Cambiar estado</span>
            </code>
        </div>
        
        <h4>2. Posición de la Bala</h4>
        <p>La bala debe aparecer en la posición del jugador cuando se dispara:</p>
        <ul>
            <li><code>bulletX = playerX</code> - La bala toma la posición X del jugador</li>
            <li><code>bulletY = 480</code> - Posición inicial en Y (cerca del jugador)</li>
        </ul>
        
        <h4>3. Movimiento de la Bala</h4>
        <p>La bala se mueve hacia arriba restando a su coordenada Y:</p>
        <div class="code-preview">
            <code>
<span class="keyword">if</span> bullet_state == <span class="string">"fire"</span>:<br>
    &nbsp;&nbsp;fire_bullet(bulletX, bulletY)<br>
    &nbsp;&nbsp;bulletY -= bulletY_change  <span class="comment"># Mover hacia arriba</span><br>
<br>
<span class="keyword">if</span> bulletY &lt;= 0:  <span class="comment"># Si sale de pantalla</span><br>
    &nbsp;&nbsp;bulletY = 480<br>
    &nbsp;&nbsp;bullet_state = <span class="string">"ready"</span>  <span class="comment"># Resetear</span>
            </code>
        </div>
        
        <h4>4. Disparo con Teclado</h4>
        <p>El disparo se activa cuando el jugador presiona la barra espaciadora:</p>
        <div class="code-preview">
            <code>
<span class="keyword">if</span> event.type == pygame.KEYDOWN:<br>
    &nbsp;&nbsp;<span class="keyword">if</span> event.key == pygame.K_SPACE:<br>
    &nbsp;&nbsp;&nbsp;&nbsp;<span class="keyword">if</span> bullet_state == <span class="string">"ready"</span>:<br>
    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;bulletX = playerX<br>
    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;fire_bullet(bulletX, bulletY)
            </code>
        </div>
        
        <h3>🎨 La Función fire_bullet()</h3>
        <p>Esta función se encarga de mostrar la bala en pantalla y cambiar su estado:</p>
        
        <div class="code-preview">
            <code>
<span class="keyword">def</span> <span class="function">fire_bullet</span>(x, y):<br>
    &nbsp;&nbsp;<span class="keyword">global</span> bullet_state<br>
    &nbsp;&nbsp;bullet_state = <span class="string">"fire"</span><br>
    &nbsp;&nbsp;screen.blit(bulletImg, (x + 16, y + 10))
            </code>
        </div>
        
        <p><strong>Nota:</strong> Usamos <code>x + 16, y + 10</code> para centrar la bala en la nave (asumiendo que la nave es 64x64 y la bala es 32x32).</p>
        
        <h3>💡 ¿Por qué usar estados?</h3>
        <p>El sistema de estados es crucial porque:</p>
        <ul>
            <li>Evita que el jugador dispare múltiples balas a la vez (por ahora)</li>
            <li>Permite controlar cuándo la bala está activa o inactiva</li>
            <li>Optimiza el rendimiento del juego</li>
        </ul>
        
        <h3>🚀 Próximos Pasos</h3>
        <p>En la próxima lección aprenderás a crear enemigos que se mueven por la pantalla. ¡Prepárate para la acción!</p>
        
        <div style="background: rgba(245, 158, 11, 0.2); padding: 15px; border-radius: 8px; margin-top: 20px;">
            <h4 style="color: var(--warning); margin-bottom: 10px;">⚠️ Importante:</h4>
            <p>Recuerda que en Python, para comparar strings debes usar <code>==</code> en lugar de <code>is</code>. Aunque <code>is</code> puede funcionar en algunos casos, <code>==</code> es la forma correcta y recomendada.</p>
            <div class="code-preview">
                <code>
<span class="comment"># ✅ Correcto</span><br>
<span class="keyword">if</span> bullet_state == <span class="string">"ready"</span>:<br>
<br>
<span class="comment"># ⚠️ No recomendado</span><br>
<span class="keyword">if</span> bullet_state <span style="color: #f44336;">is</span> <span class="string">"ready"</span>:
                </code>
            </div>
        </div>
    `,
    code: `"""
╔══════════════════════════════════════════════════════════════╗
║  🎮 LECCIÓN 2: SISTEMA DE DISPARO                            ║
║  ==========================================================  ║
║  En esta lección aprenderás:                                 ║
║  ✅ Crear estados para la bala ("ready" y "fire")            ║
║  ✅ Disparar con la barra espaciadora                        ║
║  ✅ Mover la bala hacia arriba                               ║
║  ✅ Resetear la bala cuando sale de pantalla                 ║
╚══════════════════════════════════════════════════════════════╝

➡️  ANTERIOR: leccion_1_jugador.py
➡️  SIGUIENTE: leccion_3_enemigos.py
"""

import pygame

pygame.init()

# Configuración de pantalla
screen = pygame.display.set_mode((800, 600))
pygame.display.set_caption("Bekenrey - Lección 2")

# Cargar imágenes
try:
    playerImg = pygame.image.load('assets/player.png')
except:
    # Crear jugador si no hay imagen
    playerImg = pygame.Surface((64, 64))
    playerImg.fill((0, 255, 0))  # Verde brillante

try:
    bulletImg = pygame.image.load('assets/bullet.png')
except:
    # Crear bala si no hay imagen
    bulletImg = pygame.Surface((8, 32))
    bulletImg.fill((255, 255, 0))  # Amarillo

# Jugador
playerX = 370  # Posición inicial X (centrado)
playerY = 520  # Posición inicial Y (cerca del fondo)
playerX_change = 0  # Velocidad de movimiento

# Bala - Sistema de disparo
bulletX = 0  # Posición X de la bala (se actualizará al disparar)
bulletY = 480  # Posición Y inicial (cerca del jugador)
bulletY_change = 10  # Velocidad de la bala (hacia arriba)
bullet_state = "ready"  # Estado de la bala: "ready" o "fire"

# Colores para texto y elementos
WHITE = (255, 255, 255)
BLACK = (0, 0, 0)
GRAY = (150, 150, 150)
YELLOW = (255, 255, 0)

# Fuente para instrucciones
font = pygame.font.Font(None, 24)
small_font = pygame.font.Font(None, 20)

# Instrucciones a mostrar en pantalla
instructions = [
    "Lección 2: Sistema de Disparo",
    "← → para moverse | ESPACIO para disparar",
    "",
    "Estado de bala: " + bullet_state,
    "Posición Y: " + str(bulletY),
    "",
    "➡️ Siguiente: leccion_3_enemigos.py"
]

def player(x, y):
    """
    Dibuja al jugador en la pantalla.
    
    Args:
        x (int): Posición X del jugador
        y (int): Posición Y del jugador
    """
    screen.blit(playerImg, (x, y))

def fire_bullet(x, y):
    """
    Dispara una bala desde la posición especificada.
    
    Esta función:
    1. Cambia el estado de la bala a "fire"
    2. Dibuja la bala en pantalla en la posición (x, y)
    3. Centra la bala en la nave (x + 28 para centrar)
    
    Args:
        x (int): Posición X donde disparar
        y (int): Posición Y donde disparar
    """
    global bullet_state
    bullet_state = "fire"
    # x + 28 centra la bala (64px nave / 2 - 8px bala / 2 = 28)
    screen.blit(bulletImg, (x + 28, y + 10))

# Bucle principal del juego
running = True
while running:
    # Limpiar pantalla con color negro
    screen.fill(BLACK)
    
    # Manejar eventos del usuario
    for event in pygame.event.get():
        # Cerrar ventana
        if event.type == pygame.QUIT:
            running = False
        
        # Tecla presionada
        if event.type == pygame.KEYDOWN:
            # Mover a la izquierda
            if event.key == pygame.K_LEFT:
                playerX_change = -5
            
            # Mover a la derecha
            if event.key == pygame.K_RIGHT:
                playerX_change = 5
            
            # Disparar con barra espaciadora
            if event.key == pygame.K_SPACE:
                # Solo disparar si la bala está lista
                if bullet_state == "ready":
                    # Posicionar bala en el jugador
                    bulletX = playerX
                    # Disparar
                    fire_bullet(bulletX, bulletY)
            
            # Salir con ESC
            if event.key == pygame.K_ESCAPE:
                running = False
        
        # Tecla liberada
        if event.type == pygame.KEYUP:
            # Detener movimiento si se suelta izquierda o derecha
            if event.key == pygame.K_LEFT or event.key == pygame.K_RIGHT:
                playerX_change = 0
    
    # Actualizar posición del jugador
    playerX += playerX_change
    
    # Mantener al jugador dentro de los límites de pantalla
    if playerX <= 0:
        playerX = 0
    elif playerX >= 736:  # 800 - 64 (ancho del jugador)
        playerX = 736
    
    # Movimiento de la bala
    if bullet_state == "fire":
        # Dibujar la bala en su posición actual
        fire_bullet(bulletX, bulletY)
        # Mover la bala hacia arriba (restar Y)
        bulletY -= bulletY_change
        
        # Si la bala sale de la pantalla por arriba
        if bulletY <= 0:
            # Resetear posición Y
            bulletY = 480
            # Cambiar estado a "ready" (lista para disparar de nuevo)
            bullet_state = "ready"
    
    # Actualizar texto de estado para mostrar información en tiempo real
    instructions[3] = f"Estado de bala: {bullet_state}"
    instructions[4] = f"Posición Y: {bulletY}"
    
    # Dibujar jugador
    player(playerX, playerY)
    
    # Mostrar instrucciones en pantalla
    for i, text in enumerate(instructions):
        # Renderizar texto
        text_surface = font.render(text, True, WHITE)
        # Dibujar texto en posición (20, 20 + i * 30)
        screen.blit(text_surface, (20, 20 + i * 30))
    
    # Dibujar información adicional sobre el sistema de disparo
    info_text = [
        "Sistema de Disparo:",
        "- Presiona ESPACIO para disparar",
        "- La bala viaja hacia arriba",
        "- Solo puedes disparar una bala a la vez",
        "- La bala se resetea al salir de pantalla"
    ]
    
    for i, text in enumerate(info_text):
        text_surface = small_font.render(text, True, GRAY)
        screen.blit(text_surface, (20, 180 + i * 25))
    
    # Actualizar pantalla (mostrar todos los cambios)
    pygame.display.update()

# Salir de Pygame cuando termina el juego
pygame.quit()
`,
    filename: "leccion_2_disparo.py",
    tips: [
        "La bala se mueve restando a su coordenada Y: <code>bulletY -= bulletY_change</code>",
        "Usa <code>==</code> para comparar strings, no <code>is</code> (PEP 8)",
        "El valor <code>x + 28</code> centra la bala en la nave (64px/2 - 8px/2)",
        "Prueba cambiar <code>bulletY_change</code> a 20 para hacer la bala más rápida",
        "Puedes disparar múltiples veces seguidas, pero solo verás una bala a la vez"
    ]
},
    
    3: {
    title: "Lección 3: Enemigos Básicos",
    subtitle: "Añade enemigos que se mueven por la pantalla",
    time: "20 minutos",
    difficulty: "Intermedio",
    explanation: `
        <p>¡Bienvenido a la lección sobre enemigos! Ahora que tienes un jugador que puede moverse y disparar, es momento de añadir los enemigos que harán el juego desafiante y divertido.</p>
        
        <h3>🎯 ¿Por qué usar Listas para Enemigos?</h3>
        <p>En lugar de crear variables individuales para cada enemigo (enemy1X, enemy2X, enemy3X...), usamos <strong>listas</strong> para manejar múltiples enemigos de forma eficiente.</p>
        
        <div class="code-preview">
            <code>
<span class="comment"># ❌ Forma incorrecta (repetitiva)</span><br>
enemy1X = 100<br>
enemy2X = 200<br>
enemy3X = 300<br>
<br>
<span class="comment"># ✅ Forma correcta (usando listas)</span><br>
enemyX = []<br>
enemyX.append(100)<br>
enemyX.append(200)<br>
enemyX.append(300)<br>
<br>
<span class="comment"># O mejor aún, con bucle:</span><br>
<span class="keyword">for</span> i <span class="keyword">in</span> range(6):<br>
    &nbsp;&nbsp;enemyX.append(random.randint(0, 736))
            </code>
        </div>
        
        <h3>🔑 Conceptos Clave:</h3>
        
        <h4>1. Creación de Enemigos con Bucle</h4>
        <p>Usamos un bucle <code>for</code> para crear múltiples enemigos de forma automática:</p>
        
        <div class="code-preview">
            <code>
num_of_enemies = 6  <span class="comment"># Número de enemigos</span><br>
<br>
<span class="keyword">for</span> i <span class="keyword">in</span> range(num_of_enemies):<br>
    &nbsp;&nbsp;enemyImg.append(pygame.image.load('enemigo.png'))<br>
    &nbsp;&nbsp;enemyX.append(random.randint(0, 736))  <span class="comment"># Posición X aleatoria</span><br>
    &nbsp;&nbsp;enemyY.append(random.randint(50, 150))  <span class="comment"># Posición Y aleatoria</span><br>
    &nbsp;&nbsp;enemyX_change.append(4)  <span class="comment"># Velocidad horizontal</span><br>
    &nbsp;&nbsp;enemyY_change.append(40)  <span class="comment"># Cuánto bajan al tocar borde</span>
            </code>
        </div>
        
        <h4>2. Movimiento Horizontal</h4>
        <p>Los enemigos se mueven de izquierda a derecha continuamente:</p>
        
        <div class="code-preview">
            <code>
<span class="keyword">for</span> i <span class="keyword">in</span> range(num_of_enemies):<br>
    &nbsp;&nbsp;enemyX[i] += enemyX_change[i]  <span class="comment"># Mover enemigo</span><br>
    <br>
    &nbsp;&nbsp;<span class="comment"># Si toca el borde izquierdo</span><br>
    &nbsp;&nbsp;<span class="keyword">if</span> enemyX[i] &lt;= 0:<br>
    &nbsp;&nbsp;&nbsp;&nbsp;enemyX_change[i] = 4  <span class="comment"># Cambiar dirección a derecha</span><br>
    &nbsp;&nbsp;&nbsp;&nbsp;enemyY[i] += enemyY_change[i]  <span class="comment"># Bajar una fila</span><br>
    <br>
    &nbsp;&nbsp;<span class="comment"># Si toca el borde derecho</span><br>
    &nbsp;&nbsp;<span class="keyword">elif</span> enemyX[i] &gt;= 736:<br>
    &nbsp;&nbsp;&nbsp;&nbsp;enemyX_change[i] = -4  <span class="comment"># Cambiar dirección a izquierda</span><br>
    &nbsp;&nbsp;&nbsp;&nbsp;enemyY[i] += enemyY_change[i]  <span class="comment"># Bajar una fila</span>
            </code>
        </div>
        
        <h4>3. La Función random.randint()</h4>
        <p>Esta función genera números aleatorios para posicionar los enemigos de forma diferente cada vez:</p>
        
        <div class="code-preview">
            <code>
<span class="keyword">import</span> random<br>
<br>
<span class="comment"># Genera un número entre 0 y 736</span><br>
x = random.randint(0, 736)<br>
<br>
<span class="comment"># Genera un número entre 50 y 150</span><br>
y = random.randint(50, 150)
            </code>
        </div>
        
        <h4>4. Dibujar Múltiples Enemigos</h4>
        <p>Usamos la misma función <code>enemy()</code> para todos los enemigos, pasando el índice:</p>
        
        <div class="code-preview">
            <code>
<span class="keyword">def</span> <span class="function">enemy</span>(x, y, i):<br>
    &nbsp;&nbsp;screen.blit(enemyImg[i], (x, y))<br>
<br>
<span class="comment"># En el bucle principal:</span><br>
<span class="keyword">for</span> i <span class="keyword">in</span> range(num_of_enemies):<br>
    &nbsp;&nbsp;enemy(enemyX[i], enemyY[i], i)
            </code>
        </div>
        
        <h3>🎨 Comportamiento de los Enemigos</h3>
        
        <h4>Ciclo de Movimiento:</h4>
        <ol>
            <li>Los enemigos se mueven horizontalmente a una velocidad constante</li>
            <li>Cuando tocan el borde izquierdo, cambian dirección a la derecha</li>
            <li>Cuando tocan el borde derecho, cambian dirección a la izquierda</li>
            <li>Cada vez que tocan un borde, bajan 40 píxeles</li>
            <li>Este patrón se repite indefinidamente</li>
        </ol>
        
        <div style="background: rgba(102, 102, 241, 0.2); padding: 15px; border-radius: 8px; margin: 20px 0;">
            <h4 style="color: var(--primary); margin-bottom: 10px;">💡 Patrón de Movimiento:</h4>
            <p><strong>Izquierda → Derecha → Bajar → Derecha → Izquierda → Bajar → Repetir</strong></p>
        </div>
        
        <h3>📊 Estructura de Datos</h3>
        <p>Cada enemigo tiene 5 atributos almacenados en listas separadas:</p>
        <ul>
            <li><code>enemyImg[]</code> - La imagen del enemigo</li>
            <li><code>enemyX[]</code> - Posición X actual</li>
            <li><code>enemyY[]</code> - Posición Y actual</li>
            <li><code>enemyX_change[]</code> - Velocidad y dirección en X</li>
            <li><code>enemyY_change[]</code> - Cuánto bajan al tocar borde</li>
        </ul>
        
        <h3>🚀 Próximos Pasos</h3>
        <p>En la próxima lección aprenderás a detectar colisiones entre las balas y los enemigos, y crearás un sistema de puntuación. ¡Prepárate para la acción real!</p>
        
        <div style="background: rgba(245, 158, 11, 0.2); padding: 15px; border-radius: 8px; margin-top: 20px;">
            <h4 style="color: var(--warning); margin-bottom: 10px;">⚠️ Importante:</h4>
            <p>Recuerda que los índices en Python empiezan en 0. Si tienes 6 enemigos, sus índices son: 0, 1, 2, 3, 4, 5.</p>
        </div>
    `,
    code: `"""
╔══════════════════════════════════════════════════════════════╗
║  🎮 LECCIÓN 3: ENEMIGOS BÁSICOS                              ║
║  ==========================================================  ║
║  En esta lección aprenderás:                                 ║
║  ✅ Crear múltiples enemigos usando listas                   ║
║  ✅ Hacer que los enemigos se muevan horizontalmente         ║
║  ✅ Hacer que los enemigos bajen al tocar los bordes         ║
║  ✅ Usar random para posicionar enemigos aleatoriamente      ║
╚══════════════════════════════════════════════════════════════╝

➡️  ANTERIOR: leccion_2_disparo.py
➡️  SIGUIENTE: leccion_4_colisiones.py
"""

import pygame
import random

pygame.init()

# Configuración de pantalla
screen = pygame.display.set_mode((800, 600))
pygame.display.set_caption("Bekenrey - Lección 3")

# Cargar imágenes
try:
    playerImg = pygame.image.load('assets/player.png')
except:
    playerImg = pygame.Surface((64, 64))
    playerImg.fill((0, 255, 0))  # Verde

try:
    enemyImg = pygame.image.load('assets/enemigo.png')
except:
    enemyImg = pygame.Surface((64, 64))
    enemyImg.fill((255, 0, 0))  # Rojo

try:
    bulletImg = pygame.image.load('assets/bullet.png')
except:
    bulletImg = pygame.Surface((8, 32))
    bulletImg.fill((255, 255, 0))  # Amarillo

# Jugador
playerX = 370
playerY = 520
playerX_change = 0

# Bala
bulletX = 0
bulletY = 480
bulletY_change = 10
bullet_state = "ready"

# Enemigos - USANDO LISTAS PARA MÚLTIPLES ENEMIGOS
num_of_enemies = 6  # Número total de enemigos

# Listas para almacenar los atributos de cada enemigo
enemyX = []          # Posición X de cada enemigo
enemyY = []          # Posición Y de cada enemigo
enemyX_change = []   # Velocidad/dirección en X
enemyY_change = []   # Cuánto bajan al tocar borde

print(f"Creando {num_of_enemies} enemigos...")

# Bucle para crear todos los enemigos
for i in range(num_of_enemies):
    # Añadir imagen (misma para todos)
    enemyX.append(random.randint(0, 736))      # Posición X aleatoria (0-736)
    enemyY.append(random.randint(50, 150))     # Posición Y aleatoria (50-150)
    enemyX_change.append(4)                    # Velocidad inicial: 4px/derecha
    enemyY_change.append(40)                   # Bajar 40px al tocar borde
    
    print(f"Enemigo {i}: Posición ({enemyX[i]}, {enemyY[i]})")

# Colores
WHITE = (255, 255, 255)
BLACK = (0, 0, 0)
GRAY = (150, 150, 150)
RED = (255, 50, 50)

# Fuente para instrucciones
font = pygame.font.Font(None, 24)
small_font = pygame.font.Font(None, 20)

# Instrucciones a mostrar
instructions = [
    "Lección 3: Enemigos Básicos",
    f"Número de enemigos: {num_of_enemies}",
    "← → para moverse | ESPACIO para disparar",
    "",
    "➡️ Siguiente: leccion_4_colisiones.py"
]

def player(x, y):
    """Dibuja al jugador en pantalla"""
    screen.blit(playerImg, (x, y))

def enemy(x, y, i):
    """
    Dibuja un enemigo en pantalla.
    
    Args:
        x (int): Posición X
        y (int): Posición Y
        i (int): Índice del enemigo en las listas
    """
    screen.blit(enemyImg, (x, y))

def fire_bullet(x, y):
    """Dispara una bala"""
    global bullet_state
    bullet_state = "fire"
    screen.blit(bulletImg, (x + 28, y + 10))

# Bucle principal del juego
running = True
frame_count = 0

while running:
    screen.fill(BLACK)
    
    # Manejar eventos
    for event in pygame.event.get():
        if event.type == pygame.QUIT:
            running = False
        
        if event.type == pygame.KEYDOWN:
            if event.key == pygame.K_LEFT:
                playerX_change = -5
            if event.key == pygame.K_RIGHT:
                playerX_change = 5
            if event.key == pygame.K_SPACE:
                if bullet_state == "ready":
                    bulletX = playerX
                    fire_bullet(bulletX, bulletY)
            if event.key == pygame.K_ESCAPE:
                running = False
        
        if event.type == pygame.KEYUP:
            if event.key == pygame.K_LEFT or event.key == pygame.K_RIGHT:
                playerX_change = 0
    
    # Movimiento del jugador
    playerX += playerX_change
    playerX = max(0, min(playerX, 736))
    
    # MOVIMIENTO DE LOS ENEMIGOS
    for i in range(num_of_enemies):
        # Mover enemigo horizontalmente
        enemyX[i] += enemyX_change[i]
        
        # REBOTE EN LOS BORDES
        # Si toca el borde izquierdo (x <= 0)
        if enemyX[i] <= 0:
            enemyX_change[i] = 4      # Cambiar dirección a derecha
            enemyY[i] += enemyY_change[i]  # Bajar 40 píxeles
        
        # Si toca el borde derecho (x >= 736)
        elif enemyX[i] >= 736:
            enemyX_change[i] = -4     # Cambiar dirección a izquierda
            enemyY[i] += enemyY_change[i]  # Bajar 40 píxeles
        
        # Dibujar enemigo
        enemy(enemyX[i], enemyY[i], i)
    
    # Movimiento de la bala
    if bullet_state == "fire":
        fire_bullet(bulletX, bulletY)
        bulletY -= bulletY_change
        
        # Resetear si sale de pantalla
        if bulletY <= 0:
            bulletY = 480
            bullet_state = "ready"
    
    # Actualizar información de depuración cada 60 frames
    frame_count += 1
    if frame_count % 60 == 0:
        # Mostrar posición del primer enemigo para referencia
        instructions[1] = f"Enemigo 0: X={int(enemyX[0])}, Y={int(enemyY[0])}"
        frame_count = 0
    
    # Dibujar elementos
    player(playerX, playerY)
    
    # Mostrar instrucciones
    for i, text in enumerate(instructions):
        text_surface = font.render(text, True, WHITE)
        screen.blit(text_surface, (20, 20 + i * 30))
    
    # Información adicional sobre el movimiento
    info_text = [
        "Movimiento de Enemigos:",
        "- Se mueven horizontalmente",
        "- Rebotan en los bordes",
        "- Bajan al tocar un borde",
        "- Velocidad: 4 píxeles/frame"
    ]
    
    for i, text in enumerate(info_text):
        text_surface = small_font.render(text, True, GRAY)
        screen.blit(text_surface, (20, 180 + i * 25))
    
    # Leyenda de colores
    legend = [
        ("Jugador", (0, 255, 0)),
        ("Enemigos", (255, 0, 0)),
        ("Bala", (255, 255, 0))
    ]
    
    for i, (label, color) in enumerate(legend):
        # Dibujar cuadrado de color
        pygame.draw.rect(screen, color, (20, 320 + i * 30, 20, 20))
        # Dibujar texto
        text_surface = small_font.render(label, True, WHITE)
        screen.blit(text_surface, (50, 320 + i * 30))
    
    pygame.display.update()

pygame.quit()
`,
    filename: "leccion_3_enemigos.py",
    tips: [
        "Usa <code>for i in range(num_of_enemies):</code> para iterar sobre todos los enemigos",
        "Los índices en Python empiezan en 0, no en 1",
        "Cambia <code>enemyX_change[i] = 6</code> para hacer enemigos más rápidos",
        "Aumenta <code>num_of_enemies</code> a 10 para más desafío",
        "Prueba con <code>random.randint(100, 200)</code> para que todos empiecen juntos"
    ]
},
    
    4: {
    title: "Lección 4: Colisiones y Puntuación",
    subtitle: "Detecta colisiones y crea un sistema de puntuación",
    time: "20 minutos",
    difficulty: "Intermedio",
    explanation: `
        <p>¡Bienvenido a la lección sobre colisiones y puntuación! Esta es una de las lecciones más importantes, ya que aquí aprenderás a detectar cuándo la bala golpea a un enemigo y cómo llevar un registro de la puntuación del jugador.</p>
        
        <h3>🎯 ¿Qué es una Colisión?</h3>
        <p>Una colisión ocurre cuando dos objetos en el juego se tocan o superponen. En nuestro caso, queremos detectar cuando la bala del jugador golpea a un enemigo.</p>
        
        <h3>📐 La Fórmula de Distancia Euclidiana</h3>
        <p>Para detectar colisiones, usamos la <strong>fórmula de distancia euclidiana</strong>, que calcula la distancia entre dos puntos en un plano:</p>
        
        <div class="code-preview">
            <code>
<span class="comment"># Fórmula matemática:</span><br>
<span class="comment"># distancia = √[(x₂ - x₁)² + (y₂ - y₁)²]</span><br>
<br>
<span class="keyword">import</span> math<br>
<br>
distance = math.sqrt(<br>
    &nbsp;&nbsp;math.pow(enemyX - bulletX, 2) + <br>
    &nbsp;&nbsp;math.pow(enemyY - bulletY, 2)<br>
)
            </code>
        </div>
        
        <h4>¿Cómo funciona?</h4>
        <ol>
            <li><strong>math.pow(a, 2)</strong> - Eleva un número al cuadrado (a²)</li>
            <li><strong>math.sqrt()</strong> - Calcula la raíz cuadrada (√)</li>
            <li>Si la distancia es menor que un umbral (ej: 27 píxeles), hay colisión</li>
        </ol>
        
        <div style="background: rgba(102, 102, 241, 0.2); padding: 15px; border-radius: 8px; margin: 20px 0;">
            <h4 style="color: var(--primary); margin-bottom: 10px;">💡 Visualización:</h4>
            <p>Imagina un círculo invisible de 27 píxeles de radio alrededor de cada objeto. Si los círculos se tocan, hay colisión.</p>
        </div>
        
        <h3>🔑 La Función isCollision()</h3>
        <p>Esta función encapsula la lógica de detección de colisiones:</p>
        
        <div class="code-preview">
            <code>
<span class="keyword">def</span> <span class="function">isCollision</span>(enemyX, enemyY, bulletX, bulletY):<br>
    &nbsp;&nbsp;<span class="comment"># Calcular distancia entre enemigo y bala</span><br>
    &nbsp;&nbsp;distance = math.sqrt(<br>
    &nbsp;&nbsp;&nbsp;&nbsp;math.pow(enemyX - bulletX, 2) + <br>
    &nbsp;&nbsp;&nbsp;&nbsp;math.pow(enemyY - bulletY, 2)<br>
    &nbsp;&nbsp;)<br>
    &nbsp;&nbsp;<br>
    &nbsp;&nbsp;<span class="comment"># Si la distancia es menor que 27, hay colisión</span><br>
    &nbsp;&nbsp;<span class="keyword">if</span> distance &lt; 27:<br>
    &nbsp;&nbsp;&nbsp;&nbsp;<span class="keyword">return</span> <span class="keyword">True</span><br>
    &nbsp;&nbsp;<span class="keyword">else</span>:<br>
    &nbsp;&nbsp;&nbsp;&nbsp;<span class="keyword">return</span> <span class="keyword">False</span>
            </code>
        </div>
        
        <h3>🎯 Sistema de Puntuación</h3>
        <p>El sistema de puntuación lleva un registro de cuántos enemigos ha eliminado el jugador:</p>
        
        <div class="code-preview">
            <code>
<span class="comment"># Variable para almacenar la puntuación</span><br>
score_value = 0<br>
<br>
<span class="comment"># Fuente para mostrar el texto</span><br>
font = pygame.font.Font(<span class="string">'freesansbold.ttf'</span>, 32)<br>
<br>
<span class="keyword">def</span> <span class="function">show_score</span>(x, y):<br>
    &nbsp;&nbsp;<span class="comment"># Renderizar el texto</span><br>
    &nbsp;&nbsp;score = font.render(<br>
    &nbsp;&nbsp;&nbsp;&nbsp;<span class="string">"Score: "</span> + str(score_value), <br>
    &nbsp;&nbsp;&nbsp;&nbsp;True, <br>
    &nbsp;&nbsp;&nbsp;&nbsp;(255, 255, 255)<br>
    &nbsp;&nbsp;)<br>
    &nbsp;&nbsp;<span class="comment"># Mostrar en pantalla</span><br>
    &nbsp;&nbsp;screen.blit(score, (x, y))
            </code>
        </div>
        
        <h4>¿Cómo se actualiza la puntuación?</h4>
        <p>Cada vez que hay una colisión, aumentamos la puntuación:</p>
        
        <div class="code-preview">
            <code>
<span class="comment"># Detectar colisión</span><br>
collision = isCollision(enemyX[i], enemyY[i], bulletX, bulletY)<br>
<br>
<span class="keyword">if</span> collision:<br>
    &nbsp;&nbsp;<span class="comment"># 1. Reproducir sonido de explosión</span><br>
    &nbsp;&nbsp;explosionSound.play()<br>
    &nbsp;&nbsp;<br>
    &nbsp;&nbsp;<span class="comment"># 2. Resetear la bala</span><br>
    &nbsp;&nbsp;bulletY = 480<br>
    &nbsp;&nbsp;bullet_state = <span class="string">"ready"</span><br>
    &nbsp;&nbsp;<br>
    &nbsp;&nbsp;<span class="comment"># 3. Aumentar puntuación</span><br>
    &nbsp;&nbsp;score_value += 1<br>
    &nbsp;&nbsp;<br>
    &nbsp;&nbsp;<span class="comment"># 4. Reposicionar enemigo</span><br>
    &nbsp;&nbsp;enemyX[i] = random.randint(0, 736)<br>
    &nbsp;&nbsp;enemyY[i] = random.randint(50, 150)
            </code>
        </div>
        
        <h3>🎨 Flujo Completo de una Colisión</h3>
        
        <ol>
            <li><strong>Bala golpea enemigo</strong> → Se detecta colisión</li>
            <li><strong>Reproducir sonido</strong> → Sonido de explosión</li>
            <li><strong>Resetear bala</strong> → Vuelve a posición inicial</li>
            <li><strong>Aumentar puntuación</strong> → score_value += 1</li>
            <li><strong>Reposicionar enemigo</strong> → Aparece en nueva posición aleatoria</li>
        </ol>
        
        <h3>📊 Mostrar Puntuación en Pantalla</h3>
        <p>Llamamos a la función <code>show_score()</code> en el bucle principal para actualizar la puntuación constantemente:</p>
        
        <div class="code-preview">
            <code>
<span class="comment"># Coordenadas donde mostrar la puntuación</span><br>
textX = 10<br>
textY = 10<br>
<br>
<span class="comment"># En el bucle principal:</span><br>
<span class="keyword">while</span> running:<br>
    &nbsp;&nbsp;<span class="comment"># ... código del juego ...</span><br>
    &nbsp;&nbsp;<br>
    &nbsp;&nbsp;<span class="comment"># Mostrar puntuación</span><br>
    &nbsp;&nbsp;show_score(textX, textY)<br>
    &nbsp;&nbsp;<br>
    &nbsp;&nbsp;pygame.display.update()
            </code>
        </div>
        
        <h3>💡 Optimización: Versión Simplificada</h3>
        <p>La función <code>isCollision()</code> se puede simplificar:</p>
        
        <div class="code-preview">
            <code>
<span class="comment"># Versión larga:</span><br>
<span class="keyword">if</span> distance &lt; 27:<br>
    &nbsp;&nbsp;<span class="keyword">return</span> <span class="keyword">True</span><br>
<span class="keyword">else</span>:<br>
    &nbsp;&nbsp;<span class="keyword">return</span> <span class="keyword">False</span><br>
<br>
<span class="comment"># ✅ Versión corta (recomendada):</span><br>
<span class="keyword">return</span> distance &lt; 27
            </code>
        </div>
        
        <h3>🚀 Próximos Pasos</h3>
        <p>En la próxima lección aprenderás a añadir barreras protectoras que el jugador puede usar para defenderse de los enemigos. ¡Prepárate para una defensa estratégica!</p>
        
        <div style="background: rgba(245, 158, 11, 0.2); padding: 15px; border-radius: 8px; margin-top: 20px;">
            <h4 style="color: var(--warning); margin-bottom: 10px;">⚠️ Importante:</h4>
            <p>El valor <code>27</code> es un umbral que funciona bien para sprites de 64x64 píxeles. Si tus imágenes son más grandes o pequeñas, ajusta este valor para que las colisiones se sientan naturales.</p>
        </div>
    `,
    code: `"""
╔══════════════════════════════════════════════════════════════╗
║  🎮 LECCIÓN 4: COLISIONES Y PUNTUACIÓN                       ║
║  ==========================================================  ║
║  En esta lección aprenderás:                                 ║
║  ✅ Detectar colisiones usando distancia euclidiana          ║
║  ✅ Eliminar enemigos cuando son alcanzados                  ║
║  ✅ Crear un sistema de puntuación                           ║
║  ✅ Reproducir sonidos al disparar y explotar                ║
╚══════════════════════════════════════════════════════════════╝

➡️  ANTERIOR: leccion_3_enemigos.py
➡️  SIGUIENTE: leccion_5_barreras.py
"""

import pygame
import random
import math

pygame.init()

# Configuración de pantalla
screen = pygame.display.set_mode((800, 600))
pygame.display.set_caption("Bekenrey - Lección 4")

# Cargar imágenes
try:
    playerImg = pygame.image.load('assets/player.png')
except:
    playerImg = pygame.Surface((64, 64))
    playerImg.fill((0, 255, 0))  # Verde

try:
    enemyImg = pygame.image.load('assets/enemigo.png')
except:
    enemyImg = pygame.Surface((64, 64))
    enemyImg.fill((255, 0, 0))  # Rojo

try:
    bulletImg = pygame.image.load('assets/bullet.png')
except:
    bulletImg = pygame.Surface((8, 32))
    bulletImg.fill((255, 255, 0))  # Amarillo

# Jugador
playerX = 370
playerY = 520
playerX_change = 0

# Bala
bulletX = 0
bulletY = 480
bulletY_change = 10
bullet_state = "ready"

# Enemigos
num_of_enemies = 6
enemyX = []
enemyY = []
enemyX_change = []
enemyY_change = []

for i in range(num_of_enemies):
    enemyX.append(random.randint(0, 736))
    enemyY.append(random.randint(50, 150))
    enemyX_change.append(4)
    enemyY_change.append(40)

# Puntuación - SISTEMA DE PUNTUACIÓN
score_value = 0  # Puntuación inicial
font = pygame.font.Font(None, 32)  # Fuente para el texto
textX = 10  # Posición X del texto
textY = 10  # Posición Y del texto

# Colores
WHITE = (255, 255, 255)
BLACK = (0, 0, 0)
GRAY = (150, 150, 150)

# Fuente para instrucciones
font_small = pygame.font.Font(None, 24)

# Instrucciones a mostrar
instructions = [
    "Lección 4: Colisiones y Puntuación",
    "Dispara a los enemigos para sumar puntos!",
    "← → para moverse | ESPACIO para disparar",
    "",
    "➡️ Siguiente: leccion_5_barreras.py"
]

def show_score(x, y):
    """
    Muestra la puntuación en pantalla.
    
    Args:
        x (int): Posición X donde mostrar el texto
        y (int): Posición Y donde mostrar el texto
    """
    # Crear el texto con la puntuación actual
    score = font.render(f"Score: {score_value}", True, WHITE)
    # Dibujar el texto en pantalla
    screen.blit(score, (x, y))

def player(x, y):
    """Dibuja al jugador en pantalla"""
    screen.blit(playerImg, (x, y))

def enemy(x, y, i):
    """Dibuja un enemigo en pantalla"""
    screen.blit(enemyImg, (x, y))

def fire_bullet(x, y):
    """Dispara una bala"""
    global bullet_state
    bullet_state = "fire"
    screen.blit(bulletImg, (x + 28, y + 10))

def isCollision(enemyX, enemyY, bulletX, bulletY):
    """
    Detecta si hay colisión entre enemigo y bala.
    
    Usa la fórmula de distancia euclidiana:
    distancia = √[(x₂ - x₁)² + (y₂ - y₁)²]
    
    Args:
        enemyX (int): Posición X del enemigo
        enemyY (int): Posición Y del enemigo
        bulletX (int): Posición X de la bala
        bulletY (int): Posición Y de la bala
    
    Returns:
        bool: True si hay colisión, False si no
    """
    # Calcular distancia entre enemigo y bala
    distance = math.sqrt(
        math.pow(enemyX - bulletX, 2) + 
        math.pow(enemyY - bulletY, 2)
    )
    
    # Si la distancia es menor que 27 píxeles, hay colisión
    if distance < 27:
        return True
    else:
        return False
    
    # ✅ Versión simplificada:
    # return distance < 27

# Bucle principal del juego
running = True

while running:
    screen.fill(BLACK)
    
    # Manejar eventos
    for event in pygame.event.get():
        if event.type == pygame.QUIT:
            running = False
        
        if event.type == pygame.KEYDOWN:
            if event.key == pygame.K_LEFT:
                playerX_change = -5
            if event.key == pygame.K_RIGHT:
                playerX_change = 5
            if event.key == pygame.K_SPACE:
                if bullet_state == "ready":
                    bulletX = playerX
                    fire_bullet(bulletX, bulletY)
            if event.key == pygame.K_ESCAPE:
                running = False
        
        if event.type == pygame.KEYUP:
            if event.key == pygame.K_LEFT or event.key == pygame.K_RIGHT:
                playerX_change = 0
    
    # Movimiento del jugador
    playerX += playerX_change
    playerX = max(0, min(playerX, 736))
    
    # Movimiento de los enemigos y detección de colisiones
    for i in range(num_of_enemies):
        # Mover enemigo
        enemyX[i] += enemyX_change[i]
        
        # Rebote en bordes
        if enemyX[i] <= 0:
            enemyX_change[i] = 4
            enemyY[i] += enemyY_change[i]
        elif enemyX[i] >= 736:
            enemyX_change[i] = -4
            enemyY[i] += enemyY_change[i]
        
        # DETECTAR COLISIÓN con la bala
        collision = isCollision(enemyX[i], enemyY[i], bulletX, bulletY)
        
        if collision:
            print(f"¡Colisión detectada con enemigo {i}!")
            
            # Resetear la bala
            bulletY = 480
            bullet_state = "ready"
            
            # AUMENTAR PUNTUACIÓN
            score_value += 1
            print(f"Puntuación: {score_value}")
            
            # Reposicionar enemigo en nueva ubicación aleatoria
            enemyX[i] = random.randint(0, 736)
            enemyY[i] = random.randint(50, 150)
        
        # Dibujar enemigo
        enemy(enemyX[i], enemyY[i], i)
    
    # Movimiento de la bala
    if bullet_state == "fire":
        fire_bullet(bulletX, bulletY)
        bulletY -= bulletY_change
        
        # Resetear si sale de pantalla
        if bulletY <= 0:
            bulletY = 480
            bullet_state = "ready"
    
    # Dibujar elementos
    player(playerX, playerY)
    
    # MOSTRAR PUNTUACIÓN EN PANTALLA
    show_score(textX, textY)
    
    # Mostrar instrucciones
    for i, text in enumerate(instructions):
        text_surface = font_small.render(text, True, WHITE)
        screen.blit(text_surface, (20, 520 + i * 25))
    
    # Información adicional sobre colisiones
    info_text = [
        "Sistema de Colisiones:",
        "- Se usa distancia euclidiana",
        "- Umbral de colisión: 27 píxeles",
        "- Cada enemigo eliminado = +1 punto",
        f"- Puntuación actual: {score_value}"
    ]
    
    for i, text in enumerate(info_text):
        text_surface = font_small.render(text, True, GRAY)
        screen.blit(text_surface, (20, 400 + i * 25))
    
    # Leyenda de colores
    legend = [
        ("Jugador", (0, 255, 0)),
        ("Enemigos", (255, 0, 0)),
        ("Bala", (255, 255, 0)),
        ("Puntuación", (255, 255, 255))
    ]
    
    for i, (label, color) in enumerate(legend):
        pygame.draw.rect(screen, color, (650, 20 + i * 30, 20, 20))
        text_surface = font_small.render(label, True, WHITE)
        screen.blit(text_surface, (680, 20 + i * 30))
    
    pygame.display.update()

pygame.quit()
`,
    filename: "leccion_4_colisiones.py",
    tips: [
        "La fórmula <code>distance &lt; 27</code> funciona para sprites de 64x64px",
        "Usa <code>math.hypot()</code> como alternativa más simple: <code>math.hypot(x1-x2, y1-y2)</code>",
        "Aumenta el umbral a 35 para hacer las colisiones más fáciles de detectar",
        "Prueba <code>score_value += 5</code> para dar más puntos por enemigo",
        "Añade un print() dentro de isCollision() para depurar y ver cuándo se detectan colisiones"
    ]
},
    
    5: {
    title: "Lección 5: Barreras Protectoras",
    subtitle: "Añade barreras para proteger al jugador",
    time: "15 minutos",
    difficulty: "Intermedio",
    explanation: `
        <p>¡Bienvenido a la lección sobre barreras protectoras! En esta lección aprenderás a crear obstáculos que protegen al jugador de los disparos enemigos, añadiendo una capa estratégica al juego.</p>
        
        <h3>🎯 ¿Por qué son importantes las barreras?</h3>
        <p>Las barreras añaden profundidad estratégica al juego:</p>
        <ul>
            <li><strong>Protección:</strong> El jugador puede esconderse detrás de ellas</li>
            <li><strong>Estrategia:</strong> Fuerzan al jugador a pensar en su posición</li>
            <li><strong>Desafío:</strong> Las barreras se destruyen con los disparos, creando tensión</li>
            <li><strong>Gameplay clásico:</strong> Es un elemento icónico de Space Invaders original</li>
        </ul>
        
        <h3>🔧 El Problema de las Variables Repetitivas</h3>
        <p>Un error común es crear múltiples variables individuales para cada barrera:</p>
        
        <div class="code-preview">
            <code>
<span class="comment"># ❌ Forma incorrecta (variables repetitivas)</span><br>
barreraX = 70<br>
barreraX1 = 70<br>
barreraX2 = 170<br>
barreraX3 = 170<br>
barreraX4 = 530<br>
barreraX5 = 530<br>
barreraX6 = 630<br>
barreraX7 = 630<br>
<br>
barreraY = 480<br>
barreraY1 = 500<br>
barreraY2 = 480<br>
<span class="comment"># ... y así sucesivamente</span>
            </code>
        </div>
        
        <h3>✅ La Solución: Usar Listas</h3>
        <p>Las listas nos permiten manejar múltiples barreras de forma eficiente:</p>
        
        <div class="code-preview">
            <code>
<span class="comment"># ✅ Forma correcta (usando listas)</span><br>
barreras = [<br>
    &nbsp;&nbsp;[70, 480], [70, 500],  <span class="comment"># Grupo izquierdo, fila 1 y 2</span><br>
    &nbsp;&nbsp;[170, 480], [170, 500],<br>
    &nbsp;&nbsp;[530, 480], [530, 500],  <span class="comment"># Grupo derecho, fila 1 y 2</span><br>
    &nbsp;&nbsp;[630, 480], [630, 500]<br>
]<br>
<br>
<span class="comment"># Acceder a una barrera específica:</span><br>
primera_barrera_x = barreras[0][0]  <span class="comment"># 70</span><br>
primera_barrera_y = barreras[0][1]  <span class="comment"># 480</span>
            </code>
        </div>
        
        <h3>🔑 Conceptos Clave:</h3>
        
        <h4>1. Estructura de Lista Bidimensional</h4>
        <p>Cada barrera se representa como una sublista con dos valores [x, y]:</p>
        
        <div class="code-preview">
            <code>
barreras = [<br>
    &nbsp;&nbsp;[x1, y1],  <span class="comment"># Barrera 0</span><br>
    &nbsp;&nbsp;[x2, y2],  <span class="comment"># Barrera 1</span><br>
    &nbsp;&nbsp;[x3, y3],  <span class="comment"># Barrera 2</span><br>
    &nbsp;&nbsp;<span class="comment"># ...</span><br>
]<br>
<br>
<span class="comment"># barreras[índice][0] = coordenada X</span><br>
<span class="comment"># barreras[índice][1] = coordenada Y</span>
            </code>
        </div>
        
        <h4>2. Estado de las Barreras</h4>
        <p>Necesitamos saber si cada barrera está activa o destruida:</p>
        
        <div class="code-preview">
            <code>
<span class="comment"># Lista booleana para el estado de cada barrera</span><br>
barreras_activas = [True] * 8  <span class="comment"># [True, True, True, ...] 8 veces</span><br>
<br>
<span class="comment"># Verificar si una barrera está activa:</span><br>
<span class="keyword">if</span> barreras_activas[0]:<br>
    &nbsp;&nbsp;<span class="comment"># Dibujar barrera 0</span><br>
<br>
<span class="comment"># Destruir una barrera:</span><br>
barreras_activas[0] = False
            </code>
        </div>
        
        <h4>3. Detección de Colisiones con Barreras</h4>
        <p>Cuando una bala enemiga golpea una barrera, esta se destruye:</p>
        
        <div class="code-preview">
            <code>
<span class="comment"># Verificar colisión con cada barrera</span><br>
<span class="keyword">for</span> idx, (bx, by) <span class="keyword">in</span> enumerate(barreras):<br>
    &nbsp;&nbsp;<span class="keyword">if</span> barreras_activas[idx]:<br>
    &nbsp;&nbsp;&nbsp;&nbsp;<span class="comment"># Verificar colisión</span><br>
    &nbsp;&nbsp;&nbsp;&nbsp;collision = isCollision(bx, by, bulletX, bulletY)<br>
    &nbsp;&nbsp;&nbsp;&nbsp;<br>
    &nbsp;&nbsp;&nbsp;&nbsp;<span class="keyword">if</span> collision:<br>
    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class="comment"># Destruir la barrera</span><br>
    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;barreras_activas[idx] = False<br>
    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class="comment"># Eliminar la bala</span><br>
    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;bullet_state = "ready"
            </code>
        </div>
        
        <h4>4. La Función enumerate()</h4>
        <p>Esta función nos da tanto el índice como el valor al iterar:</p>
        
        <div class="code-preview">
            <code>
<span class="keyword">for</span> idx, (x, y) <span class="keyword">in</span> enumerate(barreras):<br>
    &nbsp;&nbsp;print(f"Barrera {idx}: posición ({x}, {y})")<br>
<br>
<span class="comment"># Salida:</span><br>
<span class="comment"># Barrera 0: posición (70, 480)</span><br>
<span class="comment"># Barrera 1: posición (70, 500)</span><br>
<span class="comment"># Barrera 2: posición (170, 480)</span><br>
<span class="comment"># ...</span>
            </code>
        </div>
        
        <h3>🎨 Organización de las Barreras</h3>
        
        <h4>Posicionamiento Estratégico:</h4>
        <p>Las 8 barreras se organizan en 2 grupos (izquierda y derecha), cada uno con 2 columnas y 2 filas:</p>
        
        <div style="background: rgba(102, 102, 241, 0.2); padding: 15px; border-radius: 8px; margin: 20px 0;">
            <h4 style="color: var(--primary); margin-bottom: 10px;">📊 Distribución Visual:</h4>
            <pre style="color: var(--gray); margin: 10px 0;">
Izquierda:          Derecha:
[70, 480]  [170, 480]    [530, 480]  [630, 480]
[70, 500]  [170, 500]    [530, 500]  [630, 500]
            </pre>
        </div>
        
        <h3>💡 Optimización del Código</h3>
        <p>Comparación entre el enfoque antiguo y el nuevo:</p>
        
        <div class="code-preview">
            <code>
<span class="comment"># ❌ Antes (8 variables x 2 coordenadas = 16 variables)</span><br>
barreraX = 70; barreraY = 480<br>
barreraX1 = 70; barreraY1 = 500<br>
barreraX2 = 170; barreraY2 = 480<br>
<span class="comment"># ... 10 más</span><br>
<br>
<span class="comment"># ✅ Ahora (1 lista + 1 lista de estados = 2 variables)</span><br>
barreras = [[70, 480], [70, 500], [170, 480], ...]<br>
barreras_activas = [True] * 8
            </code>
        </div>
        
        <h3>🚀 Próximos Pasos</h3>
        <p>En la próxima lección aprenderás a crear enemigos que disparan al jugador, añadiendo un nivel de dificultad mayor y haciendo el juego más emocionante. ¡Prepárate para la defensa!</p>
        
        <div style="background: rgba(245, 158, 11, 0.2); padding: 15px; border-radius: 8px; margin-top: 20px;">
            <h4 style="color: var(--warning); margin-bottom: 10px;">⚠️ Importante:</h4>
            <p>Recuerda siempre verificar si una barrera está activa antes de dibujarla o verificar colisiones. Esto evita errores y mejora el rendimiento del juego.</p>
        </div>
    `,
    code: `"""
╔══════════════════════════════════════════════════════════════╗
║  🎮 LECCIÓN 5: BARRERAS PROTECTORAS                          ║
║  ==========================================================  ║
║  En esta lección aprenderás:                                 ║
║  ✅ Crear barreras usando listas                             ║
║  ✅ Organizar múltiples barreras en pantalla                 ║
║  ✅ Proteger al jugador con obstáculos                       ║
║  ✅ Optimizar código usando estructuras de datos             ║
╚══════════════════════════════════════════════════════════════╝

➡️  ANTERIOR: leccion_4_colisiones.py
➡️  SIGUIENTE: leccion_6_enemigos2.py
"""

import pygame
import random
import math

pygame.init()

# Configuración de pantalla
screen = pygame.display.set_mode((800, 600))
pygame.display.set_caption("Bekenrey - Lección 5")

# Cargar imágenes
try:
    playerImg = pygame.image.load('assets/player.png')
except:
    playerImg = pygame.Surface((64, 64))
    playerImg.fill((0, 255, 0))  # Verde

try:
    enemyImg = pygame.image.load('assets/enemigo.png')
except:
    enemyImg = pygame.Surface((64, 64))
    enemyImg.fill((255, 0, 0))  # Rojo

try:
    bulletImg = pygame.image.load('assets/bullet.png')
except:
    bulletImg = pygame.Surface((8, 32))
    bulletImg.fill((255, 255, 0))  # Amarillo

try:
    barreraImg = pygame.image.load('assets/Barrera.png')
except:
    barreraImg = pygame.Surface((32, 32))
    barreraImg.fill((100, 100, 255))  # Azul

# Jugador
playerX = 370
playerY = 520
playerX_change = 0

# Bala
bulletX = 0
bulletY = 480
bulletY_change = 10
bullet_state = "ready"

# Enemigos
num_of_enemies = 6
enemyX = []
enemyY = []
enemyX_change = []
enemyY_change = []

for i in range(num_of_enemies):
    enemyX.append(random.randint(0, 736))
    enemyY.append(random.randint(50, 150))
    enemyX_change.append(4)
    enemyY_change.append(40)

# 🔷 BARRERAS PROTECTORAS - USANDO LISTAS PARA OPTIMIZAR
# En lugar de 16 variables separadas (barreraX, barreraX1, barreraY, barreraY1...),
# usamos una sola lista bidimensional

barreras = [
    # Grupo izquierdo (2 columnas x 2 filas)
    [70, 480], [70, 500],   # Columna 1, fila 1 y 2
    [170, 480], [170, 500], # Columna 2, fila 1 y 2
    
    # Grupo derecho (2 columnas x 2 filas)
    [530, 480], [530, 500], # Columna 1, fila 1 y 2
    [630, 480], [630, 500]  # Columna 2, fila 1 y 2
]

# Estado de cada barrera (True = activa, False = destruida)
barreras_activas = [True] * 8  # [True, True, True, True, True, True, True, True]

print(f"✓ {len(barreras)} barreras creadas exitosamente")
print(f"✓ Posiciones: {barreras}")

# Puntuación
score_value = 0
font = pygame.font.Font(None, 32)
textX = 10
textY = 10

# Colores
WHITE = (255, 255, 255)
BLACK = (0, 0, 0)
GRAY = (150, 150, 150)
BLUE = (100, 100, 255)

# Fuente para instrucciones
font_small = pygame.font.Font(None, 24)

# Instrucciones a mostrar
instructions = [
    "Lección 5: Barreras Protectoras",
    "Las barreras te protegen de los enemigos",
    "← → para moverse | ESPACIO para disparar",
    "",
    "➡️ Siguiente: leccion_6_enemigos2.py"
]

def show_score(x, y):
    """Muestra la puntuación en pantalla"""
    score = font.render(f"Score: {score_value}", True, WHITE)
    screen.blit(score, (x, y))

def player(x, y):
    """Dibuja al jugador en pantalla"""
    screen.blit(playerImg, (x, y))

def enemy(x, y, i):
    """Dibuja un enemigo en pantalla"""
    screen.blit(enemyImg, (x, y))

def barrera(x, y):
    """
    Dibuja una barrera en pantalla.
    
    Args:
        x (int): Posición X de la barrera
        y (int): Posición Y de la barrera
    """
    screen.blit(barreraImg, (x, y))

def fire_bullet(x, y):
    """Dispara una bala"""
    global bullet_state
    bullet_state = "fire"
    screen.blit(bulletImg, (x + 28, y + 10))

def isCollision(x1, y1, x2, y2):
    """
    Detecta colisión entre dos puntos usando distancia euclidiana.
    
    Args:
        x1, y1: Coordenadas del primer objeto
        x2, y2: Coordenadas del segundo objeto
    
    Returns:
        bool: True si hay colisión, False si no
    """
    distance = math.sqrt(math.pow(x1 - x2, 2) + math.pow(y1 - y2, 2))
    return distance < 27

# Bucle principal del juego
running = True
barreras_destruidas = 0

while running:
    screen.fill(BLACK)
    
    # Manejar eventos
    for event in pygame.event.get():
        if event.type == pygame.QUIT:
            running = False
        
        if event.type == pygame.KEYDOWN:
            if event.key == pygame.K_LEFT:
                playerX_change = -5
            if event.key == pygame.K_RIGHT:
                playerX_change = 5
            if event.key == pygame.K_SPACE:
                if bullet_state == "ready":
                    bulletX = playerX
                    fire_bullet(bulletX, bulletY)
            if event.key == pygame.K_ESCAPE:
                running = False
        
        if event.type == pygame.KEYUP:
            if event.key == pygame.K_LEFT or event.key == pygame.K_RIGHT:
                playerX_change = 0
    
    # Movimiento del jugador
    playerX += playerX_change
    playerX = max(0, min(playerX, 736))
    
    # Movimiento de enemigos
    for i in range(num_of_enemies):
        enemyX[i] += enemyX_change[i]
        
        # Rebote en bordes
        if enemyX[i] <= 0:
            enemyX_change[i] = 4
            enemyY[i] += enemyY_change[i]
        elif enemyX[i] >= 736:
            enemyX_change[i] = -4
            enemyY[i] += enemyY_change[i]
        
        # Colisión con bala
        collision = isCollision(enemyX[i], enemyY[i], bulletX, bulletY)
        if collision:
            bulletY = 480
            bullet_state = "ready"
            score_value += 1
            enemyX[i] = random.randint(0, 736)
            enemyY[i] = random.randint(50, 150)
        
        enemy(enemyX[i], enemyY[i], i)
    
    # Movimiento de bala
    if bullet_state == "fire":
        fire_bullet(bulletX, bulletY)
        bulletY -= bulletY_change
        
        # Resetear si sale de pantalla
        if bulletY <= 0:
            bulletY = 480
            bullet_state = "ready"
    
    # 🔷 DIBUJAR BARRERAS ACTIVAS
    # Usamos enumerate() para obtener índice y coordenadas
    for idx, (x, y) in enumerate(barreras):
        # Solo dibujar si la barrera está activa
        if barreras_activas[idx]:
            barrera(x, y)
    
    # Contar barreras destruidas para mostrar en información
    barreras_destruidas = sum(not activa for activa in barreras_activas)
    
    # Dibujar elementos
    player(playerX, playerY)
    show_score(textX, textY)
    
    # Mostrar instrucciones
    for i, text in enumerate(instructions):
        text_surface = font_small.render(text, True, WHITE)
        screen.blit(text_surface, (20, 520 + i * 25))
    
    # Información adicional sobre barreras
    info_text = [
        "Sistema de Barreras:",
        "- 8 barreras protectoras",
        "- Se dibujan solo si están activas",
        f"- Barreras destruidas: {barreras_destruidas}/8",
        "- Protegen al jugador"
    ]
    
    for i, text in enumerate(info_text):
        text_surface = font_small.render(text, True, GRAY)
        screen.blit(text_surface, (20, 400 + i * 25))
    
    # 📊 Visualización de la estructura de datos
    struct_info = [
        "Estructura de Datos:",
        "barreras = [",
        "  [70, 480], [70, 500],",
        "  [170, 480], [170, 500],",
        "  [530, 480], [530, 500],",
        "  [630, 480], [630, 500]",
        "]",
        "",
        f"barreras_activas = {barreras_activas}"
    ]
    
    for i, text in enumerate(struct_info):
        text_surface = font_small.render(text, True, BLUE)
        screen.blit(text_surface, (20, 250 + i * 22))
    
    # Leyenda
    legend = [
        ("Jugador", (0, 255, 0)),
        ("Enemigos", (255, 0, 0)),
        ("Bala", (255, 255, 0)),
        ("Barreras", (100, 100, 255))
    ]
    
    for i, (label, color) in enumerate(legend):
        pygame.draw.rect(screen, color, (650, 20 + i * 30, 20, 20))
        text_surface = font_small.render(label, True, WHITE)
        screen.blit(text_surface, (680, 20 + i * 30))
    
    pygame.display.update()

pygame.quit()
`,
    filename: "leccion_5_barreras.py",
    tips: [
        "Usa <code>barreras = [[x1,y1], [x2,y2], ...]</code> en lugar de variables separadas",
        "La función <code>enumerate()</code> te da índice y valor: <code>for idx, (x,y) in enumerate(lista):</code>",
        "Verifica siempre <code>if barreras_activas[idx]:</code> antes de dibujar",
        "Cambia las coordenadas en la lista para reorganizar las barreras",
        "Prueba con <code>barreras_activas = [False] * 8</code> para empezar sin barreras"
    ]
},
    
    6: {
    title: "Lección 6: Enemigos que Disparan",
    subtitle: "Crea enemigos que disparan al jugador",
    time: "25 minutos",
    difficulty: "Avanzado",
    explanation: `
        <p>¡Bienvenido a la lección sobre enemigos que disparan! Esta es una de las lecciones más avanzadas, donde aprenderás a crear enemigos que atacan al jugador automáticamente, añadiendo un nivel de dificultad y emoción al juego.</p>
        
        <h3>🎯 ¿Por qué es importante el disparo automático?</h3>
        <p>Hasta ahora, solo el jugador podía disparar. Ahora los enemigos también atacarán, lo que hace el juego más desafiante y realista.</p>
        <ul>
            <li><strong>Tensión:</strong> El jugador debe esquivar balas mientras dispara</li>
            <li><strong>Estrategia:</strong> Debe usar las barreras para protegerse</li>
            <li><strong>Gameplay dinámico:</strong> La acción es constante y emocionante</li>
        </ul>
        
        <h3>⚠️ El Problema del Código Original</h3>
        <p>En el código original hay un error común: los enemigos disparan cuando el jugador presiona ESPACIO:</p>
        
        <div class="code-preview">
            <code>
<span class="comment"># ❌ ERROR: Disparo enemigo vinculado a tecla del jugador</span><br>
<span class="keyword">if</span> event.key == pygame.K_SPACE:<br>
    &nbsp;&nbsp;<span class="comment"># Disparo del jugador...</span><br>
    &nbsp;&nbsp;<span class="comment"># ❌ Disparo del enemigo (¡incorrecto!)</span><br>
    &nbsp;&nbsp;<span class="keyword">if</span> bullet_state2 is <span class="string">"ready"</span>:<br>
    &nbsp;&nbsp;&nbsp;&nbsp;fire_bullet2(bullet2X, bullet2Y)
            </code>
        </div>
        
        <h3>✅ La Solución: Disparo Automático con Temporizadores</h3>
        <p>Los enemigos deben disparar automáticamente, sin depender del jugador:</p>
        
        <div class="code-preview">
            <code>
<span class="comment"># ✅ CORRECTO: Disparo automático independiente</span><br>
<span class="comment"># Temporizador para cada enemigo</span><br>
enemy2_disparo_timer = []<br>
<br>
<span class="keyword">for</span> i <span class="keyword">in</span> range(num_of_enemies2):<br>
    &nbsp;&nbsp;enemy2_disparo_timer.append(random.randint(60, 150))<br>
<br>
<span class="comment"># En el bucle principal:</span><br>
<span class="keyword">for</span> i <span class="keyword">in</span> range(num_of_enemies2):<br>
    &nbsp;&nbsp;<span class="comment"># Reducir temporizador</span><br>
    &nbsp;&nbsp;enemy2_disparo_timer[i] -= 1<br>
    &nbsp;&nbsp;<br>
    &nbsp;&nbsp;<span class="comment"># Si llega a 0, disparar</span><br>
    &nbsp;&nbsp;<span class="keyword">if</span> enemy2_disparo_timer[i] &lt;= 0:<br>
    &nbsp;&nbsp;&nbsp;&nbsp;fire_bullet2(enemy2X[i], enemy2Y[i])<br>
    &nbsp;&nbsp;&nbsp;&nbsp;<span class="comment"># Reiniciar temporizador</span><br>
    &nbsp;&nbsp;&nbsp;&nbsp;enemy2_disparo_timer[i] = random.randint(60, 150)
            </code>
        </div>
        
        <h3>🔑 Conceptos Clave:</h3>
        
        <h4>1. Sistema de Balas Múltiples</h4>
        <p>En lugar de una sola bala enemiga, usamos una lista para múltiples balas simultáneas:</p>
        
        <div class="code-preview">
            <code>
<span class="comment"># ❌ Antes: Solo una bala enemiga</span><br>
bullet2X = 0<br>
bullet2Y = 0<br>
bullet_state2 = "ready"<br>
<br>
<span class="comment"># ✅ Ahora: Lista de balas enemigas</span><br>
bullet2_list = []  <span class="comment"># Lista de balas: [[x1, y1], [x2, y2], ...]</span><br>
<br>
<span class="keyword">def</span> <span class="function">fire_bullet2</span>(x, y):<br>
    &nbsp;&nbsp;<span class="comment"># Añadir nueva bala a la lista</span><br>
    &nbsp;&nbsp;bullet2_list.append([x + 28, y + 40])
            </code>
        </div>
        
        <h4>2. Temporizadores Aleatorios</h4>
        <p>Cada enemigo tiene su propio temporizador para disparos no sincronizados:</p>
        
        <div class="code-preview">
            <code>
<span class="comment"># Crear temporizador para cada enemigo</span><br>
<span class="keyword">for</span> i <span class="keyword">in</span> range(num_of_enemies2):<br>
    &nbsp;&nbsp;<span class="comment"># Tiempo aleatorio entre 60 y 150 frames</span><br>
    &nbsp;&nbsp;enemy2_disparo_timer.append(random.randint(60, 150))<br>
<br>
<span class="comment"># En el bucle:</span><br>
enemy2_disparo_timer[i] -= 1  <span class="comment"># Reducir contador</span><br>
<br>
<span class="keyword">if</span> enemy2_disparo_timer[i] &lt;= 0:<br>
    &nbsp;&nbsp;fire_bullet2(enemy2X[i], enemy2Y[i])<br>
    &nbsp;&nbsp;<span class="comment"># Reiniciar con nuevo tiempo aleatorio</span><br>
    &nbsp;&nbsp;enemy2_disparo_timer[i] = random.randint(60, 150)
            </code>
        </div>
        
        <h4>3. Movimiento de Balas Enemigas</h4>
        <p>Las balas enemigas se mueven hacia abajo (dirección opuesta a las del jugador):</p>
        
        <div class="code-preview">
            <code>
<span class="comment"># Iterar sobre todas las balas enemigas</span><br>
<span class="keyword">for</span> bullet <span class="keyword">in</span> bullet2_list[:]:  <span class="comment"># [:] para iterar sobre copia</span><br>
    &nbsp;&nbsp;<span class="comment"># Mover bala hacia abajo</span><br>
    &nbsp;&nbsp;bullet[1] += 5  <span class="comment"># Sumar a Y (jugador resta)</span><br>
    &nbsp;&nbsp;<br>
    &nbsp;&nbsp;<span class="comment"># Dibujar bala</span><br>
    &nbsp;&nbsp;screen.blit(bullet2Img, (bullet[0], bullet[1]))<br>
    &nbsp;&nbsp;<br>
    &nbsp;&nbsp;<span class="comment"># Eliminar si sale de pantalla</span><br>
    &nbsp;&nbsp;<span class="keyword">if</span> bullet[1] &gt; 600:<br>
    &nbsp;&nbsp;&nbsp;&nbsp;bullet2_list.remove(bullet)
            </code>
        </div>
        
        <h4>4. Colisiones con Barreras</h4>
        <p>Cada bala enemiga puede destruir barreras:</p>
        
        <div class="code-preview">
            <code>
<span class="keyword">for</span> bullet <span class="keyword">in</span> bullet2_list[:]:<br>
    &nbsp;&nbsp;<span class="keyword">for</span> idx, (bx, by) <span class="keyword">in</span> enumerate(barreras):<br>
    &nbsp;&nbsp;&nbsp;&nbsp;<span class="keyword">if</span> barreras_activas[idx]:<br>
    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class="comment"># Verificar colisión</span><br>
    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class="keyword">if</span> isCollision(bx, by, bullet[0], bullet[1]):<br>
    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class="comment"># Destruir barrera</span><br>
    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;barreras_activas[idx] = False<br>
    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class="comment"># Eliminar bala</span><br>
    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;bullet2_list.remove(bullet)<br>
    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class="keyword">break</span>  <span class="comment"># Salir del bucle de barreras</span>
            </code>
        </div>
        
        <h4>5. Colisión con el Jugador</h4>
        <p>Si una bala enemiga golpea al jugador, es Game Over:</p>
        
        <div class="code-preview">
            <code>
<span class="keyword">for</span> bullet <span class="keyword">in</span> bullet2_list[:]:<br>
    &nbsp;&nbsp;<span class="comment"># Verificar colisión con jugador</span><br>
    &nbsp;&nbsp;<span class="keyword">if</span> isCollision(playerX, playerY, bullet[0], bullet[1]):<br>
    &nbsp;&nbsp;&nbsp;&nbsp;<span class="comment"># Reproducir sonido</span><br>
    &nbsp;&nbsp;&nbsp;&nbsp;explosionSound.play()<br>
    &nbsp;&nbsp;&nbsp;&nbsp;<span class="comment"># Game Over</span><br>
    &nbsp;&nbsp;&nbsp;&nbsp;game_over = True<br>
    &nbsp;&nbsp;&nbsp;&nbsp;<span class="keyword">break</span>
            </code>
        </div>
        
        <h3>🎨 Flujo Completo del Sistema</h3>
        
        <ol>
            <li><strong>Inicialización:</strong> Cada enemigo recibe un temporizador aleatorio</li>
            <li><strong>Contador:</strong> Cada frame, el temporizador disminuye en 1</li>
            <li><strong>Disparo:</strong> Cuando llega a 0, el enemigo dispara una bala</li>
            <li><strong>Reinicio:</strong> El temporizador se reinicia con un nuevo valor aleatorio</li>
            <li><strong>Movimiento:</strong> Las balas viajan hacia abajo</li>
            <li><strong>Colisiones:</strong> Las balas pueden golpear barreras o al jugador</li>
        </ol>
        
        <h3>💡 Optimización: Eliminación Segura de Elementos</h3>
        <p>Al eliminar elementos de una lista mientras iteras, usa una copia:</p>
        
        <div class="code-preview">
            <code>
<span class="comment"># ❌ Incorrecto: Modificar lista mientras iteras</span><br>
<span class="keyword">for</span> bullet <span class="keyword">in</span> bullet2_list:<br>
    &nbsp;&nbsp;<span class="keyword">if</span> bullet[1] &gt; 600:<br>
    &nbsp;&nbsp;&nbsp;&nbsp;bullet2_list.remove(bullet)  <span class="comment"># ❌ Error!</span><br>
<br>
<span class="comment"># ✅ Correcto: Iterar sobre copia</span><br>
<span class="keyword">for</span> bullet <span class="keyword">in</span> bullet2_list[:]:  <span class="comment"># [:] crea copia</span><br>
    &nbsp;&nbsp;<span class="keyword">if</span> bullet[1] &gt; 600:<br>
    &nbsp;&nbsp;&nbsp;&nbsp;bullet2_list.remove(bullet)  <span class="comment"># ✅ Seguro</span>
            </code>
        </div>
        
        <h3>🚀 Próximos Pasos</h3>
        <p>En la próxima lección implementarás el sistema completo de Game Over y agregarás efectos de sonido para hacer el juego más inmersivo. ¡Prepárate para el toque final!</p>
        
        <div style="background: rgba(245, 158, 11, 0.2); padding: 15px; border-radius: 8px; margin-top: 20px;">
            <h4 style="color: var(--warning); margin-bottom: 10px;">⚠️ Importante:</h4>
            <p>Recuerda que las balas enemigas se mueven hacia ABAJO (sumando a Y), mientras que las balas del jugador se mueven hacia ARRIBA (restando a Y). ¡No las confundas!</p>
        </div>
    `,
    code: `"""
╔══════════════════════════════════════════════════════════════╗
║  🎮 LECCIÓN 6: ENEMIGOS QUE DISPARAN                         ║
║  ==========================================================  ║
║  En esta lección aprenderás:                                 ║
║  ✅ Crear enemigos tipo 2 que disparan                       ║
║  ✅ Sistema de balas múltiples con listas                    ║
║  ✅ Disparos automáticos con temporizadores                  ║
║  ✅ Colisiones entre balas enemigas y barreras               ║
╚══════════════════════════════════════════════════════════════╝

➡️  ANTERIOR: leccion_5_barreras.py
➡️  SIGUIENTE: leccion_7_gameover.py
"""

import pygame
import random
import math

pygame.init()

# Configuración de pantalla
screen = pygame.display.set_mode((800, 600))
pygame.display.set_caption("Bekenrey - Lección 6")

# Cargar imágenes
try:
    playerImg = pygame.image.load('assets/player.png')
except:
    playerImg = pygame.Surface((64, 64))
    playerImg.fill((0, 255, 0))  # Verde

try:
    enemyImg = pygame.image.load('assets/enemigo.png')
except:
    enemyImg = pygame.Surface((64, 64))
    enemyImg.fill((255, 0, 0))  # Rojo

try:
    bulletImg = pygame.image.load('assets/bullet.png')
except:
    bulletImg = pygame.Surface((8, 32))
    bulletImg.fill((255, 255, 0))  # Amarillo

try:
    barreraImg = pygame.image.load('assets/Barrera.png')
except:
    barreraImg = pygame.Surface((32, 32))
    barreraImg.fill((100, 100, 255))  # Azul

# Jugador
playerX = 370
playerY = 520
playerX_change = 0

# Bala del jugador
bulletX = 0
bulletY = 480
bulletY_change = 10
bullet_state = "ready"

# Enemigos básicos (6)
num_of_enemies = 6
enemyX = []
enemyY = []
enemyX_change = []
enemyY_change = []

for i in range(num_of_enemies):
    enemyX.append(random.randint(0, 736))
    enemyY.append(random.randint(50, 150))
    enemyX_change.append(4)
    enemyY_change.append(40)

# 🔫 ENEMIGOS TIPO 2 - QUE DISPARAN AUTOMÁTICAMENTE
num_of_enemies2 = 2  # Número de enemigos que disparan
enemy2X = []
enemy2Y = []
enemy2X_change = []
enemy2Y_change = []
enemy2_disparo_timer = []  # Temporizador para disparos automáticos

print(f"Creando {num_of_enemies2} enemigos que disparan...")

for i in range(num_of_enemies2):
    enemy2X.append(random.randint(0, 736))
    enemy2Y.append(random.randint(50, 150))
    enemy2X_change.append(2)  # Más lentos que los básicos
    enemy2Y_change.append(40)
    # Tiempo aleatorio para primer disparo (60-150 frames)
    enemy2_disparo_timer.append(random.randint(60, 150))
    print(f"Enemigo {i}: Temporizador inicial = {enemy2_disparo_timer[i]} frames")

# 💥 BALAS ENEMIGAS - SISTEMA DE BALAS MÚLTIPLES
# En lugar de una sola bala, usamos una lista para múltiples balas simultáneas
bullet2_list = []  # Lista de balas: [[x1, y1], [x2, y2], ...]

def fire_bullet2(x, y):
    """
    Añade una nueva bala enemiga a la lista.
    
    Args:
        x (int): Posición X donde disparar
        y (int): Posición Y donde disparar
    """
    # x + 28 centra la bala, y + 40 la posiciona debajo del enemigo
    bullet2_list.append([x + 28, y + 40])
    print(f"Enemigo disparó! Balas activas: {len(bullet2_list)}")

# Barreras
barreras = [
    [70, 480], [70, 500], [170, 480], [170, 500],
    [530, 480], [530, 500], [630, 480], [630, 500]
]
barreras_activas = [True] * 8

# Puntuación
score_value = 0
font = pygame.font.Font(None, 32)

# Colores
WHITE = (255, 255, 255)
BLACK = (0, 0, 0)
GRAY = (150, 150, 150)
RED = (255, 0, 0)

# Fuente para instrucciones
font_small = pygame.font.Font(None, 24)

# Instrucciones a mostrar
instructions = [
    "Lección 6: Enemigos que Disparan",
    "¡Cuidado! Ahora los enemigos también disparan",
    "← → para moverse | ESPACIO para disparar",
    "",
    "➡️ Siguiente: leccion_7_gameover.py"
]

def show_score(x, y):
    """Muestra la puntuación en pantalla"""
    score = font.render(f"Score: {score_value}", True, WHITE)
    screen.blit(score, (x, y))

def player(x, y):
    """Dibuja al jugador en pantalla"""
    screen.blit(playerImg, (x, y))

def enemy(x, y, i):
    """Dibuja un enemigo básico en pantalla"""
    screen.blit(enemyImg, (x, y))

def enemy2(x, y, i):
    """
    Dibuja un enemigo tipo 2 en pantalla.
    Usa el mismo sprite pero diferente comportamiento.
    """
    screen.blit(enemyImg, (x, y))

def barrera(x, y):
    """Dibuja una barrera en pantalla"""
    screen.blit(barreraImg, (x, y))

def fire_bullet(x, y):
    """Dispara una bala del jugador"""
    global bullet_state
    bullet_state = "fire"
    screen.blit(bulletImg, (x + 28, y + 10))

def isCollision(x1, y1, x2, y2):
    """Detecta colisión entre dos puntos"""
    distance = math.sqrt(math.pow(x1 - x2, 2) + math.pow(y1 - y2, 2))
    return distance < 27

# Bucle principal del juego
running = True
balas_enemigas_totales = 0

while running:
    screen.fill(BLACK)
    
    # Manejar eventos
    for event in pygame.event.get():
        if event.type == pygame.QUIT:
            running = False
        
        if event.type == pygame.KEYDOWN:
            if event.key == pygame.K_LEFT:
                playerX_change = -5
            if event.key == pygame.K_RIGHT:
                playerX_change = 5
            if event.key == pygame.K_SPACE:
                if bullet_state == "ready":
                    bulletX = playerX
                    fire_bullet(bulletX, bulletY)
            if event.key == pygame.K_ESCAPE:
                running = False
        
        if event.type == pygame.KEYUP:
            if event.key == pygame.K_LEFT or event.key == pygame.K_RIGHT:
                playerX_change = 0
    
    # Movimiento del jugador
    playerX += playerX_change
    playerX = max(0, min(playerX, 736))
    
    # 🎯 ENEMIGOS BÁSICOS (sin disparo)
    for i in range(num_of_enemies):
        enemyX[i] += enemyX_change[i]
        
        # Rebote en bordes
        if enemyX[i] <= 0:
            enemyX_change[i] = 4
            enemyY[i] += enemyY_change[i]
        elif enemyX[i] >= 736:
            enemyX_change[i] = -4
            enemyY[i] += enemyY_change[i]
        
        # Colisión con bala del jugador
        collision = isCollision(enemyX[i], enemyY[i], bulletX, bulletY)
        if collision:
            bulletY = 480
            bullet_state = "ready"
            score_value += 1
            enemyX[i] = random.randint(0, 736)
            enemyY[i] = random.randint(50, 150)
        
        enemy(enemyX[i], enemyY[i], i)
    
    # 🔫 ENEMIGOS TIPO 2 - CON DISPARO AUTOMÁTICO
    for i in range(num_of_enemies2):
        enemy2X[i] += enemy2X_change[i]
        
        # Rebote en bordes
        if enemy2X[i] <= 0:
            enemy2X_change[i] = 2
            enemy2Y[i] += enemy2Y_change[i]
        elif enemy2X[i] >= 736:
            enemy2X_change[i] = -2
            enemy2Y[i] += enemy2Y_change[i]
        
        # ⏱️ SISTEMA DE DISPARO AUTOMÁTICO
        # Reducir temporizador
        enemy2_disparo_timer[i] -= 1
        
        # Si llega a 0, disparar
        if enemy2_disparo_timer[i] <= 0:
            fire_bullet2(enemy2X[i], enemy2Y[i])
            balas_enemigas_totales += 1
            # Reiniciar temporizador con valor aleatorio
            enemy2_disparo_timer[i] = random.randint(60, 150)
        
        # Colisión con bala del jugador
        collision = isCollision(enemy2X[i], enemy2Y[i], bulletX, bulletY)
        if collision:
            bulletY = 480
            bullet_state = "ready"
            score_value += 2  # Más puntos por enemigo tipo 2
            enemy2X[i] = random.randint(0, 736)
            enemy2Y[i] = random.randint(50, 150)
        
        enemy2(enemy2X[i], enemy2Y[i], i)
    
    # 💥 MOVIMIENTO DE BALAS ENEMIGAS
    # Iterar sobre copia [:] para poder eliminar elementos seguramente
    for bullet in bullet2_list[:]:
        # Mover bala hacia ABAJO (dirección opuesta a la del jugador)
        bullet[1] += 5  # Sumar a Y (jugador resta)
        
        # 🔷 COLISIÓN CON BARRERAS
        for idx, (bx, by) in enumerate(barreras):
            if barreras_activas[idx] and isCollision(bx, by, bullet[0], bullet[1]):
                print(f"Barrera {idx} destruida por bala enemiga!")
                # Destruir barrera
                barreras_activas[idx] = False
                # Eliminar bala
                if bullet in bullet2_list:
                    bullet2_list.remove(bullet)
                break  # Salir del bucle de barreras
        
        # ❌ ELIMINAR BALA SI SALE DE PANTALLA
        if bullet[1] > 600:
            if bullet in bullet2_list:
                bullet2_list.remove(bullet)
    
    # Movimiento de bala del jugador
    if bullet_state == "fire":
        fire_bullet(bulletX, bulletY)
        bulletY -= bulletY_change
        
        # Resetear si sale de pantalla
        if bulletY <= 0:
            bulletY = 480
            bullet_state = "ready"
    
    # Dibujar balas enemigas
    for bullet in bullet2_list:
        screen.blit(bulletImg, (bullet[0], bullet[1]))
    
    # Dibujar barreras activas
    for idx, (x, y) in enumerate(barreras):
        if barreras_activas[idx]:
            barrera(x, y)
    
    # Dibujar elementos
    player(playerX, playerY)
    show_score(10, 10)
    
    # Mostrar instrucciones
    for i, text in enumerate(instructions):
        text_surface = font_small.render(text, True, WHITE)
        screen.blit(text_surface, (20, 520 + i * 25))
    
    # Información adicional sobre el sistema de disparo
    info_text = [
        "Sistema de Disparo Enemigo:",
        f"- Enemigos que disparan: {num_of_enemies2}",
        f"- Balas enemigas activas: {len(bullet2_list)}",
        f"- Balas totales disparadas: {balas_enemigas_totales}",
        "- Disparos automáticos con temporizador"
    ]
    
    for i, text in enumerate(info_text):
        text_surface = font_small.render(text, True, GRAY)
        screen.blit(text_surface, (20, 400 + i * 25))
    
    # 📊 Estado de temporizadores
    timer_info = [
        "Temporizadores:",
        f"Enemigo 0: {enemy2_disparo_timer[0]} frames",
        f"Enemigo 1: {enemy2_disparo_timer[1]} frames"
    ]
    
    for i, text in enumerate(timer_info):
        color = RED if "0:" in text or "1:" in text else GRAY
        text_surface = font_small.render(text, True, color)
        screen.blit(text_surface, (20, 300 + i * 25))
    
    # Leyenda
    legend = [
        ("Jugador", (0, 255, 0)),
        ("Enemigo básico", (255, 0, 0)),
        ("Enemigo disparador", (255, 100, 100)),
        ("Bala jugador", (255, 255, 0)),
        ("Bala enemiga", (255, 100, 0)),
        ("Barrera", (100, 100, 255))
    ]
    
    for i, (label, color) in enumerate(legend):
        pygame.draw.rect(screen, color, (620, 20 + i * 25, 15, 15))
        text_surface = font_small.render(label, True, WHITE)
        screen.blit(text_surface, (640, 20 + i * 25))
    
    pygame.display.update()

pygame.quit()
`,
    filename: "leccion_6_enemigos2.py",
    tips: [
        "Las balas enemigas se mueven hacia ABAJO (<code>bullet[1] += 5</code>), las del jugador hacia ARRIBA (<code>bulletY -= 10</code>)",
        "Usa <code>bullet2_list[:]</code> (con [:]) para iterar sobre una copia y poder eliminar elementos seguramente",
        "Ajusta <code>random.randint(30, 80)</code> para hacer enemigos que disparen más rápido",
        "Prueba con <code>num_of_enemies2 = 4</code> para más enemigos disparadores",
        "El <code>break</code> después de destruir una barrera evita errores de múltiples colisiones"
    ]
},
    
    7: {
    title: "Lección 7: Game Over y Sonido",
    subtitle: "Implementa el sistema de Game Over y efectos de sonido",
    time: "20 minutos",
    difficulty: "Avanzado",
    explanation: `
        <p>¡Bienvenido a la lección sobre Game Over y Sonido! Esta lección te enseñará a implementar el sistema final que determina cuándo termina el juego y cómo agregar efectos de sonido para hacer la experiencia más inmersiva.</p>
        
        <h3>🎯 ¿Qué es el Sistema de Game Over?</h3>
        <p>El sistema de Game Over detecta cuándo el jugador pierde y detiene el juego. En Space Invaders, hay dos formas principales de perder:</p>
        <ul>
            <li><strong>Los enemigos llegan al fondo:</strong> Si cualquier enemigo llega a Y=440, el jugador pierde</li>
            <li><strong>El jugador es golpeado:</strong> Si una bala enemiga golpea al jugador, el jugador pierde</li>
        </ul>
        
        <h3>⚠️ El Problema del Código Original</h3>
        <p>El código original tiene varios errores que deben corregirse:</p>
        
        <div class="code-preview">
            <code>
<span class="comment"># ❌ ERROR 1: enemy2Y es un entero, no una lista</span><br>
<span class="keyword">if</span> enemy2Y &gt; 440:  <span class="comment"># Correcto para un enemigo</span><br>
    &nbsp;&nbsp;<span class="keyword">for</span> j <span class="keyword">in</span> range(num_of_enemies2):<br>
    &nbsp;&nbsp;&nbsp;&nbsp;enemy2Y[j] = 2000  <span class="comment"># ❌ ERROR: enemy2Y no es lista</span><br>
<br>
<span class="comment"># ❌ ERROR 2: Disparo enemigo vinculado a tecla del jugador</span><br>
<span class="keyword">if</span> event.key == pygame.K_SPACE:<br>
    &nbsp;&nbsp;<span class="comment"># Disparo del jugador...</span><br>
    &nbsp;&nbsp;<span class="comment"># ❌ Disparo del enemigo (¡incorrecto!)</span><br>
    &nbsp;&nbsp;<span class="keyword">if</span> bullet_state2 is <span class="string">"ready"</span>:<br>
    &nbsp;&nbsp;&nbsp;&nbsp;fire_bullet2(bullet2X, bullet2Y)<br>
<br>
<span class="comment"># ❌ ERROR 3: Comparación con 'is' en lugar de '=='</span><br>
<span class="keyword">if</span> bullet_state <span style="color: #f44336;">is</span> <span class="string">"ready"</span>:  <span class="comment"># ❌ No recomendado</span><br>
<span class="keyword">if</span> bullet_state <span style="color: #10b981;">==</span> <span class="string">"ready"</span>:  <span class="comment"># ✅ Correcto</span>
            </code>
        </div>
        
        <h3>✅ La Solución: Sistema de Game Over Correcto</h3>
        <p>Usamos una variable booleana para controlar el estado del juego:</p>
        
        <div class="code-preview">
            <code>
<span class="comment"># ✅ Variable de estado del juego</span><br>
game_over = False<br>
<br>
<span class="comment"># ✅ Verificar Game Over por enemigos que llegan abajo</span><br>
<span class="keyword">for</span> i <span class="keyword">in</span> range(num_of_enemies):<br>
    &nbsp;&nbsp;<span class="keyword">if</span> enemyY[i] &gt; 440:<br>
    &nbsp;&nbsp;&nbsp;&nbsp;game_over = True<br>
    &nbsp;&nbsp;&nbsp;&nbsp;<span class="keyword">break</span><br>
<br>
<span class="comment"># ✅ Verificar Game Over por colisión con bala enemiga</span><br>
<span class="keyword">for</span> bullet <span class="keyword">in</span> bullet2_list:<br>
    &nbsp;&nbsp;<span class="keyword">if</span> isCollision(playerX, playerY, bullet[0], bullet[1]):<br>
    &nbsp;&nbsp;&nbsp;&nbsp;game_over = True<br>
    &nbsp;&nbsp;&nbsp;&nbsp;<span class="keyword">break</span><br>
<br>
<span class="comment"># ✅ Saltar lógica del juego si hay Game Over</span><br>
<span class="keyword">if</span> game_over:<br>
    &nbsp;&nbsp;game_over_text()<br>
    &nbsp;&nbsp;pygame.display.update()<br>
    &nbsp;&nbsp;<span class="keyword">continue</span>  <span class="comment"># Saltar resto del bucle</span>
            </code>
        </div>
        
        <h3>🔊 Sistema de Sonido con Pygame Mixer</h3>
        <p>Pygame tiene un módulo llamado <code>mixer</code> para manejar sonidos:</p>
        
        <div class="code-preview">
            <code>
<span class="keyword">import</span> pygame.mixer <span class="keyword">as</span> mixer<br>
<br>
<span class="comment"># ✅ Música de fondo (reproduce en loop)</span><br>
mixer.music.load(<span class="string">"sound.mp3"</span>)<br>
mixer.music.play(-1)  <span class="comment"># -1 = loop infinito</span><br>
<br>
<span class="comment"># ✅ Efectos de sonido</span><br>
bulletSound = mixer.Sound(<span class="string">"disparo.wav"</span>)<br>
explosionSound = mixer.Sound(<span class="string">"explosion.wav"</span>)<br>
<br>
<span class="comment"># ✅ Reproducir sonidos</span><br>
bulletSound.play()  <span class="comment"># Disparo</span><br>
explosionSound.play()  <span class="comment"># Explosión</span>
            </code>
        </div>
        
        <h3>🔑 Conceptos Clave:</h3>
        
        <h4>1. Manejo de Errores con Sonidos</h4>
        <p>No todos los usuarios tendrán los archivos de sonido, así que debemos manejar errores:</p>
        
        <div class="code-preview">
            <code>
<span class="keyword">try</span>:<br>
    &nbsp;&nbsp;bullet_sound = mixer.Sound(<span class="string">'disparo.wav'</span>)<br>
    &nbsp;&nbsp;explosion_sound = mixer.Sound(<span class="string">'explosion.wav'</span>)<br>
    &nbsp;&nbsp;mixer.music.load(<span class="string">'sound.mp3'</span>)<br>
    &nbsp;&nbsp;mixer.music.play(-1)<br>
<span class="keyword">except</span>:<br>
    &nbsp;&nbsp;print(<span class="string">"Sonidos no encontrados, continuando sin audio..."</span>)
            </code>
        </div>
        
        <h4>2. Función de Reinicio del Juego</h4>
        <p>Permite al jugador reiniciar después de Game Over:</p>
        
        <div class="code-preview">
            <code>
<span class="keyword">def</span> <span class="function">reset_game</span>():<br>
    &nbsp;&nbsp;<span class="comment"># Reiniciar variables del jugador</span><br>
    &nbsp;&nbsp;global playerX, playerY, bulletY, bullet_state<br>
    &nbsp;&nbsp;global score_value, game_over<br>
    &nbsp;&nbsp;<br>
    &nbsp;&nbsp;playerX = 370<br>
    &nbsp;&nbsp;playerY = 520<br>
    &nbsp;&nbsp;bulletY = 480<br>
    &nbsp;&nbsp;bullet_state = <span class="string">"ready"</span><br>
    &nbsp;&nbsp;score_value = 0<br>
    &nbsp;&nbsp;game_over = False<br>
    &nbsp;&nbsp;<br>
    &nbsp;&nbsp;<span class="comment"># Reiniciar enemigos</span><br>
    &nbsp;&nbsp;<span class="keyword">for</span> i <span class="keyword">in</span> range(num_of_enemies):<br>
    &nbsp;&nbsp;&nbsp;&nbsp;enemyX[i] = random.randint(0, 736)<br>
    &nbsp;&nbsp;&nbsp;&nbsp;enemyY[i] = random.randint(50, 150)<br>
    &nbsp;&nbsp;<br>
    &nbsp;&nbsp;<span class="comment"># Reiniciar balas enemigas</span><br>
    &nbsp;&nbsp;bullet2_list.clear()
            </code>
        </div>
        
        <h4>3. Mostrar Texto de Game Over</h4>
        <p>Usamos una fuente grande para mostrar el mensaje:</p>
        
        <div class="code-preview">
            <code>
<span class="comment"># Fuente para Game Over</span><br>
over_font = pygame.font.Font(<span class="string">'freesansbold.ttf'</span>, 64)<br>
<br>
<span class="keyword">def</span> <span class="function">game_over_text</span>():<br>
    &nbsp;&nbsp;over_text = over_font.render(<span class="string">"GAME OVER"</span>, True, (255, 0, 0))<br>
    &nbsp;&nbsp;screen.blit(over_text, (200, 250))<br>
<br>
<span class="comment"># En el bucle principal:</span><br>
<span class="keyword">if</span> game_over:<br>
    &nbsp;&nbsp;game_over_text()<br>
    &nbsp;&nbsp;<span class="comment"># Mostrar puntuación final</span><br>
    &nbsp;&nbsp;score_text = font.render(<br>
    &nbsp;&nbsp;&nbsp;&nbsp;f<span class="string">"Puntuación final: {score_value}"</span>, <br>
    &nbsp;&nbsp;&nbsp;&nbsp;True, <br>
    &nbsp;&nbsp;&nbsp;&nbsp;(255, 255, 255)<br>
    &nbsp;&nbsp;)<br>
    &nbsp;&nbsp;screen.blit(score_text, (250, 320))
            </code>
        </div>
        
        <h4>4. Tecla para Reiniciar</h4>
        <p>Permitir al jugador reiniciar presionando 'R':</p>
        
        <div class="code-preview">
            <code>
<span class="keyword">if</span> event.type == pygame.KEYDOWN:<br>
    &nbsp;&nbsp;<span class="comment"># Solo permitir movimiento si NO hay Game Over</span><br>
    &nbsp;&nbsp;<span class="keyword">if</span> event.key == pygame.K_LEFT <span class="keyword">and</span> <span style="color: #10b981;">not</span> game_over:<br>
    &nbsp;&nbsp;&nbsp;&nbsp;playerX_change = -5<br>
    &nbsp;&nbsp;<br>
    &nbsp;&nbsp;<span class="comment"># Reiniciar si hay Game Over y se presiona R</span><br>
    &nbsp;&nbsp;<span class="keyword">if</span> event.key == pygame.K_r <span class="keyword">and</span> game_over:<br>
    &nbsp;&nbsp;&nbsp;&nbsp;reset_game()
            </code>
        </div>
        
        <h3>🎨 Flujo Completo del Sistema</h3>
        
        <ol>
            <li><strong>Inicialización:</strong> Cargar sonidos y música de fondo</li>
            <li><strong>Detección:</strong> Verificar si enemigos llegan abajo o jugador es golpeado</li>
            <li><strong>Game Over:</strong> Establecer game_over = True</li>
            <li><strong>Mostrar mensaje:</strong> Dibujar texto "GAME OVER" en pantalla</li>
            <li><strong>Detener lógica:</strong> Saltar actualizaciones del juego</li>
            <li><strong>Reiniciar:</strong> Presionar 'R' para volver a jugar</li>
        </ol>
        
        <h3>💡 Comparación: Antes vs Después</h3>
        
        <div class="code-preview">
            <code>
<span class="comment"># ❌ Antes (código original con errores)</span><br>
<span class="keyword">if</span> enemy2Y &gt; 440:<br>
    &nbsp;&nbsp;<span class="keyword">for</span> j <span class="keyword">in</span> range(num_of_enemies2):<br>
    &nbsp;&nbsp;&nbsp;&nbsp;enemy2Y[j] = 2000  <span class="comment"># ❌ Error: enemy2Y no es lista</span><br>
<br>
<span class="comment"># ✅ Ahora (código corregido)</span><br>
<span class="keyword">if</span> enemy2Y[i] &gt; 440:  <span class="comment"># enemy2Y es lista</span><br>
    &nbsp;&nbsp;game_over = True<br>
    &nbsp;&nbsp;<span class="keyword">break</span>
            </code>
        </div>
        
        <h3>🚀 Próximos Pasos</h3>
        <p>En la próxima lección tendrás el juego completo con todas las características funcionando. ¡Prepárate para el gran final!</p>
        
        <div style="background: rgba(245, 158, 11, 0.2); padding: 15px; border-radius: 8px; margin-top: 20px;">
            <h4 style="color: var(--warning); margin-bottom: 10px;">⚠️ Importante:</h4>
            <p>Recuerda usar <code>continue</code> después de mostrar Game Over para saltar el resto del bucle. Esto evita que el juego siga procesando lógica después de terminar.</p>
        </div>
    `,
    code: `"""
╔══════════════════════════════════════════════════════════════╗
║  🎮 LECCIÓN 7: GAME OVER Y SONIDO                            ║
║  ==========================================================  ║
║  En esta lección aprenderás:                                 ║
║  ✅ Implementar sistema de Game Over                         ║
║  ✅ Detectar cuando los enemigos llegan al fondo             ║
║  ✅ Detectar colisión entre jugador y balas enemigas         ║
║  ✅ Agregar efectos de sonido y música de fondo              ║
╚══════════════════════════════════════════════════════════════╝

➡️  ANTERIOR: leccion_6_enemigos2.py
➡️  SIGUIENTE: leccion_8_final.py
"""

import pygame
import random
import math

pygame.init()

# Configuración de pantalla
screen = pygame.display.set_mode((800, 600))
pygame.display.set_caption("Bekenrey - Lección 7")

# 🎵 INTENTAR CARGAR SONIDOS (continuar sin ellos si no existen)
try:
    bullet_sound = pygame.mixer.Sound('disparo.wav')
    explosion_sound = pygame.mixer.Sound('explosion.wav')
    pygame.mixer.music.load('sound.mp3')
    pygame.mixer.music.play(-1)  # -1 = loop infinito
    print("✓ Sonidos cargados correctamente")
except:
    print("⚠️  Sonidos no encontrados, continuando sin audio...")

# Cargar imágenes
try:
    playerImg = pygame.image.load('assets/player.png')
except:
    playerImg = pygame.Surface((64, 64))
    playerImg.fill((0, 255, 0))  # Verde

try:
    enemyImg = pygame.image.load('assets/enemigo.png')
except:
    enemyImg = pygame.Surface((64, 64))
    enemyImg.fill((255, 0, 0))  # Rojo

try:
    bulletImg = pygame.image.load('assets/bullet.png')
except:
    bulletImg = pygame.Surface((8, 32))
    bulletImg.fill((255, 255, 0))  # Amarillo

try:
    barreraImg = pygame.image.load('assets/Barrera.png')
except:
    barreraImg = pygame.Surface((32, 32))
    barreraImg.fill((100, 100, 255))  # Azul

# Jugador
playerX = 370
playerY = 520
playerX_change = 0

# Bala del jugador
bulletX = 0
bulletY = 480
bulletY_change = 10
bullet_state = "ready"

# Enemigos básicos
num_of_enemies = 6
enemyX = []
enemyY = []
enemyX_change = []
enemyY_change = []

for i in range(num_of_enemies):
    enemyX.append(random.randint(0, 736))
    enemyY.append(random.randint(50, 150))
    enemyX_change.append(4)
    enemyY_change.append(40)

# Enemigos tipo 2 (que disparan)
num_of_enemies2 = 2
enemy2X = []
enemy2Y = []
enemy2X_change = []
enemy2Y_change = []
enemy2_disparo_timer = []

for i in range(num_of_enemies2):
    enemy2X.append(random.randint(0, 736))
    enemy2Y.append(random.randint(50, 150))
    enemy2X_change.append(2)
    enemy2Y_change.append(40)
    enemy2_disparo_timer.append(random.randint(60, 150))

# Balas enemigas
bullet2_list = []

# Barreras
barreras = [
    [70, 480], [70, 500], [170, 480], [170, 500],
    [530, 480], [530, 500], [630, 480], [630, 500]
]
barreras_activas = [True] * 8

# Puntuación
score_value = 0
font = pygame.font.Font(None, 32)

# 🎮 SISTEMA DE GAME OVER
game_over = False
over_font = pygame.font.Font(None, 64)

# Colores
WHITE = (255, 255, 255)
BLACK = (0, 0, 0)
GRAY = (150, 150, 150)
RED = (255, 0, 0)

# Fuente para instrucciones
font_small = pygame.font.Font(None, 24)

# Instrucciones a mostrar
instructions = [
    "Lección 7: Game Over y Sonido",
    "¡Cuidado! Si te golpean o los enemigos llegan abajo, pierdes",
    "Presiona R para reiniciar después de Game Over",
    "",
    "➡️ Siguiente: leccion_8_final.py"
]

def show_score(x, y):
    """Muestra la puntuación en pantalla"""
    score = font.render(f"Score: {score_value}", True, WHITE)
    screen.blit(score, (x, y))

def game_over_text():
    """Muestra el texto de Game Over en pantalla"""
    over_text = over_font.render("GAME OVER", True, RED)
    screen.blit(over_text, (250, 250))

def player(x, y):
    """Dibuja al jugador en pantalla"""
    screen.blit(playerImg, (x, y))

def enemy(x, y, i):
    """Dibuja un enemigo en pantalla"""
    screen.blit(enemyImg, (x, y))

def enemy2(x, y, i):
    """Dibuja un enemigo tipo 2 en pantalla"""
    screen.blit(enemyImg, (x, y))

def barrera(x, y):
    """Dibuja una barrera en pantalla"""
    screen.blit(barreraImg, (x, y))

def fire_bullet(x, y):
    """Dispara una bala del jugador"""
    global bullet_state
    bullet_state = "fire"
    screen.blit(bulletImg, (x + 28, y + 10))
    # Reproducir sonido de disparo
    try:
        bullet_sound.play()
    except:
        pass  # Continuar sin sonido si no está disponible

def fire_bullet2(x, y):
    """Añade una nueva bala enemiga a la lista"""
    bullet2_list.append([x + 28, y + 40])

def isCollision(x1, y1, x2, y2):
    """Detecta colisión entre dos puntos"""
    distance = math.sqrt(math.pow(x1 - x2, 2) + math.pow(y1 - y2, 2))
    return distance < 27

def reset_game():
    """
    Reinicia el juego a su estado inicial.
    Se llama cuando el jugador presiona 'R' después de Game Over.
    """
    global playerX, playerY, bulletY, bullet_state, score_value, game_over
    global enemyX, enemyY, enemy2X, enemy2Y, barreras_activas, bullet2_list
    
    print("🔄 Reiniciando juego...")
    
    # Reiniciar jugador
    playerX = 370
    playerY = 520
    bulletY = 480
    bullet_state = "ready"
    
    # Reiniciar puntuación
    score_value = 0
    game_over = False
    
    # Limpiar balas enemigas
    bullet2_list.clear()
    
    # Reiniciar enemigos básicos
    for i in range(num_of_enemies):
        enemyX[i] = random.randint(0, 736)
        enemyY[i] = random.randint(50, 150)
    
    # Reiniciar enemigos tipo 2
    for i in range(num_of_enemies2):
        enemy2X[i] = random.randint(0, 736)
        enemy2Y[i] = random.randint(50, 150)
        enemy2_disparo_timer[i] = random.randint(60, 150)
    
    # Reiniciar barreras
    barreras_activas = [True] * 8
    
    print("✓ Juego reiniciado")

# Bucle principal del juego
running = True

while running:
    screen.fill(BLACK)
    
    # Manejar eventos
    for event in pygame.event.get():
        if event.type == pygame.QUIT:
            running = False
        
        if event.type == pygame.KEYDOWN:
            # Movimiento del jugador (solo si NO hay Game Over)
            if event.key == pygame.K_LEFT and not game_over:
                playerX_change = -5
            if event.key == pygame.K_RIGHT and not game_over:
                playerX_change = 5
            
            # Disparo del jugador (solo si NO hay Game Over)
            if event.key == pygame.K_SPACE and bullet_state == "ready" and not game_over:
                bulletX = playerX
                fire_bullet(bulletX, bulletY)
            
            # Reiniciar juego después de Game Over
            if event.key == pygame.K_r and game_over:
                reset_game()
            
            # Salir del juego
            if event.key == pygame.K_ESCAPE:
                running = False
        
        if event.type == pygame.KEYUP:
            if event.key == pygame.K_LEFT or event.key == pygame.K_RIGHT:
                playerX_change = 0
    
    # 🎮 SI HAY GAME OVER, MOSTRAR MENSAJE Y SALTAR LÓGICA
    if game_over:
        game_over_text()
        
        # Mostrar puntuación final
        score_final = font.render(f"Puntuación final: {score_value}", True, WHITE)
        screen.blit(score_final, (280, 320))
        
        # Mostrar instrucción para reiniciar
        restart_text = font_small.render("Presiona 'R' para reiniciar", True, GRAY)
        screen.blit(restart_text, (300, 360))
        
        # Mostrar instrucciones
        for i, text in enumerate(instructions[:3]):
            text_surface = font_small.render(text, True, WHITE)
            screen.blit(text_surface, (20, 420 + i * 25))
        
        pygame.display.update()
        continue  # Saltar el resto del bucle
    
    # 🎯 MOVIMIENTO DE ENEMIGOS BÁSICOS
    for i in range(num_of_enemies):
        # 🔴 VERIFICAR GAME OVER (enemigos llegan abajo)
        if enemyY[i] > 440:
            print(f"❌ Game Over: Enemigo {i} llegó al fondo!")
            game_over = True
            break
        
        # Mover enemigo
        enemyX[i] += enemyX_change[i]
        
        # Rebote en bordes
        if enemyX[i] <= 0:
            enemyX_change[i] = 4
            enemyY[i] += enemyY_change[i]
        elif enemyX[i] >= 736:
            enemyX_change[i] = -4
            enemyY[i] += enemyY_change[i]
        
        # Colisión con bala del jugador
        collision = isCollision(enemyX[i], enemyY[i], bulletX, bulletY)
        if collision:
            try:
                explosion_sound.play()
            except:
                pass
            bulletY = 480
            bullet_state = "ready"
            score_value += 1
            enemyX[i] = random.randint(0, 736)
            enemyY[i] = random.randint(50, 150)
        
        enemy(enemyX[i], enemyY[i], i)
    
    # 🔫 MOVIMIENTO DE ENEMIGOS TIPO 2
    for i in range(num_of_enemies2):
        # 🔴 VERIFICAR GAME OVER
        if enemy2Y[i] > 440:
            print(f"❌ Game Over: Enemigo tipo 2 llegó al fondo!")
            game_over = True
            break
        
        # Mover enemigo
        enemy2X[i] += enemy2X_change[i]
        
        # Rebote en bordes
        if enemy2X[i] <= 0:
            enemy2X_change[i] = 2
            enemy2Y[i] += enemy2Y_change[i]
        elif enemy2X[i] >= 736:
            enemy2X_change[i] = -2
            enemy2Y[i] += enemy2Y_change[i]
        
        # Disparo automático
        enemy2_disparo_timer[i] -= 1
        if enemy2_disparo_timer[i] <= 0:
            fire_bullet2(enemy2X[i], enemy2Y[i])
            enemy2_disparo_timer[i] = random.randint(60, 150)
        
        # Colisión con bala del jugador
        collision = isCollision(enemy2X[i], enemy2Y[i], bulletX, bulletY)
        if collision:
            try:
                explosion_sound.play()
            except:
                pass
            bulletY = 480
            bullet_state = "ready"
            score_value += 2  # Más puntos por enemigo tipo 2
            enemy2X[i] = random.randint(0, 736)
            enemy2Y[i] = random.randint(50, 150)
        
        enemy2(enemy2X[i], enemy2Y[i], i)
    
    # 💥 MOVIMIENTO DE BALAS ENEMIGAS
    for bullet in bullet2_list[:]:
        # Mover bala hacia abajo
        bullet[1] += 5
        
        # 🔷 Colisión con barreras
        for idx, (bx, by) in enumerate(barreras):
            if barreras_activas[idx] and isCollision(bx, by, bullet[0], bullet[1]):
                try:
                    explosion_sound.play()
                except:
                    pass
                barreras_activas[idx] = False
                if bullet in bullet2_list:
                    bullet2_list.remove(bullet)
                break
        
        # 🔴 Colisión con jugador (Game Over)
        if isCollision(playerX, playerY, bullet[0], bullet[1]):
            print("❌ Game Over: Jugador golpeado por bala enemiga!")
            try:
                explosion_sound.play()
            except:
                pass
            game_over = True
            break
        
        # Eliminar bala si sale de pantalla
        if bullet[1] > 600:
            if bullet in bullet2_list:
                bullet2_list.remove(bullet)
    
    # Movimiento de bala del jugador
    if bulletY <= 0:
        bulletY = 480
        bullet_state = "ready"
    
    if bullet_state == "fire":
        fire_bullet(bulletX, bulletY)
        bulletY -= bulletY_change
    
    # Dibujar balas enemigas
    for bullet in bullet2_list:
        screen.blit(bulletImg, (bullet[0], bullet[1]))
    
    # Dibujar barreras activas
    for idx, (x, y) in enumerate(barreras):
        if barreras_activas[idx]:
            barrera(x, y)
    
    # Dibujar elementos
    player(playerX, playerY)
    show_score(10, 10)
    
    # Mostrar instrucciones
    for i, text in enumerate(instructions):
        text_surface = font_small.render(text, True, WHITE)
        screen.blit(text_surface, (20, 520 + i * 25))
    
    # Información adicional sobre el sistema
    info_text = [
        "Sistema de Game Over:",
        "- Enemigos llegan a Y=440",
        "- Jugador es golpeado por bala",
        f"- Estado: {'GAME OVER' if game_over else 'JUGANDO'}",
        "- Presiona R para reiniciar"
    ]
    
    for i, text in enumerate(info_text):
        text_surface = font_small.render(text, True, GRAY)
        screen.blit(text_surface, (20, 400 + i * 25))
    
    # Leyenda
    legend = [
        ("Jugador", (0, 255, 0)),
        ("Enemigo", (255, 0, 0)),
        ("Bala", (255, 255, 0)),
        ("Barrera", (100, 100, 255)),
        ("Game Over", (255, 0, 0))
    ]
    
    for i, (label, color) in enumerate(legend):
        pygame.draw.rect(screen, color, (650, 20 + i * 30, 20, 20))
        text_surface = font_small.render(label, True, WHITE)
        screen.blit(text_surface, (680, 20 + i * 30))
    
    pygame.display.update()

pygame.quit()
`,
    filename: "leccion_7_gameover.py",
    tips: [
        "Usa <code>continue</code> después de Game Over para saltar el resto del bucle",
        "Verifica <code>and not game_over</code> antes de permitir movimiento/disparo",
        "El sonido de explosión se reproduce en colisiones y Game Over",
        "La música de fondo usa <code>play(-1)</code> para loop infinito",
        "Usa <code>try/except</code> para manejar archivos de sonido que no existen"
    ]
},
    
    8: {
    title: "Lección 8: Juego Completo",
    subtitle: "¡Felicitaciones! Aquí está el juego completo con todas las características",
    time: "5 minutos",
    difficulty: "Experto",
    explanation: `
        <p>🎉 <strong>¡FELICITACIONES!</strong> 🎉</p>
        <p>Has llegado al final del tutorial y ahora tienes un juego completo de Space Invaders funcional. A lo largo de estas 8 lecciones, has aprendido conceptos fundamentales de desarrollo de videojuegos con Pygame.</p>
        
        <h3>📊 Resumen de lo Aprendido:</h3>
        
        <div style="background: rgba(102, 102, 241, 0.2); padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h4 style="color: var(--primary); margin-bottom: 15px;">🚀 Tu Viaje de Aprendizaje:</h4>
            <ul style="margin-left: 20px;">
                <li><strong>Lección 0:</strong> Configuración básica y bucle principal del juego</li>
                <li><strong>Lección 1:</strong> Movimiento del jugador con teclado</li>
                <li><strong>Lección 2:</strong> Sistema de disparo del jugador</li>
                <li><strong>Lección 3:</strong> Creación y movimiento de múltiples enemigos</li>
                <li><strong>Lección 4:</strong> Detección de colisiones y sistema de puntuación</li>
                <li><strong>Lección 5:</strong> Barreras protectoras con optimización de código</li>
                <li><strong>Lección 6:</strong> Enemigos que disparan automáticamente</li>
                <li><strong>Lección 7:</strong> Sistema de Game Over y efectos de sonido</li>
            </ul>
        </div>
        
        <h3>🎯 Características del Juego Completo:</h3>
        
        <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 15px; margin: 20px 0;">
            <div style="background: rgba(16, 185, 129, 0.1); padding: 15px; border-radius: 8px;">
                <h4 style="color: var(--success); margin-bottom: 10px;">✅ Jugador</h4>
                <ul style="margin-left: 20px; font-size: 14px;">
                    <li>Movimiento fluido con teclas</li>
                    <li>Sistema de disparo funcional</li>
                    <li>Límites de pantalla</li>
                </ul>
            </div>
            
            <div style="background: rgba(245, 158, 11, 0.1); padding: 15px; border-radius: 8px;">
                <h4 style="color: var(--warning); margin-bottom: 10px;">👾 Enemigos</h4>
                <ul style="margin-left: 20px; font-size: 14px;">
                    <li>6 enemigos básicos</li>
                    <li>2 enemigos que disparan</li>
                    <li>Movimiento automático</li>
                    <li>Rebote en bordes</li>
                </ul>
            </div>
            
            <div style="background: rgba(100, 100, 255, 0.1); padding: 15px; border-radius: 8px;">
                <h4 style="color: #64748b; margin-bottom: 10px;">🛡️ Defensa</h4>
                <ul style="margin-left: 20px; font-size: 14px;">
                    <li>8 barreras protectoras</li>
                    <li>Destrucción por balas</li>
                    <li>Protección estratégica</li>
                </ul>
            </div>
            
            <div style="background: rgba(255, 0, 0, 0.1); padding: 15px; border-radius: 8px;">
                <h4 style="color: var(--danger); margin-bottom: 10px;">🎮 Sistema</h4>
                <ul style="margin-left: 20px; font-size: 14px;">
                    <li>Puntuación en tiempo real</li>
                    <li>Game Over funcional</li>
                    <li>Efectos de sonido</li>
                    <li>Música de fondo</li>
                </ul>
            </div>
        </div>
        
        <h3>💡 Conceptos de Programación Aprendidos:</h3>
        
        <div class="code-preview">
            <code>
<span class="comment"># 📚 Estructuras de Datos</span><br>
<span class="keyword">listas</span> = []  <span class="comment"># Para múltiples enemigos y balas</span><br>
<span class="keyword">listas_bidimensionales</span> = [[x1,y1], [x2,y2]]  <span class="comment"># Para barreras</span><br>
<span class="keyword">diccionarios</span> = {}  <span class="comment"># Para estados (implícito)</span><br>
<br>
<span class="comment"># 🎯 Control de Flujo</span><br>
<span class="keyword">for</span> loops  <span class="comment"># Iteración sobre enemigos</span><br>
<span class="keyword">if/elif/else</span>  <span class="comment"># Decisiones y colisiones</span><br>
<span class="keyword">break/continue</span>  <span class="comment"># Control de bucles</span><br>
<br>
<span class="comment"># 🔧 Funciones</span><br>
<span class="keyword">def</span> nombre_funcion(parametros):  <span class="comment"># Modularización</span><br>
    &nbsp;&nbsp;<span class="keyword">return</span> valor<br>
<br>
<span class="comment"># 🎨 Programación Orientada a Eventos</span><br>
event.type == pygame.KEYDOWN  <span class="comment"># Manejo de eventos</span><br>
<br>
<span class="comment"># 🧮 Matemáticas para Juegos</span><br>
math.sqrt()  <span class="comment"># Distancia euclidiana</span><br>
random.randint()  <span class="comment"># Posiciones aleatorias</span>
            </code>
        </div>
        
        <h3>🚀 Ideas para Mejorar tu Juego:</h3>
        
        <h4>1. Sistema de Niveles</h4>
        <p>Aumenta la dificultad progresivamente:</p>
        <ul>
            <li>Más enemigos en niveles avanzados</li>
            <li>Enemigos más rápidos</li>
            <li>Nuevos tipos de enemigos</li>
        </ul>
        
        <h4>2. Sistema de Vidas</h4>
        <p>Permite al jugador cometer errores:</p>
        <div class="code-preview">
            <code>
player_lives = 3<br>
<br>
<span class="keyword">if</span> collision_with_enemy_bullet:<br>
    &nbsp;&nbsp;player_lives -= 1<br>
    &nbsp;&nbsp;<span class="keyword">if</span> player_lives &lt;= 0:<br>
    &nbsp;&nbsp;&nbsp;&nbsp;game_over = True
            </code>
        </div>
        
        <h4>3. Power-ups</h4>
        <p>Objetos especiales que caen de enemigos eliminados:</p>
        <ul>
            <li><strong>Disparo doble:</strong> Disparar dos balas simultáneamente</li>
            <li><strong>Escudo:</strong> Protección temporal</li>
            <li><strong>Rápido:</strong> Aumentar velocidad de disparo</li>
            <li><strong>Bomba:</strong> Eliminar todos los enemigos en pantalla</li>
        </ul>
        
        <h4>4. Menú Principal</h4>
        <p>Una pantalla de inicio profesional:</p>
        <ul>
            <li>Botón "Jugar"</li>
            <li>Botón "Instrucciones"</li>
            <li>Botón "Salir"</li>
            <li>High scores</li>
        </ul>
        
        <h4>5. High Scores</h4>
        <p>Guardar las mejores puntuaciones:</p>
        <div class="code-preview">
            <code>
<span class="comment"># Guardar en archivo</span><br>
<span class="keyword">with</span> open(<span class="string">'scores.txt'</span>, <span class="string">'a'</span>) <span class="keyword">as</span> f:<br>
    &nbsp;&nbsp;f.write(f<span class="string">"{player_name}:{score_value}\n"</span>)<br>
<br>
<span class="comment"># Cargar y mostrar</span><br>
<span class="keyword">with</span> open(<span class="string">'scores.txt'</span>, <span class="string">'r'</span>) <span class="keyword">as</span> f:<br>
    &nbsp;&nbsp;scores = f.readlines()
            </code>
        </div>
        
        <h4>6. Más Tipos de Enemigos</h4>
        <p>Variedad en el gameplay:</p>
        <ul>
            <li><strong>Jefe final:</strong> Enemigo grande con más vidas</li>
            <li><strong>Enemigos voladores:</strong> Se mueven de forma impredecible</li>
            <li><strong>Enemigos kamikaze:</strong> Se lanzan hacia el jugador</li>
        </ul>
        
        <h3>🎓 Próximos Pasos en tu Aprendizaje:</h3>
        
        <div style="background: rgba(245, 158, 11, 0.2); padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h4 style="color: var(--warning); margin-bottom: 15px;">📚 Recursos Recomendados:</h4>
            <ul style="margin-left: 20px;">
                <li><strong>Pygame Documentation:</strong> https://www.pygame.org/docs/</li>
                <li><strong>Python Game Development:</strong> Libros y tutoriales avanzados</li>
                <li><strong>Game Design Patterns:</strong> Aprende patrones de diseño para juegos</li>
                <li><strong>Git/GitHub:</strong> Versiona tu código y comparte proyectos</li>
                <li><strong>Game Jams:</strong> Participa en eventos de desarrollo de juegos</li>
            </ul>
        </div>
        
        <h3>🏆 Tu Primer Proyecto de Juego</h3>
        
        <p>Este juego de Space Invaders es tu primer proyecto completo. ¡Guárdalo con orgullo en tu portafolio! Puedes:</p>
        <ul>
            <li>Subirlo a GitHub para mostrar tus habilidades</li>
            <li>Compartirlo con amigos y familiares</li>
            <li>Usarlo como base para proyectos más complejos</li>
            <li>Incluirlo en tu CV como experiencia en desarrollo</li>
        </ul>
        
        <div style="background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%); padding: 25px; border-radius: 12px; margin: 30px 0; text-align: center;">
            <h2 style="color: white; margin-bottom: 15px;">🎉 ¡Eres un Desarrollador de Juegos! 🎉</h2>
            <p style="color: rgba(255, 255, 255, 0.9); font-size: 18px;">
                Has aprendido los fundamentos y creado tu primer juego completo. 
                ¡Ahora el cielo es el límite!
            </p>
        </div>
        
        <h3>💬 Comunidad y Soporte</h3>
        
        <p>No estás solo en este viaje. Únete a comunidades de desarrollo de juegos:</p>
        <ul>
            <li><strong>r/pygame</strong> - Comunidad de Pygame en Reddit</li>
            <li><strong>Pygame Discord</strong> - Chat en tiempo real con otros desarrolladores</li>
            <li><strong>Stack Overflow</strong> - Resuelve tus dudas técnicas</li>
            <li><strong>itch.io</strong> - Publica y comparte tus juegos</li>
        </ul>
        
        <div style="background: rgba(16, 185, 129, 0.2); padding: 15px; border-radius: 8px; margin-top: 20px; border-left: 4px solid var(--success);">
            <h4 style="color: var(--success); margin-bottom: 10px;">✨ Recuerda:</h4>
            <p>Cada gran desarrollador de juegos comenzó exactamente donde tú estás ahora. La clave es seguir practicando, experimentando y nunca dejar de aprender. ¡Tú puedes hacerlo!</p>
        </div>
    `,
    code: `"""
╔══════════════════════════════════════════════════════════════╗
║  🏆 LECCIÓN 8: JUEGO COMPLETO                                ║
║  ==========================================================  ║
║  ¡FELICITACIONES! Has completado el tutorial                 ║
║  Este es el juego Bekenrey completo con todas las            ║
║  características que aprendiste en cada lección.             ║
║                                                              ║
║  Características:                                            ║
║  ✅ Jugador con movimiento fluido                            ║
║  ✅ Sistema de disparo del jugador                           ║
║  ✅ 6 enemigos básicos que se mueven                         ║
║  ✅ 2 enemigos que disparan automáticamente                  ║
║  ✅ Sistema de puntuación                                    ║
║  ✅ 8 barreras protectoras                                   ║
║  ✅ Detección de colisiones                                  ║
║  ✅ Sistema de Game Over                                     ║
║  ✅ Efectos de sonido y música                               ║
╚══════════════════════════════════════════════════════════════╝

🎉 ¡Has completado el tutorial!
➡️  ANTERIOR: leccion_7_gameover.py

💡 SUGERENCIAS PARA MEJORAR:
- Añadir niveles con dificultad progresiva
- Sistema de vidas múltiples
- Power-ups (disparo doble, escudo, etc.)
- Menú principal con botones
- Guardar high scores en un archivo
- Más tipos de enemigos
"""

import pygame
import random
import math

pygame.init()

# ============================================
# CONFIGURACIÓN DE PANTALLA
# ============================================
screen = pygame.display.set_mode((800, 600))
pygame.display.set_caption("Bekenrey - Juego Completo")

# Cargar icono
try:
    icon = pygame.image.load('assets/icon.png')
    pygame.display.set_icon(icon)
except:
    pass

# ============================================
# 🎵 SISTEMA DE SONIDO
# ============================================
try:
    bullet_sound = pygame.mixer.Sound('disparo.wav')
    explosion_sound = pygame.mixer.Sound('explosion.wav')
    pygame.mixer.music.load('sound.mp3')
    pygame.mixer.music.play(-1)  # Loop infinito
    print("✓ Sonidos cargados correctamente")
except:
    print("⚠️  Sonidos no encontrados, continuando sin audio...")

# ============================================
# 🖼️ CARGAR IMÁGENES
# ============================================
try:
    background = pygame.image.load('assets/back.png')
except:
    background = None

try:
    playerImg = pygame.image.load('assets/player.png')
except:
    playerImg = pygame.Surface((64, 64))
    playerImg.fill((0, 255, 0))

try:
    enemyImg = pygame.image.load('assets/enemigo.png')
except:
    enemyImg = pygame.Surface((64, 64))
    enemyImg.fill((255, 0, 0))

try:
    bulletImg = pygame.image.load('assets/bullet.png')
except:
    bulletImg = pygame.Surface((8, 32))
    bulletImg.fill((255, 255, 0))

try:
    barreraImg = pygame.image.load('assets/Barrera.png')
except:
    barreraImg = pygame.Surface((32, 32))
    barreraImg.fill((100, 100, 255))

# ============================================
# 🎮 JUGADOR
# ============================================
playerX = 370
playerY = 520
playerX_change = 0

# ============================================
# 🔫 BALA DEL JUGADOR
# ============================================
bulletX = 0
bulletY = 480
bulletY_change = 10
bullet_state = "ready"

# ============================================
# 👾 ENEMIGOS BÁSICOS (6)
# ============================================
num_of_enemies = 6
enemyX = []
enemyY = []
enemyX_change = []
enemyY_change = []

for i in range(num_of_enemies):
    enemyX.append(random.randint(0, 736))
    enemyY.append(random.randint(50, 150))
    enemyX_change.append(4)
    enemyY_change.append(40)

# ============================================
# 💥 ENEMIGOS TIPO 2 - QUE DISPARAN (2)
# ============================================
num_of_enemies2 = 2
enemy2X = []
enemy2Y = []
enemy2X_change = []
enemy2Y_change = []
enemy2_disparo_timer = []

for i in range(num_of_enemies2):
    enemy2X.append(random.randint(0, 736))
    enemy2Y.append(random.randint(50, 150))
    enemy2X_change.append(2)
    enemy2Y_change.append(40)
    enemy2_disparo_timer.append(random.randint(60, 150))

# ============================================
# 🎯 BALAS ENEMIGAS - SISTEMA DE BALAS MÚLTIPLES
# ============================================
bullet2_list = []

# ============================================
# 🛡️ BARRERAS PROTECTORAS
# ============================================
barreras = [
    [70, 480], [70, 500], [170, 480], [170, 500],
    [530, 480], [530, 500], [630, 480], [630, 500]
]
barreras_activas = [True] * 8

# ============================================
# 📊 PUNTUACIÓN
# ============================================
score_value = 0
font = pygame.font.Font('freesansbold.ttf', 32)
textX = 10
textY = 10

# ============================================
# 🎮 SISTEMA DE GAME OVER
# ============================================
game_over = False
over_font = pygame.font.Font('freesansbold.ttf', 64)

# ============================================
# 🎨 COLORES Y FUENTES
# ============================================
WHITE = (255, 255, 255)
BLACK = (0, 0, 0)
GRAY = (150, 150, 150)
RED = (255, 0, 0)

small_font = pygame.font.Font(None, 28)

# ============================================
# 📝 FUNCIONES DEL JUEGO
# ============================================

def show_score(x, y):
    """Muestra la puntuación en pantalla"""
    score = font.render(f"Score: {score_value}", True, WHITE)
    screen.blit(score, (x, y))

def game_over_text():
    """Muestra el texto de Game Over en pantalla"""
    over_text = over_font.render("GAME OVER", True, RED)
    screen.blit(over_text, (200, 250))

def player(x, y):
    """Dibuja al jugador en pantalla"""
    screen.blit(playerImg, (x, y))

def enemy(x, y, i):
    """Dibuja un enemigo en pantalla"""
    screen.blit(enemyImg, (x, y))

def enemy2(x, y, i):
    """Dibuja un enemigo tipo 2 en pantalla"""
    screen.blit(enemyImg, (x, y))

def barrera(x, y):
    """Dibuja una barrera en pantalla"""
    screen.blit(barreraImg, (x, y))

def fire_bullet(x, y):
    """Dispara una bala del jugador"""
    global bullet_state
    bullet_state = "fire"
    screen.blit(bulletImg, (x + 28, y + 10))
    try:
        bullet_sound.play()
    except:
        pass

def fire_bullet2(x, y):
    """Añade una nueva bala enemiga a la lista"""
    bullet2_list.append([x + 28, y + 40])

def isCollision(x1, y1, x2, y2, threshold=27):
    """
    Detecta colisión entre dos puntos usando distancia euclidiana.
    
    Args:
        x1, y1: Coordenadas del primer objeto
        x2, y2: Coordenadas del segundo objeto
        threshold: Distancia mínima para colisión (default: 27)
    
    Returns:
        bool: True si hay colisión, False si no
    """
    distance = math.sqrt(math.pow(x1 - x2, 2) + math.pow(y1 - y2, 2))
    return distance < threshold

def reset_game():
    """
    Reinicia el juego a su estado inicial.
    Se llama cuando el jugador presiona 'R' después de Game Over.
    """
    global playerX, playerY, bulletY, bullet_state, score_value, game_over
    global enemyX, enemyY, enemy2X, enemy2Y, barreras_activas, bullet2_list
    
    print("🔄 Reiniciando juego...")
    
    # Reiniciar jugador
    playerX = 370
    playerY = 520
    bulletY = 480
    bullet_state = "ready"
    
    # Reiniciar puntuación
    score_value = 0
    game_over = False
    
    # Limpiar balas enemigas
    bullet2_list.clear()
    
    # Reiniciar enemigos básicos
    for i in range(num_of_enemies):
        enemyX[i] = random.randint(0, 736)
        enemyY[i] = random.randint(50, 150)
    
    # Reiniciar enemigos tipo 2
    for i in range(num_of_enemies2):
        enemy2X[i] = random.randint(0, 736)
        enemy2Y[i] = random.randint(50, 150)
        enemy2_disparo_timer[i] = random.randint(60, 150)
    
    # Reiniciar barreras
    barreras_activas = [True] * 8
    
    print("✓ Juego reiniciado")

# ============================================
# 🎮 BUCLE PRINCIPAL DEL JUEGO
# ============================================

print("🎮 Iniciando Bekenrey - ¡Que comience la batalla!")
running = True

while running:
    # Dibujar fondo
    if background:
        screen.blit(background, (0, 0))
    else:
        screen.fill(BLACK)
    
    # ============================================
    # 🎯 MANEJAR EVENTOS
    # ============================================
    for event in pygame.event.get():
        if event.type == pygame.QUIT:
            running = False
            print("👋 Saliendo del juego...")
        
        if event.type == pygame.KEYDOWN:
            # Movimiento del jugador (solo si NO hay Game Over)
            if event.key == pygame.K_LEFT and not game_over:
                playerX_change = -5
            if event.key == pygame.K_RIGHT and not game_over:
                playerX_change = 5
            
            # Disparo del jugador (solo si NO hay Game Over)
            if event.key == pygame.K_SPACE and bullet_state == "ready" and not game_over:
                bulletX = playerX
                fire_bullet(bulletX, bulletY)
            
            # Reiniciar juego después de Game Over
            if event.key == pygame.K_r and game_over:
                reset_game()
            
            # Salir del juego
            if event.key == pygame.K_ESCAPE:
                running = False
        
        if event.type == pygame.KEYUP:
            if event.key == pygame.K_LEFT or event.key == pygame.K_RIGHT:
                playerX_change = 0
    
    # ============================================
    # 🎮 SI HAY GAME OVER, MOSTRAR MENSAJE Y SALTAR LÓGICA
    # ============================================
    if game_over:
        game_over_text()
        
        # Mostrar puntuación final
        score_final = small_font.render(f"Puntuación final: {score_value}", True, WHITE)
        screen.blit(score_final, (280, 320))
        
        # Mostrar instrucción para reiniciar
        restart_text = small_font.render("Presiona 'R' para reiniciar", True, GRAY)
        screen.blit(restart_text, (250, 360))
        
        pygame.display.update()
        continue  # Saltar el resto del bucle
    
    # ============================================
    # 🎯 MOVIMIENTO DE ENEMIGOS BÁSICOS
    # ============================================
    for i in range(num_of_enemies):
        # 🔴 VERIFICAR GAME OVER (enemigos llegan abajo)
        if enemyY[i] > 440:
            print(f"❌ Game Over: Enemigo {i} llegó al fondo!")
            game_over = True
            break
        
        # Mover enemigo
        enemyX[i] += enemyX_change[i]
        
        # Rebote en bordes
        if enemyX[i] <= 0:
            enemyX_change[i] = 4
            enemyY[i] += enemyY_change[i]
        elif enemyX[i] >= 736:
            enemyX_change[i] = -4
            enemyY[i] += enemyY_change[i]
        
        # Colisión con bala del jugador
        collision = isCollision(enemyX[i], enemyY[i], bulletX, bulletY)
        if collision:
            try:
                explosion_sound.play()
            except:
                pass
            bulletY = 480
            bullet_state = "ready"
            score_value += 1
            enemyX[i] = random.randint(0, 736)
            enemyY[i] = random.randint(50, 150)
        
        enemy(enemyX[i], enemyY[i], i)
    
    # ============================================
    # 💥 MOVIMIENTO DE ENEMIGOS TIPO 2
    # ============================================
    for i in range(num_of_enemies2):
        # 🔴 VERIFICAR GAME OVER
        if enemy2Y[i] > 440:
            print(f"❌ Game Over: Enemigo tipo 2 llegó al fondo!")
            game_over = True
            break
        
        # Mover enemigo
        enemy2X[i] += enemy2X_change[i]
        
        # Rebote en bordes
        if enemy2X[i] <= 0:
            enemy2X_change[i] = 2
            enemy2Y[i] += enemy2Y_change[i]
        elif enemy2X[i] >= 736:
            enemy2X_change[i] = -2
            enemy2Y[i] += enemy2Y_change[i]
        
        # ⏱️ DISPARO AUTOMÁTICO
        enemy2_disparo_timer[i] -= 1
        if enemy2_disparo_timer[i] <= 0:
            fire_bullet2(enemy2X[i], enemy2Y[i])
            enemy2_disparo_timer[i] = random.randint(60, 150)
        
        # Colisión con bala del jugador
        collision = isCollision(enemy2X[i], enemy2Y[i], bulletX, bulletY)
        if collision:
            try:
                explosion_sound.play()
            except:
                pass
            bulletY = 480
            bullet_state = "ready"
            score_value += 2  # Más puntos por enemigo tipo 2
            enemy2X[i] = random.randint(0, 736)
            enemy2Y[i] = random.randint(50, 150)
        
        enemy2(enemy2X[i], enemy2Y[i], i)
    
    # ============================================
    # 🎯 MOVIMIENTO DE BALAS ENEMIGAS
    # ============================================
    for bullet in bullet2_list[:]:  # Iterar sobre copia
        # Mover bala hacia abajo
        bullet[1] += 5
        
        # 🔷 Colisión con barreras
        for idx, (bx, by) in enumerate(barreras):
            if barreras_activas[idx] and isCollision(bx, by, bullet[0], bullet[1]):
                try:
                    explosion_sound.play()
                except:
                    pass
                barreras_activas[idx] = False
                if bullet in bullet2_list:
                    bullet2_list.remove(bullet)
                break
        
        # 🔴 Colisión con jugador (Game Over)
        if isCollision(playerX, playerY, bullet[0], bullet[1]):
            print("❌ Game Over: Jugador golpeado por bala enemiga!")
            try:
                explosion_sound.play()
            except:
                pass
            game_over = True
            break
        
        # Eliminar bala si sale de pantalla
        if bullet[1] > 600:
            if bullet in bullet2_list:
                bullet2_list.remove(bullet)
    
    # ============================================
    # 🔫 MOVIMIENTO DE BALA DEL JUGADOR
    # ============================================
    if bulletY <= 0:
        bulletY = 480
        bullet_state = "ready"
    
    if bullet_state == "fire":
        fire_bullet(bulletX, bulletY)
        bulletY -= bulletY_change
    
    # ============================================
    # 🎨 DIBUJAR ELEMENTOS EN PANTALLA
    # ============================================
    
    # Dibujar balas enemigas
    for bullet in bullet2_list:
        screen.blit(bulletImg, (bullet[0], bullet[1]))
    
    # Dibujar barreras activas
    for idx, (x, y) in enumerate(barreras):
        if barreras_activas[idx]:
            barrera(x, y)
    
    # Dibujar jugador
    player(playerX, playerY)
    
    # Mostrar puntuación
    show_score(textX, textY)
    
    # Actualizar pantalla
    pygame.display.update()

print(f"🎮 Juego terminado. Puntuación final: {score_value}")
pygame.quit()
`,
    filename: "leccion_8_final.py",
    tips: [
        "¡Felicidades por completar el tutorial completo!",
        "Guarda este código como referencia para futuros proyectos",
        "Intenta añadir un sistema de vidas: <code>player_lives = 3</code>",
        "Crea diferentes tipos de enemigos con comportamientos únicos",
        "Implementa un menú principal con botones usando <code>pygame.draw.rect()</code>",
        "Guarda los high scores en un archivo: <code>with open('scores.txt', 'a') as f:</code>",
        "Experimenta con diferentes velocidades y patrones de movimiento",
        "Añade power-ups que caigan de enemigos eliminados",
        "Crea un sistema de niveles que aumente la dificultad progresivamente",
        "¡Comparte tu juego con amigos y en redes sociales!"
    ]
}
};

// Íconos para cada lección
const lessonIcons = [
    "fa-terminal",      // Lección 0
    "fa-user",          // Lección 1
    "fa-bolt",          // Lección 2
    "fa-robot",         // Lección 3
    "fa-bullseye",      // Lección 4
    "fa-shield-alt",    // Lección 5
    "fa-crosshairs",    // Lección 6
    "fa-skull",         // Lección 7
    "fa-trophy"         // Lección 8
];

// Nombres de las lecciones para el menú
const lessonNames = [
    "Configuración Básica",
    "Movimiento del Jugador",
    "Sistema de Disparo",
    "Enemigos Básicos",
    "Colisiones y Puntuación",
    "Barreras Protectoras",
    "Enemigos que Disparan",
    "Game Over y Sonido",
    "Juego Completo"
];