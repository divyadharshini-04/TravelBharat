$obsolete = @(
  'c:\Projects\Tourist-Website\src\components\DestinationHero\HeritageTrain.jsx',
  'c:\Projects\Tourist-Website\src\components\DestinationHero\PerspectiveTrain.jsx',
  'c:\Projects\Tourist-Website\src\components\DestinationHero\PerspectiveWheels.jsx',
  'c:\Projects\Tourist-Website\src\components\DestinationHero\StateCTA.jsx',
  'c:\Projects\Tourist-Website\src\components\DestinationHero\StateSelector.jsx',
  'c:\Projects\Tourist-Website\src\components\DestinationHero\TrainCompartment.jsx',
  'c:\Projects\Tourist-Website\src\components\DestinationHero\TrainWheels.jsx'
)
foreach ($f in $obsolete) {
    if (Test-Path $f) {
        Remove-Item $f -Force
        Write-Output "Deleted: $f"
    }
}
