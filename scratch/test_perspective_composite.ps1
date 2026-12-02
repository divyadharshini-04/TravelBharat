Add-Type -AssemblyName System.Drawing

$srcImage1 = "C:\Users\Welcome\.gemini\antigravity\brain\d8920a3b-c471-4f35-b88c-f00c0d0a583e\.user_uploaded\media_1795446059346_d96a04de.jpg"
$baseBmp = [System.Drawing.Bitmap]::FromFile($srcImage1)

# Inspect the exact mural rectangle coordinates:
# Let's sample colors around the Tamil Nadu mural borders in Image 1:
# Top roof line of mural: Y ~ 148 at X=240, Y ~ 162 at X=620
# Bottom trim line of mural: Y ~ 335 at X=240, Y ~ 310 at X=620
# Left door frame: X ~ 240
# Right door frame: X ~ 620

Write-Output "Base image size: $($baseBmp.Width) x $($baseBmp.Height)"
Write-Output "Pixel at top-left of mural (245, 155): $($baseBmp.GetPixel(245, 155))"
Write-Output "Pixel at top-right of mural (615, 168): $($baseBmp.GetPixel(615, 168))"
Write-Output "Pixel at bottom-left of mural (245, 330): $($baseBmp.GetPixel(245, 330))"
Write-Output "Pixel at bottom-right of mural (615, 305): $($baseBmp.GetPixel(615, 305))"

$baseBmp.Dispose()
