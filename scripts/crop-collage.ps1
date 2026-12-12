Add-Type -AssemblyName System.Drawing

$src = "C:\Users\DELL\.gemini\antigravity\brain\658d784c-c5fc-4001-820f-098b49b42d3a\.user_uploaded\media_1795625761854_74ed8e00.jpg"
$img = [System.Drawing.Image]::FromFile($src)
$w = $img.Width
$h = $img.Height
Write-Output "Source Dimensions: $w x $h"

# Crop 1: The entire Right Side Collage (from ~48% of width to 100%)
# The right column starts at roughly 49% of width
$cropX = [int]($w * 0.49)
$cropY = 0
$cropW = $w - $cropX
$cropH = $h

$rect = New-Object System.Drawing.Rectangle($cropX, $cropY, $cropW, $cropH)
$bmp = New-Object System.Drawing.Bitmap($cropW, $cropH)
$g = [System.Drawing.Graphics]::FromImage($bmp)
$g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
$g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
$g.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
$g.DrawImage($img, (New-Object System.Drawing.Rectangle(0, 0, $cropW, $cropH)), $rect, [System.Drawing.GraphicsUnit]::Pixel)
$bmp.Save("public\why\collage-exact.jpg", [System.Drawing.Imaging.ImageFormat]::Jpeg)
$g.Dispose()
$bmp.Dispose()
Write-Output "Saved public\why\collage-exact.jpg"

# Crop 2: The bottom India Gate skyline
$skyX = 0
$skyY = [int]($h * 0.72)
$skyW = [int]($w * 0.52)
$skyH = $h - $skyY
$rectSky = New-Object System.Drawing.Rectangle($skyX, $skyY, $skyW, $skyH)
$bmpSky = New-Object System.Drawing.Bitmap($skyW, $skyH)
$gSky = [System.Drawing.Graphics]::FromImage($bmpSky)
$gSky.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
$gSky.DrawImage($img, (New-Object System.Drawing.Rectangle(0, 0, $skyW, $skyH)), $rectSky, [System.Drawing.GraphicsUnit]::Pixel)
$bmpSky.Save("public\why\skyline-exact.jpg", [System.Drawing.Imaging.ImageFormat]::Jpeg)
$gSky.Dispose()
$bmpSky.Dispose()
Write-Output "Saved public\why\skyline-exact.jpg"

$img.Dispose()
