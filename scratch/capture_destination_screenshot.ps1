$edgePath = "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"
$outScreenshot = "c:\Projects\Tourist-Website\scratch\destination_preview.png"
$port = 4173

# Start Vite preview server as background job in the script
$serverProcess = Start-Process -FilePath "npx.cmd" -ArgumentList "vite preview --port $port" -WorkingDirectory "c:\Projects\Tourist-Website" -PassThru -NoNewWindow

Start-Sleep -Seconds 3

try {
    Write-Output "Capturing screenshot of http://localhost:$port/destinations ..."
    & $edgePath --headless --disable-gpu --screenshot="$outScreenshot" --window-size=1280,750 "http://localhost:$port/destinations"
    Start-Sleep -Seconds 2
    if (Test-Path $outScreenshot) {
        Write-Output "Screenshot saved successfully at: $outScreenshot"
        $fileInfo = Get-Item $outScreenshot
        Write-Output "Size: $($fileInfo.Length) bytes"
    } else {
        Write-Output "Screenshot file was not generated."
    }
} finally {
    Write-Output "Stopping preview server process..."
    Stop-Process -Id $serverProcess.Id -Force -ErrorAction SilentlyContinue
}
