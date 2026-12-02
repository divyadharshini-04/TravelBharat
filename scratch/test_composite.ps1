Add-Type -AssemblyName System.Drawing

$chassisPath = "c:\Projects\Tourist-Website\public\images\train\tamil-nadu-coach.png"
$muralPath = "C:\Users\Welcome\.gemini\antigravity\brain\d8920a3b-c471-4f35-b88c-f00c0d0a583e\punjab_heritage_train_coach_mural_1795336402444.jpg"
$outputPath = "c:\Projects\Tourist-Website\public\images\train\punjab-coach.png"

$chassis = [System.Drawing.Bitmap]::FromFile($chassisPath)
$mural = [System.Drawing.Image]::FromFile($muralPath)

# Create a new 32bppArgb bitmap
$output = New-Object System.Drawing.Bitmap($chassis.Width, $chassis.Height, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
$g = [System.Drawing.Graphics]::FromImage($output)
$g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
$g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
$g.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality

# 1. Draw the chassis first
$g.DrawImage($chassis, 0, 0, $chassis.Width, $chassis.Height)

# Mural destination rectangle:
# Left door ends around X=186. Right door starts around X=748.
# Upper trim at Y=50. Lower trim at Y=256.
$muralX = 186
$muralY = 50
$muralW = 748 - 186  # 562
$muralH = 256 - 50   # 206

# Draw the mural cropped/scaled into this area
$g.DrawImage($mural, [System.Drawing.Rectangle]::new($muralX, $muralY, $muralW, $muralH))

# 2. Re-draw the door trims, pillars, and roof overhang if needed, or overlay coach borders
# Let's inspect: does the chassis doors overlap?
# We can re-overlay the door columns from $chassis over the mural edges to guarantee crisp door frames:
# Left door column: X=120..190, Y=45..260
$leftDoorRect = [System.Drawing.Rectangle]::new(120, 45, 68, 215)
$g.DrawImage($chassis, $leftDoorRect, $leftDoorRect, [System.Drawing.GraphicsUnit]::Pixel)

# Right door column: X=745..815, Y=45..260
$rightDoorRect = [System.Drawing.Rectangle]::new(745, 45, 70, 215)
$g.DrawImage($chassis, $rightDoorRect, $rightDoorRect, [System.Drawing.GraphicsUnit]::Pixel)

# Re-draw the upper roof edge: Y=0..52
$roofRect = [System.Drawing.Rectangle]::new(0, 0, $chassis.Width, 52)
$g.DrawImage($chassis, $roofRect, $roofRect, [System.Drawing.GraphicsUnit]::Pixel)

# Re-draw the lower undercarriage: Y=254..330
$undercarriageRect = [System.Drawing.Rectangle]::new(0, 254, $chassis.Width, 330 - 254)
$g.DrawImage($chassis, $undercarriageRect, $undercarriageRect, [System.Drawing.GraphicsUnit]::Pixel)

# 3. Draw State Name title: "PUNJAB"
# Match the reference image font and styling:
# In reference image, "TAMIL NADU" is bold serif / slab serif, dark brown / mahogany (#3D1E0C or #2C1204), centered in upper portion or right of center
# Font: Georgia or Palatino Linotype or Trebuchet MS, bold
$font = New-Object System.Drawing.Font("Georgia", 22, [System.Drawing.FontStyle]::Bold)
$brush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(240, 50, 25, 10))
$shadowBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(120, 255, 230, 180))

$titleText = "PUNJAB"
$textSize = $g.MeasureString($titleText, $font)
# Position near top center of the mural
$textX = [float]($muralX + ($muralW - $textSize.Width) / 2 + 60)
$textY = [float]($muralY + 18)

# Soft golden backlight shadow behind text
$g.DrawString($titleText, $font, $shadowBrush, [float]($textX + 1), [float]($textY + 1))
$g.DrawString($titleText, $font, $brush, $textX, $textY)

$output.Save($outputPath, [System.Drawing.Imaging.ImageFormat]::Png)

$font.Dispose()
$brush.Dispose()
$shadowBrush.Dispose()
$g.Dispose()
$output.Dispose()
$chassis.Dispose()
$mural.Dispose()

Write-Output "Successfully generated: $outputPath"
