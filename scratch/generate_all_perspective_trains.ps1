Add-Type -AssemblyName System.Drawing

$srcImage1 = "C:\Users\Welcome\.gemini\antigravity\brain\d8920a3b-c471-4f35-b88c-f00c0d0a583e\.user_uploaded\media_1795446059346_d96a04de.jpg"
$brainDir = "C:\Users\Welcome\.gemini\antigravity\brain\d8920a3b-c471-4f35-b88c-f00c0d0a583e"
$trainDir = "c:\Projects\Tourist-Website\public\images\train"
$distTrainDir = "c:\Projects\Tourist-Website\dist\images\train"

if (-not (Test-Path $distTrainDir)) { New-Item -ItemType Directory -Path $distTrainDir -Force | Out-Null }

$baseBmp = [System.Drawing.Bitmap]::FromFile($srcImage1)

# Function to inpaint the UI buttons at bottom-left
function Get-CleanBase {
    $clean = New-Object System.Drawing.Bitmap($baseBmp.Width, $baseBmp.Height, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
    $g = [System.Drawing.Graphics]::FromImage($clean)
    $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
    $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
    
    $g.DrawImage($baseBmp, 0, 0, $baseBmp.Width, $baseBmp.Height)
    
    # Inpaint green button (X=90..290, Y=330..385) using clean ballast gravel from right
    $src1 = [System.Drawing.Rectangle]::new(620, 340, 200, 55)
    $dst1 = [System.Drawing.Rectangle]::new(90, 330, 200, 55)
    $g.DrawImage($baseBmp, $dst1, $src1, [System.Drawing.GraphicsUnit]::Pixel)
    
    # Inpaint capsule (X=90..570, Y=390..465) using clean ballast gravel from right
    $src2 = [System.Drawing.Rectangle]::new(620, 400, 300, 75)
    $dst2 = [System.Drawing.Rectangle]::new(90, 390, 300, 75)
    $g.DrawImage($baseBmp, $dst2, $src2, [System.Drawing.GraphicsUnit]::Pixel)
    
    $src3 = [System.Drawing.Rectangle]::new(740, 400, 190, 70)
    $dst3 = [System.Drawing.Rectangle]::new(380, 395, 190, 70)
    $g.DrawImage($baseBmp, $dst3, $src3, [System.Drawing.GraphicsUnit]::Pixel)
    
    # Soft vignette over the inpaint
    $darkBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(40, 15, 20, 15))
    $g.FillRectangle($darkBrush, 85, 325, 490, 150)
    $darkBrush.Dispose()
    
    $g.Dispose()
    return $clean
}

$cleanBase = Get-CleanBase

function Generate-Perspective-Train {
    param (
        [string]$stateId,
        [string]$stateName,
        [string]$muralPath
    )
    
    Write-Output "Rendering perspective train for: $stateName ($stateId)..."
    
    $output = New-Object System.Drawing.Bitmap($cleanBase.Width, $cleanBase.Height, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
    $g = [System.Drawing.Graphics]::FromImage($output)
    $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
    $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
    $g.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
    
    # 1. Base scene
    $g.DrawImage($cleanBase, 0, 0, $cleanBase.Width, $cleanBase.Height)
    
    # 2. If it is Tamil Nadu, the base already has the authentic Tamil Nadu artwork in Coach 1!
    if ($stateId -ne "tamil-nadu") {
        # Foreground mural panel trapezoid:
        # Top-Left: (244, 148), Top-Right: (620, 163)
        # Bottom-Left: (244, 334), Bottom-Right: (620, 308)
        $muralLeft = 244
        $muralRight = 620
        $muralW = $muralRight - $muralLeft
        
        if ($muralPath -and (Test-Path $muralPath)) {
            $mural = [System.Drawing.Image]::FromFile($muralPath)
            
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
            $mural.Dispose()
        } else {
            # Procedural warm Gujarat mural with Rann of Kutch & Garba tones
            $rect = [System.Drawing.Rectangle]::new($muralLeft, 148, $muralW, 186)
            $linGrad = New-Object System.Drawing.Drawing2D.LinearGradientBrush(
                $rect,
                [System.Drawing.Color]::FromArgb(255, 230, 160, 60),
                [System.Drawing.Color]::FromArgb(255, 180, 80, 30),
                45
            )
            $g.FillRectangle($linGrad, $rect)
            $linGrad.Dispose()
        }
        
        # 3. Draw State Name Title in perspective serif typography
        $font = New-Object System.Drawing.Font("Georgia", 16, [System.Drawing.FontStyle]::Bold)
        $brush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(245, 45, 20, 10))
        $shadowBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(180, 255, 240, 200))
        
        $titleText = $stateName.ToUpper()
        $textSize = $g.MeasureString($titleText, $font)
        # Position near top center of the foreground mural
        $titleX = [float]($muralLeft + ($muralW - $textSize.Width) / 2 + 10)
        $titleY = [float](170)
        
        $g.DrawString($titleText, $font, $shadowBrush, [float]($titleX + 2), [float]($titleY + 2))
        $g.DrawString($titleText, $font, $brush, $titleX, $titleY)
        
        $font.Dispose()
        $brush.Dispose()
        $shadowBrush.Dispose()
        
        # 4. Clean door edges & trims by re-overlaying door frames from cleanBase
        $leftTrim = [System.Drawing.Rectangle]::new(235, 140, 11, 200)
        $g.DrawImage($cleanBase, $leftTrim, $leftTrim, [System.Drawing.GraphicsUnit]::Pixel)
        
        $rightTrim = [System.Drawing.Rectangle]::new(618, 150, 11, 175)
        $g.DrawImage($cleanBase, $rightTrim, $rightTrim, [System.Drawing.GraphicsUnit]::Pixel)
    }
    
    # Save image
    $targetPublic = Join-Path $trainDir "perspective-train-$stateId.jpg"
    $targetDist = Join-Path $distTrainDir "perspective-train-$stateId.jpg"
    
    $output.Save($targetPublic, [System.Drawing.Imaging.ImageFormat]::Jpeg)
    $output.Save($targetDist, [System.Drawing.Imaging.ImageFormat]::Jpeg)
    
    $g.Dispose()
    $output.Dispose()
    
    Write-Output "Saved: $targetPublic"
}

$states = @(
    @{ id = "tamil-nadu"; name = "Tamil Nadu"; mural = "" },
    @{ id = "rajasthan"; name = "Rajasthan"; mural = (Join-Path $brainDir "rajasthan_heritage_mural_1795336419822.jpg") },
    @{ id = "kerala"; name = "Kerala"; mural = (Join-Path $brainDir "kerala_heritage_mural_1795336432396.jpg") },
    @{ id = "karnataka"; name = "Karnataka"; mural = (Join-Path $brainDir "karnataka_heritage_train_coach_mural_1795336379111.jpg") },
    @{ id = "maharashtra"; name = "Maharashtra"; mural = (Join-Path $brainDir "maharashtra_heritage_coach_mural_1795336371970.jpg") },
    @{ id = "punjab"; name = "Punjab"; mural = (Join-Path $brainDir "punjab_heritage_train_coach_mural_1795336402444.jpg") },
    @{ id = "west-bengal"; name = "West Bengal"; mural = (Join-Path $brainDir "west_bengal_heritage_mural_1795336164738.jpg") },
    @{ id = "gujarat"; name = "Gujarat"; mural = "" }
)

foreach ($s in $states) {
    Generate-Perspective-Train -stateId $s.id -stateName $s.name -muralPath $s.mural
}

$cleanBase.Dispose()
$baseBmp.Dispose()

Write-Output "All 8 perspective train images generated successfully!"
