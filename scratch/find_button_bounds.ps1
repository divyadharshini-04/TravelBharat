Add-Type -AssemblyName System.Drawing

$srcImage1 = "C:\Users\Welcome\.gemini\antigravity\brain\d8920a3b-c471-4f35-b88c-f00c0d0a583e\.user_uploaded\media_1795446059346_d96a04de.jpg"
$baseBmp = [System.Drawing.Bitmap]::FromFile($srcImage1)

# Scan X=80..600, Y=320..470 to find the exact green button and capsule bounds
$minGreenX = 1000; $maxGreenX = 0; $minGreenY = 1000; $maxGreenY = 0
$minCapsuleX = 1000; $maxCapsuleX = 0; $minCapsuleY = 1000; $maxCapsuleY = 0

for ($y = 320; $y -lt 470; $y++) {
    for ($x = 80; $x -lt 600; $x++) {
        $c = $baseBmp.GetPixel($x, $y)
        # Green button: bright emerald green (G > 140, G - R > 50, G - B > 30)
        if ($c.G -gt 130 -and ($c.G - $c.R) -gt 40 -and ($c.G - $c.B) -gt 25) {
            if ($x -lt $minGreenX) { $minGreenX = $x }
            if ($x -gt $maxGreenX) { $maxGreenX = $x }
            if ($y -lt $minGreenY) { $minGreenY = $y }
            if ($y -gt $maxGreenY) { $maxGreenY = $y }
        }
        # Capsule: dark charcoal/black border & fill with high contrast against the gravel
        # Orange button inside capsule: R > 200, G > 70, B < 40
    }
}

Write-Output "Green button bounds: X=$minGreenX..$maxGreenX, Y=$minGreenY..$maxGreenY"

$baseBmp.Dispose()
