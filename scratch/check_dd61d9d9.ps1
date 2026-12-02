Add-Type -AssemblyName System.Drawing

$img = [System.Drawing.Image]::FromFile("C:\Users\Welcome\.gemini\antigravity\brain\d8920a3b-c471-4f35-b88c-f00c0d0a583e\.user_uploaded\media_1795156125305_dd61d9d9.jpg")
Write-Output "Size: $($img.Width) x $($img.Height)"

# Check if there is navbar text or buttons
$bmp = New-Object System.Drawing.Bitmap($img)
# Sample top
Write-Output "Y=10: $($bmp.GetPixel(500, 10))"
Write-Output "Y=50: $($bmp.GetPixel(500, 50))"
Write-Output "Y=150 (train): $($bmp.GetPixel(500, 150))"
Write-Output "Y=500: $($bmp.GetPixel(500, 500))"
Write-Output "Y=550: $($bmp.GetPixel(500, 550))"
$bmp.Dispose()
$img.Dispose()
