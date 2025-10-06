# 📸 Como Adicionar as Imagens Reais

## Imagens Necessárias

Você precisa adicionar as seguintes imagens na pasta `public/`:

### 1. **Badges**
- ✅ `performance-badge.svg` - Badge "+ performance" (já criado como SVG)
- ✅ `resultado-badge.svg` - Badge "+ resultado" (já criado como SVG)

### 2. **Mockups do Dashboard**

Salve a imagem do mockup (laptop + mobile) que você enviou como:
- 📱 `mockup-dashboard.png` ou `mockup-dashboard.jpg`

Para a tela do laptop:
- 💻 `dashboard-laptop.png` ou `dashboard-laptop.jpg`

Para a tela do mobile:
- 📱 `dashboard-mobile.png` ou `dashboard-mobile.jpg`

## Como Substituir

### Opção 1: Usar a imagem completa do mockup
Se você quiser usar a imagem completa (laptop + mobile) que enviou:

1. Salve a imagem como `public/mockup-dashboard.png`
2. No arquivo `src/App.tsx`, linha ~96, a imagem já está sendo usada

### Opção 2: Usar imagens separadas

1. **Dashboard do Laptop**: Salve como `public/dashboard-laptop.png`
2. **Dashboard do Mobile**: Salve como `public/dashboard-mobile.png`
3. Atualize o código em `src/App.tsx`:

```tsx
<div className="laptop-mockup">
  <img src="/dashboard-laptop.png" alt="Laptop Dashboard" />
</div>
<div className="mobile-mockup">
  <img src="/dashboard-mobile.png" alt="Mobile" />
</div>
```

## Formatos Aceitos

- ✅ PNG (recomendado para imagens com transparência)
- ✅ JPG/JPEG (para fotos)
- ✅ SVG (para ícones e logos)
- ✅ WEBP (para melhor performance)

## Dicas

1. **Otimize as imagens** antes de adicionar:
   - Laptop: máximo 1200px de largura
   - Mobile: máximo 400px de largura
   
2. **Use ferramentas online** como:
   - TinyPNG.com (compressão PNG)
   - Squoosh.app (compressão geral)
   
3. **Nomes de arquivo**: Use nomes descritivos e sem espaços
   - ✅ `dashboard-laptop.png`
   - ❌ `Imagem do Dashboard (1).png`

## Localização dos Arquivos

```
Notion-Para-Agencias/
├── public/
│   ├── performance-badge.svg ✅
│   ├── resultado-badge.svg ✅
│   ├── mockup-dashboard.png ⬅️ Adicione aqui
│   ├── dashboard-laptop.png (opcional)
│   └── dashboard-mobile.png (opcional)
```

## Precisa de Ajuda?

Se tiver dúvidas sobre como exportar ou preparar as imagens, me avise!

