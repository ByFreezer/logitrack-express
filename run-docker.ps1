Write-Host "==========================================" -ForegroundColor Cyan
Write-Host "  LogiTrack Express - Docker Deployment   " -ForegroundColor Cyan
Write-Host "==========================================" -ForegroundColor Cyan

# Comprobar si el motor de Docker está respondiendo
try {
    $null = docker info 2>&1
    if ($LASTEXITCODE -ne 0) {
        Write-Host "`n[!] Docker Desktop no está iniciado o su motor está arrancando." -ForegroundColor Yellow
        Write-Host "Abriendo Docker Desktop... Por favor, espera a que el icono de la ballena esté en verde en la barra de tareas." -ForegroundColor Yellow
        Start-Process "C:\Program Files\Docker\Docker\Docker Desktop.exe"
        
        Write-Host "`nEsperando al motor de Docker..." -ForegroundColor Yellow
        do {
            Start-Sleep -Seconds 5
            $null = docker ps 2>&1
        } while ($LASTEXITCODE -ne 0)
    }
} catch {
    Write-Host "[!] Error verificando Docker: $_" -ForegroundColor Red
}

Write-Host "`n[+] Docker Engine activo y listo." -ForegroundColor Green
Write-Host "[+] Construyendo imagen y levantando contenedor con Docker Compose..." -ForegroundColor Cyan

docker compose up --build -d

if ($LASTEXITCODE -eq 0) {
    Write-Host "`n=======================================================" -ForegroundColor Green
    Write-Host " ¡Contenedor desplegado con éxito!                    " -ForegroundColor Green
    Write-Host " URL de la app: http://localhost:8080                 " -ForegroundColor Green
    Write-Host "=======================================================" -ForegroundColor Green
    Start-Process "http://localhost:8080"
} else {
    Write-Host "`n[x] Hubo un error al compilar o levantar el contenedor." -ForegroundColor Red
}
