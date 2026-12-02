Add-Type -AssemblyName System.Drawing

$srcPath = "C:\Users\Welcome\.gemini\antigravity\brain\d8920a3b-c471-4f35-b88c-f00c0d0a583e\.user_uploaded\media_1795446059346_d96a04de.jpg"
$bmp = [System.Drawing.Bitmap]::FromFile($srcPath)

Write-Output "Source Image 1 size: $($bmp.Width) x $($bmp.Height)"

# Inspect the bottom-left area where the buttons are:
# Green button: X roughly 90 to 280, Y roughly 330 to 380
# Dark capsule: X roughly 90 to 570, Y roughly 395 to 460
# Right of capsule (X=600..1024, Y=380..489) is pristine ballast gravel and grass!
Write-Output "Pixel at X=650, Y=430 (clean gravel): $($bmp.GetPixel(650, 430))"
Write-Output "Pixel at X=750, Y=430 (clean gravel): $($bmp.GetPixel(750, 430))"
Write-Output "Pixel at X=850, Y=430 (clean gravel): $($bmp.GetPixel(850, 430))"

$bmp.Dispose()
