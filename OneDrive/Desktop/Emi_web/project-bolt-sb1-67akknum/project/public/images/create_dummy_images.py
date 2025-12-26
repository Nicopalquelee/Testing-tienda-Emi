from PIL import Image, ImageDraw, ImageFont
import os

# Lista de juegos con sus nombres de imagen
games = [
    "dixit_odyssey",
    "aventureros_tren_amsterdam",
    "aventureros_tren_london",
    "aventureros_tren_san_francisco",
    "aventureros_tren_new_york",
    "hanabi",
    "patchwork_halloween",
    "times_up_family",
    "mixmo",
    "preguntados",
    "monopoly_star_wars",
    "monopoly_fortnite"
]

# Colores azul marino y blanco
NAVY_BLUE = (25, 55, 109)
WHITE = (255, 255, 255)
LIGHT_BLUE = (100, 150, 200)

# Crear imágenes
for game in games:
    # Crear imagen
    img = Image.new('RGB', (400, 300), NAVY_BLUE)
    draw = ImageDraw.Draw(img)
    
    # Dibujar un rectángulo decorativo
    draw.rectangle([20, 20, 380, 280], outline=LIGHT_BLUE, width=3)
    
    # Texto del nombre del juego
    text = game.replace('_', ' ').title()
    
    # Intentar usar una fuente, sino usar la default
    try:
        font = ImageFont.truetype("arial.ttf", 28)
    except:
        font = ImageFont.load_default()
    
    # Obtener tamaño del texto para centrarlo
    bbox = draw.textbbox((0, 0), text, font=font)
    text_width = bbox[2] - bbox[0]
    text_height = bbox[3] - bbox[1]
    
    x = (400 - text_width) / 2
    y = (300 - text_height) / 2
    
    # Dibujar texto
    draw.text((x, y), text, fill=WHITE, font=font)
    
    # Guardar imagen
    img.save(f"{game}.png")
    print(f"Creada imagen: {game}.png")

print("¡Todas las imágenes dummy han sido creadas!")
