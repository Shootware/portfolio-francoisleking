# ============================================================
# Genere public/og-image.png (1200x630) - OpenGraph / Twitter
# Usage : powershell -File scripts/generate-og-image.ps1
# Methode : System.Drawing (GDI+) - polices systeme Windows
# ============================================================
Add-Type -AssemblyName System.Drawing

$W = 1200; $H = 630
$bmp = New-Object System.Drawing.Bitmap($W, $H)
$g = [System.Drawing.Graphics]::FromImage($bmp)
$g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
$g.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAlias

function SolidBrush([int]$r, [int]$gg, [int]$b) { New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, $r, $gg, $b)) }

# --- Fond ---
$g.Clear([System.Drawing.Color]::FromArgb(255,12,12,10))

# --- Grille 64px ---
$gridPen = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(7,255,255,255))
for ($x = 64; $x -lt $W; $x += 64) { $g.DrawLine($gridPen, $x, 0, $x, $H) }
for ($y = 64; $y -lt $H; $y += 64) { $g.DrawLine($gridPen, 0, $y, $W, $y) }

# --- Halo violet radial ---
$glowPath = New-Object System.Drawing.Drawing2D.GraphicsPath
$glowPath.AddEllipse(276, -283, 1320, 693)
$glowBrush = New-Object System.Drawing.Drawing2D.PathGradientBrush($glowPath)
$glowBrush.CenterColor = [System.Drawing.Color]::FromArgb(42,139,92,246)
$glowBrush.SurroundColors = @([System.Drawing.Color]::FromArgb(0,139,92,246))
$g.FillPath($glowBrush, $glowPath)

# --- Fontes (tailles en px) ---
$fMono22  = New-Object System.Drawing.Font('Courier New', 22, [System.Drawing.FontStyle]::Regular, [System.Drawing.GraphicsUnit]::Pixel)
$fSerif48 = New-Object System.Drawing.Font('Georgia', 48, [System.Drawing.FontStyle]::Italic, [System.Drawing.GraphicsUnit]::Pixel)
$fName96  = New-Object System.Drawing.Font('Arial Black', 96, [System.Drawing.FontStyle]::Regular, [System.Drawing.GraphicsUnit]::Pixel)
$fBold32  = New-Object System.Drawing.Font('Arial', 32, [System.Drawing.FontStyle]::Bold, [System.Drawing.GraphicsUnit]::Pixel)
$fSans24  = New-Object System.Drawing.Font('Arial', 24, [System.Drawing.FontStyle]::Regular, [System.Drawing.GraphicsUnit]::Pixel)
$fMono24  = New-Object System.Drawing.Font('Courier New', 24, [System.Drawing.FontStyle]::Regular, [System.Drawing.GraphicsUnit]::Pixel)
$fMono17  = New-Object System.Drawing.Font('Courier New', 17, [System.Drawing.FontStyle]::Regular, [System.Drawing.GraphicsUnit]::Pixel)
$fMono14  = New-Object System.Drawing.Font('Courier New', 14, [System.Drawing.FontStyle]::Regular, [System.Drawing.GraphicsUnit]::Pixel)

# --- Textes gauche ---
$g.DrawString('// portfolio - 2026', $fMono22, (SolidBrush 136 136 131), 80, 100)
$g.DrawString('Abade', $fSerif48, (SolidBrush 136 136 131), 80, 146)
$g.DrawString('FRANCOIS', $fName96, (SolidBrush 255 255 255), 76, 210)
$g.DrawString('GABIE', $fName96, (SolidBrush 255 255 255), 76, 318)

# --- Barre accent degrade ---
$accentRect = New-Object System.Drawing.Rectangle(82, 430, 190, 6)
$accentBrush = New-Object System.Drawing.Drawing2D.LinearGradientBrush($accentRect, [System.Drawing.Color]::FromArgb(255,167,139,250), [System.Drawing.Color]::FromArgb(255,139,92,246), 0)
$g.FillRectangle($accentBrush, $accentRect)

$g.DrawString('Tech Lead & Software Architect', $fBold32, (SolidBrush 255 255 255), 80, 452)
$sep = [string][char]0x00B7
$e = [string][char]0x00E9
$g.DrawString(($sep + ' React ' + $sep + ' Next.js ' + $sep + ' Python ' + $sep + ' Django ' + $sep + ' Yaound' + $e), $fSans24, (SolidBrush 136 136 131), 80, 502)
$g.DrawString('ingabadefrancois.vercel.app', $fMono24, (SolidBrush 139 92 246), 80, 564)

# --- Fenetre dev ---
$winPath = New-Object System.Drawing.Drawing2D.GraphicsPath
$winPath.AddArc(760, 110, 24, 24, 180, 90)
$winPath.AddArc(1096, 110, 24, 24, 270, 90)
$winPath.AddArc(1096, 486, 24, 24, 0, 90)
$winPath.AddArc(760, 486, 24, 24, 90, 90)
$winPath.CloseFigure()
$winBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255,18,18,16))
$g.FillPath($winBrush, $winPath)
$winPen = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(24,255,255,255))
$g.DrawPath($winPen, $winPath)

# Barre de titre + feux tricolores
$barBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255,24,24,21))
$g.FillRectangle($barBrush, 761, 111, 358, 37)
$g.FillEllipse((SolidBrush 255 95 86), 780, 123, 11, 11)
$g.FillEllipse((SolidBrush 255 189 46), 802, 123, 11, 11)
$g.FillEllipse((SolidBrush 39 201 63), 824, 123, 11, 11)
$g.DrawString('dev - zsh', $fMono14, (SolidBrush 136 136 131), 852, 124)

# --- Lignes de code ---
$brushes = @{
  ln  = SolidBrush 74 74 74
  kw  = SolidBrush 255 123 114
  fn  = SolidBrush 121 192 255
  str = SolidBrush 165 214 255
  txt = SolidBrush 201 209 217
}
$cw = 10.2

# Format : 'texte~cle|texte~cle|...' (pas de tableaux imbriques -> aucun aplatissement PS)
$lines = @(
  'const ~kw|dev = {~txt',
  '  name: ~txt|''Francois''~str|,~txt',
  '  stack: [~txt',
  '    ~txt|''Next.js''~str|, ~txt|''Python''~str|,~txt',
  '    ~txt|''Django''~str|, ~txt|''React''~str',
  '  ],~txt',
  '  ship: ~txt|fast~fn',
  '};~kw'
)

for ($i = 0; $i -lt $lines.Count; $i++) {
  $n = $i + 1
  $y = 110 + 48 + $i * 31
  $prefix = ('{0,2}  ' -f $n)
  $g.DrawString($prefix, $fMono17, $brushes.ln, (760 + 32), $y)
  $off = $prefix.Length
  foreach ($pair in $lines[$i].Split('|')) {
    $parts = $pair.Split('~')
    $text = $parts[0]; $key = $parts[1]
    $g.DrawString($text, $fMono17, $brushes[$key], (760 + 32 + $off * $cw), $y)
    $off += $text.Length
  }
}

# Curseur violet
$g.FillRectangle((SolidBrush 139 92 246), (760 + 32 + 2 * $cw), (110 + 48 + 8 * 31), 10, 18)

$bmp.Save('public/og-image.png', [System.Drawing.Imaging.ImageFormat]::Png)
$g.Dispose(); $bmp.Dispose()
Write-Host 'OK public/og-image.png'
