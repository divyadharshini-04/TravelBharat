Add-Type -AssemblyName System.Drawing

$srcImage1 = "C:\Users\Welcome\.gemini\antigravity\brain\d8920a3b-c471-4f35-b88c-f00c0d0a583e\.user_uploaded\media_1795446059346_d96a04de.jpg"
$baseBmp = [System.Drawing.Bitmap]::FromFile($srcImage1)

# Find orange button inside capsule: R > 200, G in 60..140, B < 40
$minOrangeX = 1000; $maxOrangeX = 0; $minOrangeY = 1000; $maxOrangeY = 0

for ($y = 380; $y -lt 470; $y++) {
    for ($x = 80; $x -lt 600; $x++) {
        $c = $baseBmp.GetPixel($x, $y)
        if ($c.R -gt 210 -and $c.G -gt 70 -and $c.G -lt 150 -and $c.B -lt 50) {
            if ($x -lt $minOrangeX) { $minOrangeX = $x }
            if ($x -gt $maxOrangeX) { $maxOrangeX = $x }
            if ($y -lt $minOrangeY) { $minOrangeY = $y }
            if ($y -gt $maxOrangeY) { $maxOrangeY = $y }
        }
    }
}

Write-Output "Orange button inside capsule bounds: X=$minOrangeX..$maxOrangeX, Y=$minOrangeY..$maxOrangeY"

$baseBmp.Dispose()
