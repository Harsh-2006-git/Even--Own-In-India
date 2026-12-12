Add-Type -AssemblyName System.Drawing

$src = "C:\Users\DELL\.gemini\antigravity\brain\658d784c-c5fc-4001-820f-098b49b42d3a\.user_uploaded\media_1795628960245_c5d9493c.jpg"
$img = [System.Drawing.Image]::FromFile($src)
$w = $img.Width
$h = $img.Height

function CropPillar($xPct, $yPct, $wPct, $hPct, $outName) {
    $x = [int]($w * $xPct)
    $y = [int]($h * $yPct)
    $cw = [int]($w * $wPct)
    $ch = [int]($h * $hPct)
    $rect = New-Object System.Drawing.Rectangle($x, $y, $cw, $ch)
    $bmp = New-Object System.Drawing.Bitmap($cw, $ch)
    $g = [System.Drawing.Graphics]::FromImage($bmp)
    $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
    $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
    $g.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
    $g.DrawImage($img, (New-Object System.Drawing.Rectangle(0, 0, $cw, $ch)), $rect, [System.Drawing.GraphicsUnit]::Pixel)
    $bmp.Save("public\why\$outName", [System.Drawing.Imaging.ImageFormat]::Jpeg)
    $g.Dispose()
    $bmp.Dispose()
    Write-Output "Saved public\why\$outName ($cw x $ch)"
}

CropPillar 0.05 0.62 0.29 0.25 "pillar-1.jpg"
CropPillar 0.36 0.62 0.28 0.25 "pillar-2.jpg"
CropPillar 0.66 0.62 0.29 0.25 "pillar-3.jpg"

$img.Dispose()
