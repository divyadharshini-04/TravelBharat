Add-Type -AssemblyName System.Drawing

$cloudsDir = "c:\Projects\Tourist-Website\public\images\clouds"
$distCloudsDir = "c:\Projects\Tourist-Website\dist\images\clouds"

$width = 2560
$height = 1080

Write-Output "Generating seamless cinematic cloud layers ($width x $height)..."

# Seeded pseudo-random noise generator with smooth interpolation
function Create-Seamless-Cloud-Layer {
    param (
        [string]$outputPath,
        [int]$seed,
        [double]$baseAlpha,
        [int]$numPuffs,
        [int]$baseR,
        [int]$baseG,
        [int]$baseB
    )

    $bmp = New-Object System.Drawing.Bitmap($width, $height, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
    $g = [System.Drawing.Graphics]::FromImage($bmp)
    $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
    $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
    $g.Clear([System.Drawing.Color]::Transparent)

    $rand = New-Object System.Random($seed)

    for ($i = 0; $i -lt $numPuffs; $i++) {
        $cx = $rand.NextDouble() * $width
        $cy = $rand.NextDouble() * ($height * 0.85) + ($height * 0.05)
        
        $radiusX = $rand.Next(180, 480)
        $radiusY = $rand.Next(90, 240)
        
        # Color with subtle natural variations (deep slate, dark charcoal, misty blue-grey)
        $r = [Math]::Max(0, [Math]::Min(255, $baseR + $rand.Next(-15, 20)))
        $gCol = [Math]::Max(0, [Math]::Min(255, $baseG + $rand.Next(-15, 20)))
        $b = [Math]::Max(0, [Math]::Min(255, $baseB + $rand.Next(-15, 25)))
        
        $alpha = [int]($baseAlpha * ($rand.NextDouble() * 35 + 20))
        $alpha = [Math]::Min(120, $alpha)

        # Draw soft radial puff
        $path = New-Object System.Drawing.Drawing2D.GraphicsPath
        $path.AddEllipse([float]($cx - $radiusX), [float]($cy - $radiusY), [float]($radiusX * 2), [float]($radiusY * 2))
        
        $pbr = New-Object System.Drawing.Drawing2D.PathGradientBrush($path)
        $pbr.CenterColor = [System.Drawing.Color]::FromArgb($alpha, $r, $gCol, $b)
        $pbr.SurroundColors = @([System.Drawing.Color]::FromArgb(0, $r, $gCol, $b))
        
        $g.FillPath($pbr, $path)

        # To ensure 100% seamless horizontal tiling, if puff wraps around edges, draw wrapped copy:
        if ($cx - $radiusX -lt 0) {
            $wrapPath = New-Object System.Drawing.Drawing2D.GraphicsPath
            $wrapPath.AddEllipse([float]($cx + $width - $radiusX), [float]($cy - $radiusY), [float]($radiusX * 2), [float]($radiusY * 2))
            $wrapPbr = New-Object System.Drawing.Drawing2D.PathGradientBrush($wrapPath)
            $wrapPbr.CenterColor = [System.Drawing.Color]::FromArgb($alpha, $r, $gCol, $b)
            $wrapPbr.SurroundColors = @([System.Drawing.Color]::FromArgb(0, $r, $gCol, $b))
            $g.FillPath($wrapPbr, $wrapPath)
            $wrapPbr.Dispose()
            $wrapPath.Dispose()
        } elseif ($cx + $radiusX -gt $width) {
            $wrapPath = New-Object System.Drawing.Drawing2D.GraphicsPath
            $wrapPath.AddEllipse([float]($cx - $width - $radiusX), [float]($cy - $radiusY), [float]($radiusX * 2), [float]($radiusY * 2))
            $wrapPbr = New-Object System.Drawing.Drawing2D.PathGradientBrush($wrapPath)
            $wrapPbr.CenterColor = [System.Drawing.Color]::FromArgb($alpha, $r, $gCol, $b)
            $wrapPbr.SurroundColors = @([System.Drawing.Color]::FromArgb(0, $r, $gCol, $b))
            $g.FillPath($wrapPbr, $wrapPath)
            $wrapPbr.Dispose()
            $wrapPath.Dispose()
        }

        $pbr.Dispose()
        $path.Dispose()
    }

    $g.Dispose()

    $targetDist = Join-Path $distCloudsDir (Split-Path $outputPath -Leaf)
    $bmp.Save($outputPath, [System.Drawing.Imaging.ImageFormat]::Png)
    $bmp.Save($targetDist, [System.Drawing.Imaging.ImageFormat]::Png)
    $bmp.Dispose()
    Write-Output "Saved: $outputPath"
}

# 1. Back Dense Cloud Layer (Dark charcoal/slate with deep volume)
Create-Seamless-Cloud-Layer `
    -outputPath (Join-Path $cloudsDir "clouds-drift-back.png") `
    -seed 4281 `
    -baseAlpha 1.1 `
    -numPuffs 180 `
    -baseR 65 `
    -baseG 72 `
    -baseB 84

# 2. Front Wispy Fog Layer (Lighter smoky mist ribbons)
Create-Seamless-Cloud-Layer `
    -outputPath (Join-Path $cloudsDir "clouds-drift-front.png") `
    -seed 9924 `
    -baseAlpha 0.85 `
    -numPuffs 140 `
    -baseR 95 `
    -baseG 105 `
    -baseB 120

# 3. Mountain Silhouette Atmosphere Base Layer (Atmospheric deep mountain landscape)
$baseBmp = New-Object System.Drawing.Bitmap($width, $height, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
$bg = [System.Drawing.Graphics]::FromImage($baseBmp)
$bg.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality

# Sky gradient: deep slate-charcoal night sky with faint horizon glow
$skyRect = [System.Drawing.Rectangle]::new(0, 0, $width, $height)
$skyBrush = New-Object System.Drawing.Drawing2D.LinearGradientBrush(
    $skyRect,
    [System.Drawing.Color]::FromArgb(255, 12, 15, 22), # Top dark slate
    [System.Drawing.Color]::FromArgb(255, 28, 34, 46), # Horizon moody blue-grey
    90
)
$bg.FillRectangle($skyBrush, $skyRect)
$skyBrush.Dispose()

# Distant Mountain Ridges Layer (Soft smoky silhouettes)
function Draw-Mountain-Ridge {
    param ($g, [int]$baseY, [int]$heightVar, [int]$r, [int]$gCol, [int]$bCol, [int]$alpha, [int]$seed)
    $rnd = New-Object System.Random($seed)
    $pts = New-Object System.Collections.Generic.List[System.Drawing.PointF]
    $pts.Add([System.Drawing.PointF]::new(0, $height))
    
    $step = 50
    for ($x = 0; $x -le $width + $step; $x += $step) {
        $y = $baseY + ($rnd.NextDouble() * $heightVar - ($heightVar / 2))
        $pts.Add([System.Drawing.PointF]::new($x, $y))
    }
    $pts.Add([System.Drawing.PointF]::new($width, $height))
    
    $mPath = New-Object System.Drawing.Drawing2D.GraphicsPath
    $mPath.AddLines($pts.ToArray())
    $mBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb($alpha, $r, $gCol, $bCol))
    $g.FillPath($mBrush, $mPath)
    $mBrush.Dispose()
    $mPath.Dispose()
}

# 3 layers of mountains with depth
Draw-Mountain-Ridge -g $bg -baseY ($height * 0.52) -heightVar 140 -r 24 -gCol 30 -bCol 40 -alpha 180 -seed 112
Draw-Mountain-Ridge -g $bg -baseY ($height * 0.64) -heightVar 160 -r 18 -gCol 22 -bCol 30 -alpha 220 -seed 334
Draw-Mountain-Ridge -g $bg -baseY ($height * 0.76) -heightVar 120 -r 12 -gCol 15 -bCol 20 -alpha 255 -seed 556

$bg.Dispose()

$basePath = Join-Path $cloudsDir "mountain-atmosphere-base.jpg"
$baseDistPath = Join-Path $distCloudsDir "mountain-atmosphere-base.jpg"
$baseBmp.Save($basePath, [System.Drawing.Imaging.ImageFormat]::Jpeg)
$baseBmp.Save($baseDistPath, [System.Drawing.Imaging.ImageFormat]::Jpeg)
$baseBmp.Dispose()

Write-Output "Saved: $basePath"
Write-Output "All cloud assets generated successfully!"
