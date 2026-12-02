Add-Type -AssemblyName System.Drawing

$brainDir = "C:\Users\Welcome\.gemini\antigravity\brain\d8920a3b-c471-4f35-b88c-f00c0d0a583e"
$trainDir = "c:\Projects\Tourist-Website\public\images\train"
$distTrainDir = "c:\Projects\Tourist-Website\dist\images\train"
if (-not (Test-Path $distTrainDir)) { New-Item -ItemType Directory -Path $distTrainDir -Force | Out-Null }

$chassisPath = Join-Path $trainDir "tamil-nadu-coach.png"
$chassis = [System.Drawing.Bitmap]::FromFile($chassisPath)

function Composite-Coach {
    param (
        [string]$stateId,
        [string]$stateName,
        [string]$muralPath
    )

    Write-Output "Compositing coach for: $stateName ($stateId)..."
    $output = New-Object System.Drawing.Bitmap($chassis.Width, $chassis.Height, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
    $g = [System.Drawing.Graphics]::FromImage($output)
    $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
    $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
    $g.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality

    # 1. Base chassis
    $g.DrawImage($chassis, 0, 0, $chassis.Width, $chassis.Height)

    $muralX = 186
    $muralY = 50
    $muralW = 748 - 186  # 562
    $muralH = 256 - 50   # 206

    if ($muralPath -and (Test-Path $muralPath)) {
        $mural = [System.Drawing.Image]::FromFile($muralPath)
        $g.DrawImage($mural, [System.Drawing.Rectangle]::new($muralX, $muralY, $muralW, $muralH))
        $mural.Dispose()
    } else {
        # Fallback procedural Gujarat mural with rich warm tones
        $rect = [System.Drawing.Rectangle]::new($muralX, $muralY, $muralW, $muralH)
        $linGrad = New-Object System.Drawing.Drawing2D.LinearGradientBrush(
            $rect,
            [System.Drawing.Color]::FromArgb(255, 230, 160, 60),
            [System.Drawing.Color]::FromArgb(255, 180, 80, 30),
            45
        )
        $g.FillRectangle($linGrad, $rect)
        $linGrad.Dispose()

        # Moonlit Rann salt flat bottom layer
        $saltBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(200, 240, 235, 215))
        $g.FillRectangle($saltBrush, $muralX, $muralY + 140, $muralW, 66)
        $saltBrush.Dispose()

        # Somnath Temple / Rani ki Vav arches motif
        $archPen = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(180, 140, 60, 20), 3)
        for ($i = 0; $i -lt 5; $i++) {
            $ax = $muralX + 30 + ($i * 105)
            $g.DrawArc($archPen, $ax, $muralY + 40, 80, 120, 180, 180)
            $g.DrawLine($archPen, $ax, $muralY + 100, $ax, $muralY + 160)
            $g.DrawLine($archPen, $ax + 80, $muralY + 100, $ax + 80, $muralY + 160)
        }
        $archPen.Dispose()
    }

    # 2. Re-overlay door columns, roof, and undercarriage from pristine chassis
    $leftDoorRect = [System.Drawing.Rectangle]::new(120, 45, 68, 215)
    $g.DrawImage($chassis, $leftDoorRect, $leftDoorRect, [System.Drawing.GraphicsUnit]::Pixel)

    $rightDoorRect = [System.Drawing.Rectangle]::new(745, 45, 70, 215)
    $g.DrawImage($chassis, $rightDoorRect, $rightDoorRect, [System.Drawing.GraphicsUnit]::Pixel)

    $roofRect = [System.Drawing.Rectangle]::new(0, 0, $chassis.Width, 52)
    $g.DrawImage($chassis, $roofRect, $roofRect, [System.Drawing.GraphicsUnit]::Pixel)

    $undercarriageRect = [System.Drawing.Rectangle]::new(0, 254, $chassis.Width, 330 - 254)
    $g.DrawImage($chassis, $undercarriageRect, $undercarriageRect, [System.Drawing.GraphicsUnit]::Pixel)

    # 3. State title typography
    $font = New-Object System.Drawing.Font("Georgia", 22, [System.Drawing.FontStyle]::Bold)
    $brush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(245, 48, 24, 12))
    $shadowBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(160, 255, 245, 210))

    $textSize = $g.MeasureString($stateName.ToUpper(), $font)
    $textX = [float]($muralX + ($muralW - $textSize.Width) / 2 + 50)
    $textY = [float]($muralY + 18)

    $g.DrawString($stateName.ToUpper(), $font, $shadowBrush, [float]($textX + 2), [float]($textY + 2))
    $g.DrawString($stateName.ToUpper(), $font, $brush, $textX, $textY)

    # Save to public and dist
    $targetPublic = Join-Path $trainDir "$stateId-coach.png"
    $targetDist = Join-Path $distTrainDir "$stateId-coach.png"

    $output.Save($targetPublic, [System.Drawing.Imaging.ImageFormat]::Png)
    $output.Save($targetDist, [System.Drawing.Imaging.ImageFormat]::Png)

    $font.Dispose()
    $brush.Dispose()
    $shadowBrush.Dispose()
    $g.Dispose()
    $output.Dispose()

    Write-Output "Saved: $targetPublic and $targetDist"
}

# State configurations
$states = @(
    @{ id = "rajasthan"; name = "Rajasthan"; mural = (Join-Path $brainDir "rajasthan_heritage_mural_1795336419822.jpg") },
    @{ id = "kerala"; name = "Kerala"; mural = (Join-Path $brainDir "kerala_heritage_mural_1795336432396.jpg") },
    @{ id = "karnataka"; name = "Karnataka"; mural = (Join-Path $brainDir "karnataka_heritage_train_coach_mural_1795336379111.jpg") },
    @{ id = "maharashtra"; name = "Maharashtra"; mural = (Join-Path $brainDir "maharashtra_heritage_coach_mural_1795336371970.jpg") },
    @{ id = "punjab"; name = "Punjab"; mural = (Join-Path $brainDir "punjab_heritage_train_coach_mural_1795336402444.jpg") },
    @{ id = "west-bengal"; name = "West Bengal"; mural = (Join-Path $brainDir "west_bengal_heritage_mural_1795336164738.jpg") },
    @{ id = "gujarat"; name = "Gujarat"; mural = "" }
)

foreach ($s in $states) {
    Composite-Coach -stateId $s.id -stateName $s.name -muralPath $s.mural
}

# Also ensure tamil-nadu-coach.png is copied to dist
Copy-Item -Path $chassisPath -Destination (Join-Path $distTrainDir "tamil-nadu-coach.png") -Force
Copy-Item -Path (Join-Path $trainDir "countryside-track-bg.jpg") -Destination (Join-Path $distTrainDir "countryside-track-bg.jpg") -Force

$chassis.Dispose()
Write-Output "All coaches successfully composited!"
