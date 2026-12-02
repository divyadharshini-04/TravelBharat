Add-Type -AssemblyName System.Drawing

$srcPath = "c:\Projects\Tourist-Website\public\images\train\perspective-countryside-bg.jpg"
$muralPath = "C:\Users\Welcome\.gemini\antigravity\brain\d8920a3b-c471-4f35-b88c-f00c0d0a583e\punjab_heritage_train_coach_mural_1795336402444.jpg"
$testOut = "c:\Projects\Tourist-Website\public\images\train\test-perspective-punjab.jpg"

$base = [System.Drawing.Bitmap]::FromFile($srcPath)
$mural = [System.Drawing.Image]::FromFile($muralPath)

$output = New-Object System.Drawing.Bitmap($base.Width, $base.Height, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
$g = [System.Drawing.Graphics]::FromImage($output)
$g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
$g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
$g.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality

# 1. Draw base
$g.DrawImage($base, 0, 0, $base.Width, $base.Height)

# 2. Map mural into trapezoid:
# Top-Left: (244, 148)
# Top-Right: (620, 163)
# Bottom-Right: (620, 308)
# Bottom-Left: (244, 334)
$muralLeft = 244
$muralRight = 620
$muralW = $muralRight - $muralLeft  # 376

for ($x = 0; $x -lt $muralW; $x++) {
    $t = $x / [double]$muralW
    $destX = $muralLeft + $x
    $destYTop = 148.0 + $t * (163.0 - 148.0)
    $destYBot = 334.0 + $t * (308.0 - 334.0)
    $destH = $destYBot - $destYTop
    
    $srcX = [int]($t * $mural.Width)
    $srcW = [int](([Math]::Ceiling($mural.Width / [double]$muralW)) + 1)
    if ($srcX + $srcW -gt $mural.Width) { $srcW = $mural.Width - $srcX }
    
    $srcRect = [System.Drawing.Rectangle]::new($srcX, 0, $srcW, $mural.Height)
    $destRect = [System.Drawing.RectangleF]::new([float]$destX, [float]$destYTop, 1.5, [float]$destH)
    
    $g.DrawImage($mural, $destRect, $srcRect, [System.Drawing.GraphicsUnit]::Pixel)
}

# 3. Draw State Name Title: "PUNJAB"
$font = New-Object System.Drawing.Font("Georgia", 16, [System.Drawing.FontStyle]::Bold)
$brush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(245, 45, 20, 10))
$shadowBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(180, 255, 240, 200))

$titleText = "PUNJAB"
$textSize = $g.MeasureString($titleText, $font)
$titleX = [float](380)
$titleY = [float](172)

$g.DrawString($titleText, $font, $shadowBrush, [float]($titleX + 2), [float]($titleY + 2))
$g.DrawString($titleText, $font, $brush, $titleX, $titleY)

# 4. Clean door edges & trims by re-overlaying door frames from $base
# Left door edge: X=238..246, Y=140..340
$leftTrim = [System.Drawing.Rectangle]::new(235, 140, 10, 200)
$g.DrawImage($base, $leftTrim, $leftTrim, [System.Drawing.GraphicsUnit]::Pixel)

# Right door edge: X=618..626, Y=150..320
$rightTrim = [System.Drawing.Rectangle]::new(618, 150, 10, 175)
$g.DrawImage($base, $rightTrim, $rightTrim, [System.Drawing.GraphicsUnit]::Pixel)

$output.Save($testOut, [System.Drawing.Imaging.ImageFormat]::Jpeg)

$font.Dispose()
$brush.Dispose()
$shadowBrush.Dispose()
$g.Dispose()
$output.Dispose()
$base.Dispose()
$mural.Dispose()

Write-Output "Successfully generated: $testOut"
