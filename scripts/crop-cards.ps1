Add-Type -AssemblyName System.Drawing

$src = "C:\Users\DELL\.gemini\antigravity\brain\658d784c-c5fc-4001-820f-098b49b42d3a\.user_uploaded\media_1795625761854_74ed8e00.jpg"
$img = [System.Drawing.Image]::FromFile($src)
$w = $img.Width
$h = $img.Height

# The 4 cards are located approximately at:
# y: 0.39 to 0.54
# card 1: x: 0.045 to 0.155
# card 2: x: 0.160 to 0.270
# card 3: x: 0.275 to 0.385
# card 4: x: 0.390 to 0.500

function CropCard($xPct, $yPct, $wPct, $hPct, $out) {
    $x = [int]($w * $xPct)
    $y = [int]($h * $yPct)
    $cw = [int]($w * $wPct)
    $ch = [int]($h * $hPct)
    $rect = New-Object System.Drawing.Rectangle($x, $y, $cw, $ch)
    $bmp = New-Object System.Drawing.Bitmap($cw, $ch)
    $g = [System.Drawing.Graphics]::FromImage($bmp)
    $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
    $g.DrawImage($img, (New-Object System.Drawing.Rectangle(0, 0, $cw, $ch)), $rect, [System.Drawing.GraphicsUnit]::Pixel)
    $bmp.Save("public\why\$out", [System.Drawing.Imaging.ImageFormat]::Png)
    $g.Dispose()
    $bmp.Dispose()
    Write-Output "Saved public\why\$out"
}

CropCard 0.045 0.40 0.105 0.13 "card-1.png"
CropCard 0.160 0.40 0.105 0.13 "card-2.png"
CropCard 0.275 0.40 0.105 0.13 "card-3.png"
CropCard 0.390 0.40 0.105 0.13 "card-4.png"

$img.Dispose()
