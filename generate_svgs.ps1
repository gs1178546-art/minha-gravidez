$assetsDir = "assets"
if (!(Test-Path $assetsDir)) { New-Item -ItemType Directory -Path $assetsDir }

$weeks = 4..40
foreach ($w in $weeks) {
    $filename = "baby_week_$( $w.ToString('00') ).svg"
    $path = Join-Path $assetsDir $filename
    $radius1 = 100 + ($w * 5)
    $radius2 = 50 + ($w * 4)
    
    $svg = @"
<svg xmlns="http://www.w3.org/2000/svg" width="800" height="800" viewBox="0 0 800 800">
  <defs>
    <radialGradient id="grad1" cx="50%" cy="50%" r="50%" fx="50%" fy="50%">
      <stop offset="0%" style="stop-color:#ff9a9e;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#fecfef;stop-opacity:1" />
    </radialGradient>
  </defs>
  <rect width="100%" height="100%" fill="url(#grad1)" />
  <circle cx="400" cy="400" r="$radius1" fill="#ffffff" opacity="0.3" />
  <circle cx="400" cy="400" r="$radius2" fill="#ffffff" opacity="0.5" />
  <text x="400" y="420" font-family="Arial, sans-serif" font-size="80" font-weight="bold" fill="#ff4d6d" text-anchor="middle">Semana $w</text>
  <text x="400" y="500" font-family="Arial, sans-serif" font-size="40" fill="#ff4d6d" text-anchor="middle">Desenvolvimento Fetal</text>
</svg>
"@
    $svg | Out-File -FilePath $path -Encoding UTF8
}
Write-Host "Created 37 SVG files in assets/"
