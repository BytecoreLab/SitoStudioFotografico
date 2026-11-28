<#
  Crea una copia leggera per il web di una foto: JPEG ridimensionato, l'originale non viene toccato.

  Uso (da PowerShell, nella cartella sito-studio-react):
    powershell -ExecutionPolicy Bypass -File scripts\ottimizza-foto.ps1 `
        -Sorgente "C:\percorso\foto-originale.jpg" `
        -Destinazione "src\assets\hero\04-nuova-foto.jpg"

  Parametri facoltativi:
    -LatoMax  lato più lungo in pixel (predefinito 2200: basta per uno schermo intero, anche Retina)
    -Qualita  qualità JPEG da 1 a 100 (predefinito 80)
#>
param(
    [Parameter(Mandatory = $true)] [string] $Sorgente,
    [Parameter(Mandatory = $true)] [string] $Destinazione,
    [int] $LatoMax = 2200,
    [ValidateRange(1, 100)] [int] $Qualita = 80
)

$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing

$percorsoSorgente = (Resolve-Path -LiteralPath $Sorgente).Path
$percorsoDestinazione = $ExecutionContext.SessionState.Path.GetUnresolvedProviderPathFromPSPath($Destinazione)
if ($percorsoSorgente -eq $percorsoDestinazione) { throw "Sorgente e destinazione coincidono: l'originale verrebbe sovrascritto." }

$immagine = [System.Drawing.Image]::FromFile($percorsoSorgente)
$tela = $null
$grafica = $null
try {
    # Rispetta l'orientamento salvato dalla fotocamera (foto scattate in verticale)
    $idOrientamento = 0x0112
    if ($immagine.PropertyIdList -contains $idOrientamento) {
        switch ($immagine.GetPropertyItem($idOrientamento).Value[0]) {
            3 { $immagine.RotateFlip([System.Drawing.RotateFlipType]::Rotate180FlipNone) }
            6 { $immagine.RotateFlip([System.Drawing.RotateFlipType]::Rotate90FlipNone) }
            8 { $immagine.RotateFlip([System.Drawing.RotateFlipType]::Rotate270FlipNone) }
        }
    }

    $scala = [Math]::Min(1.0, $LatoMax / [Math]::Max($immagine.Width, $immagine.Height))
    $larghezza = [int][Math]::Round($immagine.Width * $scala)
    $altezza = [int][Math]::Round($immagine.Height * $scala)

    $tela = New-Object System.Drawing.Bitmap $larghezza, $altezza
    $grafica = [System.Drawing.Graphics]::FromImage($tela)
    $grafica.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
    $grafica.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
    $grafica.CompositingQuality = [System.Drawing.Drawing2D.CompositingQuality]::HighQuality
    $grafica.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality

    # TileFlipXY evita la sottile cornice chiara che il ridimensionamento lascia sui bordi
    $attributi = New-Object System.Drawing.Imaging.ImageAttributes
    $attributi.SetWrapMode([System.Drawing.Drawing2D.WrapMode]::TileFlipXY)
    $area = New-Object System.Drawing.Rectangle 0, 0, $larghezza, $altezza
    $grafica.DrawImage($immagine, $area, 0, 0, $immagine.Width, $immagine.Height, [System.Drawing.GraphicsUnit]::Pixel, $attributi)

    $codificatore = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq 'image/jpeg' }
    $parametri = New-Object System.Drawing.Imaging.EncoderParameters 1
    $parametri.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter ([System.Drawing.Imaging.Encoder]::Quality), ([long]$Qualita)

    $cartella = Split-Path -Parent $percorsoDestinazione
    if ($cartella) { New-Item -ItemType Directory -Force -Path $cartella | Out-Null }
    $tela.Save($percorsoDestinazione, $codificatore, $parametri)

    $kbPrima = [Math]::Round((Get-Item -LiteralPath $percorsoSorgente).Length / 1KB)
    $kbDopo = [Math]::Round((Get-Item -LiteralPath $percorsoDestinazione).Length / 1KB)
    "{0}  {1}x{2}  {3} KB -> {4} KB" -f (Split-Path -Leaf $percorsoDestinazione), $larghezza, $altezza, $kbPrima, $kbDopo
}
finally {
    if ($grafica) { $grafica.Dispose() }
    if ($tela) { $tela.Dispose() }
    $immagine.Dispose()
}
