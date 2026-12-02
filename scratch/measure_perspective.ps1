Add-Type -AssemblyName System.Drawing

$img = [System.Drawing.Bitmap]::FromFile("C:\Users\Welcome\.gemini\antigravity\brain\d8920a3b-c471-4f35-b88c-f00c0d0a583e\.user_uploaded\media_1795445376690_31782e0b.jpg")
Write-Output "Dimensions: $($img.Width) x $($img.Height)"

# Let's inspect vertical slices to find the roof and rail Y coordinates across X:
# At X = 100, 300, 500, 700, 900
$xList = @(100, 250, 450, 650, 800, 950)

foreach ($x in $xList) {
    # Scan from top to find roof (first non-sky dark/metallic pixel)
    # Sky is around Y=70..120
    # Also find rail (bottom of wheels)
    Write-Output "--- At X = $x ---"
    for ($y = 80; $y -lt 400; $y += 20) {
        $c = $img.GetPixel($x, $y)
        # Write-Output "Y=$y : R=$($c.R) G=$($c.G) B=$($c.B)"
    }
}

$img.Dispose()
