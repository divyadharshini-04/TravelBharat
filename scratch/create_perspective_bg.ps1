Add-Type -AssemblyName System.Drawing

$srcPath = "C:\Users\Welcome\.gemini\antigravity\brain\d8920a3b-c471-4f35-b88c-f00c0d0a583e\.user_uploaded\media_1795446059346_d96a04de.jpg"
$outBgPath = "c:\Projects\Tourist-Website\public\images\train\perspective-countryside-bg.jpg"
$outDistBgPath = "c:\Projects\Tourist-Website\dist\images\train\perspective-countryside-bg.jpg"

$bmp = [System.Drawing.Bitmap]::FromFile($srcPath)
$cleanBg = New-Object System.Drawing.Bitmap($bmp.Width, $bmp.Height, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
$g = [System.Drawing.Graphics]::FromImage($cleanBg)
$g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
$g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality

# 1. Draw base image
$g.DrawImage($bmp, 0, 0, $bmp.Width, $bmp.Height)

# 2. Inpaint the bottom-left area where the buttons are:
# Green button: X=95..280, Y=330..378
# Capsule selector: X=95..565, Y=395..465
# Inpaint using clean ballast gravel and grass sampled from X=600..950, Y=380..480:
# The gravel texture on the right has the exact perspective slope and color.

# We clone patches of clean ballast gravel from the right to the button area with soft blending
$sourceGravelX = 640
$sourceGravelY = 410

# Patch 1: Under green button (X=90..290, Y=330..385)
# In this region, it's the ballast bed just under the train wheels/rails
$srcRect1 = [System.Drawing.Rectangle]::new(620, 340, 200, 55)
$dstRect1 = [System.Drawing.Rectangle]::new(90, 330, 200, 55)
$g.DrawImage($bmp, $dstRect1, $srcRect1, [System.Drawing.GraphicsUnit]::Pixel)

# Patch 2: Under capsule left/middle (X=90..390, Y=390..465)
$srcRect2 = [System.Drawing.Rectangle]::new(620, 400, 300, 75)
$dstRect2 = [System.Drawing.Rectangle]::new(90, 390, 300, 75)
$g.DrawImage($bmp, $dstRect2, $srcRect2, [System.Drawing.GraphicsUnit]::Pixel)

# Patch 3: Under capsule right/orange button (X=380..570, Y=395..465)
$srcRect3 = [System.Drawing.Rectangle]::new(740, 400, 190, 70)
$dstRect3 = [System.Drawing.Rectangle]::new(380, 395, 190, 70)
$g.DrawImage($bmp, $dstRect3, $srcRect3, [System.Drawing.GraphicsUnit]::Pixel)

# Soft feathering along the inpaint edges
$darkOverlay = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(40, 15, 20, 15))
$g.FillRectangle($darkOverlay, 85, 325, 490, 150)
$darkOverlay.Dispose()

$cleanBg.Save($outBgPath, [System.Drawing.Imaging.ImageFormat]::Jpeg)
$cleanBg.Save($outDistBgPath, [System.Drawing.Imaging.ImageFormat]::Jpeg)

$g.Dispose()
$cleanBg.Dispose()
$bmp.Dispose()

Write-Output "Successfully generated: $outBgPath"
