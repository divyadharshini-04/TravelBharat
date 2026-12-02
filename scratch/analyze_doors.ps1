Add-Type -AssemblyName System.Drawing

$bmp = New-Object System.Drawing.Bitmap("c:\Projects\Tourist-Website\public\images\train\tamil-nadu-coach.png")
Write-Output "Image size: $($bmp.Width) x $($bmp.Height)"

# Let's inspect the bounding box of non-transparent pixels
$minX = $bmp.Width; $maxX = 0; $minY = $bmp.Height; $maxY = 0
for ($y = 0; $y -lt $bmp.Height; $y++) {
    for ($x = 0; $x -lt $bmp.Width; $x++) {
        if ($bmp.GetPixel($x, $y).A -gt 10) {
            if ($x -lt $minX) { $minX = $x }
            if ($x -gt $maxX) { $maxX = $x }
            if ($y -lt $minY) { $minY = $y }
            if ($y -gt $maxY) { $maxY = $y }
        }
    }
}
Write-Output "Coach bounds: X=$minX..$maxX, Y=$minY..$maxY"

# Let's scan along Y=150 (mid-height of coach body) to find the door edges
# The doors are dark brown/bronze, and the center mural is golden/cream
for ($x = 50; $x -lt 850; $x += 10) {
    $c = $bmp.GetPixel($x, 150)
    Write-Output "X=$x : R=$($c.R) G=$($c.G) B=$($c.B)"
}

$bmp.Dispose()
