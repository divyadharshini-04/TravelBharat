Add-Type -AssemblyName System.Drawing

$cloudsDir = "c:\Projects\Tourist-Website\public\images\clouds"
$distCloudsDir = "c:\Projects\Tourist-Website\dist\images\clouds"
if (-not (Test-Path $cloudsDir)) { New-Item -ItemType Directory -Path $cloudsDir -Force | Out-Null }
if (-not (Test-Path $distCloudsDir)) { New-Item -ItemType Directory -Path $distCloudsDir -Force | Out-Null }

Write-Output "Clouds directory ready."
