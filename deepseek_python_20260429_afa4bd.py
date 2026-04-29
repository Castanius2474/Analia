# install_icons.py - Script para generar íconos PWA
from PIL import Image, ImageDraw, ImageFont
import os

# Crear carpeta icons si no existe
if not os.path.exists('icons'):
    os.makedirs('icons')

# Tamaños requeridos para PWA
sizes = [72, 96, 128, 144, 152, 192, 384, 512]

for size in sizes:
    # Crear imagen con fondo rosa
    img = Image.new('RGB', (size, size), color='#ff69b4')
    draw = ImageDraw.Draw(img)
    
    # Dibujar nota musical
    center = size // 2
    radius = size // 3
    
    # Círculo central
    draw.ellipse([center - radius, center - radius, center + radius, center + radius], 
                 fill='white', outline='white', width=3)
    
    # Línea de la nota musical
    draw.rectangle([center, center - radius, center + radius//3, center + radius], 
                   fill='white')
    
    # Guardar ícono
    img.save(f'icons/icon-{size}.png')
    print(f'✅ Icono {size}x{size} creado')

print('🎵 Todos los íconos generados exitosamente')