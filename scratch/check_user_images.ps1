Add-Type -AssemblyName System.Drawing

$files = Get-ChildItem -Path "C:\Users\Welcome\.gemini\antigravity\brain\d8920a3b-c471-4f35-b88c-f00c0d0a583e\.user_uploaded" -Filter "*.jpg"

foreach ($f in $files) {
    $img = [System.Drawing.Image]::FromFile($f.FullName)
    Write-Output "$($f.Name): $($img.Width) x $($img.Height), Length=$($f.Length)"
    $img.Dispose()
}
