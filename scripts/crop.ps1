Add-Type -AssemblyName System.Drawing
$imgPath = (Resolve-Path "public\why\reference.jpg").Path
$img = [System.Drawing.Image]::FromFile($imgPath)
Write-Output "Size: $($img.Width) x $($img.Height)"

# Crop 1: Girl with green dustbin (top-left)
# In reference image of ~1024x576 or ~1920x1080:
# Let's crop individual images:
$w = $img.Width
$h = $img.Height

function CropImage($xPct, $yPct, $wPct, $hPct, $outName) {
    $x = [int]($w * $xPct)
    $y = [int]($h * $yPct)
    $width = [int]($w * $wPct)
    $height = [int]($h * $hPct)
    $rect = New-Object System.Drawing.Rectangle($x, $y, $width, $height)
    $bmp = New-Object System.Drawing.Bitmap($width, $height)
    $g = [System.Drawing.Graphics]::FromImage($bmp)
    $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
    $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
    $g.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
    $g.DrawImage($img, (New-Object System.Drawing.Rectangle(0, 0, $width, $height)), $rect, [System.Drawing.GraphicsUnit]::Pixel)
    $bmp.Save("public\why\$outName", [System.Drawing.Imaging.ImageFormat]::Jpeg)
    $g.Dispose()
    $bmp.Dispose()
    Write-Output "Saved public\why\$outName"
}

# Image 1 (Dustbin in park): right side top-left ~ x: 0.51 to 0.74, y: 0.10 to 0.55
CropImage 0.52 0.10 0.22 0.44 "dustbin-girl.jpg"

# Image 2 (Delhi traffic with India gate): right side top-right ~ x: 0.73 to 0.97, y: 0.14 to 0.60
CropImage 0.73 0.14 0.24 0.46 "delhi-traffic.jpg"

# Image 3 (Helping elderly lady): right side bottom-left ~ x: 0.53 to 0.75, y: 0.53 to 0.88
CropImage 0.53 0.53 0.23 0.35 "elderly-help.jpg"

# Image 4 (Planting sapling): right side bottom-right ~ x: 0.74 to 0.97, y: 0.58 to 0.91
CropImage 0.74 0.58 0.23 0.33 "tree-planting.jpg"

# Skyline silhouette from bottom
CropImage 0.00 0.80 0.60 0.20 "skyline-silhouette.jpg"

$img.Dispose()
