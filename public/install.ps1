& {
    $ErrorActionPreference = 'Stop'

    $repositoryUrl = 'https://github.com/FaultPlane/FaultPlane.git'
    $gitCommand = Get-Command git -ErrorAction SilentlyContinue
    $goCommand = Get-Command go -ErrorAction SilentlyContinue

    if (-not $gitCommand) {
        throw "Required command 'git' was not found. Install Git and retry."
    }

    if (-not $goCommand) {
        throw "Required command 'go' was not found. Install Go and retry."
    }

    if (-not $env:LOCALAPPDATA) {
        throw 'LOCALAPPDATA is not set; run this installer in a Windows user session.'
    }

    $installDirectory = Join-Path $env:LOCALAPPDATA 'FaultPlane\bin'
    $workDirectory = Join-Path ([System.IO.Path]::GetTempPath()) (
        'faultplane-install-' + [guid]::NewGuid().ToString('N')
    )
    $sourceDirectory = Join-Path $workDirectory 'FaultPlane'
    $stagedBinary = Join-Path $workDirectory 'faultplane.exe'
    $installedBinary = Join-Path $installDirectory 'faultplane.exe'

    New-Item -ItemType Directory -Path $workDirectory | Out-Null

    try {
        Write-Host '[FaultPlane] Cloning FaultPlane source.'
        & git clone --depth 1 $repositoryUrl $sourceDirectory
        if ($LASTEXITCODE -ne 0) {
            throw 'Could not clone the FaultPlane repository.'
        }

        Write-Host '[FaultPlane] Building the FaultPlane daemon.'
        Push-Location $sourceDirectory
        try {
            & go build -o $stagedBinary ./cmd/daemon
            if ($LASTEXITCODE -ne 0) {
                throw 'Could not build the FaultPlane daemon.'
            }
        }
        finally {
            Pop-Location
        }

        New-Item -ItemType Directory -Path $installDirectory -Force | Out-Null
        Copy-Item -LiteralPath $stagedBinary -Destination $installedBinary -Force

        $userPath = [Environment]::GetEnvironmentVariable('Path', 'User')
        $pathEntries = @($userPath -split ';' | Where-Object { $_ })
        $pathAlreadySet = $pathEntries | Where-Object {
            [string]::Equals(
                $_.TrimEnd('\'),
                $installDirectory.TrimEnd('\'),
                [StringComparison]::OrdinalIgnoreCase
            )
        }

        if (-not $pathAlreadySet) {
            $updatedUserPath = if ([string]::IsNullOrWhiteSpace($userPath)) {
                $installDirectory
            }
            else {
                "$userPath;$installDirectory"
            }
            [Environment]::SetEnvironmentVariable('Path', $updatedUserPath, 'User')
        }

        if (-not ((@($env:Path -split ';') | Where-Object {
            [string]::Equals(
                $_.TrimEnd('\'),
                $installDirectory.TrimEnd('\'),
                [StringComparison]::OrdinalIgnoreCase
            )
        }))) {
            $env:Path = "$installDirectory;$env:Path"
        }

        Write-Host "[FaultPlane] Installed FaultPlane at $installedBinary"
        Write-Host "[FaultPlane] Run 'faultplane' in PowerShell to start the daemon."
    }
    finally {
        if (Test-Path -LiteralPath $workDirectory) {
            Remove-Item -LiteralPath $workDirectory -Recurse -Force
        }
    }
}
