Add-Type -AssemblyName System.Drawing

$img1 = [System.Drawing.Bitmap]::FromFile("C:\Users\Welcome\.gemini\antigravity\brain\d8920a3b-c471-4f35-b88c-f00c0d0a583e\.user_uploaded\media_1795446059346_d96a04de.jpg")
$img2 = [System.Drawing.Bitmap]::FromFile("C:\Users\Welcome\.gemini\antigravity\brain\d8920a3b-c471-4f35-b88c-f00c0d0a583e\.user_uploaded\media_1795156125305_dd61d9d9.jpg")

Write-Output "img1: $($img1.Width) x $($img1.Height)"
Write-Output "img2: $($img2.Width) x $($img2.Height)"

# Check if img2 has the green button at the same location (X=150, Y=355 in img1):
Write-Output "img1 at (150, 355): $($img1.GetPixel(150, 355))"
# In img2 (height is 572 vs 489, diff is 83px), check around Y=355 or Y=355+83=438:
Write-Output "img2 at (150, 355): $($img2.GetPixel(150, 355))"
Write-Output "img2 at (150, 420): $($img2.GetPixel(150, 420))"
Write-Output "img2 at (150, 440): $($img2.GetPixel(150, 440))"

$img1.Dispose()
$img2.Dispose()
