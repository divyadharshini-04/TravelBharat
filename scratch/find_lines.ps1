Add-Type -AssemblyName System.Drawing

$img = [System.Drawing.Bitmap]::FromFile("C:\Users\Welcome\.gemini\antigravity\brain\d8920a3b-c471-4f35-b88c-f00c0d0a583e\.user_uploaded\media_1795445376690_31782e0b.jpg")

function Find-RoofAndRail {
    param ($x)
    $roofY = -1
    $railY = -1
    
    # Roof scan: sky is bluish/twilight, roof is grey/beige
    for ($y = 60; $y -lt 250; $y++) {
        $c = $img.GetPixel($x, $y)
        # roof is darker or distinct from sky
        if ($c.R -gt 90 -and $c.G -gt 90 -and $c.B -gt 90 -and ($c.R - $c.B) -gt 15) {
            $roofY = $y
            break
        }
    }
    
    # Rail scan: ballast is grey/gravel, track steel rail is shiny grey/dark
    for ($y = 300; $y -lt 470; $y++) {
        $c = $img.GetPixel($x, $y)
        if ($c.R -lt 40 -and $c.G -lt 40 -and $c.B -lt 40) {
            $railY = $y
            break
        }
    }
    
    return @{ Roof = $roofY; Rail = $railY }
}

$xList = @(150, 300, 500, 680, 850, 950)
foreach ($x in $xList) {
    $res = Find-RoofAndRail $x
    Write-Output "X=$x : RoofY=$($res.Roof), RailY=$($res.Rail)"
}

$img.Dispose()
