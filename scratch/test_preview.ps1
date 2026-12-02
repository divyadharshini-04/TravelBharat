$proc = Start-Process -FilePath "cmd.exe" -ArgumentList "/c npx vite preview --port 4173" -PassThru
Start-Sleep -Seconds 4
try {
  $r1 = Invoke-WebRequest -Uri "http://localhost:4173/" -UseBasicParsing -TimeoutSec 5
  Write-Output "HTTP status: $($r1.StatusCode)"
  $r2 = Invoke-WebRequest -Uri "http://localhost:4173/images/destinations/mysore-palace.jpg" -UseBasicParsing -TimeoutSec 5
  Write-Output "Mysore Palace HTTP status: $($r2.StatusCode) Content-Length: $($r2.RawContentLength)"
} catch {
  Write-Output "Error: $_"
} finally {
  Stop-Process -Id $proc.Id -Force -ErrorAction SilentlyContinue
}
