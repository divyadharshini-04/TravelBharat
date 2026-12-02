Add-Type -AssemblyName System.Drawing

$dir = "C:\Users\Welcome\.gemini\antigravity\brain\d8920a3b-c471-4f35-b88c-f00c0d0a583e\.user_uploaded"
Get-ChildItem -Path $dir -Filter "media_*.jpg" | ForEach-Object {
    $bmp = New-Object System.Drawing.Bitmap($_.FullName)
    $c = $bmp.GetPixel(350, 200)
    Write-Output "$($_.Name): $($bmp.Width)x$($bmp.Height), CenterColor=R$($c.R)G$($c.G)B$($c.B)"
    $bmp.Dispose()
}
