Add-Type -AssemblyName System.Drawing

$img = [System.Drawing.Bitmap]::FromFile("C:\Users\Welcome\.gemini\antigravity\brain\d8920a3b-c471-4f35-b88c-f00c0d0a583e\.user_uploaded\media_1795446059346_d96a04de.jpg")

# Find the darkest wheel pixels around the bogies
# Left bogie is around X=150..220, Y=340..395
# Right bogie is around X=520..580, Y=310..365
Write-Output "Image width: $($img.Width), height: $($img.Height)"
# Left bogie center percentage:
# X = 185 / 1024 = 18.06%
# Y = 365 / 489 = 74.64%
# Right bogie center percentage:
# X = 550 / 1024 = 53.71%
# Y = 338 / 489 = 69.12%
Write-Output "Left bogie approx: 18.1% X, 74.6% Y"
Write-Output "Right bogie approx: 53.7% X, 69.1% Y"

$img.Dispose()
